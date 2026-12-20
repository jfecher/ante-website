+++
title = "Std.Num"
categories = ["docs"]
weight = 23
+++

```ante
import Std.Num
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an)

---

# Traits

---

## Add {#Add}

```ante
trait Add n =
    +: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L3)

---

## Sub {#Sub}

```ante
trait Sub n =
    -: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L30)

---

## Mul {#Mul}

```ante
trait Mul n =
    *: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L57)

---

## Div {#Div}

```ante
trait Div n =
    /: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L84)

---

## Mod {#Mod}

```ante
trait Mod n =
    %: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L111)

---

## Eq {#Eq}

```ante
trait Eq t (e: effect) =
    ==: fn (ref t) (ref t) -> Bool can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L140)

---

## Not {#Not}

```ante
trait Not t =
    not: fn t -> t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L197)

---

## Cmp {#Cmp}

```ante
trait Cmp a =
    <: fn (ref a) (ref a) -> Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L209)

---

## Num {#Num}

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

```ante
trait Wrapping n =
    wrapping_add: fn n n -> n
    wrapping_sub: fn n n -> n
    wrapping_mul: fn n n -> n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L411)

---

# Functions

---

## %% {#-25-25}

```ante
%% (a: t) (b: t) {_: Mod t} {_: Eq t e} {_: Cast U8 t e} {_: Copy t}: Bool can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L136)

---

## != {#-21-3D}

```ante
(!=: fn (ref 'l t) (ref 'r t) {Eq t e} -> Bool can e) (l: ref 'l t) (r: ref 'r t) {(_: Eq t e)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L194)

---

## > {#-3E}

```ante
(>: fn (ref 'a t) (ref 'b t) {Cmp t} -> Bool is pure) (a: ref 'a t) (b: ref 'b t) {(cmp: Cmp t)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L214)

---

## <= {#-3C-3D}

```ante
(<=: fn (ref 'a t) (ref 'b t) {Cmp t} -> Bool is pure) (a: ref 'a t) (b: ref 'b t) {(cmp: Cmp t)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L216)

---

## >= {#-3E-3D}

```ante
(>=: fn (ref 'a t) (ref 'b t) {Cmp t} -> Bool is pure) (a: ref 'a t) (b: ref 'b t) {(cmp: Cmp t)}
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L218)

---

## max {#max}

```ante
max (l: ref 'a t) (r: ref 'a t) {cmp: Cmp t}: ref 'a t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L263)

---

## min {#min}

```ante
min (l: ref 'a t) (r: ref 'a t) {cmp: Cmp t}: ref 'a t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L265)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## add_i8 {#add_i8}

```ante
impl add_i8: Add I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L5)

---

## add_i16 {#add_i16}

```ante
impl add_i16: Add I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L7)

---

## add_i32 {#add_i32}

```ante
impl add_i32: Add I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L9)

---

## add_i64 {#add_i64}

```ante
impl add_i64: Add I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L11)

---

## add_isz {#add_isz}

```ante
impl add_isz: Add Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L13)

---

## add_u8 {#add_u8}

```ante
impl add_u8: Add U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L15)

---

## add_u16 {#add_u16}

```ante
impl add_u16: Add U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L17)

---

## add_u32 {#add_u32}

```ante
impl add_u32: Add U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L19)

---

## add_u64 {#add_u64}

```ante
impl add_u64: Add U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L21)

---

## add_usz {#add_usz}

```ante
impl add_usz: Add Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L23)

---

## add_f32 {#add_f32}

```ante
impl add_f32: Add F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L25)

---

## add_f64 {#add_f64}

```ante
impl add_f64: Add F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L27)

---

## sub_i8 {#sub_i8}

```ante
impl sub_i8: Sub I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L32)

---

## sub_i16 {#sub_i16}

```ante
impl sub_i16: Sub I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L34)

---

## sub_i32 {#sub_i32}

```ante
impl sub_i32: Sub I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L36)

---

## sub_i64 {#sub_i64}

```ante
impl sub_i64: Sub I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L38)

---

## sub_isz {#sub_isz}

```ante
impl sub_isz: Sub Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L40)

---

## sub_u8 {#sub_u8}

```ante
impl sub_u8: Sub U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L42)

---

## sub_u16 {#sub_u16}

```ante
impl sub_u16: Sub U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L44)

---

## sub_u32 {#sub_u32}

```ante
impl sub_u32: Sub U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L46)

---

## sub_u64 {#sub_u64}

```ante
impl sub_u64: Sub U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L48)

---

## sub_usz {#sub_usz}

```ante
impl sub_usz: Sub Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L50)

---

## sub_f32 {#sub_f32}

```ante
impl sub_f32: Sub F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L52)

---

## sub_f64 {#sub_f64}

```ante
impl sub_f64: Sub F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L54)

---

## mul_i8 {#mul_i8}

```ante
impl mul_i8: Mul I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L59)

---

## mul_i16 {#mul_i16}

```ante
impl mul_i16: Mul I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L61)

---

## mul_i32 {#mul_i32}

```ante
impl mul_i32: Mul I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L63)

---

## mul_i64 {#mul_i64}

```ante
impl mul_i64: Mul I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L65)

---

## mul_isz {#mul_isz}

```ante
impl mul_isz: Mul Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L67)

---

## mul_u8 {#mul_u8}

```ante
impl mul_u8: Mul U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L69)

---

## mul_u16 {#mul_u16}

```ante
impl mul_u16: Mul U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L71)

---

## mul_u32 {#mul_u32}

```ante
impl mul_u32: Mul U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L73)

---

## mul_u64 {#mul_u64}

```ante
impl mul_u64: Mul U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L75)

---

## mul_usz {#mul_usz}

```ante
impl mul_usz: Mul Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L77)

---

## mul_f32 {#mul_f32}

```ante
impl mul_f32: Mul F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L79)

---

## mul_f64 {#mul_f64}

```ante
impl mul_f64: Mul F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L81)

---

## div_i8 {#div_i8}

```ante
impl div_i8: Div I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L86)

---

## div_i16 {#div_i16}

```ante
impl div_i16: Div I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L88)

---

## div_i32 {#div_i32}

```ante
impl div_i32: Div I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L90)

---

## div_i64 {#div_i64}

```ante
impl div_i64: Div I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L92)

---

## div_isz {#div_isz}

```ante
impl div_isz: Div Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L94)

---

## div_u8 {#div_u8}

```ante
impl div_u8: Div U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L96)

---

## div_u16 {#div_u16}

```ante
impl div_u16: Div U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L98)

---

## div_u32 {#div_u32}

```ante
impl div_u32: Div U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L100)

---

## div_u64 {#div_u64}

```ante
impl div_u64: Div U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L102)

---

## div_usz {#div_usz}

```ante
impl div_usz: Div Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L104)

---

## div_f32 {#div_f32}

```ante
impl div_f32: Div F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L106)

---

## div_f64 {#div_f64}

```ante
impl div_f64: Div F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L108)

---

## mod_i8 {#mod_i8}

```ante
impl mod_i8: Mod I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L113)

---

## mod_i16 {#mod_i16}

```ante
impl mod_i16: Mod I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L115)

---

## mod_i32 {#mod_i32}

```ante
impl mod_i32: Mod I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L117)

---

## mod_i64 {#mod_i64}

```ante
impl mod_i64: Mod I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L119)

---

## mod_isz {#mod_isz}

```ante
impl mod_isz: Mod Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L121)

---

## mod_u8 {#mod_u8}

```ante
impl mod_u8: Mod U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L123)

---

## mod_u16 {#mod_u16}

```ante
impl mod_u16: Mod U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L125)

---

## mod_u32 {#mod_u32}

```ante
impl mod_u32: Mod U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L127)

---

## mod_u64 {#mod_u64}

```ante
impl mod_u64: Mod U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L129)

---

## mod_usz {#mod_usz}

```ante
impl mod_usz: Mod Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L131)

---

## eq_i8 {#eq_i8}

```ante
impl eq_i8: Eq I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L142)

---

## eq_i16 {#eq_i16}

```ante
impl eq_i16: Eq I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L144)

---

## eq_i32 {#eq_i32}

```ante
impl eq_i32: Eq I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L146)

---

## eq_i64 {#eq_i64}

```ante
impl eq_i64: Eq I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L148)

---

## eq_isz {#eq_isz}

```ante
impl eq_isz: Eq Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L150)

---

## eq_u8 {#eq_u8}

```ante
impl eq_u8: Eq U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L152)

---

## eq_u16 {#eq_u16}

```ante
impl eq_u16: Eq U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L154)

---

## eq_u32 {#eq_u32}

```ante
impl eq_u32: Eq U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L156)

---

## eq_u64 {#eq_u64}

```ante
impl eq_u64: Eq U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L158)

---

## eq_usz {#eq_usz}

```ante
impl eq_usz: Eq Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L160)

---

## eq_f32 {#eq_f32}

```ante
impl eq_f32: Eq F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L162)

---

## eq_f64 {#eq_f64}

```ante
impl eq_f64: Eq F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L164)

---

## eq_char {#eq_char}

```ante
impl eq_char: Eq Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L167)

---

## eq_bool {#eq_bool}

```ante
impl eq_bool: Eq Bool pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L169)

---

## eq_ref {#eq_ref}

```ante
impl eq_ref {_: Eq t e}: Eq (ref t) e
```

References are equal if their elements are equal

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L173)

---

## eq_ptr {#eq_ptr}

```ante
impl eq_ptr: Eq (Ptr t) pure
```

Pointers are equal if their addresses are equal

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L178)

---

## eq_maybe {#eq_maybe}

```ante
impl eq_maybe {_: Eq e2 e}: Eq (Maybe e2) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L182)

---

## eq_pair {#eq_pair}

```ante
impl eq_pair {_: Eq a e} {_: Eq b e}: Eq (a, b) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L190)

---

## not_bool {#not_bool}

```ante
impl not_bool: Not Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L201)

---

## not_i32 {#not_i32}

```ante
impl not_i32: Not I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L205)

---

## cmp_i8 {#cmp_i8}

```ante
impl cmp_i8: Cmp I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L221)

---

## cmp_i16 {#cmp_i16}

```ante
impl cmp_i16: Cmp I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L223)

---

## cmp_i32 {#cmp_i32}

```ante
impl cmp_i32: Cmp I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L225)

---

## cmp_i64 {#cmp_i64}

```ante
impl cmp_i64: Cmp I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L227)

---

## cmp_isz {#cmp_isz}

```ante
impl cmp_isz: Cmp Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L229)

---

## cmp_u8 {#cmp_u8}

```ante
impl cmp_u8: Cmp U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L232)

---

## cmp_u16 {#cmp_u16}

```ante
impl cmp_u16: Cmp U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L234)

---

## cmp_u32 {#cmp_u32}

```ante
impl cmp_u32: Cmp U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L236)

---

## cmp_u64 {#cmp_u64}

```ante
impl cmp_u64: Cmp U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L238)

---

## cmp_usz {#cmp_usz}

```ante
impl cmp_usz: Cmp Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L240)

---

## cmp_f32 {#cmp_f32}

```ante
impl cmp_f32: Cmp F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L243)

---

## cmp_f64 {#cmp_f64}

```ante
impl cmp_f64: Cmp F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L245)

---

## cmp_char {#cmp_char}

```ante
impl cmp_char: Cmp Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L248)

---

## cmp_pair {#cmp_pair}

```ante
impl cmp_pair {ca: Cmp a} {cb: Cmp b}: Cmp (a, b)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L251)

---

## cmp_reverse {#cmp_reverse}

```ante
impl cmp_reverse {cmp: Cmp t}: Cmp t
```

Reverses the ordering of another `Cmp` impl. For example, `cmp_reverse cmp_i8` will
order integers from greatest to least instead of least to greatest.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L259)

---

## num_i8 {#num_i8}

```ante
impl num_i8: Num I8 add_i8 sub_i8 mul_i8 div_i8 eq_i8 cmp_i8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L279)

---

## num_i16 {#num_i16}

```ante
impl num_i16: Num I16 add_i16 sub_i16 mul_i16 div_i16 eq_i16 cmp_i16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L290)

---

## num_i32 {#num_i32}

```ante
impl num_i32: Num I32 add_i32 sub_i32 mul_i32 div_i32 eq_i32 cmp_i32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L301)

---

## num_i64 {#num_i64}

```ante
impl num_i64: Num I64 add_i64 sub_i64 mul_i64 div_i64 eq_i64 cmp_i64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L312)

---

## num_isz {#num_isz}

```ante
impl num_isz: Num Isz add_isz sub_isz mul_isz div_isz eq_isz cmp_isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L323)

---

## num_u8 {#num_u8}

```ante
impl num_u8: Num U8 add_u8 sub_u8 mul_u8 div_u8 eq_u8 cmp_u8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L334)

---

## num_u16 {#num_u16}

```ante
impl num_u16: Num U16 add_u16 sub_u16 mul_u16 div_u16 eq_u16 cmp_u16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L345)

---

## num_u32 {#num_u32}

```ante
impl num_u32: Num U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L356)

---

## num_u64 {#num_u64}

```ante
impl num_u64: Num U64 add_u64 sub_u64 mul_u64 div_u64 eq_u64 cmp_u64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L367)

---

## num_usz {#num_usz}

```ante
impl num_usz: Num Usz add_usz sub_usz mul_usz div_usz eq_usz cmp_usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L378)

---

## num_f32 {#num_f32}

```ante
impl num_f32: Num F32 add_f32 sub_f32 mul_f32 div_f32 eq_f32 cmp_f32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L389)

---

## num_f64 {#num_f64}

```ante
impl num_f64: Num F64 add_f64 sub_f64 mul_f64 div_f64 eq_f64 cmp_f64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L400)

---

## wrapping_i8 {#wrapping_i8}

```ante
impl wrapping_i8: Wrapping I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L417)

---

## wrapping_i16 {#wrapping_i16}

```ante
impl wrapping_i16: Wrapping I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L423)

---

## wrapping_i32 {#wrapping_i32}

```ante
impl wrapping_i32: Wrapping I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L429)

---

## wrapping_i64 {#wrapping_i64}

```ante
impl wrapping_i64: Wrapping I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L435)

---

## wrapping_isz {#wrapping_isz}

```ante
impl wrapping_isz: Wrapping Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L441)

---

## wrapping_u8 {#wrapping_u8}

```ante
impl wrapping_u8: Wrapping U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L447)

---

## wrapping_u16 {#wrapping_u16}

```ante
impl wrapping_u16: Wrapping U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L453)

---

## wrapping_u32 {#wrapping_u32}

```ante
impl wrapping_u32: Wrapping U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L459)

---

## wrapping_u64 {#wrapping_u64}

```ante
impl wrapping_u64: Wrapping U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L465)

---

## wrapping_usz {#wrapping_usz}

```ante
impl wrapping_usz: Wrapping Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Num.an#L471)

</details>

