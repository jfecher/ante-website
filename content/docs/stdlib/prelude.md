+++
title = "Std.Prelude"
categories = ["docs"]
weight = 25
+++

The prelude is imported automatically into every Ante file

[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an)

---

# Types

---

## Maybe {#Maybe}

```ante
type Maybe t =
    | None
    | Some t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L77)

---

## Range {#Range}

```ante
type Range t =
    start: t
    end: t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L82)

---

## IO {#IO}

```ante
effect IO = Fs, Net, Print, Panic
```

A convenience alias for the set of all effects `main` may use.
This may expand over time.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L123)

---

## Result {#Result}

```ante
type Result t e =
    | Ok t
    | Error e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L131)

---

## , {#-2C}

```ante
type , a b =
    first: a
    second: b
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L136)

---

## Seq {#Seq}

Defined in [`Std.Collections.Seq`](../seq/)

```ante
type Seq t (mode = Local) =
    len: U32
    claim_start: U32
    data: Ptr (Data mode t)
```

A persistent, contiguous, and growable sequence of elements.
Performance is meant to be comparable to a mutable Vec.

Common operations:
- push: O(1) amortized but can be O(N) with worst-case sharing patterns.
- pop: O(1)
- get: O(1)
- clone: O(1)

Internally, each Seq holds its length as well as a Data object shared by potentially
many Seq objects. Each Data object holds the furthest length it has been pushed to,
its capacity, its reference count, and the inline array of elements. 

Many Seqs can share the same data even after the data is pushed to. When pushing an element,
we can push without forking if:
- The underlying array has capacity for more elements and
- The inner reference count is 1 or
- The index we're pushing to is greater than the largest index previously written to the shared data

The last point is the basis for the Seq data type. As long as each Seq stores its length
individually and does not read past that point, we can safely push past it without reallocating.

If there is not enough capacity in the Seq or the index written to has been written to before
and our reference count is not one, we will need to reallocate (if rc is 1) or fork to a new
array (if rc > 1). When this happens, the reference count becomes one again.

When forking the array, we memcpy each element and store a reference to the previous Seq before the fork,
keeping track of the length at the fork point. The fork also takes over the Seq's reference to the parent,
keeping its data alive. This removes the need to Clone each element.
Note that when a fork happens, elements are still stored inline, just as a bitwise copy. Links to parent
Seqs are only ever followed on Drop.

We can exploit the above to force push to re-allocate on each push, making it O(N) due to copying.
Since the rc becomes one after each copy, its not enough to reuse a Seq and one clone, we must clone
at every step and push to both the original and the clone to overwrite the same element in both Seqs
at every step, e.g:
```ante
var seq = empty ()
while true do
    other = clone seq // clone seq forcing both this and seq to be shared
    seq = seq.push 0  // push
    other.push 1      // then immediately overwrite the element, forcing a fork

// Or similarly:
seq = empty ()
seq_view := clone seq
seq_user := seq.push 0
while true do
    seq_clone = clone seq_view  // clone seq forcing both this and seq to be shared
    seq_clone.push 1            // then immediately overwrite the element, forcing a fork
```
This scenario should be rare but if optimal sharing is required here, a linked-list
can be used instead. A more common usage would be for each clone to be a snapshot of the sequence
at a point in time, or for the clone to be reused - in either of these scenarios, the original
sequence would still be O(1) amortized when pushed to.

Note that Seq is not thread-safe

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L64)

---

## Vec {#Vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
type Vec t =
    data: Ptr t
    len: Usz
    cap: Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L6)

---

## String {#String}

Defined in [`Std.String`](../string/)

```ante
type String =
    characters: Ptr Char
    header: Ptr Header
    len: U32
```

A container for working with text.

String is a persistent data type that is thread-safe with fast appends and substrings.
Internally, it is an ArcSeq specialized to Char elements (with all the Drop machinary removed).

Strings generally own or share their data, but can also refer to read-only memory (string literals).
Mutating a string stored in read-only memory will allocate.

Common operations:
- clone: O(1)
- substr: O(1), sharing the original string's characters
- `l ++ r`: amortized O(len r) when repeatedly appending to the same l
- chars: O(n), stream the characters in the string
- lines: O(n), stream a substring of each line in the original string, excluding the newline character itself.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L30)

---

# Traits

---

## Append {#Append}

```ante
trait Append a =
    ++: fn a a -> a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L150)

---

## Extract {#Extract}

```ante
trait Extract collection index elem (e: effect) =
    .[]: fn collection index -> elem can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L161)

---

## Copy {#Copy}

```ante
trait Copy t =
    .*: fn (ref t) -> t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L181)

---

## Clone {#Clone}

```ante
trait Clone t =
    clone: fn (ref t) -> t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L188)

---

## Drop {#Drop}

```ante
trait Drop t (e: effect) =
    drop: fn t -> Unit can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L192)

---

## Insert {#Insert}

```ante
trait Insert collection index elem (e: effect) =
    .[]:=: fn collection index elem -> Unit can e
```

Insert an element into a collection.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L335)

---

## Cast {#Cast}

Defined in [`Std.Cast`](../cast/)

```ante
trait Cast a b (e: effect) =
    cast: fn a -> b can e
```

A type conversion from a to b

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L6)

---

## TryCast {#TryCast}

Defined in [`Std.Cast`](../cast/)

```ante
trait TryCast a b (e: effect) =
    try_cast: fn a -> b can Fail, e
```

Represents a failable type cast from a to b

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L335)

---

## Hash {#Hash}

Defined in [`Std.Hash`](../hash/)

```ante
trait Hash t =
    hash: fn (ref t) -> U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L6)

---

## Add {#Add}

Defined in [`Std.Num`](../num/)

```ante
trait Add n =
    +: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L3)

---

## Sub {#Sub}

Defined in [`Std.Num`](../num/)

```ante
trait Sub n =
    -: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L30)

---

## Mul {#Mul}

Defined in [`Std.Num`](../num/)

```ante
trait Mul n =
    *: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L57)

---

## Div {#Div}

Defined in [`Std.Num`](../num/)

```ante
trait Div n =
    /: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L84)

---

## Mod {#Mod}

Defined in [`Std.Num`](../num/)

```ante
trait Mod n =
    %: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L111)

---

## Eq {#Eq}

Defined in [`Std.Num`](../num/)

```ante
trait Eq t (e: effect) =
    ==: fn (ref t) (ref t) -> Bool can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L140)

---

## Not {#Not}

Defined in [`Std.Num`](../num/)

```ante
trait Not t =
    not: fn t -> t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L197)

---

## Cmp {#Cmp}

Defined in [`Std.Num`](../num/)

```ante
trait Cmp a =
    <: fn (ref a) (ref a) -> Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L209)

---

## Num {#Num}

Defined in [`Std.Num`](../num/)

```ante
trait Num a (ai = _) (si = _) (mi = _) (di = _) (ei = _) (ci = _) =
    add: Add a ai
    sub: Sub a si
    mul: Mul a mi
    div: Div a di
    eq: Eq a pure ei
    cmp: Cmp a ci
    zero: a
    one: a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L268)

---

## Wrapping {#Wrapping}

Defined in [`Std.Num`](../num/)

```ante
trait Wrapping n =
    wrapping_add: fn n n -> n
    wrapping_sub: fn n n -> n
    wrapping_mul: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L411)

---

## Display {#Display}

Defined in [`Std.Print`](../print/)

```ante
trait Display t (e: effect) =
    print: fn (ref t) -> Unit can Print, e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L54)

---

## Stream {#Stream}

Defined in [`Std.Stream`](../stream/)

```ante
trait Stream t a (e: effect) =
    stream: fn t -> Unit can Emit a, e
```

Stream the contents of `t`, emitting each element via the `Emit a` effect

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L18)

---

# Effects

---

## Fs {#Fs}

```ante
effect Fs =
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L112)

---

## Net {#Net}

```ante
effect Net =
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L118)

---

## Mutate {#Mutate}

```ante
effect Mutate 'p =
```

Mutating a place `'p`, which invalidates any reference to an unstable place within it like `'p!`.
This is performed by assigning through a `mut 'p` reference and cannot be handled.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L128)

---

## Panic {#Panic}

```ante
effect Panic =
    panic: fn String -> Never
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L343)

---

## Fail {#Fail}

Defined in [`Std.Fail`](../fail/)

```ante
effect Fail =
    fail: fn Unit -> Never
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L3)

---

## Print {#Print}

Defined in [`Std.Print`](../print/)

```ante
effect Print =
    write: fn (ref String) -> Unit
    write_char: fn Char -> Unit
    write_u64: fn U64 -> Unit
    write_i64: fn I64 -> Unit
    write_f64: fn F64 -> Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L4)

---

## Emit {#Emit}

Defined in [`Std.Stream`](../stream/)

```ante
effect Emit a =
    once emit: fn a -> Unit
```

Emit a single item of type `a`. Another name for this is `Yield`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L5)

---

## Loop {#Loop}

Defined in [`Std.Stream`](../stream/)

```ante
effect Loop =
    break: fn Unit -> Never
    continue: fn Unit -> Never
```

Common control-flow effects for looping
- break: ends the loop early
- continue: ends the current iteration of the loop early

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L12)

---

# Functions

---

## .. {#..}

```ante
.. (start: t) (end: t): Range t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L88)

---

## iff {#iff}

```ante
iff (condition: Bool) (then_: once fn Unit [env] -> a) {_: Drop env e}: Maybe a can e
```

If `condition` is true, returns `Some (then_ ())`,
otherwise returns `None`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L93)

---

## unwrap {#unwrap}

```ante
unwrap (m: Maybe t): t can Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L97)

---

## unwrap_or_else {#unwrap_or_else}

```ante
unwrap_or_else (m: Maybe t) (f: once fn Unit [env] -> t) {_: Drop env e}: t can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L103)

---

## first {#first}

```ante
(first: fn (_, b) {Drop b e} -> _ can e) ((,: fn _ b -> _, b is pure) (a: _) (_: b)) {(_: Drop b e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L139)

---

## second {#second}

```ante
(second: fn (a, _) {Drop a e} -> _ can e) ((,: fn a _ -> a, _ is pure) (_: a) (b: _)) {(_: Drop a e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L141)

---

## third {#third}

```ante
(third: fn (a, (b, _)) {Drop a e} {Drop b e} -> _ can e) ((,: fn a (b, _) -> a, (b, _) is pure) (_: a)  ((,: fn b _ -> b, _ is pure) (_: b) (c: _))) {(_: Drop a e)} {(_: Drop b e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L143)

---

## fourth {#fourth}

```ante
(fourth: fn (a, (b, (c, _))) {Drop a e} {Drop b e} {Drop c e} -> _ can e) ((,: fn a (b, (c, _)) -> a, (b, (c, _)) is pure) (_: a)  ((,: fn b (c, _) -> b, (c, _) is pure) (_: b)  ((,: fn c _ -> c, _ is pure) (_: c) (d: _)))) {(_: Drop a e)} {(_: Drop b e)} {(_: Drop c e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L145)

---

## fifth {#fifth}

```ante
(fifth: fn (a, (b, (c, (d, _)))) {Drop a eff} {Drop b eff} {Drop c eff} {Drop d eff} -> _ can eff) ((,: fn a (b, (c, (d, _))) -> a, (b, (c, (d, _))) is pure) (_: a)  ((,: fn b (c, (d, _)) -> b, (c, (d, _)) is pure) (_: b)  ((,: fn c (d, _) -> c, (d, _) is pure) (_: c)  ((,: fn d _ -> d, _ is pure) (_: d) (e: _))))) {(_: Drop a eff)} {(_: Drop b eff)} {(_: Drop c eff)} {(_: Drop d eff)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L147)

---

## ; {#-3B}

```ante
(;: fn a b {Drop a e} -> b can e) (_: a) (second: b) {(_: Drop a e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L154)

---

## |> {#-7C-3E}

```ante
(|>: fn _ (once fn _ [_] -> _ can _) -> _ can _) (x: _) (f: once fn _ [_] -> _ can _)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L156)

---

## <| {#-3C-7C}

```ante
(<|: fn (once fn _ [_] -> _ can _) _ -> _ can _) (f: once fn _ [_] -> _ can _) (x: _)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L158)

---

## deref {#deref}

```ante
deref (x: ref t): t
```

Dereference without a Copy constraint. This is unsafe to use directly

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L177)

---

## copy {#copy}

```ante
(copy: fn (ref _) {Copy _} -> _ is pure) (p1: ref _) {(p2: Copy _)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L185)

---

## abort_on_panic {#abort_on_panic}

```ante
abort_on_panic (f: a can Panic, e): a can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L347)

---

## ignore {#ignore}

```ante
ignore (_x: a) {_: Drop a e}: Unit can e
```

Explicitly ignore the argument.
This is the same as calling `drop` on it but communicates intent better.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L358)

---

## assert {#assert}

```ante
assert (cond: Bool): Unit can Panic
```

Panics if `cond` is false

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L369)

---

## assert_eq {#assert_eq}

```ante
assert_eq (a: ref t) (b: ref t) {_: Display t e1} {_: Eq t e2}: Unit can Panic, e1, e2
```

Panics if `a != b`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L375)

---

## assert_ne {#assert_ne}

```ante
assert_ne (a: ref t) (b: ref t) {_: Display t e1} {_: Eq t e2}: Unit can Panic, e1, e2
```

Panics if `a == b`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L381)

---

## display {#display}

```ante
display (x: ref t) {_: Display t e}: String can e
```

Format the argument into a String

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L387)

---

## array_len {#array_len}

Defined in [`Std.Array`](../array/)

```ante
array_len (_array: ref Array n t): Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L5)

---

## try {#try}

Defined in [`Std.Fail`](../fail/)

```ante
try (f: a can Fail, e): Maybe a can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L7)

---

## on_fail {#on_fail}

Defined in [`Std.Fail`](../fail/)

```ante
on_fail (f: a can Fail, e) (default: once fn Unit [env] -> a can e) {_: Drop env e}: a can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L12)

---

## fail_if {#fail_if}

Defined in [`Std.Fail`](../fail/)

```ante
fail_if (cond: Bool): Unit can Fail
```

Fails if `cond` is true

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L18)

---

## panic_on_fail {#panic_on_fail}

Defined in [`Std.Fail`](../fail/)

```ante
panic_on_fail (f: a can Fail, e): a can Panic, e
```

Asserts the operation cannot fail.
Panics at runtime if it does.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L24)

---

## abort_on_fail {#abort_on_fail}

Defined in [`Std.Fail`](../fail/)

```ante
abort_on_fail (f: a can Fail, e): a can e
```

Similar to panic_on_fail but aborts the entire process instead of panicking.
Generally this should be avoided when possible unless you can guarantee a
panic will not occur and cannot have the Panic effect in a function.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L31)

---

## or_panic {#or_panic}

Defined in [`Std.Fail`](../fail/)

```ante
or_panic (f: a can Fail, e) (message: String): a can Panic, e
```

Panics on failure with the given error message

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L38)

---

## %% {#-25-25}

Defined in [`Std.Num`](../num/)

```ante
%% (a: t) (b: t) {_: Mod t} {_: Eq t e} {_: Cast U8 t e} {_: Copy t}: Bool can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L136)

---

## != {#-21-3D}

Defined in [`Std.Num`](../num/)

```ante
(!=: fn (ref 'l t) (ref 'r t) {Eq t e} -> Bool can e) (l: ref 'l t) (r: ref 'r t) {(_: Eq t e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L194)

---

## > {#-3E}

Defined in [`Std.Num`](../num/)

```ante
(>: fn (ref 'a t) (ref 'b t) {Cmp t} -> Bool is pure) (a: ref 'a t) (b: ref 'b t) {(cmp: Cmp t)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L214)

---

## <= {#-3C-3D}

Defined in [`Std.Num`](../num/)

```ante
(<=: fn (ref 'a t) (ref 'b t) {Cmp t} -> Bool is pure) (a: ref 'a t) (b: ref 'b t) {(cmp: Cmp t)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L216)

---

## >= {#-3E-3D}

Defined in [`Std.Num`](../num/)

```ante
(>=: fn (ref 'a t) (ref 'b t) {Cmp t} -> Bool is pure) (a: ref 'a t) (b: ref 'b t) {(cmp: Cmp t)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L218)

---

## max {#max}

Defined in [`Std.Num`](../num/)

```ante
max (l: ref 'a t) (r: ref 'a t) {cmp: Cmp t}: ref 'a t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L263)

---

## min {#min}

Defined in [`Std.Num`](../num/)

```ante
min (l: ref 'a t) (r: ref 'a t) {cmp: Cmp t}: ref 'a t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L265)

---

## print_to_sink {#print_to_sink}

Defined in [`Std.Print`](../print/)

```ante
print_to_sink (sink: fn (Ptr Char) Usz [env] -> Unit can Fs) {_: Drop env e} (f: a can Print, e): a can Fs, e
```

Forwards each printed string to the given function expecting a string pointer
and the length in bytes of that string pointer.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L18)

---

## print_to_stdout {#print_to_stdout}

Defined in [`Std.Print`](../print/)

```ante
print_to_stdout (f: a can Print, e): a can Fs, e
```

Handles `Print` by piping to stdout

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L29)

---

## print_to_stderr {#print_to_stderr}

Defined in [`Std.Print`](../print/)

```ante
print_to_stderr (f: a can Print, e): a can Fs, e
```

Handles `Print` by piping to stderr

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L34)

---

## dbg {#dbg}

Defined in [`Std.Print`](../print/)

```ante
dbg (x: ref t) {_: Display t e}: Unit can e
```

Display the given parameter to stderr without using any effects.

This function is intended for debugging purposes. Because it
appears pure to the compiler, there is no guarantee it won't be
optimized out of the program.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L43)

---

## println {#println}

Defined in [`Std.Print`](../print/)

```ante
(println: fn (ref 'x t) {Display t e} -> Unit can Print, e) (x: ref 'x t) {(_: Display t e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L58)

---

## iter {#iter}

Defined in [`Std.Stream`](../stream/)

```ante
iter (stream: s) {_: Stream s a e} (f: fn a [env] -> Unit can e2) {_: Drop env e2}: Unit can e, e2
```

Consumes the given stream, applying `f` to each element

E.g. `iter (iota 5) print` will print `01234`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L56)

---

## for {#for}

Defined in [`Std.Stream`](../stream/)

```ante
for (stream: s) {_: Stream s a e} (f: fn a [env] -> Unit can Loop, e) {_: Drop env e}: Unit can e
```

Consumes the given stream, applying `f` to each element, with
an additional Loop handler installed to allow breaking/continuing
within the overall loop.

E.g. The following will print 012
```ante
for i in iota 5 do
    if i > 2 then break
    print i
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L73)

---

## while {#while}

Defined in [`Std.Stream`](../stream/)

```ante
while (condition: fn Unit [c] -> Bool can e) {_: Drop c e} (body: fn Unit [b] -> Unit can Loop, e) {_: Drop b e}: Unit can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L85)

---

## map {#map}

Defined in [`Std.Stream`](../stream/)

```ante
(map: fn s {Stream s a e} (fn a [env] -> b can e2) {Drop env e2} -> (once fn Unit [s, ((Stream s a e), ((fn a [env] -> b can e2), (Drop env e2)))] -> Unit can e, e2, Emit b) is pure) (stream: s) {(_: Stream s a e)} (f: fn a [env] -> b can e2) {(_: Drop env e2)}
```

Applies `f` to each element from the stream, re-emitting each result.

Given `a1, a2, .., aN`, emit `f a1, f a2, .., f aN`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L96)

---

## filter {#filter}

Defined in [`Std.Stream`](../stream/)

```ante
(filter: fn s {Stream s a e} {Drop a d} (fn (ref 'a a) [env] -> Bool can _) {Drop env d} -> (once fn Unit [s, ((Stream s a e), ((Drop a d), ((fn (ref 'a a) [env] -> Bool can _), (Drop env d))))] -> Unit can e, Emit a, d, _) is pure) (stream: s) {(_: Stream s a e)} {(_: Drop a d)} (f: fn (ref 'a a) [env] -> Bool can _) {(_: Drop env d)}
```

Re-emits only the elements from the original stream for which `f elem` is true

E.g. `filter (iota 5) (_ > 2)` will emit `3` and `4`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L106)

---

## foldl {#foldl}

Defined in [`Std.Stream`](../stream/)

```ante
foldl (stream: s) {_: Stream s b e} (initial: a) (f: fn a b [env] -> a can e) {_: Drop env e}: a can e
```

Given `a1, a2, .., aN` and an initial value `initial`, return `f (.. (f (f initial a1) a2) ..) aN`

Unlike `foldr`, `foldl` is tail-resumptive and thus more efficient. If `f` is commutative, prefer
`foldl` over `foldr`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L139)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## copy_range {#copy_range}

```ante
impl copy_range {_: Copy t}: Copy (Range t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L85)

---

## extract_ptr_usz {#extract_ptr_usz}

```ante
impl extract_ptr_usz: Extract (ref 'p Ptr t) Usz (ref 'p! t) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L165)

---

## extract_string {#extract_string}

```ante
impl extract_string: Extract (ref 's String) Usz (ref 's! Char) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L169)

---

## copy_i8 {#copy_i8}

```ante
impl copy_i8: Copy I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L196)

---

## copy_i16 {#copy_i16}

```ante
impl copy_i16: Copy I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L198)

---

## copy_i32 {#copy_i32}

```ante
impl copy_i32: Copy I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L200)

---

## copy_i64 {#copy_i64}

```ante
impl copy_i64: Copy I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L202)

---

## copy_isz {#copy_isz}

```ante
impl copy_isz: Copy Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L204)

---

## copy_u8 {#copy_u8}

```ante
impl copy_u8: Copy U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L206)

---

## copy_u16 {#copy_u16}

```ante
impl copy_u16: Copy U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L208)

---

## copy_u32 {#copy_u32}

```ante
impl copy_u32: Copy U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L210)

---

## copy_u64 {#copy_u64}

```ante
impl copy_u64: Copy U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L212)

---

## copy_usz {#copy_usz}

```ante
impl copy_usz: Copy Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L214)

---

## copy_f32 {#copy_f32}

```ante
impl copy_f32: Copy F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L217)

---

## copy_f64 {#copy_f64}

```ante
impl copy_f64: Copy F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L219)

---

## copy_unit {#copy_unit}

```ante
impl copy_unit: Copy Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L222)

---

## copy_bool {#copy_bool}

```ante
impl copy_bool: Copy Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L224)

---

## copy_char {#copy_char}

```ante
impl copy_char: Copy Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L226)

---

## copy_ptr {#copy_ptr}

```ante
impl copy_ptr: Copy (Ptr t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L229)

---

## copy_ref {#copy_ref}

```ante
impl copy_ref: Copy (ref t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L231)

---

## copy_pair {#copy_pair}

```ante
impl copy_pair {_: Copy a} {_: Copy b}: Copy (a, b)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L234)

---

## copy_maybe {#copy_maybe}

```ante
impl copy_maybe {_: Copy a}: Copy (Maybe a)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L238)

---

## clone_i8 {#clone_i8}

```ante
impl clone_i8: Clone I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L244)

---

## clone_i16 {#clone_i16}

```ante
impl clone_i16: Clone I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L246)

---

## clone_i32 {#clone_i32}

```ante
impl clone_i32: Clone I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L248)

---

## clone_i64 {#clone_i64}

```ante
impl clone_i64: Clone I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L250)

---

## clone_isz {#clone_isz}

```ante
impl clone_isz: Clone Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L252)

---

## clone_u8 {#clone_u8}

```ante
impl clone_u8: Clone U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L254)

---

## clone_u16 {#clone_u16}

```ante
impl clone_u16: Clone U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L256)

---

## clone_u32 {#clone_u32}

```ante
impl clone_u32: Clone U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L258)

---

## clone_u64 {#clone_u64}

```ante
impl clone_u64: Clone U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L260)

---

## clone_usz {#clone_usz}

```ante
impl clone_usz: Clone Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L262)

---

## clone_f32 {#clone_f32}

```ante
impl clone_f32: Clone F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L264)

---

## clone_f64 {#clone_f64}

```ante
impl clone_f64: Clone F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L266)

---

## clone_unit {#clone_unit}

```ante
impl clone_unit: Clone Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L268)

---

## clone_bool {#clone_bool}

```ante
impl clone_bool: Clone Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L270)

---

## clone_char {#clone_char}

```ante
impl clone_char: Clone Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L272)

---

## clone_ptr {#clone_ptr}

```ante
impl clone_ptr: Clone (Ptr t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L274)

---

## clone_ref {#clone_ref}

```ante
impl clone_ref: Clone (ref t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L276)

---

## clone_pair {#clone_pair}

```ante
impl clone_pair {_: Clone a} {_: Clone b}: Clone (a, b)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L279)

---

## clone_maybe {#clone_maybe}

```ante
impl clone_maybe {_: Clone a}: Clone (Maybe a)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L283)

---

## drop_i8 {#drop_i8}

```ante
impl drop_i8: Drop I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L289)

---

## drop_i16 {#drop_i16}

```ante
impl drop_i16: Drop I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L291)

---

## drop_i32 {#drop_i32}

```ante
impl drop_i32: Drop I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L293)

---

## drop_i64 {#drop_i64}

```ante
impl drop_i64: Drop I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L295)

---

## drop_isz {#drop_isz}

```ante
impl drop_isz: Drop Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L297)

---

## drop_u8 {#drop_u8}

```ante
impl drop_u8: Drop U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L299)

---

## drop_u16 {#drop_u16}

```ante
impl drop_u16: Drop U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L301)

---

## drop_u32 {#drop_u32}

```ante
impl drop_u32: Drop U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L303)

---

## drop_u64 {#drop_u64}

```ante
impl drop_u64: Drop U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L305)

---

## drop_usz {#drop_usz}

```ante
impl drop_usz: Drop Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L307)

---

## drop_f32 {#drop_f32}

```ante
impl drop_f32: Drop F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L309)

---

## drop_f64 {#drop_f64}

```ante
impl drop_f64: Drop F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L311)

---

## drop_unit {#drop_unit}

```ante
impl drop_unit: Drop Unit pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L313)

---

## drop_bool {#drop_bool}

```ante
impl drop_bool: Drop Bool pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L315)

---

## drop_char {#drop_char}

```ante
impl drop_char: Drop Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L317)

---

## drop_ptr {#drop_ptr}

```ante
impl drop_ptr: Drop (Ptr t) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L319)

---

## drop_pair {#drop_pair}

```ante
impl drop_pair {_: Drop a e} {_: Drop b e}: Drop (a, b) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L322)

---

## drop_maybe {#drop_maybe}

```ante
impl drop_maybe {_: Drop t e}: Drop (Maybe t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L326)

---

## drop_result {#drop_result}

```ante
impl drop_result {_: Drop t e} {_: Drop error e}: Drop (Result t error) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L330)

---

## insert_ptr_usz {#insert_ptr_usz}

```ante
impl insert_ptr_usz: Insert (mut 'p Ptr t) Usz t (Mutate 'p!)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L339)

---

## extract_array {#extract_array}

Defined in [`Std.Array`](../array/)

```ante
impl extract_array: Extract (ref 'a Array n t) Usz (ref 'a t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L49)

---

## insert_array {#insert_array}

Defined in [`Std.Array`](../array/)

```ante
impl insert_array: Insert (mut 'a Array n t) Usz t Panic & Mutate 'a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L53)

---

## copy_array {#copy_array}

Defined in [`Std.Array`](../array/)

```ante
impl copy_array {_: Copy t}: Copy (Array n t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L57)

---

## drop_array {#drop_array}

Defined in [`Std.Array`](../array/)

```ante
impl drop_array {_: Drop t e}: Drop (Array n t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L61)

---

## cmp_array {#cmp_array}

Defined in [`Std.Array`](../array/)

```ante
impl cmp_array {_: Cmp t}: Cmp (Array n t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L67)

---

## print_array {#print_array}

Defined in [`Std.Array`](../array/)

```ante
impl print_array {_: Display t e}: Display (Array n t) Panic & e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L77)

---

## cast_same {#cast_same}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_same: Cast a a pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L10)

---

## cast_ptr_usz {#cast_ptr_usz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_ptr_usz: Cast (Ptr a) Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L14)

---

## cast_usz_ptr {#cast_usz_ptr}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_ptr: Cast Usz (Ptr a) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L18)

---

## cast_u8_u16 {#cast_u8_u16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_u16: Cast U8 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L24)

---

## cast_u8_u32 {#cast_u8_u32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_u32: Cast U8 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L26)

---

## cast_u8_u64 {#cast_u8_u64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_u64: Cast U8 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L28)

---

## cast_u8_usz {#cast_u8_usz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_usz: Cast U8 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L30)

---

## cast_u16_u8 {#cast_u16_u8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_u8: Cast U16 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L33)

---

## cast_u16_u32 {#cast_u16_u32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_u32: Cast U16 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L35)

---

## cast_u16_u64 {#cast_u16_u64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_u64: Cast U16 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L37)

---

## cast_u16_usz {#cast_u16_usz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_usz: Cast U16 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L39)

---

## cast_u32_u8 {#cast_u32_u8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_u8: Cast U32 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L42)

---

## cast_u32_u16 {#cast_u32_u16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_u16: Cast U32 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L44)

---

## cast_u32_u64 {#cast_u32_u64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_u64: Cast U32 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L46)

---

## cast_u32_usz {#cast_u32_usz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_usz: Cast U32 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L48)

---

## cast_u64_u8 {#cast_u64_u8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_u8: Cast U64 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L51)

---

## cast_u64_u16 {#cast_u64_u16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_u16: Cast U64 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L53)

---

## cast_u64_u32 {#cast_u64_u32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_u32: Cast U64 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L55)

---

## cast_u64_usz {#cast_u64_usz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_usz: Cast U64 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L57)

---

## cast_usz_u8 {#cast_usz_u8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_u8: Cast Usz U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L60)

---

## cast_usz_u16 {#cast_usz_u16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_u16: Cast Usz U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L62)

---

## cast_usz_u32 {#cast_usz_u32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_u32: Cast Usz U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L64)

---

## cast_usz_u64 {#cast_usz_u64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_u64: Cast Usz U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L66)

---

## cast_u8_i32 {#cast_u8_i32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_i32: Cast U8 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L69)

---

## cast_i8_i16 {#cast_i8_i16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_i16: Cast I8 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L73)

---

## cast_i8_i32 {#cast_i8_i32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_i32: Cast I8 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L75)

---

## cast_i8_i64 {#cast_i8_i64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_i64: Cast I8 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L77)

---

## cast_i8_isz {#cast_i8_isz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_isz: Cast I8 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L79)

---

## cast_i16_i8 {#cast_i16_i8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_i8: Cast I16 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L82)

---

## cast_i16_i32 {#cast_i16_i32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_i32: Cast I16 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L84)

---

## cast_i16_i64 {#cast_i16_i64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_i64: Cast I16 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L86)

---

## cast_i16_isz {#cast_i16_isz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_isz: Cast I16 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L88)

---

## cast_i32_i8 {#cast_i32_i8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_i8: Cast I32 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L91)

---

## cast_i32_i16 {#cast_i32_i16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_i16: Cast I32 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L93)

---

## cast_i32_i64 {#cast_i32_i64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_i64: Cast I32 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L95)

---

## cast_i32_isz {#cast_i32_isz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_isz: Cast I32 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L97)

---

## cast_i64_i8 {#cast_i64_i8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_i8: Cast I64 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L100)

---

## cast_i64_i16 {#cast_i64_i16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_i16: Cast I64 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L102)

---

## cast_i64_i32 {#cast_i64_i32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_i32: Cast I64 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L104)

---

## cast_i64_isz {#cast_i64_isz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_isz: Cast I64 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L106)

---

## cast_isz_i8 {#cast_isz_i8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_i8: Cast Isz I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L109)

---

## cast_isz_i16 {#cast_isz_i16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_i16: Cast Isz I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L111)

---

## cast_isz_i32 {#cast_isz_i32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_i32: Cast Isz I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L113)

---

## cast_isz_i64 {#cast_isz_i64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_i64: Cast Isz I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L115)

---

## cast_i8_f32 {#cast_i8_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_f32: Cast I8 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L119)

---

## cast_i16_f32 {#cast_i16_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_f32: Cast I16 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L121)

---

## cast_i32_f32 {#cast_i32_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_f32: Cast I32 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L123)

---

## cast_i64_f32 {#cast_i64_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_f32: Cast I64 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L125)

---

## cast_isz_f32 {#cast_isz_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_f32: Cast Isz F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L127)

---

## cast_i8_f64 {#cast_i8_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_f64: Cast I8 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L129)

---

## cast_i16_f64 {#cast_i16_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_f64: Cast I16 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L131)

---

## cast_i32_f64 {#cast_i32_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_f64: Cast I32 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L133)

---

## cast_i64_f64 {#cast_i64_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_f64: Cast I64 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L135)

---

## cast_isz_f64 {#cast_isz_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_f64: Cast Isz F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L137)

---

## cast_u8_f32 {#cast_u8_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_f32: Cast U8 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L140)

---

## cast_u16_f32 {#cast_u16_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_f32: Cast U16 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L142)

---

## cast_u32_f32 {#cast_u32_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_f32: Cast U32 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L144)

---

## cast_u64_f32 {#cast_u64_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_f32: Cast U64 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L146)

---

## cast_usz_f32 {#cast_usz_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_f32: Cast Usz F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L148)

---

## cast_u8_f64 {#cast_u8_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_f64: Cast U8 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L150)

---

## cast_u16_f64 {#cast_u16_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_f64: Cast U16 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L152)

---

## cast_u32_f64 {#cast_u32_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_f64: Cast U32 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L154)

---

## cast_u64_f64 {#cast_u64_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_f64: Cast U64 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L156)

---

## cast_usz_f64 {#cast_usz_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_f64: Cast Usz F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L158)

---

## cast_f32_i8 {#cast_f32_i8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_i8: Cast F32 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L161)

---

## cast_f32_i16 {#cast_f32_i16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_i16: Cast F32 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L163)

---

## cast_f32_i32 {#cast_f32_i32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_i32: Cast F32 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L165)

---

## cast_f32_i64 {#cast_f32_i64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_i64: Cast F32 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L167)

---

## cast_f32_isz {#cast_f32_isz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_isz: Cast F32 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L169)

---

## cast_f64_i8 {#cast_f64_i8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_i8: Cast F64 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L171)

---

## cast_f64_i16 {#cast_f64_i16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_i16: Cast F64 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L173)

---

## cast_f64_i32 {#cast_f64_i32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_i32: Cast F64 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L175)

---

## cast_f64_i64 {#cast_f64_i64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_i64: Cast F64 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L177)

---

## cast_f64_isz {#cast_f64_isz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_isz: Cast F64 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L179)

---

## cast_f32_u8 {#cast_f32_u8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_u8: Cast F32 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L182)

---

## cast_f32_u16 {#cast_f32_u16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_u16: Cast F32 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L184)

---

## cast_f32_u32 {#cast_f32_u32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_u32: Cast F32 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L186)

---

## cast_f32_u64 {#cast_f32_u64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_u64: Cast F32 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L188)

---

## cast_f32_usz {#cast_f32_usz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_usz: Cast F32 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L190)

---

## cast_f64_u8 {#cast_f64_u8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_u8: Cast F64 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L192)

---

## cast_f64_u16 {#cast_f64_u16}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_u16: Cast F64 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L194)

---

## cast_f64_u32 {#cast_f64_u32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_u32: Cast F64 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L196)

---

## cast_f64_u64 {#cast_f64_u64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_u64: Cast F64 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L198)

---

## cast_f64_usz {#cast_f64_usz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_usz: Cast F64 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L200)

---

## cast_f64_f32 {#cast_f64_f32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_f32: Cast F64 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L203)

---

## cast_f32_f64 {#cast_f32_f64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_f64: Cast F32 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L205)

---

## cast_i8_char {#cast_i8_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_char: Cast I8 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L209)

---

## cast_i16_char {#cast_i16_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_char: Cast I16 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L211)

---

## cast_i32_char {#cast_i32_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_char: Cast I32 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L213)

---

## cast_i64_char {#cast_i64_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_char: Cast I64 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L215)

---

## cast_isz_char {#cast_isz_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_char: Cast Isz Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L217)

---

## cast_u8_char {#cast_u8_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_char: Cast U8 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L220)

---

## cast_u16_char {#cast_u16_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_char: Cast U16 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L222)

---

## cast_u32_char {#cast_u32_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_char: Cast U32 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L224)

---

## cast_u64_char {#cast_u64_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_char: Cast U64 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L226)

---

## cast_usz_char {#cast_usz_char}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_char: Cast Usz Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L228)

---

## cast_i32_usz {#cast_i32_usz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_usz: Cast I32 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L232)

---

## cast_usz_i64 {#cast_usz_i64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_i64: Cast Usz I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L238)

---

## cast_i64_usz {#cast_i64_usz}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_usz: Cast I64 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L240)

---

## cast_char_u8 {#cast_char_u8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_char_u8: Cast Char U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L244)

---

## cast_char_i32 {#cast_char_i32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_char_i32: Cast Char I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L246)

---

## cast_char_u64 {#cast_char_u64}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_char_u64: Cast Char U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L248)

---

## cast_bool_i32 {#cast_bool_i32}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_bool_i32: Cast Bool I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L251)

---

## cast_bool_u8 {#cast_bool_u8}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_bool_u8: Cast Bool U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L253)

---

## cast_u8_string {#cast_u8_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_string: Cast U8 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L286)

---

## cast_u16_string {#cast_u16_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_string: Cast U16 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L288)

---

## cast_u32_string {#cast_u32_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_string: Cast U32 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L290)

---

## cast_u64_string {#cast_u64_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_string: Cast U64 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L292)

---

## cast_usz_string {#cast_usz_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_string: Cast Usz String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L294)

---

## cast_i8_string {#cast_i8_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_string: Cast I8 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L296)

---

## cast_i16_string {#cast_i16_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_string: Cast I16 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L298)

---

## cast_i32_string {#cast_i32_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_string: Cast I32 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L300)

---

## cast_i64_string {#cast_i64_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_string: Cast I64 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L302)

---

## cast_isz_string {#cast_isz_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_string: Cast Isz String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L304)

---

## cast_char_string {#cast_char_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_char_string: Cast Char String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L307)

---

## cast_bool_string {#cast_bool_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_bool_string: Cast Bool String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L314)

---

## cast_f32_string {#cast_f32_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_string: Cast F32 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L326)

---

## cast_f64_string {#cast_f64_string}

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_string: Cast F64 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L330)

---

## try_cast_from_cast {#try_cast_from_cast}

Defined in [`Std.Cast`](../cast/)

```ante
impl try_cast_from_cast {_: Cast a b e}: TryCast a b e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L339)

---

## try_cast_i64_u64 {#try_cast_i64_u64}

Defined in [`Std.Cast`](../cast/)

```ante
impl try_cast_i64_u64: TryCast I64 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L343)

---

## try_cast_u64 {#try_cast_u64}

Defined in [`Std.Cast`](../cast/)

```ante
impl try_cast_u64: TryCast U64 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L349)

---

## extract_seq {#extract_seq}

Defined in [`Std.Collections.Seq`](../seq/)

```ante
impl extract_seq: Extract (ref 's Seq t mode) Usz (imm 's! t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L307)

---

## print_seq {#print_seq}

Defined in [`Std.Collections.Seq`](../seq/)

```ante
impl print_seq {p: Display t e}: Display (Seq t mode) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L314)

---

## clone_seq {#clone_seq}

Defined in [`Std.Collections.Seq`](../seq/)

```ante
impl clone_seq: Clone (Seq t mode)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L333)

---

## drop_seq {#drop_seq}

Defined in [`Std.Collections.Seq`](../seq/)

```ante
impl drop_seq {_: Drop t e}: Drop (Seq t mode) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L344)

---

## stream_seq {#stream_seq}

Defined in [`Std.Collections.Seq`](../seq/)

```ante
impl stream_seq: Stream (ref Seq a mode) (ref a) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L412)

---

## eq_seq {#eq_seq}

Defined in [`Std.Collections.Seq`](../seq/)

```ante
impl eq_seq {_: Eq t e}: Eq (Seq t mode) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L418)

---

## cmp_seq {#cmp_seq}

Defined in [`Std.Collections.Seq`](../seq/)

```ante
impl cmp_seq {_: Cmp t}: Cmp (Seq t mode)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L429)

---

## print_vec {#print_vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl print_vec {p: Display t e}: Display (Vec t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L353)

---

## extract_vec {#extract_vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl extract_vec: Extract (ref 'v Vec t) Usz (ref 'v! t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L364)

---

## insert_vec {#insert_vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl insert_vec {_: Drop t e}: Insert (mut 'v Vec t) Usz t Panic & Mutate 'v! & e
```

Note that this impl is different from `insert`.
insert will insert into a slot, moving the previous element and each
element after to the right. This `Insert` implementation will instead
directly mutate the element at the given index to the new element.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L375)

---

## stream_vec {#stream_vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl stream_vec: Stream (Vec a) a pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L381)

---

## stream_ref_vec {#stream_ref_vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl stream_ref_vec: Stream (ref 'v Vec a) (ref 'v! a) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L392)

---

## clone_vec {#clone_vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl clone_vec {_: Clone t}: Clone (Vec t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L398)

---

## drop_vec {#drop_vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl drop_vec {_: Drop t e}: Drop (Vec t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L409)

---

## eq_vec {#eq_vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl eq_vec {_: Eq t e}: Eq (Vec t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L417)

---

## cmp_vec {#cmp_vec}

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl cmp_vec {_: Cmp t}: Cmp (Vec t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L428)

---

## hash_string {#hash_string}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_string: Hash String
```

FNV-1a 64-bit with an offset basis of 14695981039346656037 (0xcbf29ce484222325),
and prime of 1099511628211 (0x100000001b3).

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L15)

---

## hash_u64 {#hash_u64}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_u64: Hash U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L24)

---

## hash_u8 {#hash_u8}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_u8: Hash U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L28)

---

## hash_u16 {#hash_u16}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_u16: Hash U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L32)

---

## hash_u32 {#hash_u32}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_u32: Hash U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L36)

---

## hash_usz {#hash_usz}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_usz: Hash Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L40)

---

## hash_i8 {#hash_i8}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_i8: Hash I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L44)

---

## hash_i16 {#hash_i16}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_i16: Hash I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L48)

---

## hash_i32 {#hash_i32}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_i32: Hash I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L52)

---

## hash_i64 {#hash_i64}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_i64: Hash I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L56)

---

## hash_isz {#hash_isz}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_isz: Hash Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L60)

---

## hash_f32 {#hash_f32}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_f32: Hash F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L64)

---

## hash_f64 {#hash_f64}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_f64: Hash F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L68)

---

## hash_bool {#hash_bool}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_bool: Hash Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L72)

---

## hash_char {#hash_char}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_char: Hash Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L76)

---

## hash_pair {#hash_pair}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_pair {_: Hash a} {_: Hash b}: Hash (a, b)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L87)

---

## hash_maybe {#hash_maybe}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_maybe {_: Hash a}: Hash (Maybe a)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L91)

---

## hash_result {#hash_result}

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_result {_: Hash a} {_: Hash e}: Hash (Result a e)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L98)

---

## copy_type {#copy_type}

Defined in [`Std.Mem`](../mem/)

```ante
impl copy_type: Copy (Type t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L5)

---

## add_i8 {#add_i8}

Defined in [`Std.Num`](../num/)

```ante
impl add_i8: Add I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L5)

---

## add_i16 {#add_i16}

Defined in [`Std.Num`](../num/)

```ante
impl add_i16: Add I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L7)

---

## add_i32 {#add_i32}

Defined in [`Std.Num`](../num/)

```ante
impl add_i32: Add I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L9)

---

## add_i64 {#add_i64}

Defined in [`Std.Num`](../num/)

```ante
impl add_i64: Add I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L11)

---

## add_isz {#add_isz}

Defined in [`Std.Num`](../num/)

```ante
impl add_isz: Add Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L13)

---

## add_u8 {#add_u8}

Defined in [`Std.Num`](../num/)

```ante
impl add_u8: Add U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L15)

---

## add_u16 {#add_u16}

Defined in [`Std.Num`](../num/)

```ante
impl add_u16: Add U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L17)

---

## add_u32 {#add_u32}

Defined in [`Std.Num`](../num/)

```ante
impl add_u32: Add U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L19)

---

## add_u64 {#add_u64}

Defined in [`Std.Num`](../num/)

```ante
impl add_u64: Add U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L21)

---

## add_usz {#add_usz}

Defined in [`Std.Num`](../num/)

```ante
impl add_usz: Add Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L23)

---

## add_f32 {#add_f32}

Defined in [`Std.Num`](../num/)

```ante
impl add_f32: Add F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L25)

---

## add_f64 {#add_f64}

Defined in [`Std.Num`](../num/)

```ante
impl add_f64: Add F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L27)

---

## sub_i8 {#sub_i8}

Defined in [`Std.Num`](../num/)

```ante
impl sub_i8: Sub I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L32)

---

## sub_i16 {#sub_i16}

Defined in [`Std.Num`](../num/)

```ante
impl sub_i16: Sub I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L34)

---

## sub_i32 {#sub_i32}

Defined in [`Std.Num`](../num/)

```ante
impl sub_i32: Sub I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L36)

---

## sub_i64 {#sub_i64}

Defined in [`Std.Num`](../num/)

```ante
impl sub_i64: Sub I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L38)

---

## sub_isz {#sub_isz}

Defined in [`Std.Num`](../num/)

```ante
impl sub_isz: Sub Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L40)

---

## sub_u8 {#sub_u8}

Defined in [`Std.Num`](../num/)

```ante
impl sub_u8: Sub U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L42)

---

## sub_u16 {#sub_u16}

Defined in [`Std.Num`](../num/)

```ante
impl sub_u16: Sub U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L44)

---

## sub_u32 {#sub_u32}

Defined in [`Std.Num`](../num/)

```ante
impl sub_u32: Sub U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L46)

---

## sub_u64 {#sub_u64}

Defined in [`Std.Num`](../num/)

```ante
impl sub_u64: Sub U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L48)

---

## sub_usz {#sub_usz}

Defined in [`Std.Num`](../num/)

```ante
impl sub_usz: Sub Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L50)

---

## sub_f32 {#sub_f32}

Defined in [`Std.Num`](../num/)

```ante
impl sub_f32: Sub F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L52)

---

## sub_f64 {#sub_f64}

Defined in [`Std.Num`](../num/)

```ante
impl sub_f64: Sub F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L54)

---

## mul_i8 {#mul_i8}

Defined in [`Std.Num`](../num/)

```ante
impl mul_i8: Mul I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L59)

---

## mul_i16 {#mul_i16}

Defined in [`Std.Num`](../num/)

```ante
impl mul_i16: Mul I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L61)

---

## mul_i32 {#mul_i32}

Defined in [`Std.Num`](../num/)

```ante
impl mul_i32: Mul I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L63)

---

## mul_i64 {#mul_i64}

Defined in [`Std.Num`](../num/)

```ante
impl mul_i64: Mul I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L65)

---

## mul_isz {#mul_isz}

Defined in [`Std.Num`](../num/)

```ante
impl mul_isz: Mul Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L67)

---

## mul_u8 {#mul_u8}

Defined in [`Std.Num`](../num/)

```ante
impl mul_u8: Mul U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L69)

---

## mul_u16 {#mul_u16}

Defined in [`Std.Num`](../num/)

```ante
impl mul_u16: Mul U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L71)

---

## mul_u32 {#mul_u32}

Defined in [`Std.Num`](../num/)

```ante
impl mul_u32: Mul U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L73)

---

## mul_u64 {#mul_u64}

Defined in [`Std.Num`](../num/)

```ante
impl mul_u64: Mul U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L75)

---

## mul_usz {#mul_usz}

Defined in [`Std.Num`](../num/)

```ante
impl mul_usz: Mul Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L77)

---

## mul_f32 {#mul_f32}

Defined in [`Std.Num`](../num/)

```ante
impl mul_f32: Mul F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L79)

---

## mul_f64 {#mul_f64}

Defined in [`Std.Num`](../num/)

```ante
impl mul_f64: Mul F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L81)

---

## div_i8 {#div_i8}

Defined in [`Std.Num`](../num/)

```ante
impl div_i8: Div I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L86)

---

## div_i16 {#div_i16}

Defined in [`Std.Num`](../num/)

```ante
impl div_i16: Div I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L88)

---

## div_i32 {#div_i32}

Defined in [`Std.Num`](../num/)

```ante
impl div_i32: Div I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L90)

---

## div_i64 {#div_i64}

Defined in [`Std.Num`](../num/)

```ante
impl div_i64: Div I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L92)

---

## div_isz {#div_isz}

Defined in [`Std.Num`](../num/)

```ante
impl div_isz: Div Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L94)

---

## div_u8 {#div_u8}

Defined in [`Std.Num`](../num/)

```ante
impl div_u8: Div U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L96)

---

## div_u16 {#div_u16}

Defined in [`Std.Num`](../num/)

```ante
impl div_u16: Div U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L98)

---

## div_u32 {#div_u32}

Defined in [`Std.Num`](../num/)

```ante
impl div_u32: Div U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L100)

---

## div_u64 {#div_u64}

Defined in [`Std.Num`](../num/)

```ante
impl div_u64: Div U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L102)

---

## div_usz {#div_usz}

Defined in [`Std.Num`](../num/)

```ante
impl div_usz: Div Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L104)

---

## div_f32 {#div_f32}

Defined in [`Std.Num`](../num/)

```ante
impl div_f32: Div F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L106)

---

## div_f64 {#div_f64}

Defined in [`Std.Num`](../num/)

```ante
impl div_f64: Div F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L108)

---

## mod_i8 {#mod_i8}

Defined in [`Std.Num`](../num/)

```ante
impl mod_i8: Mod I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L113)

---

## mod_i16 {#mod_i16}

Defined in [`Std.Num`](../num/)

```ante
impl mod_i16: Mod I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L115)

---

## mod_i32 {#mod_i32}

Defined in [`Std.Num`](../num/)

```ante
impl mod_i32: Mod I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L117)

---

## mod_i64 {#mod_i64}

Defined in [`Std.Num`](../num/)

```ante
impl mod_i64: Mod I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L119)

---

## mod_isz {#mod_isz}

Defined in [`Std.Num`](../num/)

```ante
impl mod_isz: Mod Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L121)

---

## mod_u8 {#mod_u8}

Defined in [`Std.Num`](../num/)

```ante
impl mod_u8: Mod U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L123)

---

## mod_u16 {#mod_u16}

Defined in [`Std.Num`](../num/)

```ante
impl mod_u16: Mod U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L125)

---

## mod_u32 {#mod_u32}

Defined in [`Std.Num`](../num/)

```ante
impl mod_u32: Mod U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L127)

---

## mod_u64 {#mod_u64}

Defined in [`Std.Num`](../num/)

```ante
impl mod_u64: Mod U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L129)

---

## mod_usz {#mod_usz}

Defined in [`Std.Num`](../num/)

```ante
impl mod_usz: Mod Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L131)

---

## eq_i8 {#eq_i8}

Defined in [`Std.Num`](../num/)

```ante
impl eq_i8: Eq I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L142)

---

## eq_i16 {#eq_i16}

Defined in [`Std.Num`](../num/)

```ante
impl eq_i16: Eq I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L144)

---

## eq_i32 {#eq_i32}

Defined in [`Std.Num`](../num/)

```ante
impl eq_i32: Eq I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L146)

---

## eq_i64 {#eq_i64}

Defined in [`Std.Num`](../num/)

```ante
impl eq_i64: Eq I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L148)

---

## eq_isz {#eq_isz}

Defined in [`Std.Num`](../num/)

```ante
impl eq_isz: Eq Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L150)

---

## eq_u8 {#eq_u8}

Defined in [`Std.Num`](../num/)

```ante
impl eq_u8: Eq U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L152)

---

## eq_u16 {#eq_u16}

Defined in [`Std.Num`](../num/)

```ante
impl eq_u16: Eq U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L154)

---

## eq_u32 {#eq_u32}

Defined in [`Std.Num`](../num/)

```ante
impl eq_u32: Eq U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L156)

---

## eq_u64 {#eq_u64}

Defined in [`Std.Num`](../num/)

```ante
impl eq_u64: Eq U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L158)

---

## eq_usz {#eq_usz}

Defined in [`Std.Num`](../num/)

```ante
impl eq_usz: Eq Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L160)

---

## eq_f32 {#eq_f32}

Defined in [`Std.Num`](../num/)

```ante
impl eq_f32: Eq F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L162)

---

## eq_f64 {#eq_f64}

Defined in [`Std.Num`](../num/)

```ante
impl eq_f64: Eq F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L164)

---

## eq_char {#eq_char}

Defined in [`Std.Num`](../num/)

```ante
impl eq_char: Eq Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L167)

---

## eq_bool {#eq_bool}

Defined in [`Std.Num`](../num/)

```ante
impl eq_bool: Eq Bool pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L169)

---

## eq_ref {#eq_ref}

Defined in [`Std.Num`](../num/)

```ante
impl eq_ref {_: Eq t e}: Eq (ref t) e
```

References are equal if their elements are equal

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L173)

---

## eq_ptr {#eq_ptr}

Defined in [`Std.Num`](../num/)

```ante
impl eq_ptr: Eq (Ptr t) pure
```

Pointers are equal if their addresses are equal

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L178)

---

## eq_maybe {#eq_maybe}

Defined in [`Std.Num`](../num/)

```ante
impl eq_maybe {_: Eq e2 e}: Eq (Maybe e2) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L182)

---

## eq_pair {#eq_pair}

Defined in [`Std.Num`](../num/)

```ante
impl eq_pair {_: Eq a e} {_: Eq b e}: Eq (a, b) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L190)

---

## not_bool {#not_bool}

Defined in [`Std.Num`](../num/)

```ante
impl not_bool: Not Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L201)

---

## not_i32 {#not_i32}

Defined in [`Std.Num`](../num/)

```ante
impl not_i32: Not I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L205)

---

## cmp_i8 {#cmp_i8}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_i8: Cmp I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L221)

---

## cmp_i16 {#cmp_i16}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_i16: Cmp I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L223)

---

## cmp_i32 {#cmp_i32}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_i32: Cmp I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L225)

---

## cmp_i64 {#cmp_i64}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_i64: Cmp I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L227)

---

## cmp_isz {#cmp_isz}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_isz: Cmp Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L229)

---

## cmp_u8 {#cmp_u8}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_u8: Cmp U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L232)

---

## cmp_u16 {#cmp_u16}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_u16: Cmp U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L234)

---

## cmp_u32 {#cmp_u32}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_u32: Cmp U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L236)

---

## cmp_u64 {#cmp_u64}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_u64: Cmp U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L238)

---

## cmp_usz {#cmp_usz}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_usz: Cmp Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L240)

---

## cmp_f32 {#cmp_f32}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_f32: Cmp F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L243)

---

## cmp_f64 {#cmp_f64}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_f64: Cmp F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L245)

---

## cmp_char {#cmp_char}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_char: Cmp Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L248)

---

## cmp_pair {#cmp_pair}

Defined in [`Std.Num`](../num/)

```ante
impl cmp_pair {ca: Cmp a} {cb: Cmp b}: Cmp (a, b)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L251)

---

## num_i8 {#num_i8}

Defined in [`Std.Num`](../num/)

```ante
impl num_i8: Num I8 add_i8 sub_i8 mul_i8 div_i8 eq_i8 cmp_i8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L279)

---

## num_i16 {#num_i16}

Defined in [`Std.Num`](../num/)

```ante
impl num_i16: Num I16 add_i16 sub_i16 mul_i16 div_i16 eq_i16 cmp_i16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L290)

---

## num_i32 {#num_i32}

Defined in [`Std.Num`](../num/)

```ante
impl num_i32: Num I32 add_i32 sub_i32 mul_i32 div_i32 eq_i32 cmp_i32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L301)

---

## num_i64 {#num_i64}

Defined in [`Std.Num`](../num/)

```ante
impl num_i64: Num I64 add_i64 sub_i64 mul_i64 div_i64 eq_i64 cmp_i64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L312)

---

## num_isz {#num_isz}

Defined in [`Std.Num`](../num/)

```ante
impl num_isz: Num Isz add_isz sub_isz mul_isz div_isz eq_isz cmp_isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L323)

---

## num_u8 {#num_u8}

Defined in [`Std.Num`](../num/)

```ante
impl num_u8: Num U8 add_u8 sub_u8 mul_u8 div_u8 eq_u8 cmp_u8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L334)

---

## num_u16 {#num_u16}

Defined in [`Std.Num`](../num/)

```ante
impl num_u16: Num U16 add_u16 sub_u16 mul_u16 div_u16 eq_u16 cmp_u16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L345)

---

## num_u32 {#num_u32}

Defined in [`Std.Num`](../num/)

```ante
impl num_u32: Num U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L356)

---

## num_u64 {#num_u64}

Defined in [`Std.Num`](../num/)

```ante
impl num_u64: Num U64 add_u64 sub_u64 mul_u64 div_u64 eq_u64 cmp_u64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L367)

---

## num_usz {#num_usz}

Defined in [`Std.Num`](../num/)

```ante
impl num_usz: Num Usz add_usz sub_usz mul_usz div_usz eq_usz cmp_usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L378)

---

## num_f32 {#num_f32}

Defined in [`Std.Num`](../num/)

```ante
impl num_f32: Num F32 add_f32 sub_f32 mul_f32 div_f32 eq_f32 cmp_f32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L389)

---

## num_f64 {#num_f64}

Defined in [`Std.Num`](../num/)

```ante
impl num_f64: Num F64 add_f64 sub_f64 mul_f64 div_f64 eq_f64 cmp_f64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L400)

---

## wrapping_i8 {#wrapping_i8}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_i8: Wrapping I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L417)

---

## wrapping_i16 {#wrapping_i16}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_i16: Wrapping I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L423)

---

## wrapping_i32 {#wrapping_i32}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_i32: Wrapping I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L429)

---

## wrapping_i64 {#wrapping_i64}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_i64: Wrapping I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L435)

---

## wrapping_isz {#wrapping_isz}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_isz: Wrapping Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L441)

---

## wrapping_u8 {#wrapping_u8}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_u8: Wrapping U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L447)

---

## wrapping_u16 {#wrapping_u16}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_u16: Wrapping U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L453)

---

## wrapping_u32 {#wrapping_u32}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_u32: Wrapping U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L459)

---

## wrapping_u64 {#wrapping_u64}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_u64: Wrapping U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L465)

---

## wrapping_usz {#wrapping_usz}

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_usz: Wrapping Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L471)

---

## print_i8 {#print_i8}

Defined in [`Std.Print`](../print/)

```ante
impl print_i8: Display I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L63)

---

## print_i16 {#print_i16}

Defined in [`Std.Print`](../print/)

```ante
impl print_i16: Display I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L66)

---

## print_i32 {#print_i32}

Defined in [`Std.Print`](../print/)

```ante
impl print_i32: Display I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L69)

---

## print_i64 {#print_i64}

Defined in [`Std.Print`](../print/)

```ante
impl print_i64: Display I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L72)

---

## print_u8 {#print_u8}

Defined in [`Std.Print`](../print/)

```ante
impl print_u8: Display U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L76)

---

## print_u16 {#print_u16}

Defined in [`Std.Print`](../print/)

```ante
impl print_u16: Display U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L79)

---

## print_u32 {#print_u32}

Defined in [`Std.Print`](../print/)

```ante
impl print_u32: Display U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L82)

---

## print_u64 {#print_u64}

Defined in [`Std.Print`](../print/)

```ante
impl print_u64: Display U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L85)

---

## print_usz {#print_usz}

Defined in [`Std.Print`](../print/)

```ante
impl print_usz: Display Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L88)

---

## print_isz {#print_isz}

Defined in [`Std.Print`](../print/)

```ante
impl print_isz: Display Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L93)

---

## print_char {#print_char}

Defined in [`Std.Print`](../print/)

```ante
impl print_char: Display Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L97)

---

## print_f64 {#print_f64}

Defined in [`Std.Print`](../print/)

```ante
impl print_f64: Display F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L101)

---

## print_f32 {#print_f32}

Defined in [`Std.Print`](../print/)

```ante
impl print_f32: Display F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L104)

---

## print_pair {#print_pair}

Defined in [`Std.Print`](../print/)

```ante
impl print_pair {_: Display a e} {_: Display b e}: Display (a, b) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L108)

---

## print_string {#print_string}

Defined in [`Std.Print`](../print/)

```ante
impl print_string: Display String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L116)

---

## print_maybe {#print_maybe}

Defined in [`Std.Print`](../print/)

```ante
impl print_maybe {_: Display a e}: Display (Maybe a) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L120)

---

## print_bool {#print_bool}

Defined in [`Std.Print`](../print/)

```ante
impl print_bool: Display Bool pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L130)

---

## print_ref {#print_ref}

Defined in [`Std.Print`](../print/)

```ante
impl print_ref {_: Display a e}: Display (ref a) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L136)

---

## copy_slice {#copy_slice}

Defined in [`Std.Slice`](../slice/)

```ante
impl copy_slice: Copy (Slice 'a t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L34)

---

## extract_slice {#extract_slice}

Defined in [`Std.Slice`](../slice/)

```ante
impl extract_slice: Extract (Slice 'a t) Usz (ref 'a t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L38)

---

## extract_ref_slice {#extract_ref_slice}

Defined in [`Std.Slice`](../slice/)

```ante
impl extract_ref_slice: Extract (ref 'r Slice 'a t) Usz (ref 'a t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L45)

---

## insert_slice {#insert_slice}

Defined in [`Std.Slice`](../slice/)

```ante
impl insert_slice {_: Drop t e}: Insert (MutSlice 'a t) Usz t Panic & Mutate 'a & e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L49)

---

## stream_slice {#stream_slice}

Defined in [`Std.Slice`](../slice/)

```ante
impl stream_slice: Stream (Slice 'a t) (ref 'a t) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L55)

---

## print_slice {#print_slice}

Defined in [`Std.Slice`](../slice/)

```ante
impl print_slice {_: Display t e}: Display (Slice 'a t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L61)

---

## cmp_slice {#cmp_slice}

Defined in [`Std.Slice`](../slice/)

```ante
impl cmp_slice {_: Cmp t}: Cmp (Slice 'a t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L70)

---

## stream_fn {#stream_fn}

Defined in [`Std.Stream`](../stream/)

```ante
impl stream_fn {_: Drop env e}: Stream (fn Unit [env] -> Unit can Emit a, e) a e
```

This is the most common stream impl. Most streams will just be thunks
that emit. This impl is most common in the middle of stream chains since
functions like `map` and `filter` return such thunks.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L25)

---

## stream_once_fn {#stream_once_fn}

Defined in [`Std.Stream`](../stream/)

```ante
impl stream_once_fn: Stream (once fn Unit [env] -> Unit can Emit a, e) a e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L29)

---

## stream_array {#stream_array}

Defined in [`Std.Stream`](../stream/)

```ante
impl stream_array: Stream (Array n t) t pure
```

Emits each element in the array

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L34)

---

## stream_range {#stream_range}

Defined in [`Std.Stream`](../stream/)

```ante
impl stream_range {n: Num t} {_: Copy t}: Stream (Range t) t pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L42)

---

## eq_string {#eq_string}

Defined in [`Std.String`](../string/)

```ante
impl eq_string: Eq String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L218)

---

## cmp_string {#cmp_string}

Defined in [`Std.String`](../string/)

```ante
impl cmp_string: Cmp String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L790)

---

## append_string {#append_string}

Defined in [`Std.String`](../string/)

```ante
impl append_string: Append String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L798)

---

## clone_string {#clone_string}

Defined in [`Std.String`](../string/)

```ante
impl clone_string: Clone String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L809)

---

## drop_string {#drop_string}

Defined in [`Std.String`](../string/)

```ante
impl drop_string: Drop String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L816)

---

## copy_duration {#copy_duration}

Defined in [`Std.Time.Duration`](../duration/)

```ante
impl copy_duration: Copy Duration
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L6)

---

## copy_instant {#copy_instant}

Defined in [`Std.Time.Instant`](../instant/)

```ante
impl copy_instant: Copy Instant
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Instant.an#L9)

</details>

