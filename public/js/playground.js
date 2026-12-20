// The playground: an editor whose program is checked as it is typed and compiled and run on
// request, all in the browser.
//
// Three workers do the work, in /playground/:
// - compiler-worker.js runs the Ante compiler (built to WebAssembly) to check the program and
//   to compile it to C. It also holds the language server's features, which complete names,
//   show their types, find their definitions and fix missing imports.
// - build-worker.js builds that C into a WebAssembly program with clang.
// - run-worker.js runs the program. Each run has its own, so that it can be stopped.
(function () {
    'use strict';

    var root = document.getElementById('playground');
    var CM = window.CodeMirror6;
    if (!root || !CM) return;

    var base = root.dataset.base;
    var docsBase = root.dataset.docs;
    var element = function (id) { return document.getElementById(id); };
    var runButton = element('playground-run');
    var stopButton = element('playground-stop');
    var shareButton = element('playground-share');
    var exampleSelect = element('playground-example');
    var status = element('playground-status');
    var runState = element('playground-run-state');
    var progress = element('playground-progress');
    var output = element('playground-output');
    var problemsPanel = element('playground-problems');
    var problemList = element('playground-problem-list');
    var problemCount = element('playground-problem-count');

    var examples = JSON.parse(element('playground-examples').textContent || '[]');

    var STORAGE_KEY = 'ante-playground-source';
    var CHECK_DELAY = 250;
    var RUN_LIMIT_SECONDS = 30;
    var OUTPUT_LIMIT = 500000;
    // Where the standard library's source can be read, for what its documentation leaves out
    var STDLIB_SOURCE = 'https://github.com/jfecher/ante/blob/master/stdlib/src/';
    var IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || '');

    // ---------------------------------------------------------------- Syntax highlighting

    var KEYWORDS = new Set(('and as block break can continue do effect else exists export extern fn for forall ' +
        'freeze given handle if impl implicit import in is loop match module move not once or owned pure imm ' +
        'ref mut return shared then trait type var while with').split(' '));

    // A line ending in one of these is followed by an indented block
    var BLOCK_OPENERS = new Set(['=', '->', '=>', 'then', 'else', 'do', 'with', 'handle']);

    var OPERATOR = /^(->|=>|~>|\|>|<\||:=|==|!=|<=|>=|\.\.|\+=|-=|\*=|\/=|%=|[-+*\/%<>=!&|^~@:.,?\\$;])/;

    // The contents of a string up to its end or to the start of an interpolation
    function stringBody(stream, state) {
        if (stream.match('${')) {
            state.stack.push({ braces: 0 });
            return 'meta';
        }
        while (!stream.eol()) {
            if (stream.match('${', false)) return 'string';
            var next = stream.next();
            if (next === '\\') stream.next();
            else if (next === '"') {
                state.stack.pop();
                return 'string';
            }
        }
        return 'string';
    }

    // Block comments nest
    function blockComment(stream, state) {
        while (!stream.eol()) {
            if (stream.match('/*')) state.comment++;
            else if (stream.match('*/')) {
                if (--state.comment === 0) break;
            } else stream.next();
        }
        return 'comment';
    }

    function code(stream, state) {
        if (stream.match('//')) {
            stream.skipToEnd();
            return 'comment';
        }
        if (stream.match('/*')) {
            state.comment = 1;
            return blockComment(stream, state);
        }
        if (stream.eat('"')) {
            state.stack.push('string');
            return stringBody(stream, state);
        }
        // 'a' is a character, while 'a is the name of a place
        if (stream.match(/^'(\\[^']+|[^\\'])'/)) return 'string';
        if (stream.match(/^'[A-Za-z_]\w*!?/)) return 'labelName';
        if (stream.match(/^(0x[\da-fA-F_]+|0b[01_]+|\d[\d_]*(\.\d[\d_]*)?([eE][+-]?\d+)?)/)) {
            stream.match(/^_?([iu](8|16|32|64|sz)|f(32|64))/);
            return 'number';
        }
        if (stream.match(/^#\w+/)) return 'meta';
        if (stream.match(/^[a-z_]\w*/)) {
            var word = stream.current();
            if (word === 'true' || word === 'false') return 'bool';
            if (KEYWORDS.has(word)) return 'keyword';
            // A name at the start of a line is being defined there
            return stream.start === 0 ? 'topLevelName' : 'variableName';
        }
        if (stream.match(/^[A-Z]\w*/)) return 'typeName';
        if (stream.match(OPERATOR)) return 'operator';

        var bracket = stream.next();
        var interpolation = state.stack[state.stack.length - 1];
        if (interpolation && typeof interpolation === 'object') {
            if (bracket === '{') interpolation.braces++;
            else if (bracket === '}') {
                // The brace closing an interpolation returns to the string around it
                if (interpolation.braces === 0) {
                    state.stack.pop();
                    return 'meta';
                }
                interpolation.braces--;
            }
        }
        return '([{}])'.indexOf(bracket) >= 0 ? 'bracket' : null;
    }

    var anteLanguage = CM.StreamLanguage.define({
        name: 'ante',
        startState: function () {
            return { comment: 0, stack: [], lineIndent: 0, last: null };
        },
        copyState: function (state) {
            var stack = state.stack.map(function (entry) {
                return typeof entry === 'object' ? { braces: entry.braces } : entry;
            });
            return { comment: state.comment, stack: stack, lineIndent: state.lineIndent, last: state.last };
        },
        token: function (stream, state) {
            if (stream.sol()) {
                state.lineIndent = stream.indentation();
                state.last = null;
            }
            if (state.comment > 0) return blockComment(stream, state);
            if (state.stack[state.stack.length - 1] === 'string') return stringBody(stream, state);
            if (stream.eatSpace()) return null;

            var style = code(stream, state);
            if (style !== 'comment') state.last = stream.current();
            return style;
        },
        indent: function (state, _textAfter, context) {
            if (state.comment > 0 || state.stack.length) return null;
            return state.lineIndent + (BLOCK_OPENERS.has(state.last) ? context.unit : 0);
        },
        languageData: {
            commentTokens: { line: '//', block: { open: '/*', close: '*/' } },
            closeBrackets: { brackets: ['(', '[', '{', '"'] },
        },
        tokenTable: {
            topLevelName: CM.tags.function(CM.tags.definition(CM.tags.variableName)),
        },
    });

    // The colors of the site's code blocks, from css/syntax.css
    var highlighting = CM.HighlightStyle.define([
        { tag: CM.tags.keyword, color: '#FF4D6D' },
        { tag: CM.tags.typeName, color: '#B983FF' },
        { tag: CM.tags.comment, color: '#999999', fontStyle: 'italic' },
        { tag: CM.tags.string, color: '#4DA3FF' },
        { tag: CM.tags.number, color: '#4DA3FF' },
        { tag: CM.tags.bool, color: '#5F87FF' },
        { tag: CM.tags.operator, color: '#FF5C8A' },
        { tag: CM.tags.meta, color: '#FF5C8A' },
        { tag: CM.tags.labelName, color: '#FF6FAE' },
        { tag: CM.tags.function(CM.tags.definition(CM.tags.variableName)), color: '#8FC6F6' },
        { tag: CM.tags.variableName, color: '#E6E1FF' },
    ]);

    var MONOSPACE = 'Menlo, Monaco, Consolas, "Courier New", monospace';

    var theme = CM.EditorView.theme({
        '&': { height: '100%', color: '#E6E1FF', backgroundColor: 'transparent', fontSize: '14px' },
        '&.cm-focused': { outline: 'none' },
        '.cm-scroller': { fontFamily: MONOSPACE, lineHeight: '1.6' },
        '.cm-content': { padding: '14px 0', caretColor: '#da4d4d' },
        '.cm-line': { padding: '0 16px 0 8px' },
        '.cm-cursor, .cm-dropCursor': { borderLeft: '2px solid #da4d4d' },
        '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground': {
            backgroundColor: 'rgba(218, 77, 77, 0.3)',
        },
        '.cm-content ::selection': { backgroundColor: 'rgba(218, 77, 77, 0.3)' },
        '.cm-gutters': { color: '#5a5a5a', backgroundColor: 'transparent', border: 'none' },
        '.cm-lineNumbers .cm-gutterElement': { padding: '0 10px 0 16px' },
        '.cm-activeLine': { backgroundColor: 'rgba(255, 255, 255, 0.035)' },
        '.cm-activeLineGutter': { color: '#bbb', backgroundColor: 'transparent' },
        '&.cm-focused .cm-matchingBracket': { backgroundColor: 'rgba(255, 255, 255, 0.14)', outline: 'none' },
        '.cm-selectionMatch': { backgroundColor: 'rgba(255, 255, 255, 0.1)' },
        '.cm-tooltip': {
            color: '#ddd',
            backgroundColor: 'rgb(38, 38, 38)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '6px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
        },
        '.cm-diagnostic': { padding: '6px 10px', fontFamily: 'Roboto, Helvetica, Arial, sans-serif', fontSize: '13px' },
        '.cm-diagnostic-error': { borderLeft: '3px solid #FF3333' },
        '.cm-diagnostic-warning': { borderLeft: '3px solid #FFB347' },
        '.cm-diagnostic-info': { borderLeft: '3px solid #4DA3FF' },
        '.cm-diagnosticAction': {
            display: 'block',
            margin: '6px 0 2px',
            padding: '2px 9px',
            color: '#fff',
            font: 'inherit',
            backgroundColor: 'rgba(218, 77, 77, 0.55)',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
        },
        '.cm-diagnosticAction:hover': { backgroundColor: 'rgba(218, 77, 77, 0.8)' },
        '.cm-tooltip.cm-tooltip-autocomplete > ul': {
            maxWidth: 'min(540px, 92vw)',
            maxHeight: '15em',
            fontFamily: MONOSPACE,
            fontSize: '13px',
        },
        '.cm-tooltip.cm-tooltip-autocomplete > ul > li': { padding: '3px 10px 3px 6px', lineHeight: '1.5' },
        '.cm-tooltip-autocomplete ul li[aria-selected]': { color: '#fff', backgroundColor: 'rgba(218, 77, 77, 0.4)' },
        '.cm-completionIcon': { width: '1.1em', paddingRight: '0.7em', opacity: '0.7' },
        '.cm-completionMatchedText': { color: '#ff8f8f', textDecoration: 'none', fontWeight: 'bold' },
        '.cm-completionDetail': { marginLeft: '1.2em', color: '#8d8d8d', fontStyle: 'normal' },
        '.cm-tooltip.cm-completionInfo': { maxWidth: 'min(440px, 92vw)', padding: '0' },
        '.cm-panels': { color: '#ddd', backgroundColor: 'rgb(33, 33, 33)' },
        '.cm-panels.cm-panels-bottom': { borderTop: '1px solid rgba(255, 255, 255, 0.1)' },
        '.cm-textfield': {
            color: '#eee',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '4px',
        },
        '.cm-button': {
            color: '#ddd',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            backgroundImage: 'none',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '4px',
        },
    }, { dark: true });

    // ---------------------------------------------------------------- The starting program

    function encodeSource(source) {
        var bytes = new TextEncoder().encode(source);
        var binary = '';
        for (var i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
        return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    function decodeSource(encoded) {
        var binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
        var bytes = new Uint8Array(binary.length);
        for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    }

    // A shared link holds its program after `#code=`
    function sharedSource() {
        var match = /^#code=([A-Za-z0-9_-]*)$/.exec(location.hash);
        if (!match) return null;
        try {
            return decodeSource(match[1]);
        } catch (_) {
            return null;
        }
    }

    function storedSource() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch (_) {
            return null;
        }
    }

    function firstNonNull() {
        for (var i = 0; i < arguments.length; i++) if (arguments[i] != null) return arguments[i];
        return '';
    }

    var initialSource = firstNonNull(sharedSource(), storedSource(), examples.length ? examples[0].code : null);

    // ---------------------------------------------------------------- The editor

    var saveTimer = null;
    var checkTimer = null;

    function onEdit() {
        clearTimeout(checkTimer);
        checkTimer = setTimeout(check, CHECK_DELAY);

        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
            try {
                localStorage.setItem(STORAGE_KEY, source());
            } catch (_) { /* Storage may be full or turned off, and the program is still on screen */ }
        }, 500);

        // The link in the address bar no longer describes what is being edited
        if (location.hash.indexOf('#code=') === 0) history.replaceState(null, '', location.pathname + location.search);
    }

    var runKey = { key: 'Mod-Enter', preventDefault: true, run: function () { run(); return true; } };
    var definitionKey = {
        key: 'F12',
        preventDefault: true,
        run: function (view) { goToDefinition(view.state.selection.main.head); return true; },
    };

    var view = new CM.EditorView({
        parent: element('playground-editor'),
        state: CM.EditorState.create({
            doc: initialSource,
            extensions: [
                CM.lineNumbers(),
                CM.highlightActiveLineGutter(),
                CM.highlightSpecialChars(),
                CM.history(),
                CM.drawSelection(),
                CM.EditorState.allowMultipleSelections.of(true),
                CM.indentUnit.of('    '),
                CM.EditorState.tabSize.of(4),
                anteLanguage,
                CM.syntaxHighlighting(highlighting),
                CM.bracketMatching(),
                CM.closeBrackets(),
                CM.highlightActiveLine(),
                CM.highlightSelectionMatches(),
                CM.lintGutter(),
                CM.autocompletion({ override: [completions] }),
                CM.hoverTooltip(hover, { hoverTime: 350 }),
                CM.EditorView.domEventHandlers({ mousedown: definitionClick }),
                CM.keymap.of([runKey, definitionKey].concat(
                    CM.closeBracketsKeymap, CM.defaultKeymap, CM.searchKeymap, CM.historyKeymap, [CM.indentWithTab])),
                theme,
                CM.EditorView.contentAttributes.of({ 'aria-label': 'Ante source code', spellcheck: 'false' }),
                CM.EditorView.updateListener.of(function (update) {
                    if (update.docChanged) onEdit();
                }),
            ],
        }),
    });

    function source() {
        return view.state.doc.toString();
    }

    // ---------------------------------------------------------------- Workers

    // Sends one request at a time to a worker and resolves with its answer. Any other message
    // the worker sends in the meantime is passed to `onNotice`.
    function client(file, onNotice) {
        var worker = null;
        var waiting = new Map();
        var nextId = 1;

        function start() {
            worker = new Worker(base + file, { type: 'module' });
            worker.onmessage = function (event) {
                var message = event.data;
                var resolve = waiting.get(message.id);
                if (resolve) {
                    waiting.delete(message.id);
                    resolve(message);
                } else if (onNotice) onNotice(message);
            };
            worker.onerror = function (event) {
                var failed = { failed: event.message || "Couldn't start part of the playground" };
                waiting.forEach(function (resolve) { resolve(failed); });
                waiting.clear();
                if (onNotice) onNotice(failed);
            };
        }

        return {
            start: start,
            ask: function (request) {
                if (!worker) start();
                return new Promise(function (resolve) {
                    request.id = nextId++;
                    waiting.set(request.id, resolve);
                    worker.postMessage(request);
                });
            },
        };
    }

    var compilerReady = false;
    var compiler = client('compiler-worker.js', function (notice) {
        if (notice.ready) {
            compilerReady = true;
            runButton.disabled = false;
            check();
            // The first completion finds the types of everything in scope, which takes a moment
            // better spent now than when the first name is typed
            compiler.ask({ kind: 'complete', source: source(), offset: 0 });
        } else if (notice.failed) {
            setStatus('error', "The compiler couldn't be loaded: " + notice.failed);
        }
    });

    var builder = client('build-worker.js', function (notice) {
        if (notice.stage === 'download') {
            setRunState('Downloading the C compiler (about 22 MB, first run only)…');
            showProgress(0);
        } else if (notice.stage === 'build') {
            hideProgress();
            setRunState('Building…');
        } else if (typeof notice.progress === 'number') {
            showProgress(notice.progress);
        }
    });

    // ---------------------------------------------------------------- Problems

    // The compiler counts in bytes of UTF-8 and the editor in units of UTF-16
    function byteOffsets(text) {
        var ascii = true;
        for (var i = 0; i < text.length && ascii; i++) ascii = text.charCodeAt(i) < 128;
        if (ascii) return function (byte) { return Math.min(byte, text.length); };

        // starts[i] is the byte at which the unit at index i starts
        var starts = new Uint32Array(text.length + 1);
        var bytes = 0;
        for (var j = 0; j < text.length; j++) {
            starts[j] = bytes;
            var unit = text.charCodeAt(j);
            if (unit < 0x80) bytes += 1;
            else if (unit < 0x800) bytes += 2;
            else if (unit >= 0xD800 && unit <= 0xDBFF) {
                // A surrogate pair is one character of 4 bytes
                bytes += 4;
                starts[++j] = bytes;
            } else bytes += 3;
        }
        starts[text.length] = bytes;

        return function (byte) {
            var low = 0;
            var high = text.length;
            while (low < high) {
                var middle = (low + high) >> 1;
                if (starts[middle] < byte) low = middle + 1;
                else high = middle;
            }
            return low;
        };
    }

    var SEVERITIES = { error: 'error', warning: 'warning', note: 'info' };

    function plural(count, word) {
        return count + ' ' + word + (count === 1 ? '' : 's');
    }

    function setStatus(kind, text) {
        status.className = 'playground-status playground-status-' + kind;
        status.textContent = text;
    }

    // `fixes` are the changes offered for these problems, once they are known
    function showProblems(problems, checkedSource, fixes) {
        var offset = byteOffsets(checkedSource);
        var fixesFor = function (problem) {
            return (fixes || []).filter(function (fix) {
                return fix.start === problem.start && fix.end === problem.end;
            });
        };
        var length = view.state.doc.length;
        var range = function (start, end) {
            var from = Math.min(offset(start), length);
            var to = Math.min(Math.max(offset(end), from), length);
            // An empty range can't be seen, so it covers the character it is at
            if (to === from) {
                if (to < length) to++;
                else if (from > 0) from--;
            }
            return { from: from, to: to };
        };

        var diagnostics = [];
        var errors = 0;
        var warnings = 0;
        problemList.textContent = '';

        problems.forEach(function (problem) {
            if (problem.severity === 'error') errors++;
            else if (problem.severity === 'warning') warnings++;

            var item = document.createElement('li');
            item.className = 'playground-problem playground-problem-' + problem.severity;
            var message = document.createElement('span');
            message.className = 'playground-problem-message';
            message.textContent = problem.message;

            if (problem.in_editor) {
                var at = range(problem.start, problem.end);
                var offered = fixesFor(problem);
                diagnostics.push({
                    from: at.from,
                    to: at.to,
                    severity: SEVERITIES[problem.severity],
                    message: problem.message,
                    actions: offered.map(function (fix) {
                        return { name: fix.title, apply: function () { applyFix(fix, checkedSource); } };
                    }),
                });
                if (problem.note) {
                    var noteAt = range(problem.note[1], problem.note[2]);
                    diagnostics.push({ from: noteAt.from, to: noteAt.to, severity: 'info', message: problem.note[0] });
                }

                var line = view.state.doc.lineAt(at.from);
                var place = document.createElement('button');
                place.type = 'button';
                place.className = 'playground-problem-place';
                place.textContent = line.number + ':' + (at.from - line.from + 1);
                place.title = 'Go to line ' + line.number;
                place.addEventListener('click', function () {
                    var position = Math.min(at.from, view.state.doc.length);
                    view.dispatch({ selection: { anchor: position }, scrollIntoView: true });
                    view.focus();
                });
                item.appendChild(place);
                item.appendChild(message);

                offered.forEach(function (fix) {
                    var button = document.createElement('button');
                    button.type = 'button';
                    button.className = 'playground-problem-fix';
                    button.textContent = fix.title;
                    button.addEventListener('click', function () { applyFix(fix, checkedSource); });
                    message.appendChild(button);
                });
            } else if (problem.start === 0 && problem.end === 0) {
                // About the program as a whole
                item.appendChild(message);
            } else {
                // In the standard library, so the compiler's own rendering shows where
                var rendered = document.createElement('pre');
                rendered.textContent = problem.rendered;
                item.appendChild(rendered);
            }
            problemList.appendChild(item);
        });

        diagnostics.sort(function (a, b) { return a.from - b.from; });
        view.dispatch(CM.setDiagnostics(view.state, diagnostics));

        problemsPanel.hidden = problems.length === 0;
        var summary = [];
        if (errors) summary.push(plural(errors, 'error'));
        if (warnings) summary.push(plural(warnings, 'warning'));
        problemCount.textContent = summary.join(', ');

        if (errors) setStatus('error', summary.join(', '));
        else if (warnings) setStatus('warning', summary.join(', '));
        else setStatus('ok', 'No problems');
        return errors;
    }

    // Makes the changes of a fix, which are places in the program as it was when it was checked
    function applyFix(fix, checkedSource) {
        // After an edit those places are out of date, and a new check is already on its way
        if (checkedSource !== source()) return;
        view.dispatch({ changes: editorChanges([fix.edit], byteOffsets(checkedSource)), userEvent: 'input.fix' });
        view.focus();
    }

    function editorChanges(edits, offset) {
        return edits.map(function (edit) {
            return { from: offset(edit.start), to: offset(edit.end), insert: edit.text };
        });
    }

    function showCrash(message) {
        showProblems([{
            severity: 'error',
            message: 'The compiler crashed on this program, which is a bug in Ante. ' + message,
            in_editor: false,
            start: 0,
            end: 0,
        }], source());
    }

    // ---------------------------------------------------------------- Checking as you type

    var checking = false;
    var checkAgain = false;

    function check() {
        if (!compilerReady) return;
        // Only one check runs at a time, and only the newest program is worth checking next
        if (checking) {
            checkAgain = true;
            return;
        }
        checking = true;
        var checked = source();

        compiler.ask({ kind: 'check', source: checked }).then(function (answer) {
            checking = false;
            if (checkAgain || checked !== source()) {
                checkAgain = false;
                check();
            } else if (answer.result) {
                var problems = answer.result;
                if (showProblems(problems, checked)) offerFixes(problems, checked);
            } else if (answer.crashed) showCrash(answer.crashed);
            else if (answer.failed) setStatus('error', "The compiler couldn't be loaded: " + answer.failed);
        });
    }

    // Finding what can be imported looks through the whole standard library, so the fixes for
    // a program's errors arrive after the errors themselves.
    function offerFixes(problems, checked) {
        compiler.ask({ kind: 'fixes', source: checked }).then(function (answer) {
            var fixes = answer.result;
            if (fixes && fixes.length && checked === source()) showProblems(problems, checked, fixes);
        });
    }

    // ---------------------------------------------------------------- Language features
    //
    // Completion, hovering and finding definitions are the language server's, which is part of
    // the compiler's worker. Each asks about a place in the program as it is right now.

    // The byte at which the unit at `position` starts
    function byteAt(text, position) {
        var before = text.slice(0, position);
        for (var i = 0; i < before.length; i++) {
            if (before.charCodeAt(i) > 127) return new TextEncoder().encode(before).length;
        }
        return before.length;
    }

    var COMPLETION_TYPES = { type: 'type', module: 'namespace', field: 'property', variable: 'variable' };

    function completions(context) {
        if (!compilerReady) return null;
        var token = CM.syntaxTree(context.state).resolveInner(context.pos, -1).name;
        if (token === 'string' || token === 'comment' || token === 'number') return null;

        var word = context.matchBefore(/[A-Za-z_]\w*/);
        // The members of what is before a dot, which is not the dot of a number
        var member = context.matchBefore(/[A-Za-z_)\]]\w*\.\w*/);
        if (!word && !member && !context.explicit) return null;
        // Nothing is suggested in place of a keyword, so that Enter after `else` is a new line
        if (word && KEYWORDS.has(word.text)) return null;

        var text = context.state.doc.toString();
        var request = { kind: 'complete', source: text, offset: byteAt(text, context.pos) };
        return compiler.ask(request).then(function (answer) {
            if (!answer.result || context.aborted) return null;
            var offset = byteOffsets(text);
            var from = offset(answer.result.from);
            var typed = text.slice(from, context.pos);
            var afterDot = text.charAt(from - 1) === '.';
            var options = completionOptions(answer.result.items, offset);
            if (!options.length) return null;

            return {
                from: from,
                options: options,
                // Names which aren't in scope are only among the answers once three letters are
                // typed, and then only those starting with them, so the answers hold for as long
                // as what is typed still starts that way.
                validFor: function (now) {
                    if (!/^\w*$/.test(now) || KEYWORDS.has(now)) return false;
                    if (afterDot) return true;
                    return typed.length >= 3 ? now.indexOf(typed) === 0 : now.length < 3;
                },
            };
        });
    }

    function completionOptions(items, offset) {
        // A type and its constructor have the same name, and are shown once
        var unique = new Map();
        items.forEach(function (item) {
            var key = item.label + '\n' + item.edits.map(function (edit) { return edit.text; }).join('');
            if (!unique.has(key) || item.kind === 'type') unique.set(key, item);
        });

        var options = [];
        unique.forEach(function (item) {
            // A name which isn't in scope says where it is from on the line before its type
            var lines = (item.detail || '').split('\n');
            var signature = item.origin ? lines.slice(1).join('\n') : item.detail || '';
            var type = signature.indexOf(item.label + ' : ') === 0 ? signature.slice(item.label.length + 3) : '';

            var isFunction = item.kind === 'variable' && /^(forall [^.]*\. )?fn /.test(type);
            var option = {
                label: item.label,
                type: isFunction ? 'function' : COMPLETION_TYPES[item.kind],
                // Where a name which needs an import is from, as in `fn Std.Print`, or else its type
                detail: item.origin || type,
                // Names which need an import come after those which don't
                boost: item.edits.length ? -50 : 0,
            };
            if (signature || item.documentation || item.edits.length) {
                option.info = function () { return completionInfo(item, signature); };
            }
            if (item.edits.length) {
                option.apply = function (view, completion, from, to) {
                    var changes = view.state.changes(
                        [{ from: from, to: to, insert: item.label }].concat(editorChanges(item.edits, offset)));
                    view.dispatch({
                        changes: changes,
                        selection: { anchor: changes.mapPos(to, 1) },
                        scrollIntoView: true,
                        userEvent: 'input.complete',
                        annotations: CM.pickedCompletion.of(completion),
                    });
                };
            }
            options.push(option);
        });
        return options;
    }

    function textElement(tag, className, text) {
        var node = document.createElement(tag);
        node.className = className;
        node.textContent = text;
        return node;
    }

    function completionInfo(item, signature) {
        var card = document.createElement('div');
        card.className = 'playground-card';
        if (signature) card.appendChild(textElement('pre', 'playground-card-type', signature));
        item.edits.forEach(function (edit) {
            var added = edit.text.trim().replace(/^, |^\./, '… ');
            card.appendChild(textElement('div', 'playground-card-from', 'Adds ' + added));
        });
        if (item.documentation) card.appendChild(textElement('div', 'playground-card-docs', item.documentation));
        return card;
    }

    // The standard library's documentation, by the module and name of what it documents
    var documentation = null;

    function loadDocumentation() {
        documentation = documentation || fetch(docsBase + 'search-index.json')
            .then(function (response) { return response.ok ? response.json() : []; })
            .then(function (entries) {
                var pages = new Map();
                entries.forEach(function (entry) {
                    var key = entry.m + '\n' + entry.n;
                    if (!pages.has(key)) pages.set(key, entry);
                });
                return pages;
            })
            .catch(function () { return new Map(); });
        return documentation;
    }

    // Where to read about a definition in the standard library: its documentation if it has
    // any, and its source
    function references(definition) {
        return loadDocumentation().then(function (pages) {
            var entry = pages.get(definition.module + '\n' + definition.name);
            return {
                docs: entry ? docsBase + entry.u : null,
                summary: entry ? entry.d : null,
                source: STDLIB_SOURCE + definition.path + '#L' + definition.line,
            };
        });
    }

    // The name or operator at a position, if it is on one
    function tokenAt(position, side) {
        var word = view.state.wordAt(position);
        if (word) return (word.from === position && side < 0) || (word.to === position && side > 0) ? null : word;

        var line = view.state.doc.lineAt(position);
        var operators = /[-+*\/%<>=!&|^~@:.?$]+/g;
        var match;
        while ((match = operators.exec(line.text))) {
            var from = line.from + match.index;
            var to = from + match[0].length;
            if (from <= position && position < to) return { from: from, to: to };
        }
        return null;
    }

    function hover(view, position, side) {
        if (!compilerReady) return null;
        var token = tokenAt(position, side);
        if (!token) return null;

        var text = source();
        return compiler.ask({ kind: 'hover', source: text, offset: byteAt(text, position) }).then(function (answer) {
            var result = answer.result;
            if (!result || !result.text || text !== source()) return null;
            var definition = result.definition;
            var library = definition && !definition.in_editor ? references(definition) : Promise.resolve(null);

            return library.then(function (links) {
                return {
                    pos: token.from,
                    end: token.to,
                    above: true,
                    create: function () { return { dom: hoverCard(result.text, definition, links, text) }; },
                };
            });
        });
    }

    function hoverCard(type, definition, links, text) {
        var card = document.createElement('div');
        card.className = 'playground-card';
        card.appendChild(textElement('pre', 'playground-card-type', type));
        if (!definition) return card;

        var from = document.createElement('div');
        from.className = 'playground-card-from';
        if (links) {
            from.appendChild(document.createTextNode(definition.module));
            [['Docs', links.docs], ['Source', links.source]].forEach(function (link) {
                if (!link[1]) return;
                var anchor = textElement('a', 'playground-card-link', link[0]);
                anchor.href = link[1];
                anchor.target = '_blank';
                anchor.rel = 'noopener';
                from.appendChild(anchor);
            });
            if (links.summary) card.appendChild(textElement('div', 'playground-card-docs', links.summary));
        } else {
            var start = Math.min(byteOffsets(text)(definition.start), view.state.doc.length);
            var line = view.state.doc.lineAt(start).number;
            from.appendChild(document.createTextNode('Defined on '));
            var jump = textElement('button', 'playground-card-link', 'line ' + line);
            jump.type = 'button';
            jump.addEventListener('click', function () { showDefinition(definition, text); });
            from.appendChild(jump);
        }
        card.appendChild(from);
        return card;
    }

    // Selects a definition which is in the editor
    function showDefinition(definition, text) {
        if (text !== source()) return;
        var offset = byteOffsets(text);
        view.dispatch({
            selection: { anchor: offset(definition.start), head: offset(definition.end) },
            scrollIntoView: true,
        });
        view.focus();
    }

    // Goes to where the name at a position is defined: a place in the editor, or else a page
    // about the standard library, which opens beside this one
    function goToDefinition(position) {
        if (!compilerReady) return;
        var text = source();
        compiler.ask({ kind: 'definition', source: text, offset: byteAt(text, position) }).then(function (answer) {
            var definition = answer.result;
            if (!definition) return;
            if (definition.in_editor) showDefinition(definition, text);
            else references(definition).then(function (links) {
                window.open(links.docs || links.source, '_blank', 'noopener');
            });
        });
    }

    // Ctrl or Cmd with a click goes to the definition of what is clicked
    function definitionClick(event, view) {
        if (event.button !== 0 || !(IS_MAC ? event.metaKey : event.ctrlKey)) return false;
        var position = view.posAtCoords({ x: event.clientX, y: event.clientY });
        if (position == null || !tokenAt(position, 0)) return false;
        event.preventDefault();
        goToDefinition(position);
        return true;
    }

    // ---------------------------------------------------------------- Output

    var outputLength = 0;
    var outputTruncated = false;

    function clearOutput() {
        output.textContent = '';
        outputLength = 0;
        outputTruncated = false;
    }

    function write(kind, text) {
        if (outputTruncated || !text) return;
        if (kind !== 'note' && outputLength + text.length > OUTPUT_LIMIT) {
            text = text.slice(0, OUTPUT_LIMIT - outputLength);
            outputTruncated = true;
        }
        outputLength += text.length;

        var following = output.scrollHeight - output.scrollTop - output.clientHeight < 40;
        var last = output.lastChild;
        if (last && last.dataset && last.dataset.kind === kind) last.textContent += text;
        else {
            var span = document.createElement('span');
            span.dataset.kind = kind;
            span.className = 'playground-' + kind;
            span.textContent = text;
            output.appendChild(span);
        }
        if (outputTruncated) note('\n… the rest of the output was left out');
        if (following) output.scrollTop = output.scrollHeight;
    }

    function note(text) {
        var truncated = outputTruncated;
        outputTruncated = false;
        // A note starts on a line of its own
        var previous = output.textContent;
        write('note', (previous && previous.slice(-1) !== '\n' && text.charAt(0) !== '\n' ? '\n' : '') + text);
        outputTruncated = truncated;
    }

    function setRunState(text) {
        runState.textContent = text;
    }

    function showProgress(fraction) {
        progress.hidden = false;
        progress.firstElementChild.style.width = Math.round(fraction * 100) + '%';
    }

    function hideProgress() {
        progress.hidden = true;
    }

    // ---------------------------------------------------------------- Running

    // Counts the runs started, so that what a stopped run does later can be told apart
    var currentRun = 0;
    var running = false;
    var programWorker = null;
    var runTimer = null;

    function setRunning(value) {
        running = value;
        runButton.hidden = value;
        stopButton.hidden = !value;
        if (!value) hideProgress();
    }

    // The linker names each C function which nothing in the browser provides
    function describeBuildFailure(text) {
        var missing = [];
        text.replace(/undefined symbol: (\w+)/g, function (_, name) {
            if (missing.indexOf(name) < 0) missing.push(name);
            return '';
        });
        if (missing.length) {
            return 'This program uses C functions which are not available in the browser: ' + missing.join(', ') +
                '. It runs when compiled natively.';
        }
        return 'The program could not be built. This is a bug in Ante or its playground.\n\n' + text;
    }

    function describeTrap(trap) {
        if (/unreachable/i.test(trap)) return 'The program aborted.';
        if (/call stack|recursion|stack overflow/i.test(trap)) return 'The program overflowed its stack.';
        if (/out of bounds|memory access/i.test(trap)) return 'The program accessed memory out of bounds.';
        return 'The program crashed: ' + trap;
    }

    function formatDuration(milliseconds) {
        return milliseconds < 1000 ? Math.round(milliseconds) + ' ms' : (milliseconds / 1000).toFixed(2) + ' s';
    }

    function finish(runId, state) {
        if (runId !== currentRun) return;
        clearTimeout(runTimer);
        if (programWorker) programWorker.terminate();
        programWorker = null;
        setRunning(false);
        setRunState(state);
    }

    function run() {
        if (running || !compilerReady) return;
        var runId = ++currentRun;
        var program = source();
        var stopped = function () { return runId !== currentRun; };

        setRunning(true);
        clearOutput();
        setRunState('Compiling…');

        compiler.ask({ kind: 'compile', source: program }).then(function (answer) {
            if (stopped()) return null;
            if (answer.crashed) {
                showCrash(answer.crashed);
                note('The compiler crashed on this program.');
                finish(runId, 'Not run');
                return null;
            }
            if (answer.failed) {
                note("The compiler couldn't be loaded: " + answer.failed);
                finish(runId, 'Not run');
                return null;
            }

            var compiled = answer.result;
            // What is on screen may have been edited since, in which case its own check follows
            if (program === source()) showProblems(compiled.problems, program);
            if (!compiled.c) {
                var errors = compiled.problems.filter(function (problem) { return problem.severity === 'error'; });
                // A single error is short enough to repeat here. More are listed under Problems.
                note(errors.length === 1 ? errors[0].message
                    : 'This program has ' + plural(errors.length, 'error') + ' to fix before it can run.');
                finish(runId, 'Not run');
                return null;
            }

            setRunState('Building…');
            return builder.ask({ c: compiled.c });
        }).then(function (built) {
            if (!built || stopped()) return;
            if (built.unavailable || built.failed) {
                note(built.unavailable || describeBuildFailure(built.failed));
                finish(runId, 'Not run');
                return;
            }

            setRunState('Running…');
            programWorker = new Worker(base + 'run-worker.js', { type: 'module' });
            programWorker.onmessage = function (event) {
                if (stopped()) return;
                var message = event.data;
                if (message.output) {
                    message.output.forEach(function (chunk) { write(chunk[0], chunk[1]); });
                } else if (message.exit) {
                    var exit = message.exit;
                    if (exit.trap) note(describeTrap(exit.trap));
                    else if (exit.status !== 0) note('The program exited with status ' + exit.status + '.');
                    else if (!output.textContent) note('The program finished without printing anything.');
                    finish(runId, exit.trap || exit.status !== 0 ? 'Failed' : 'Finished in ' + formatDuration(exit.milliseconds));
                }
            };
            programWorker.onerror = function (event) {
                if (stopped()) return;
                note('The program could not be started: ' + (event.message || 'unknown error'));
                finish(runId, 'Failed');
            };
            programWorker.postMessage({ wasm: built.wasm });

            runTimer = setTimeout(function () {
                if (stopped()) return;
                note('Stopped after ' + RUN_LIMIT_SECONDS + ' seconds.');
                finish(runId, 'Stopped');
            }, RUN_LIMIT_SECONDS * 1000);
        });
    }

    function stop() {
        if (!running) return;
        var runId = currentRun;
        note('Stopped.');
        finish(runId, 'Stopped');
        // Anything the stopped run does from here on is ignored
        currentRun++;
    }

    // ---------------------------------------------------------------- Controls

    runButton.addEventListener('click', run);
    stopButton.addEventListener('click', stop);

    if (IS_MAC) element('playground-run-key').textContent = '⌘ ↵';

    exampleSelect.addEventListener('change', function () {
        var example = examples[Number(exampleSelect.value)];
        exampleSelect.selectedIndex = 0;
        if (!example) return;
        // Replacing the program is an edit like any other, so undo brings the old one back
        view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: example.code }, selection: { anchor: 0 } });
        view.scrollDOM.scrollTop = 0;
        view.focus();
    });

    shareButton.addEventListener('click', function () {
        var label = shareButton.querySelector('span');
        history.replaceState(null, '', '#code=' + encodeSource(source()));
        var done = function (text) {
            label.textContent = text;
            setTimeout(function () { label.textContent = 'Share'; }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(location.href).then(
                function () { done('Link copied'); },
                function () { done('Link is in the address bar'); });
        } else done('Link is in the address bar');
    });

    // Opening a shared link while the playground is already open
    window.addEventListener('hashchange', function () {
        var shared = sharedSource();
        if (shared != null && shared !== source()) {
            view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: shared } });
        }
    });

    compiler.start();
})();
