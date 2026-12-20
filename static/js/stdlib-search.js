// Search for the standard library docs.
//
// The index is `search-index.json`, written by ADocGen next to the pages it generates. Each entry
// has a name, kind, module, url, signature and doc line, plus its type as encoded by the compiler:
//
//   "Usz"                              a type's name
//   0, 1, ..                           a generic, numbered by first appearance
//   ["Vec", 0]                         a type applied to arguments, references are ["ref", t]
//   {"p": [], "i": [], "r": t, "e": []}  a function: parameters, implicits, return type, effects
//
// A query is matched by name with fuzzysort, or by type if it looks like one (`Vec a -> Usz`).
// Only the query is ever parsed here. The types being searched come from the compiler.
(function (root, factory) {
    var api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.StdlibSearch = api;
    if (typeof document !== 'undefined') api.mount(root.fuzzysort);
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    var REFERENCES = { ref: true, mut: true, imm: true, uniq: true };
    var MAX_RESULTS = 40;

    // ---------------------------------------------------------------- types

    // Types are converted to one of:
    //   { any: true }                    `_` in a query
    //   { v: id }                        a variable
    //   { c: name, a: [types] }          a named type and its arguments
    //   { p: [], i: [], r: type, e: [] } a function
    function fromIndex(t) {
        if (typeof t === 'number') return t < 0 ? { any: true } : { v: 'c' + t };
        if (typeof t === 'string') return { c: t, a: [] };
        if (Array.isArray(t)) {
            var head = fromIndex(t[0]);
            var args = t.slice(1).map(fromIndex);
            // A variable applied to arguments is rare enough to treat as that variable alone
            return head.c === undefined ? head : { c: head.c, a: args };
        }
        return { p: t.p.map(fromIndex), i: t.i.map(fromIndex), r: fromIndex(t.r), e: t.e.map(fromIndex) };
    }

    function isFunction(t) {
        return t.p !== undefined;
    }

    // Print a type from the index the way it is written in Ante
    function showType(t, names) {
        names = names || {};
        function variable(id) {
            if (names[id] === undefined) names[id] = String.fromCharCode(97 + (Object.keys(names).length % 26));
            return names[id];
        }
        function atom(t) {
            var text = show(t);
            return isFunction(t) || (t.c !== undefined && t.a.length > 0) ? '(' + text + ')' : text;
        }
        function show(t) {
            if (t.any) return '_';
            if (t.v !== undefined) return variable(t.v);
            if (t.c !== undefined) {
                if (t.c === ',' && t.a.length === 2) return atom(t.a[0]) + ', ' + atom(t.a[1]);
                return [t.c].concat(t.a.map(atom)).join(' ');
            }
            var parts = ['fn'].concat(t.p.map(atom), t.i.map(function (i) { return '{' + show(i) + '}'; }));
            var text = parts.join(' ') + ' -> ' + (isFunction(t.r) ? atom(t.r) : show(t.r));
            if (t.e.length > 0) text += ' can ' + t.e.map(show).join(', ');
            return text;
        }
        return show(t);
    }

    // ---------------------------------------------------------------- query parsing

    function tokenize(text) {
        var tokens = [];
        var pattern = /\s*(->|=>|[(){}\[\],]|'?[A-Za-z_][A-Za-z0-9_.]*|\d+|.)/g;
        var match;
        while ((match = pattern.exec(text)) !== null) {
            if (match[1].trim() !== '') tokens.push(match[1]);
        }
        return tokens;
    }

    // Parse a type the way it is written in a query. This is deliberately forgiving: `fn` and
    // parentheses are optional, so `Vec a -> Usz` and `fn (Vec a) -> Usz` mean the same thing.
    // `arity` says how many arguments each type name takes, which is what tells the single
    // parameter `Vec a` apart from the two parameters `String Char`.
    function parseType(text, arity) {
        var tokens = tokenize(text);
        var position = 0;

        function peek() { return tokens[position]; }
        function next() { return tokens[position++]; }
        function isEnd(token) {
            return token === undefined || token === ')' || token === '}' || token === ']';
        }

        // function := ['fn'] sequence ['->' function] ['can' effects]
        function parseFunction() {
            if (peek() === 'once') next();
            if (peek() === 'fn') next();

            var parameters = [];
            var implicits = [];
            while (!isEnd(peek()) && peek() !== '->' && peek() !== '=>' && peek() !== 'can' && peek() !== 'is') {
                if (peek() === '{') {
                    next();
                    implicits.push(parseFunction());
                    if (peek() === '}') next();
                } else if (peek() === '[') {
                    // A closure environment says nothing about what is being searched for
                    while (!isEnd(peek()) || peek() === '[') next();
                    if (peek() === ']') next();
                } else {
                    parameters.push(parseTuple());
                }
            }

            var result;
            if (peek() === '->' || peek() === '=>') {
                next();
                result = parseFunction();
            }

            var effects = [];
            if (peek() === 'is') {
                next();
                if (peek() === 'pure') next();
            } else if (peek() === 'can') {
                next();
                while (!isEnd(peek()) && peek() !== '->') {
                    if (peek() === ',') next();
                    else effects.push(parseApplication());
                }
            }

            if (result === undefined) {
                // Without an arrow this is a single type rather than a function
                if (implicits.length === 0 && effects.length === 0 && parameters.length === 1) return parameters[0];
                if (parameters.length === 0 && implicits.length === 1) return implicits[0];
                result = parameters.length > 0 ? parameters.pop() : { any: true };
            }
            // `a -> b -> c` is read as a function of two parameters
            if (isFunction(result) && result.curried) {
                parameters = parameters.concat(result.p);
                implicits = implicits.concat(result.i);
                effects = effects.concat(result.e);
                result = result.r;
            }
            return { p: parameters, i: implicits, r: result, e: effects, curried: true };
        }

        // tuple := application (',' application)*
        function parseTuple() {
            var left = parseApplication();
            if (peek() !== ',') return left;
            next();
            return { c: ',', a: [left, parseTuple()] };
        }

        // application := name atom*, taking only as many atoms as the name has arguments
        function parseApplication() {
            var token = peek();
            if (REFERENCES[token]) {
                next();
                while (peek() !== undefined && peek()[0] === "'") next();
                return { c: token, a: [parseApplication()] };
            }

            var head = parseAtom();
            if (head.c === undefined || head.parenthesized) return head;

            var wanted = arity[head.c.toLowerCase()];
            if (wanted === undefined) wanted = Infinity;
            while (head.a.length < wanted) {
                // Places such as the `'a` in `Slice 'a t` aren't part of the index
                while (peek() !== undefined && peek()[0] === "'") next();
                if (!startsAtom(peek())) break;
                head.a.push(parseAtom());
            }
            return head;
        }

        function startsAtom(token) {
            return token !== undefined && (token === '(' || /^[A-Za-z_0-9]/.test(token)) &&
                token !== 'can' && token !== 'is' && token !== 'fn' && token !== 'once' && !REFERENCES[token];
        }

        function parseAtom() {
            var token = next();
            if (token === undefined) return { any: true };
            if (token === '(') {
                if (peek() === ')') { next(); return { c: 'Unit', a: [] }; }
                var inner = parseFunction();
                // Commas inside parentheses make a tuple of everything before the arrow
                if (peek() === ')') next();
                delete inner.curried;
                if (inner.c !== undefined) inner.parenthesized = true;
                return inner;
            }
            if (token[0] === "'") return parseAtom();
            if (token === '_') return { any: true };
            if (/^[a-z]/.test(token)) return { v: 'q' + token };
            if (/^[A-Z0-9]/.test(token)) return { c: token, a: [] };
            return { any: true };
        }

        var parsed = parseFunction();
        delete parsed.curried;
        return parsed;
    }

    // True for a type written with its arguments, like `Maybe a` or `Eq (Vec a)`.
    // A type's name alone is searched for by name instead.
    function isTypeApplication(text, arity) {
        var tokens = tokenize(text);
        var head = tokens[0] === '(' ? tokens[1] : tokens[0];
        if (tokens.length < 2 || head === undefined || !arity) return false;
        return REFERENCES[head] === true || arity[head.toLowerCase()] > 0;
    }

    // Split a query into the name and the type being searched for. Either may be absent.
    function parseQuery(text, arity) {
        text = text.trim();
        var name = text;
        var type = null;

        var colon = text.indexOf(':');
        var looksLikeType = text.indexOf('->') !== -1 || /^(once\s+)?fn\b/.test(text) || isTypeApplication(text, arity);
        if (colon !== -1) {
            name = text.slice(0, colon).trim();
            type = text.slice(colon + 1).trim();
        } else if (looksLikeType) {
            name = '';
            type = text;
        }
        if (type === '') type = null;
        return { name: name, type: type === null ? null : parseType(type, arity || {}), typeText: type };
    }

    // ---------------------------------------------------------------- type matching

    // Each cost is how much worse a match is than an exact one. A result's cost is their sum.
    var COST = {
        caseMismatch: 0.2,
        prefixName: 0.8,
        missingReference: 0.3,   // the query left out a `ref`/`mut` the item has
        extraReference: 0.6,     // the query wrote a reference the item doesn't have
        otherReference: 0.3,     // `ref` where the item has `mut`, etc.
        generalized: 1.5,        // the query wrote a concrete type where the item is generic
        specialized: 2,          // the query wrote a variable where the item is concrete
        rebound: 2.5,            // one variable would need to be two different types
        mergedVariables: 0.5,    // two of the query's variables are one in the item
        extraArgument: 0.3,      // type arguments the query left out, such as a map's hasher
        missingArgument: 1.5,
        reordered: 0.15,
        extraParameter: 0.8,     // a parameter of the item the query did not mention
        missingParameter: 3,     // a parameter in the query the item does not have
        missingEffect: 1.5,
        notAFunction: 1,         // the query is a single type and matched a function's result
        unconstrained: 1.5,      // the item's result is a lone variable, which matches anything
        limit: 4,
    };

    function sameType(a, b) {
        if (a.any || b.any) return true;
        if (a.v !== undefined || b.v !== undefined) return a.v === b.v;
        if (isFunction(a) !== isFunction(b)) return false;
        if (isFunction(a)) {
            return a.p.length === b.p.length && sameType(a.r, b.r) &&
                a.p.every(function (parameter, i) { return sameType(parameter, b.p[i]); });
        }
        return a.c === b.c && a.a.length === b.a.length &&
            a.a.every(function (argument, i) { return sameType(argument, b.a[i]); });
    }

    // Bindings record what each variable has been matched with, so that `a -> a` only
    // matches items whose two types are the same. They are copied rather than undone
    // since trying each ordering of the parameters needs to backtrack.
    function bind(bindings, key, type) {
        var copy = Object.assign({}, bindings);
        copy[key] = type;
        return copy;
    }

    // Returns [cost, bindings], with an infinite cost if the types can't match
    function unify(query, item, bindings) {
        if (query.any || item.any) return [0, bindings];

        if (item.v !== undefined) {
            // A variable in the item stands for any type, but always the same one
            var bound = bindings[item.v];
            var cost = query.v !== undefined ? 0 : COST.generalized;
            if (bound === undefined) {
                bindings = bind(bindings, item.v, query);
            } else if (!sameType(bound, query)) {
                cost += bound.v !== undefined && query.v !== undefined ? COST.mergedVariables : COST.rebound;
            }
            if (query.v === undefined) return [cost, bindings];

            var reverse = bindings[query.v];
            if (reverse === undefined) return [cost, bind(bindings, query.v, item)];
            return [cost + (sameType(reverse, item) ? 0 : COST.rebound), bindings];
        }

        if (query.v !== undefined) {
            var known = bindings[query.v];
            if (known === undefined) return [COST.specialized, bind(bindings, query.v, item)];
            return [sameType(known, item) ? COST.specialized : COST.specialized + COST.rebound, bindings];
        }

        if (isFunction(query) || isFunction(item)) {
            if (!(isFunction(query) && isFunction(item))) return [Infinity, bindings];
            return unifyFunction(query, item, bindings);
        }

        var queryReference = REFERENCES[query.c] && query.a.length === 1;
        var itemReference = REFERENCES[item.c] && item.a.length === 1;
        if (queryReference !== itemReference) {
            var inner = queryReference ? unify(query.a[0], item, bindings) : unify(query, item.a[0], bindings);
            return [inner[0] + (queryReference ? COST.extraReference : COST.missingReference), inner[1]];
        }

        var total = nameCost(query.c, item.c, queryReference);
        if (total === Infinity) return [Infinity, bindings];

        var shared = Math.min(query.a.length, item.a.length);
        for (var i = 0; i < shared; i++) {
            var argument = unify(query.a[i], item.a[i], bindings);
            if (argument[0] === Infinity) return argument;
            total += argument[0];
            bindings = argument[1];
        }
        total += (item.a.length - shared) * COST.extraArgument + (query.a.length - shared) * COST.missingArgument;
        return [total, bindings];
    }

    function nameCost(query, item, reference) {
        if (query === item) return 0;
        if (reference) return COST.otherReference;
        var lowerQuery = query.toLowerCase();
        var lowerItem = item.toLowerCase();
        if (lowerQuery === lowerItem) return COST.caseMismatch;
        if (lowerQuery.length >= 2 && lowerItem.indexOf(lowerQuery) === 0) return COST.prefixName;
        return Infinity;
    }

    function isUnit(type) {
        return type.c === 'Unit' && type.a.length === 0;
    }

    function unifyFunction(query, item, bindings) {
        var result = unify(query.r, item.r, bindings);
        if (result[0] === Infinity) return result;

        // `fn Unit -> t` is how a function of no arguments is written
        var itemParameters = item.p.length === 1 && isUnit(item.p[0]) && query.p.length === 0 ? [] : item.p;
        var queryParameters = query.p.length === 1 && isUnit(query.p[0]) && item.p.length === 0 ? [] : query.p;

        var parameters = assign(queryParameters, itemParameters, result[1]);
        var total = result[0] + parameters[0];
        bindings = parameters[1];

        // Effects and implicits only matter when the query asks for them
        [['e', COST.missingEffect], ['i', COST.missingEffect]].forEach(function (field) {
            query[field[0]].forEach(function (wanted) {
                var best = Infinity;
                item[field[0]].forEach(function (found) {
                    var match = unify(wanted, found, bindings);
                    if (match[0] < best) {
                        best = match[0];
                        bindings = match[1];
                    }
                });
                total += Math.min(best, field[1]);
            });
        });
        return [total, bindings];
    }

    // Match each of the query's parameters with a different parameter of the item, in
    // whichever order costs the least. Searching by type shouldn't need the order memorized.
    function assign(queryParameters, itemParameters, bindings) {
        var best = [Infinity, bindings];
        var used = [];
        // An item missing most of what was asked for isn't a match at all
        var allowedMissing = Math.max(0, Math.floor((queryParameters.length - 1) / 2));

        function go(index, cost, bindings, missing) {
            if (cost >= best[0] || missing > allowedMissing) return;
            if (index === queryParameters.length) {
                var unused = itemParameters.length - used.filter(Boolean).length;
                var total = cost + unused * COST.extraParameter;
                if (total < best[0]) best = [total, bindings];
                return;
            }
            for (var i = 0; i < itemParameters.length; i++) {
                if (used[i]) continue;
                var match = unify(queryParameters[index], itemParameters[i], bindings);
                if (match[0] === Infinity) continue;
                used[i] = true;
                go(index + 1, cost + match[0] + (i === index ? 0 : COST.reordered), match[1], missing);
                used[i] = false;
            }
            // The item may simply not have this parameter
            go(index + 1, cost + COST.missingParameter, bindings, missing + 1);
        }

        go(0, 0, bindings, 0);
        return best;
    }

    // The cost of the item's type as a match for the query's, or Infinity if it isn't one
    function matchType(query, item) {
        var queryResult = isFunction(query) ? query.r : query;
        var itemResult = isFunction(item) ? item.r : item;
        var extra = itemResult.v !== undefined && queryResult.v === undefined && !queryResult.any
            ? COST.unconstrained : 0;

        if (isFunction(query) && !isFunction(item)) {
            // A constant matches a function of no arguments returning its type
            if (query.p.length > 0) return Infinity;
            return unify(query.r, item, {})[0] + COST.notAFunction + extra;
        }
        if (!isFunction(query) && isFunction(item)) {
            // A single type finds what produces it, preferring functions of fewer arguments
            var result = unify(query, item.r, {})[0];
            return result + COST.notAFunction + item.p.length * COST.extraArgument + extra;
        }
        return unify(query, item, {})[0] + extra;
    }

    // ---------------------------------------------------------------- searching

    // Implicits are listed after everything else of a similar quality, since there are
    // hundreds of them and they are rarely what is being looked for.
    function kindPenalty(kind) {
        return kind === 'impl' || kind === 'implicit' ? 1 : 0;
    }

    function lastSegment(path) {
        return path.slice(path.lastIndexOf('.') + 1);
    }

    function prepare(entries, fuzzysort) {
        var arity = {};

        function recordArity(t) {
            if (Array.isArray(t)) {
                if (typeof t[0] === 'string') {
                    var name = t[0].toLowerCase();
                    arity[name] = Math.max(arity[name] || 0, t.length - 1);
                }
                t.forEach(recordArity);
            } else if (typeof t === 'string') {
                if (arity[t.toLowerCase()] === undefined) arity[t.toLowerCase()] = 0;
            } else if (t && typeof t === 'object') {
                t.p.forEach(recordArity);
                t.i.forEach(recordArity);
                t.e.forEach(recordArity);
                recordArity(t.r);
            }
        }

        var prepared = entries.map(function (entry) {
            if (entry.t !== undefined) recordArity(entry.t);
            // `Vec.push` and `Maybe.Some` are how most people would write these
            var qualified = (entry.of || lastSegment(entry.m)) + '.' + entry.n;
            return {
                entry: entry,
                type: entry.t === undefined ? null : fromIndex(entry.t),
                name: fuzzysort ? fuzzysort.prepare(entry.n) : entry.n,
                qualified: fuzzysort ? fuzzysort.prepare(qualified) : qualified,
                signature: fuzzysort ? fuzzysort.prepare(entry.s.replace(/\s+/g, ' ')) : entry.s,
            };
        });
        return { items: prepared, arity: arity };
    }

    function searchByName(index, name, fuzzysort, candidates) {
        var found = fuzzysort.go(name, candidates || index.items, {
            keys: ['name', 'qualified', 'signature'],
            limit: MAX_RESULTS * 2,
            threshold: 0.35,
            scoreFn: function (result) {
                var score = Math.max(result[0].score, result[1].score * 0.95, result[2].score * 0.55);
                return score * (kindPenalty(result.obj.entry.k) ? 0.8 : 1);
            },
        });
        return found.map(function (result) {
            var onName = result[0].score >= result[1].score * 0.95 && result[0].score > 0;
            return {
                item: result.obj,
                score: result.score,
                nameIndexes: onName ? Array.prototype.slice.call(result[0].indexes) : [],
            };
        });
    }

    // The number of edits between two names, counting two swapped letters as one.
    // Fuzzy matching only skips letters, so it misses a typo like `unwarp`.
    function editDistance(a, b) {
        var rows = [];
        for (var i = 0; i <= a.length; i++) {
            rows.push([i]);
            for (var j = 1; j <= b.length; j++) {
                if (i === 0) { rows[0].push(j); continue; }
                var same = a[i - 1] === b[j - 1] ? 0 : 1;
                var best = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + same);
                if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                    best = Math.min(best, rows[i - 2][j - 2] + 1);
                }
                rows[i].push(best);
            }
        }
        return rows[a.length][b.length];
    }

    function searchByTypo(index, name) {
        var wanted = name.toLowerCase();
        var allowed = wanted.length < 4 ? 0 : wanted.length < 8 ? 1 : 2;
        if (allowed === 0) return [];

        var results = [];
        index.items.forEach(function (item) {
            var distance = editDistance(wanted, item.entry.n.toLowerCase());
            if (distance <= allowed) results.push({ item: item, score: 0.5 - distance / 10, nameIndexes: [] });
        });
        results.sort(function (a, b) {
            return b.score - a.score || kindPenalty(a.item.entry.k) - kindPenalty(b.item.entry.k);
        });
        return results;
    }

    function searchByType(index, type) {
        var results = [];
        index.items.forEach(function (item) {
            if (item.type === null) return;
            var cost = matchType(type, item.type);
            if (cost <= COST.limit) results.push({ item: item, cost: cost + kindPenalty(item.entry.k), nameIndexes: [] });
        });
        results.sort(function (a, b) {
            return a.cost - b.cost || a.item.entry.n.length - b.item.entry.n.length ||
                (a.item.entry.n < b.item.entry.n ? -1 : 1);
        });
        return results;
    }

    function search(index, text, fuzzysort) {
        var query = parseQuery(text, index.arity);
        if (query.type === null && query.name === '') return { query: query, results: [] };

        var results;
        if (query.type === null) {
            results = searchByName(index, query.name, fuzzysort);
            if (results.length === 0) results = searchByTypo(index, query.name);
        } else {
            results = searchByType(index, query.type);
            if (query.name !== '') {
                // `name : type` keeps the type's ranking among the names which match
                var named = searchByName(index, query.name, fuzzysort, results.map(function (r) { return r.item; }));
                var indexes = new Map(named.map(function (r) { return [r.item, r.nameIndexes]; }));
                results = results.filter(function (r) { return indexes.has(r.item); });
                results.forEach(function (r) { r.nameIndexes = indexes.get(r.item); });
            }
        }
        return { query: query, results: results.slice(0, MAX_RESULTS) };
    }

    // ---------------------------------------------------------------- page

    var EXAMPLES = [
        ['push', 'by name'],
        ['Vec.sort', 'by module and name'],
        ['Vec a -> Usz', 'by type'],
        ['a -> Maybe a', 'generic types'],
        ['String -> Never', 'effect operations too'],
        ['get : HashMap k v -> _', 'name and type'],
    ];

    var KIND_LABELS = {
        'function': 'fn', 'type': 'type', 'trait': 'trait', 'effect': 'effect', 'implicit': 'implicit',
        'impl': 'impl', 'variant': 'variant', 'method': 'method', 'operation': 'effect op',
    };

    function mount(fuzzysort) {
        var container = document.getElementById('stdlib-search');
        if (!container || !fuzzysort) return;

        var input = container.querySelector('input');
        var panel = container.querySelector('.stdlib-search-panel');
        var base = container.getAttribute('data-base');
        var index = null;
        var loading = null;
        var shown = [];
        var active = -1;

        function load() {
            if (loading === null) {
                loading = fetch(container.getAttribute('data-index'))
                    .then(function (response) {
                        if (!response.ok) throw new Error(response.status);
                        return response.json();
                    })
                    .then(function (entries) { index = prepare(entries, fuzzysort); });
            }
            return loading;
        }

        function element(tag, className, text) {
            var node = document.createElement(tag);
            if (className) node.className = className;
            if (text !== undefined) node.textContent = text;
            return node;
        }

        // `indexes` are the positions in `text` the query matched
        function highlighted(text, indexes, className) {
            var node = element('span', className);
            var marked = new Set(indexes);
            var run = '';
            var runMarked = false;
            function flush() {
                if (run !== '') node.appendChild(runMarked ? element('mark', '', run) : document.createTextNode(run));
                run = '';
            }
            for (var i = 0; i < text.length; i++) {
                if (marked.has(i) !== runMarked) {
                    flush();
                    runMarked = marked.has(i);
                }
                run += text[i];
            }
            flush();
            return node;
        }

        function open() {
            panel.hidden = false;
            input.setAttribute('aria-expanded', 'true');
        }

        function close() {
            panel.hidden = true;
            input.setAttribute('aria-expanded', 'false');
        }

        function setActive(position) {
            if (shown.length === 0) {
                active = -1;
                input.removeAttribute('aria-activedescendant');
                return;
            }
            active = (position + shown.length) % shown.length;
            shown.forEach(function (row, i) {
                row.classList.toggle('active', i === active);
                row.setAttribute('aria-selected', i === active ? 'true' : 'false');
            });
            input.setAttribute('aria-activedescendant', shown[active].id);
            shown[active].scrollIntoView({ block: 'nearest' });
        }

        function note(text) {
            panel.textContent = '';
            panel.appendChild(element('div', 'stdlib-search-note', text));
            shown = [];
            active = -1;
        }

        function renderExamples() {
            panel.textContent = '';
            shown = [];
            active = -1;
            panel.appendChild(element('div', 'stdlib-search-heading', 'Search by name or by type'));
            var list = element('div', 'stdlib-search-examples');
            EXAMPLES.forEach(function (example) {
                var button = element('button', 'stdlib-search-example');
                button.type = 'button';
                button.appendChild(element('code', '', example[0]));
                button.appendChild(element('span', '', example[1]));
                button.addEventListener('click', function () {
                    input.value = example[0];
                    input.focus();
                    update();
                });
                list.appendChild(button);
            });
            panel.appendChild(list);
        }

        function renderResults(found) {
            panel.textContent = '';
            shown = [];

            if (found.results.length === 0) {
                var typed = found.query.type !== null;
                note(typed
                    ? 'No items have a type like ' + showType(found.query.type) + '. Try fewer arguments, or `_` for a type you are unsure of.'
                    : 'Nothing matches “' + found.query.name + '”. To search by type, write one with an arrow: Vec a -> Usz');
                return;
            }

            if (found.query.type !== null) {
                var reading = element('div', 'stdlib-search-heading', 'Items of type ');
                reading.appendChild(element('code', '', showType(found.query.type)));
                panel.appendChild(reading);
            }

            found.results.forEach(function (result, i) {
                var entry = result.item.entry;
                var row = element('a', 'stdlib-search-result');
                row.id = 'stdlib-search-result-' + i;
                row.href = base + entry.u;
                row.setAttribute('role', 'option');

                var title = element('div', 'stdlib-search-title');
                title.appendChild(element('span', 'stdlib-search-kind kind-' + entry.k, KIND_LABELS[entry.k] || entry.k));
                if (entry.of) title.appendChild(element('span', 'stdlib-search-parent', entry.of + '.'));
                title.appendChild(highlighted(entry.n, result.nameIndexes, 'stdlib-search-name'));
                title.appendChild(element('span', 'stdlib-search-module', entry.m));
                row.appendChild(title);

                // A member's signature is that of the whole type, and a definition without a
                // written type has its inferred one spelled out twice. Their type alone is clearer.
                var signature = result.item.type && (entry.of || entry.s[0] === '(')
                    ? entry.n + ': ' + showType(result.item.type)
                    : entry.s.split('\n')[0];
                row.appendChild(element('code', 'stdlib-search-signature', signature));
                if (entry.d) row.appendChild(element('div', 'stdlib-search-doc', entry.d));

                row.addEventListener('mousemove', function () { if (active !== i) setActive(i); });
                row.addEventListener('click', close);
                panel.appendChild(row);
                shown.push(row);
            });

            var footer = element('div', 'stdlib-search-footer');
            [['↑↓', 'to navigate'], ['↵', 'to open'], ['esc', 'to close']].forEach(function (hint) {
                footer.appendChild(element('kbd', '', hint[0]));
                footer.appendChild(document.createTextNode(' ' + hint[1] + ' '));
            });
            panel.appendChild(footer);
            setActive(0);
        }

        function update() {
            open();
            if (input.value.trim() === '') return renderExamples();
            if (index === null) {
                note('Loading the index…');
                load().then(update, function () { note('The search index could not be loaded.'); });
                return;
            }
            renderResults(search(index, input.value, fuzzysort));
        }

        var pending = null;
        input.addEventListener('input', function () {
            clearTimeout(pending);
            pending = setTimeout(update, 60);
        });
        input.addEventListener('focus', function () {
            load().catch(function () {});
            update();
        });
        input.addEventListener('keydown', function (event) {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                if (panel.hidden) update();
                else setActive(active + (event.key === 'ArrowDown' ? 1 : -1));
            } else if (event.key === 'Enter') {
                if (active >= 0 && shown[active]) {
                    event.preventDefault();
                    shown[active].click();
                }
            } else if (event.key === 'Escape') {
                // Some browsers clear a search field on Escape, which would open the panel again
                event.preventDefault();
                clearTimeout(pending);
                if (panel.hidden) input.blur();
                close();
            }
        });

        document.addEventListener('keydown', function (event) {
            var target = event.target;
            var typing = target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
            if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
                event.preventDefault();
                input.focus();
                input.select();
            }
        });
        document.addEventListener('mousedown', function (event) {
            if (!container.contains(event.target)) close();
        });

        // A search can be linked to with `?q=`
        var linked = new URLSearchParams(window.location.search).get('q');
        if (linked) {
            input.value = linked;
            update();
        }
    }

    return {
        parseType: parseType,
        parseQuery: parseQuery,
        showType: showType,
        fromIndex: fromIndex,
        matchType: matchType,
        prepare: prepare,
        search: search,
        mount: mount,
    };
});
