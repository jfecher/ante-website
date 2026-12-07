+++
title = "Std.Prelude"
categories = ["docs"]
weight = 22
+++

The prelude is imported automatically into every Ante file

[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an)

---

# Types

---

## Maybe

```ante
type Maybe t =
    | None
    | Some t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L77)

---

## Range

```ante
type Range t =
    start: t
    end: t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L81)

---

## IO

```ante
effect IO = Fs, Net, Print, Panic
```

A convenience alias for the set of all effects `main` may use.
This may expand over time.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L114)

---

## Result

```ante
type Result t e =
    | Ok t
    | Error e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L120)

---

## ,

```ante
type , a b =
    first: a
    second: b
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L124)

---

## Vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
type Vec t =
    data: Ptr t
    len: Usz
    cap: Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L11)

---

## String

Defined in [`Std.String`](../string/)

```ante
type String =
    data: Ptr Char
    refcount: Ptr U32
    length: U32
    offset: U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L19)

---

# Traits

---

## Append

```ante
trait Append a =
    ++: fn a a -> a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L132)

---

## Extract

```ante
trait Extract collection index elem (e: effect) =
    .[]: fn collection index -> elem can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L139)

---

## Copy

```ante
trait Copy t =
    .*: fn (ref t) -> t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L155)

---

## Clone

```ante
trait Clone t =
    clone: fn (ref t) -> t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L160)

---

## Drop

```ante
trait Drop t (e: effect) =
    drop: fn t -> Unit can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L163)

---

## Insert

```ante
trait Insert collection index elem (e: effect) =
    .[]:=: fn collection index elem -> Unit can e
```

Insert an element into a collection.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L248)

---

## Cast

Defined in [`Std.Cast`](../cast/)

```ante
trait Cast a b (e: effect) =
    cast: fn a -> b can e
```

A type conversion from a to b

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L17)

---

## TryCast

Defined in [`Std.Cast`](../cast/)

```ante
trait TryCast a b (e: effect) =
    try_cast: fn a -> b can Fail, e
```

Represents a failable type cast from a to b

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L226)

---

## Hash

Defined in [`Std.Hash`](../hash/)

```ante
trait Hash t =
    hash: fn (ref t) -> U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L5)

---

## Add

Defined in [`Std.Num`](../num/)

```ante
trait Add n =
    +: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L2)

---

## Sub

Defined in [`Std.Num`](../num/)

```ante
trait Sub n =
    -: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L16)

---

## Mul

Defined in [`Std.Num`](../num/)

```ante
trait Mul n =
    *: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L30)

---

## Div

Defined in [`Std.Num`](../num/)

```ante
trait Div n =
    /: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L44)

---

## Mod

Defined in [`Std.Num`](../num/)

```ante
trait Mod n =
    %: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L58)

---

## Eq

Defined in [`Std.Num`](../num/)

```ante
trait Eq t (e: effect) =
    ==: fn (ref t) (ref t) -> Bool can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L75)

---

## Not

Defined in [`Std.Num`](../num/)

```ante
trait Not t =
    not: fn t -> t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L112)

---

## Cmp

Defined in [`Std.Num`](../num/)

```ante
trait Cmp a =
    <: fn (ref a) (ref a) -> Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L121)

---

## Num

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

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L159)

---

## Wrapping

Defined in [`Std.Num`](../num/)

```ante
trait Wrapping n =
    wrapping_add: fn n n -> n
    wrapping_sub: fn n n -> n
    wrapping_mul: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L289)

---

## Display

Defined in [`Std.Print`](../print/)

```ante
trait Display t (e: effect) =
    print: fn (ref t) -> Unit can Print, e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L49)

---

## Stream

Defined in [`Std.Stream`](../stream/)

```ante
trait Stream t a (e: effect) =
    stream: fn t -> Unit can Emit a, e
```

Stream the contents of `t`, emitting each element via the `Emit a` effect

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L16)

---

# Effects

---

## Fs

```ante
effect Fs =
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L105)

---

## Net

```ante
effect Net =
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L110)

---

## Mutate

```ante
effect Mutate 'p =
```

Mutating a place `'p`, which invalidates any reference to an unstable place within it like `'p!`.
This is performed by assigning through a `mut 'p` reference and cannot be handled.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L118)

---

## Panic

```ante
effect Panic =
    panic: fn String -> Never
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L254)

---

## Fail

Defined in [`Std.Fail`](../fail/)

```ante
effect Fail =
    fail: fn Unit -> Never
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L3)

---

## Print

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

## Emit

Defined in [`Std.Stream`](../stream/)

```ante
effect Emit a =
    emit: fn a -> Unit
```

Emit a single item of type `a`. Another name for this is `Yield`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L5)

---

## Loop

Defined in [`Std.Stream`](../stream/)

```ante
effect Loop =
    break: fn Unit -> Never
    continue: fn Unit -> Never
```

Common control-flow effects for looping
- break: ends the loop early
- continue: ends the current iteration of the loop early

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L11)

---

# Functions

---

## ..

```ante
.. (start: t) (end: t): Range t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L85)

---

## iff

```ante
iff (condition: Bool) (then_: once fn Unit [env] -> a) {_: Drop env e}: Maybe a can e
```

If `condition` is true, returns `Some (then_ ())`,
otherwise returns `None`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L89)

---

## unwrap

```ante
unwrap (m: Maybe t): t can Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L92)

---

## unwrap_or_else

```ante
unwrap_or_else (m: Maybe t) (f: once fn Unit [env] -> t) {_: Drop env e}: t can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L97)

---

## first

```ante
(first: fn (_, b) {Drop b e} -> _ can e) ((,: fn _ b -> _, b is pure) (a: _) (_: b)) {(_: Drop b e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L126)

---

## second

```ante
(second: fn (a, _) {Drop a e} -> _ can e) ((,: fn a _ -> a, _ is pure) (_: a) (b: _)) {(_: Drop a e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L127)

---

## third

```ante
(third: fn (a, (b, _)) {Drop a e} {Drop b e} -> _ can e) ((,: fn a (b, _) -> a, (b, _) is pure) (_: a)  ((,: fn b _ -> b, _ is pure) (_: b) (c: _))) {(_: Drop a e)} {(_: Drop b e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L128)

---

## fourth

```ante
(fourth: fn (a, (b, (c, _))) {Drop a e} {Drop b e} {Drop c e} -> _ can e) ((,: fn a (b, (c, _)) -> a, (b, (c, _)) is pure) (_: a)  ((,: fn b (c, _) -> b, (c, _) is pure) (_: b)  ((,: fn c _ -> c, _ is pure) (_: c) (d: _)))) {(_: Drop a e)} {(_: Drop b e)} {(_: Drop c e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L129)

---

## fifth

```ante
(fifth: fn (a, (b, (c, (d, _)))) {Drop a eff} {Drop b eff} {Drop c eff} {Drop d eff} -> _ can eff) ((,: fn a (b, (c, (d, _))) -> a, (b, (c, (d, _))) is pure) (_: a)  ((,: fn b (c, (d, _)) -> b, (c, (d, _)) is pure) (_: b)  ((,: fn c (d, _) -> c, (d, _) is pure) (_: c)  ((,: fn d _ -> d, _ is pure) (_: d) (e: _))))) {(_: Drop a eff)} {(_: Drop b eff)} {(_: Drop c eff)} {(_: Drop d eff)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L130)

---

## ;

```ante
(;: fn a b {Drop a e} -> b can e) (_: a) (second: b) {(_: Drop a e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L135)

---

## |>

```ante
(|>: fn _ (once fn _ [_] -> _ can _) -> _ can _) (x: _) (f: once fn _ [_] -> _ can _)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L136)

---

## <|

```ante
(<|: fn (once fn _ [_] -> _ can _) _ -> _ can _) (f: once fn _ [_] -> _ can _) (x: _)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L137)

---

## deref

```ante
deref (x: ref t): t
```

Dereference without a Copy constraint. This is unsafe to use directly

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L152)

---

## copy

```ante
(copy: fn (ref _) {Copy _} -> _ is pure) (p1: ref _) {(p2: Copy _)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L158)

---

## abort_on_panic

```ante
abort_on_panic (f: a can Panic, e): a can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L257)

---

## ignore

```ante
ignore (_x: a) {_: Drop a e}: Unit can e
```

Explicitly ignore the argument.
This is the same as calling `drop` on it but communicates intent better.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L267)

---

## assert

```ante
assert (cond: Bool): Unit can Panic
```

Panics if `cond` is false

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L277)

---

## assert_eq

```ante
assert_eq (a: ref t) (b: ref t) {_: Display t e1} {_: Eq t e2}: Unit can Panic, e1, e2
```

Panics if `a != b`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L282)

---

## assert_ne

```ante
assert_ne (a: ref t) (b: ref t) {_: Display t e1} {_: Eq t e2}: Unit can Panic, e1, e2
```

Panics if `a == b`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L287)

---

## display

```ante
display (x: ref t) {_: Display t e}: String can e
```

Format the argument into a String

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L292)

---

## array_len

Defined in [`Std.Array`](../array/)

```ante
array_len (_array: ref Array n t): Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L4)

---

## try

Defined in [`Std.Fail`](../fail/)

```ante
try (f: a can Fail, e): Maybe a can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L6)

---

## on_fail

Defined in [`Std.Fail`](../fail/)

```ante
on_fail (f: a can Fail, e) (default: once fn Unit [env] -> a can e) {_: Drop env e}: a can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L10)

---

## fail_if

Defined in [`Std.Fail`](../fail/)

```ante
fail_if (cond: Bool): Unit can Fail
```

Fails if `cond` is true

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L15)

---

## panic_on_fail

Defined in [`Std.Fail`](../fail/)

```ante
panic_on_fail (f: a can Fail, e): a can Panic, e
```

Asserts the operation cannot fail.
Panics at runtime if it does.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L20)

---

## abort_on_fail

Defined in [`Std.Fail`](../fail/)

```ante
abort_on_fail (f: a can Fail, e): a can e
```

Similar to panic_on_fail but aborts the entire process instead of panicking.
Generally this should be avoided when possible unless you can guarantee a
panic will not occur and cannot have the Panic effect in a function.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L26)

---

## or_panic

Defined in [`Std.Fail`](../fail/)

```ante
or_panic (f: a can Fail, e) (message: String): a can Panic, e
```

Panics on failure with the given error message

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Fail.an#L33)

---

## %%

Defined in [`Std.Num`](../num/)

```ante
%% (a: t) (b: t) {_: Mod t} {_: Eq t e} {_: Cast U8 t e} {_: Copy t}: Bool can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L72)

---

## !=

Defined in [`Std.Num`](../num/)

```ante
(!=: fn (ref 'l t) (ref 'r t) {Eq t e} -> Bool can e) (l: ref 'l t) (r: ref 'r t) {(_: Eq t e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L110)

---

## >

Defined in [`Std.Num`](../num/)

```ante
(>: fn (ref 'a t) (ref 'b t) {Cmp t} -> Bool is pure) (a: ref 'a t) (b: ref 'b t) {(cmp: Cmp t)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L125)

---

## <=

Defined in [`Std.Num`](../num/)

```ante
(<=: fn (ref 'a t) (ref 'b t) {Cmp t} -> Bool is pure) (a: ref 'a t) (b: ref 'b t) {(cmp: Cmp t)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L126)

---

## >=

Defined in [`Std.Num`](../num/)

```ante
(>=: fn (ref 'a t) (ref 'b t) {Cmp t} -> Bool is pure) (a: ref 'a t) (b: ref 'b t) {(cmp: Cmp t)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L127)

---

## max

Defined in [`Std.Num`](../num/)

```ante
max (l: ref 'a t) (r: ref 'a t) {cmp: Cmp t}: ref 'a t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L156)

---

## min

Defined in [`Std.Num`](../num/)

```ante
min (l: ref 'a t) (r: ref 'a t) {cmp: Cmp t}: ref 'a t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L157)

---

## print_to_sink

Defined in [`Std.Print`](../print/)

```ante
print_to_sink (sink: fn (Ptr Char) Usz [env] -> Unit can Fs) {_: Drop env e} (f: a can Print, e): a can Fs, e
```

Forwards each printed string to the given function expecting a string pointer
and the length in bytes of that string pointer.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L17)

---

## print_to_stdout

Defined in [`Std.Print`](../print/)

```ante
print_to_stdout (f: a can Print, e): a can Fs, e
```

Handles `Print` by piping to stdout

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L27)

---

## print_to_stderr

Defined in [`Std.Print`](../print/)

```ante
print_to_stderr (f: a can Print, e): a can Fs, e
```

Handles `Print` by piping to stderr

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L31)

---

## dbg

Defined in [`Std.Print`](../print/)

```ante
dbg (x: ref t) {_: Display t e}: Unit can e
```

Display the given parameter to stderr without using any effects.

This function is intended for debugging purposes. Because it
appears pure to the compiler, there is no guarantee it won't be
optimized out of the program.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L39)

---

## println

Defined in [`Std.Print`](../print/)

```ante
(println: fn (ref 'x t) {Display t e} -> Unit can Print, e) (x: ref 'x t) {(_: Display t e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L52)

---

## iter

Defined in [`Std.Stream`](../stream/)

```ante
iter (stream: s) {_: Stream s a e} (f: fn a [env] -> Unit can e2) {_: Drop env e2}: Unit can e, e2
```

Consumes the given stream, applying `f` to each element

E.g. `iter (iota 5) print` will print `01234`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L49)

---

## for

Defined in [`Std.Stream`](../stream/)

```ante
for (stream: s) {_: Stream s a e} (f: fn a [env] -> r can Loop, e) {_: Drop env e} {_: Drop r e}: Unit can e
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

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L65)

---

## while

Defined in [`Std.Stream`](../stream/)

```ante
while (condition: fn Unit [c] -> Bool can e) {_: Drop c e} (body: fn Unit [b] -> r can Loop, e) {_: Drop b e} {_: Drop r e}: Unit can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L76)

---

## map

Defined in [`Std.Stream`](../stream/)

```ante
(map: fn s {Stream s a e} (fn a [env] -> b can e2) {Drop env e2} -> (once fn Unit [s, ((Stream s a e), ((fn a [env] -> b can e2), (Drop env e2)))] -> Unit can e, e2, Emit b) is pure) (stream: s) {(_: Stream s a e)} (f: fn a [env] -> b can e2) {(_: Drop env e2)}
```

Applies `f` to each element from the stream, re-emitting each result.

Given `a1, a2, .., aN`, emit `f a1, f a2, .., f aN`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L86)

---

## filter

Defined in [`Std.Stream`](../stream/)

```ante
(filter: fn s {Stream s a e} {Drop a d} (fn (ref 'a a) [env] -> Bool can _) {Drop env d} -> (once fn Unit [s, ((Stream s a e), ((Drop a d), ((fn (ref 'a a) [env] -> Bool can _), (Drop env d))))] -> Unit can e, Emit a, d, _) is pure) (stream: s) {(_: Stream s a e)} {(_: Drop a d)} (f: fn (ref 'a a) [env] -> Bool can _) {(_: Drop env d)}
```

Re-emits only the elements from the original stream for which `f elem` is true

E.g. `filter (iota 5) (_ > 2)` will emit `3` and `4`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L95)

---

## foldl

Defined in [`Std.Stream`](../stream/)

```ante
foldl (stream: s) {_: Stream s b e} (initial: a) (f: fn a b [env] -> a can e) {_: Drop env e}: a can e
```

Given `a1, a2, .., aN` and an initial value `initial`, return `(f (.. (f (f initial a1) a2) ..) aN)`

Unlike `foldr`, `foldl` is tail-resumptive and thus more efficient. If `f` is commutative, prefer
`foldl` over `foldr`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L125)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## copy_range

```ante
impl copy_range {_: Copy t}: Copy (Range t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L83)

---

## extract_ptr_usz

```ante
impl extract_ptr_usz: Extract (ref 'p Ptr t) Usz (ref 'p! t) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L142)

---

## extract_string

```ante
impl extract_string: Extract (ref 's String) Usz (ref 's! Char) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L145)

---

## copy_i8

```ante
impl copy_i8: Copy I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L166)

---

## copy_i16

```ante
impl copy_i16: Copy I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L167)

---

## copy_i32

```ante
impl copy_i32: Copy I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L168)

---

## copy_i64

```ante
impl copy_i64: Copy I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L169)

---

## copy_isz

```ante
impl copy_isz: Copy Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L170)

---

## copy_u8

```ante
impl copy_u8: Copy U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L171)

---

## copy_u16

```ante
impl copy_u16: Copy U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L172)

---

## copy_u32

```ante
impl copy_u32: Copy U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L173)

---

## copy_u64

```ante
impl copy_u64: Copy U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L174)

---

## copy_usz

```ante
impl copy_usz: Copy Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L175)

---

## copy_f32

```ante
impl copy_f32: Copy F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L177)

---

## copy_f64

```ante
impl copy_f64: Copy F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L178)

---

## copy_unit

```ante
impl copy_unit: Copy Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L180)

---

## copy_bool

```ante
impl copy_bool: Copy Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L181)

---

## copy_char

```ante
impl copy_char: Copy Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L182)

---

## copy_ptr

```ante
impl copy_ptr: Copy (Ptr t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L184)

---

## copy_ref

```ante
impl copy_ref: Copy (ref t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L185)

---

## copy_pair

```ante
impl copy_pair {_: Copy a} {_: Copy b}: Copy (a, b)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L187)

---

## copy_maybe

```ante
impl copy_maybe {_: Copy a}: Copy (Maybe a)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L190)

---

## clone_i8

```ante
impl clone_i8: Clone I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L195)

---

## clone_i16

```ante
impl clone_i16: Clone I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L196)

---

## clone_i32

```ante
impl clone_i32: Clone I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L197)

---

## clone_i64

```ante
impl clone_i64: Clone I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L198)

---

## clone_isz

```ante
impl clone_isz: Clone Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L199)

---

## clone_u8

```ante
impl clone_u8: Clone U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L200)

---

## clone_u16

```ante
impl clone_u16: Clone U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L201)

---

## clone_u32

```ante
impl clone_u32: Clone U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L202)

---

## clone_u64

```ante
impl clone_u64: Clone U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L203)

---

## clone_usz

```ante
impl clone_usz: Clone Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L204)

---

## clone_f32

```ante
impl clone_f32: Clone F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L205)

---

## clone_f64

```ante
impl clone_f64: Clone F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L206)

---

## clone_unit

```ante
impl clone_unit: Clone Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L207)

---

## clone_bool

```ante
impl clone_bool: Clone Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L208)

---

## clone_char

```ante
impl clone_char: Clone Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L209)

---

## clone_ptr

```ante
impl clone_ptr: Clone (Ptr t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L210)

---

## clone_ref

```ante
impl clone_ref: Clone (ref t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L211)

---

## clone_pair

```ante
impl clone_pair {_: Clone a} {_: Clone b}: Clone (a, b)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L213)

---

## clone_maybe

```ante
impl clone_maybe {_: Clone a}: Clone (Maybe a)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L216)

---

## drop_i8

```ante
impl drop_i8: Drop I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L221)

---

## drop_i16

```ante
impl drop_i16: Drop I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L222)

---

## drop_i32

```ante
impl drop_i32: Drop I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L223)

---

## drop_i64

```ante
impl drop_i64: Drop I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L224)

---

## drop_isz

```ante
impl drop_isz: Drop Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L225)

---

## drop_u8

```ante
impl drop_u8: Drop U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L226)

---

## drop_u16

```ante
impl drop_u16: Drop U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L227)

---

## drop_u32

```ante
impl drop_u32: Drop U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L228)

---

## drop_u64

```ante
impl drop_u64: Drop U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L229)

---

## drop_usz

```ante
impl drop_usz: Drop Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L230)

---

## drop_f32

```ante
impl drop_f32: Drop F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L231)

---

## drop_f64

```ante
impl drop_f64: Drop F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L232)

---

## drop_unit

```ante
impl drop_unit: Drop Unit pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L233)

---

## drop_bool

```ante
impl drop_bool: Drop Bool pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L234)

---

## drop_char

```ante
impl drop_char: Drop Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L235)

---

## drop_ptr

```ante
impl drop_ptr: Drop (Ptr t) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L236)

---

## drop_pair

```ante
impl drop_pair {_: Drop a e} {_: Drop b e}: Drop (a, b) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L238)

---

## drop_maybe

```ante
impl drop_maybe {_: Drop t e}: Drop (Maybe t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L241)

---

## drop_result

```ante
impl drop_result {_: Drop t e} {_: Drop error e}: Drop (Result t error) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L244)

---

## insert_ptr_usz

```ante
impl insert_ptr_usz: Insert (mut 'p Ptr t) Usz t (Mutate 'p!)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Prelude.an#L251)

---

## extract_array

Defined in [`Std.Array`](../array/)

```ante
impl extract_array: Extract (ref 'a Array n t) Usz (ref 'a t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L39)

---

## insert_array

Defined in [`Std.Array`](../array/)

```ante
impl insert_array: Insert (mut 'a Array n t) Usz t Panic & Mutate 'a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L42)

---

## copy_array

Defined in [`Std.Array`](../array/)

```ante
impl copy_array {_: Copy t}: Copy (Array n t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L45)

---

## drop_array

Defined in [`Std.Array`](../array/)

```ante
impl drop_array {_: Drop t e}: Drop (Array n t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L48)

---

## cmp_array

Defined in [`Std.Array`](../array/)

```ante
impl cmp_array {_: Cmp t}: Cmp (Array n t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L53)

---

## print_array

Defined in [`Std.Array`](../array/)

```ante
impl print_array {_: Display t e}: Display (Array n t) Panic & e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L62)

---

## copy_clock

Defined in [`Std.C`](../c/)

```ante
impl copy_clock: Copy Clock
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L103)

---

## cast_same

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_same: Cast a a pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L20)

---

## cast_ptr_usz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_ptr_usz: Cast (Ptr a) Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L23)

---

## cast_usz_ptr

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_ptr: Cast Usz (Ptr a) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L26)

---

## cast_u8_u16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_u16: Cast U8 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L31)

---

## cast_u8_u32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_u32: Cast U8 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L32)

---

## cast_u8_u64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_u64: Cast U8 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L33)

---

## cast_u8_usz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_usz: Cast U8 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L34)

---

## cast_u16_u8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_u8: Cast U16 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L36)

---

## cast_u16_u32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_u32: Cast U16 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L37)

---

## cast_u16_u64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_u64: Cast U16 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L38)

---

## cast_u16_usz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_usz: Cast U16 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L39)

---

## cast_u32_u8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_u8: Cast U32 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L41)

---

## cast_u32_u16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_u16: Cast U32 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L42)

---

## cast_u32_u64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_u64: Cast U32 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L43)

---

## cast_u32_usz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_usz: Cast U32 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L44)

---

## cast_u64_u8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_u8: Cast U64 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L46)

---

## cast_u64_u16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_u16: Cast U64 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L47)

---

## cast_u64_u32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_u32: Cast U64 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L48)

---

## cast_u64_usz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_usz: Cast U64 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L49)

---

## cast_usz_u8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_u8: Cast Usz U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L51)

---

## cast_usz_u16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_u16: Cast Usz U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L52)

---

## cast_usz_u32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_u32: Cast Usz U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L53)

---

## cast_usz_u64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_u64: Cast Usz U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L54)

---

## cast_u8_i32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_i32: Cast U8 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L56)

---

## cast_i8_i16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_i16: Cast I8 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L59)

---

## cast_i8_i32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_i32: Cast I8 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L60)

---

## cast_i8_i64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_i64: Cast I8 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L61)

---

## cast_i8_isz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_isz: Cast I8 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L62)

---

## cast_i16_i8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_i8: Cast I16 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L64)

---

## cast_i16_i32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_i32: Cast I16 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L65)

---

## cast_i16_i64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_i64: Cast I16 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L66)

---

## cast_i16_isz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_isz: Cast I16 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L67)

---

## cast_i32_i8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_i8: Cast I32 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L69)

---

## cast_i32_i16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_i16: Cast I32 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L70)

---

## cast_i32_i64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_i64: Cast I32 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L71)

---

## cast_i32_isz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_isz: Cast I32 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L72)

---

## cast_i64_i8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_i8: Cast I64 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L74)

---

## cast_i64_i16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_i16: Cast I64 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L75)

---

## cast_i64_i32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_i32: Cast I64 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L76)

---

## cast_i64_isz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_isz: Cast I64 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L77)

---

## cast_isz_i8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_i8: Cast Isz I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L79)

---

## cast_isz_i16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_i16: Cast Isz I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L80)

---

## cast_isz_i32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_i32: Cast Isz I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L81)

---

## cast_isz_i64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_i64: Cast Isz I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L82)

---

## cast_i8_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_f32: Cast I8 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L85)

---

## cast_i16_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_f32: Cast I16 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L86)

---

## cast_i32_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_f32: Cast I32 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L87)

---

## cast_i64_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_f32: Cast I64 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L88)

---

## cast_isz_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_f32: Cast Isz F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L89)

---

## cast_i8_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_f64: Cast I8 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L90)

---

## cast_i16_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_f64: Cast I16 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L91)

---

## cast_i32_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_f64: Cast I32 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L92)

---

## cast_i64_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_f64: Cast I64 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L93)

---

## cast_isz_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_f64: Cast Isz F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L94)

---

## cast_u8_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_f32: Cast U8 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L96)

---

## cast_u16_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_f32: Cast U16 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L97)

---

## cast_u32_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_f32: Cast U32 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L98)

---

## cast_u64_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_f32: Cast U64 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L99)

---

## cast_usz_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_f32: Cast Usz F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L100)

---

## cast_u8_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_f64: Cast U8 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L101)

---

## cast_u16_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_f64: Cast U16 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L102)

---

## cast_u32_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_f64: Cast U32 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L103)

---

## cast_u64_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_f64: Cast U64 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L104)

---

## cast_usz_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_f64: Cast Usz F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L105)

---

## cast_f32_i8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_i8: Cast F32 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L107)

---

## cast_f32_i16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_i16: Cast F32 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L108)

---

## cast_f32_i32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_i32: Cast F32 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L109)

---

## cast_f32_i64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_i64: Cast F32 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L110)

---

## cast_f32_isz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_isz: Cast F32 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L111)

---

## cast_f64_i8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_i8: Cast F64 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L112)

---

## cast_f64_i16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_i16: Cast F64 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L113)

---

## cast_f64_i32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_i32: Cast F64 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L114)

---

## cast_f64_i64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_i64: Cast F64 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L115)

---

## cast_f64_isz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_isz: Cast F64 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L116)

---

## cast_f32_u8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_u8: Cast F32 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L118)

---

## cast_f32_u16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_u16: Cast F32 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L119)

---

## cast_f32_u32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_u32: Cast F32 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L120)

---

## cast_f32_u64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_u64: Cast F32 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L121)

---

## cast_f32_usz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_usz: Cast F32 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L122)

---

## cast_f64_u8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_u8: Cast F64 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L123)

---

## cast_f64_u16

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_u16: Cast F64 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L124)

---

## cast_f64_u32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_u32: Cast F64 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L125)

---

## cast_f64_u64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_u64: Cast F64 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L126)

---

## cast_f64_usz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_usz: Cast F64 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L127)

---

## cast_f64_f32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_f32: Cast F64 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L129)

---

## cast_f32_f64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_f64: Cast F32 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L130)

---

## cast_i8_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_char: Cast I8 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L133)

---

## cast_i16_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_char: Cast I16 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L134)

---

## cast_i32_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_char: Cast I32 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L135)

---

## cast_i64_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_char: Cast I64 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L136)

---

## cast_isz_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_char: Cast Isz Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L137)

---

## cast_u8_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_char: Cast U8 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L139)

---

## cast_u16_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_char: Cast U16 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L140)

---

## cast_u32_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_char: Cast U32 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L141)

---

## cast_u64_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_char: Cast U64 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L142)

---

## cast_usz_char

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_char: Cast Usz Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L143)

---

## cast_i32_usz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_usz: Cast I32 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L146)

---

## cast_usz_i64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_i64: Cast Usz I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L151)

---

## cast_i64_usz

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_usz: Cast I64 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L152)

---

## cast_char_u8

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_char_u8: Cast Char U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L155)

---

## cast_char_i32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_char_i32: Cast Char I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L156)

---

## cast_char_u64

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_char_u64: Cast Char U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L157)

---

## cast_bool_i32

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_bool_i32: Cast Bool I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L159)

---

## cast_u8_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u8_string: Cast U8 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L191)

---

## cast_u16_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u16_string: Cast U16 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L192)

---

## cast_u32_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u32_string: Cast U32 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L193)

---

## cast_u64_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_u64_string: Cast U64 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L194)

---

## cast_usz_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_usz_string: Cast Usz String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L195)

---

## cast_i8_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i8_string: Cast I8 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L196)

---

## cast_i16_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i16_string: Cast I16 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L197)

---

## cast_i32_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i32_string: Cast I32 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L198)

---

## cast_i64_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_i64_string: Cast I64 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L199)

---

## cast_isz_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_isz_string: Cast Isz String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L200)

---

## cast_char_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_char_string: Cast Char String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L202)

---

## cast_bool_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_bool_string: Cast Bool String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L208)

---

## cast_f32_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f32_string: Cast F32 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L219)

---

## cast_f64_string

Defined in [`Std.Cast`](../cast/)

```ante
impl cast_f64_string: Cast F64 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L222)

---

## try_cast_from_cast

Defined in [`Std.Cast`](../cast/)

```ante
impl try_cast_from_cast {_: Cast a b e}: TryCast a b e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L229)

---

## try_cast_i64_u64

Defined in [`Std.Cast`](../cast/)

```ante
impl try_cast_i64_u64: TryCast I64 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L232)

---

## try_cast_u64

Defined in [`Std.Cast`](../cast/)

```ante
impl try_cast_u64: TryCast U64 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L237)

---

## print_vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl print_vec {p: Display t e}: Display (Vec t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L329)

---

## extract_vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl extract_vec: Extract (ref 'v Vec t) Usz (ref 'v! t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L339)

---

## insert_vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl insert_vec {_: Drop t e}: Insert (mut 'v Vec t) Usz t Panic & Mutate 'v! & e
```

Note that this impl is different from `insert`.
insert will insert into a slot, moving the previous element and each
element after to the right. This `Insert` implementation will instead
directly mutate the element at the given index to the new element.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L349)

---

## stream_vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl stream_vec: Stream (Vec a) a pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L354)

---

## stream_ref_vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl stream_ref_vec: Stream (ref 'v Vec a) (ref 'v! a) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L364)

---

## clone_vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl clone_vec {_: Clone t}: Clone (Vec t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L369)

---

## drop_vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl drop_vec {_: Drop t e}: Drop (Vec t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L379)

---

## eq_vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl eq_vec {_: Eq t e}: Eq (Vec t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L387)

---

## cmp_vec

Defined in [`Std.Collections.Vec`](../vec/)

```ante
impl cmp_vec {_: Cmp t}: Cmp (Vec t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Vec.an#L399)

---

## hash_string

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_string: Hash String
```

FNV-1a 64-bit with an offset basis of 14695981039346656037 (0xcbf29ce484222325),
and prime of 1099511628211 (0x100000001b3).

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L12)

---

## hash_u64

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_u64: Hash U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L20)

---

## hash_u8

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_u8: Hash U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L23)

---

## hash_u16

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_u16: Hash U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L26)

---

## hash_u32

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_u32: Hash U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L29)

---

## hash_usz

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_usz: Hash Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L32)

---

## hash_i8

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_i8: Hash I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L35)

---

## hash_i16

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_i16: Hash I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L38)

---

## hash_i32

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_i32: Hash I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L41)

---

## hash_i64

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_i64: Hash I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L44)

---

## hash_isz

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_isz: Hash Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L47)

---

## hash_f32

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_f32: Hash F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L50)

---

## hash_f64

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_f64: Hash F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L53)

---

## hash_bool

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_bool: Hash Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L56)

---

## hash_char

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_char: Hash Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L59)

---

## hash_pair

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_pair {_: Hash a} {_: Hash b}: Hash (a, b)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L68)

---

## hash_maybe

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_maybe {_: Hash a}: Hash (Maybe a)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L71)

---

## hash_result

Defined in [`Std.Hash`](../hash/)

```ante
impl hash_result {_: Hash a} {_: Hash e}: Hash (Result a e)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Hash.an#L77)

---

## copy_type

Defined in [`Std.Mem`](../mem/)

```ante
impl copy_type: Copy (Type t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L3)

---

## add_i8

Defined in [`Std.Num`](../num/)

```ante
impl add_i8: Add I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L3)

---

## add_i16

Defined in [`Std.Num`](../num/)

```ante
impl add_i16: Add I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L4)

---

## add_i32

Defined in [`Std.Num`](../num/)

```ante
impl add_i32: Add I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L5)

---

## add_i64

Defined in [`Std.Num`](../num/)

```ante
impl add_i64: Add I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L6)

---

## add_isz

Defined in [`Std.Num`](../num/)

```ante
impl add_isz: Add Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L7)

---

## add_u8

Defined in [`Std.Num`](../num/)

```ante
impl add_u8: Add U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L8)

---

## add_u16

Defined in [`Std.Num`](../num/)

```ante
impl add_u16: Add U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L9)

---

## add_u32

Defined in [`Std.Num`](../num/)

```ante
impl add_u32: Add U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L10)

---

## add_u64

Defined in [`Std.Num`](../num/)

```ante
impl add_u64: Add U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L11)

---

## add_usz

Defined in [`Std.Num`](../num/)

```ante
impl add_usz: Add Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L12)

---

## add_f32

Defined in [`Std.Num`](../num/)

```ante
impl add_f32: Add F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L13)

---

## add_f64

Defined in [`Std.Num`](../num/)

```ante
impl add_f64: Add F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L14)

---

## sub_i8

Defined in [`Std.Num`](../num/)

```ante
impl sub_i8: Sub I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L17)

---

## sub_i16

Defined in [`Std.Num`](../num/)

```ante
impl sub_i16: Sub I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L18)

---

## sub_i32

Defined in [`Std.Num`](../num/)

```ante
impl sub_i32: Sub I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L19)

---

## sub_i64

Defined in [`Std.Num`](../num/)

```ante
impl sub_i64: Sub I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L20)

---

## sub_isz

Defined in [`Std.Num`](../num/)

```ante
impl sub_isz: Sub Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L21)

---

## sub_u8

Defined in [`Std.Num`](../num/)

```ante
impl sub_u8: Sub U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L22)

---

## sub_u16

Defined in [`Std.Num`](../num/)

```ante
impl sub_u16: Sub U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L23)

---

## sub_u32

Defined in [`Std.Num`](../num/)

```ante
impl sub_u32: Sub U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L24)

---

## sub_u64

Defined in [`Std.Num`](../num/)

```ante
impl sub_u64: Sub U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L25)

---

## sub_usz

Defined in [`Std.Num`](../num/)

```ante
impl sub_usz: Sub Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L26)

---

## sub_f32

Defined in [`Std.Num`](../num/)

```ante
impl sub_f32: Sub F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L27)

---

## sub_f64

Defined in [`Std.Num`](../num/)

```ante
impl sub_f64: Sub F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L28)

---

## mul_i8

Defined in [`Std.Num`](../num/)

```ante
impl mul_i8: Mul I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L31)

---

## mul_i16

Defined in [`Std.Num`](../num/)

```ante
impl mul_i16: Mul I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L32)

---

## mul_i32

Defined in [`Std.Num`](../num/)

```ante
impl mul_i32: Mul I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L33)

---

## mul_i64

Defined in [`Std.Num`](../num/)

```ante
impl mul_i64: Mul I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L34)

---

## mul_isz

Defined in [`Std.Num`](../num/)

```ante
impl mul_isz: Mul Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L35)

---

## mul_u8

Defined in [`Std.Num`](../num/)

```ante
impl mul_u8: Mul U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L36)

---

## mul_u16

Defined in [`Std.Num`](../num/)

```ante
impl mul_u16: Mul U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L37)

---

## mul_u32

Defined in [`Std.Num`](../num/)

```ante
impl mul_u32: Mul U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L38)

---

## mul_u64

Defined in [`Std.Num`](../num/)

```ante
impl mul_u64: Mul U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L39)

---

## mul_usz

Defined in [`Std.Num`](../num/)

```ante
impl mul_usz: Mul Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L40)

---

## mul_f32

Defined in [`Std.Num`](../num/)

```ante
impl mul_f32: Mul F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L41)

---

## mul_f64

Defined in [`Std.Num`](../num/)

```ante
impl mul_f64: Mul F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L42)

---

## div_i8

Defined in [`Std.Num`](../num/)

```ante
impl div_i8: Div I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L45)

---

## div_i16

Defined in [`Std.Num`](../num/)

```ante
impl div_i16: Div I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L46)

---

## div_i32

Defined in [`Std.Num`](../num/)

```ante
impl div_i32: Div I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L47)

---

## div_i64

Defined in [`Std.Num`](../num/)

```ante
impl div_i64: Div I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L48)

---

## div_isz

Defined in [`Std.Num`](../num/)

```ante
impl div_isz: Div Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L49)

---

## div_u8

Defined in [`Std.Num`](../num/)

```ante
impl div_u8: Div U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L50)

---

## div_u16

Defined in [`Std.Num`](../num/)

```ante
impl div_u16: Div U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L51)

---

## div_u32

Defined in [`Std.Num`](../num/)

```ante
impl div_u32: Div U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L52)

---

## div_u64

Defined in [`Std.Num`](../num/)

```ante
impl div_u64: Div U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L53)

---

## div_usz

Defined in [`Std.Num`](../num/)

```ante
impl div_usz: Div Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L54)

---

## div_f32

Defined in [`Std.Num`](../num/)

```ante
impl div_f32: Div F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L55)

---

## div_f64

Defined in [`Std.Num`](../num/)

```ante
impl div_f64: Div F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L56)

---

## mod_i8

Defined in [`Std.Num`](../num/)

```ante
impl mod_i8: Mod I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L59)

---

## mod_i16

Defined in [`Std.Num`](../num/)

```ante
impl mod_i16: Mod I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L60)

---

## mod_i32

Defined in [`Std.Num`](../num/)

```ante
impl mod_i32: Mod I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L61)

---

## mod_i64

Defined in [`Std.Num`](../num/)

```ante
impl mod_i64: Mod I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L62)

---

## mod_isz

Defined in [`Std.Num`](../num/)

```ante
impl mod_isz: Mod Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L63)

---

## mod_u8

Defined in [`Std.Num`](../num/)

```ante
impl mod_u8: Mod U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L64)

---

## mod_u16

Defined in [`Std.Num`](../num/)

```ante
impl mod_u16: Mod U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L65)

---

## mod_u32

Defined in [`Std.Num`](../num/)

```ante
impl mod_u32: Mod U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L66)

---

## mod_u64

Defined in [`Std.Num`](../num/)

```ante
impl mod_u64: Mod U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L67)

---

## mod_usz

Defined in [`Std.Num`](../num/)

```ante
impl mod_usz: Mod Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L68)

---

## eq_i8

Defined in [`Std.Num`](../num/)

```ante
impl eq_i8: Eq I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L76)

---

## eq_i16

Defined in [`Std.Num`](../num/)

```ante
impl eq_i16: Eq I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L77)

---

## eq_i32

Defined in [`Std.Num`](../num/)

```ante
impl eq_i32: Eq I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L78)

---

## eq_i64

Defined in [`Std.Num`](../num/)

```ante
impl eq_i64: Eq I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L79)

---

## eq_isz

Defined in [`Std.Num`](../num/)

```ante
impl eq_isz: Eq Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L80)

---

## eq_u8

Defined in [`Std.Num`](../num/)

```ante
impl eq_u8: Eq U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L81)

---

## eq_u16

Defined in [`Std.Num`](../num/)

```ante
impl eq_u16: Eq U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L82)

---

## eq_u32

Defined in [`Std.Num`](../num/)

```ante
impl eq_u32: Eq U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L83)

---

## eq_u64

Defined in [`Std.Num`](../num/)

```ante
impl eq_u64: Eq U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L84)

---

## eq_usz

Defined in [`Std.Num`](../num/)

```ante
impl eq_usz: Eq Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L85)

---

## eq_f32

Defined in [`Std.Num`](../num/)

```ante
impl eq_f32: Eq F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L86)

---

## eq_f64

Defined in [`Std.Num`](../num/)

```ante
impl eq_f64: Eq F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L87)

---

## eq_char

Defined in [`Std.Num`](../num/)

```ante
impl eq_char: Eq Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L89)

---

## eq_bool

Defined in [`Std.Num`](../num/)

```ante
impl eq_bool: Eq Bool pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L90)

---

## eq_ref

Defined in [`Std.Num`](../num/)

```ante
impl eq_ref {_: Eq t e}: Eq (ref t) e
```

References are equal if their elements are equal

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L93)

---

## eq_ptr

Defined in [`Std.Num`](../num/)

```ante
impl eq_ptr: Eq (Ptr t) pure
```

Pointers are equal if their addresses are equal

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L97)

---

## eq_maybe

Defined in [`Std.Num`](../num/)

```ante
impl eq_maybe {_: Eq e2 e}: Eq (Maybe e2) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L100)

---

## eq_pair

Defined in [`Std.Num`](../num/)

```ante
impl eq_pair {_: Eq a e} {_: Eq b e}: Eq (a, b) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L107)

---

## not_bool

Defined in [`Std.Num`](../num/)

```ante
impl not_bool: Not Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L115)

---

## not_i32

Defined in [`Std.Num`](../num/)

```ante
impl not_i32: Not I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L118)

---

## cmp_i8

Defined in [`Std.Num`](../num/)

```ante
impl cmp_i8: Cmp I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L129)

---

## cmp_i16

Defined in [`Std.Num`](../num/)

```ante
impl cmp_i16: Cmp I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L130)

---

## cmp_i32

Defined in [`Std.Num`](../num/)

```ante
impl cmp_i32: Cmp I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L131)

---

## cmp_i64

Defined in [`Std.Num`](../num/)

```ante
impl cmp_i64: Cmp I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L132)

---

## cmp_isz

Defined in [`Std.Num`](../num/)

```ante
impl cmp_isz: Cmp Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L133)

---

## cmp_u8

Defined in [`Std.Num`](../num/)

```ante
impl cmp_u8: Cmp U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L135)

---

## cmp_u16

Defined in [`Std.Num`](../num/)

```ante
impl cmp_u16: Cmp U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L136)

---

## cmp_u32

Defined in [`Std.Num`](../num/)

```ante
impl cmp_u32: Cmp U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L137)

---

## cmp_u64

Defined in [`Std.Num`](../num/)

```ante
impl cmp_u64: Cmp U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L138)

---

## cmp_usz

Defined in [`Std.Num`](../num/)

```ante
impl cmp_usz: Cmp Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L139)

---

## cmp_f32

Defined in [`Std.Num`](../num/)

```ante
impl cmp_f32: Cmp F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L141)

---

## cmp_f64

Defined in [`Std.Num`](../num/)

```ante
impl cmp_f64: Cmp F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L142)

---

## cmp_char

Defined in [`Std.Num`](../num/)

```ante
impl cmp_char: Cmp Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L144)

---

## cmp_pair

Defined in [`Std.Num`](../num/)

```ante
impl cmp_pair {ca: Cmp a} {cb: Cmp b}: Cmp (a, b)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L146)

---

## num_i8

Defined in [`Std.Num`](../num/)

```ante
impl num_i8: Num I8 add_i8 sub_i8 mul_i8 div_i8 eq_i8 cmp_i8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L169)

---

## num_i16

Defined in [`Std.Num`](../num/)

```ante
impl num_i16: Num I16 add_i16 sub_i16 mul_i16 div_i16 eq_i16 cmp_i16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L179)

---

## num_i32

Defined in [`Std.Num`](../num/)

```ante
impl num_i32: Num I32 add_i32 sub_i32 mul_i32 div_i32 eq_i32 cmp_i32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L189)

---

## num_i64

Defined in [`Std.Num`](../num/)

```ante
impl num_i64: Num I64 add_i64 sub_i64 mul_i64 div_i64 eq_i64 cmp_i64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L199)

---

## num_isz

Defined in [`Std.Num`](../num/)

```ante
impl num_isz: Num Isz add_isz sub_isz mul_isz div_isz eq_isz cmp_isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L209)

---

## num_u8

Defined in [`Std.Num`](../num/)

```ante
impl num_u8: Num U8 add_u8 sub_u8 mul_u8 div_u8 eq_u8 cmp_u8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L219)

---

## num_u16

Defined in [`Std.Num`](../num/)

```ante
impl num_u16: Num U16 add_u16 sub_u16 mul_u16 div_u16 eq_u16 cmp_u16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L229)

---

## num_u32

Defined in [`Std.Num`](../num/)

```ante
impl num_u32: Num U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L239)

---

## num_u64

Defined in [`Std.Num`](../num/)

```ante
impl num_u64: Num U64 add_u64 sub_u64 mul_u64 div_u64 eq_u64 cmp_u64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L249)

---

## num_usz

Defined in [`Std.Num`](../num/)

```ante
impl num_usz: Num Usz add_usz sub_usz mul_usz div_usz eq_usz cmp_usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L259)

---

## num_f32

Defined in [`Std.Num`](../num/)

```ante
impl num_f32: Num F32 add_f32 sub_f32 mul_f32 div_f32 eq_f32 cmp_f32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L269)

---

## num_f64

Defined in [`Std.Num`](../num/)

```ante
impl num_f64: Num F64 add_f64 sub_f64 mul_f64 div_f64 eq_f64 cmp_f64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L279)

---

## wrapping_i8

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_i8: Wrapping I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L294)

---

## wrapping_i16

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_i16: Wrapping I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L299)

---

## wrapping_i32

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_i32: Wrapping I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L304)

---

## wrapping_i64

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_i64: Wrapping I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L309)

---

## wrapping_isz

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_isz: Wrapping Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L314)

---

## wrapping_u8

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_u8: Wrapping U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L319)

---

## wrapping_u16

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_u16: Wrapping U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L324)

---

## wrapping_u32

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_u32: Wrapping U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L329)

---

## wrapping_u64

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_u64: Wrapping U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L334)

---

## wrapping_usz

Defined in [`Std.Num`](../num/)

```ante
impl wrapping_usz: Wrapping Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L339)

---

## print_i8

Defined in [`Std.Print`](../print/)

```ante
impl print_i8: Display I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L56)

---

## print_i16

Defined in [`Std.Print`](../print/)

```ante
impl print_i16: Display I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L58)

---

## print_i32

Defined in [`Std.Print`](../print/)

```ante
impl print_i32: Display I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L60)

---

## print_i64

Defined in [`Std.Print`](../print/)

```ante
impl print_i64: Display I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L62)

---

## print_u8

Defined in [`Std.Print`](../print/)

```ante
impl print_u8: Display U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L65)

---

## print_u16

Defined in [`Std.Print`](../print/)

```ante
impl print_u16: Display U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L67)

---

## print_u32

Defined in [`Std.Print`](../print/)

```ante
impl print_u32: Display U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L69)

---

## print_u64

Defined in [`Std.Print`](../print/)

```ante
impl print_u64: Display U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L71)

---

## print_usz

Defined in [`Std.Print`](../print/)

```ante
impl print_usz: Display Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L73)

---

## print_isz

Defined in [`Std.Print`](../print/)

```ante
impl print_isz: Display Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L77)

---

## print_char

Defined in [`Std.Print`](../print/)

```ante
impl print_char: Display Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L80)

---

## print_f64

Defined in [`Std.Print`](../print/)

```ante
impl print_f64: Display F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L83)

---

## print_f32

Defined in [`Std.Print`](../print/)

```ante
impl print_f32: Display F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L85)

---

## print_pair

Defined in [`Std.Print`](../print/)

```ante
impl print_pair {_: Display a e} {_: Display b e}: Display (a, b) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L88)

---

## print_string

Defined in [`Std.Print`](../print/)

```ante
impl print_string: Display String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L95)

---

## print_maybe

Defined in [`Std.Print`](../print/)

```ante
impl print_maybe {_: Display a e}: Display (Maybe a) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L98)

---

## print_bool

Defined in [`Std.Print`](../print/)

```ante
impl print_bool: Display Bool pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L107)

---

## print_ref

Defined in [`Std.Print`](../print/)

```ante
impl print_ref {_: Display a e}: Display (ref a) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Print.an#L112)

---

## copy_slice

Defined in [`Std.Slice`](../slice/)

```ante
impl copy_slice: Copy (Slice 'a t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L31)

---

## extract_slice

Defined in [`Std.Slice`](../slice/)

```ante
impl extract_slice: Extract (Slice 'a t) Usz (ref 'a t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L34)

---

## extract_ref_slice

Defined in [`Std.Slice`](../slice/)

```ante
impl extract_ref_slice: Extract (ref 'r Slice 'a t) Usz (ref 'a t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L40)

---

## insert_slice

Defined in [`Std.Slice`](../slice/)

```ante
impl insert_slice {_: Drop t e}: Insert (MutSlice 'a t) Usz t Panic & Mutate 'a & e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L43)

---

## stream_slice

Defined in [`Std.Slice`](../slice/)

```ante
impl stream_slice: Stream (Slice 'a t) (ref 'a t) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L48)

---

## print_slice

Defined in [`Std.Slice`](../slice/)

```ante
impl print_slice {_: Display t e}: Display (Slice 'a t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L53)

---

## cmp_slice

Defined in [`Std.Slice`](../slice/)

```ante
impl cmp_slice {_: Cmp t}: Cmp (Slice 'a t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Slice.an#L61)

---

## stream_fn

Defined in [`Std.Stream`](../stream/)

```ante
impl stream_fn {_: Drop env e}: Stream (fn Unit [env] -> Unit can Emit a, e) a e
```

This is the most common stream impl. Most streams will just be thunks
that emit. This impl is most common in the middle of stream chains since
functions like `map` and `filter` return such thunks.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L22)

---

## stream_once_fn

Defined in [`Std.Stream`](../stream/)

```ante
impl stream_once_fn: Stream (once fn Unit [env] -> Unit can Emit a, e) a e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L25)

---

## stream_array

Defined in [`Std.Stream`](../stream/)

```ante
impl stream_array: Stream (Array n t) t pure
```

Emits each element in the array

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L29)

---

## stream_range

Defined in [`Std.Stream`](../stream/)

```ante
impl stream_range {n: Num t} {_: Copy t}: Stream (Range t) t pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Stream.an#L36)

---

## eq_string

Defined in [`Std.String`](../string/)

```ante
impl eq_string: Eq String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L101)

---

## cmp_string

Defined in [`Std.String`](../string/)

```ante
impl cmp_string: Cmp String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L525)

---

## append_string

Defined in [`Std.String`](../string/)

```ante
impl append_string: Append String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L532)

---

## clone_string

Defined in [`Std.String`](../string/)

```ante
impl clone_string: Clone String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L547)

---

## drop_string

Defined in [`Std.String`](../string/)

```ante
impl drop_string: Drop String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L553)

---

## copy_duration

Defined in [`Std.Time.Duration`](../duration/)

```ante
impl copy_duration: Copy Duration
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L4)

---

## copy_instant

Defined in [`Std.Time.Instant`](../instant/)

```ante
impl copy_instant: Copy Instant
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Instant.an#L9)

</details>

