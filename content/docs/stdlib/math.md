+++
title = "Std.Math"
categories = ["docs"]
weight = 21
+++

```ante
import Std.Math
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an)

---

# Traits

---

## CheckedNum {#CheckedNum}

```ante
trait CheckedNum t =
    checked_add: fn t t -> t can Fail
    checked_sub: fn t t -> t can Fail
    checked_mul: fn t t -> t can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L414)

---

## Bounded {#Bounded}

```ante
trait Bounded t =
    min: t
    max: t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L480)

---

# Functions

---

## sqrt {#sqrt}

```ante
sqrt: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L3)

---

## sqrtf {#sqrtf}

```ante
sqrtf: fn F32 -> F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L5)

---

## cbrt {#cbrt}

```ante
cbrt: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L7)

---

## pow {#pow}

```ante
pow: fn F64 F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L10)

---

## powf {#powf}

```ante
powf: fn F32 F32 -> F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L12)

---

## exp {#exp}

```ante
exp: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L15)

---

## log {#log}

```ante
log: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L17)

---

## log2 {#log2}

```ante
log2: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L19)

---

## log10 {#log10}

```ante
log10: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L21)

---

## sin {#sin}

```ante
sin: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L24)

---

## cos {#cos}

```ante
cos: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L26)

---

## tan {#tan}

```ante
tan: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L28)

---

## asin {#asin}

```ante
asin: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L30)

---

## acos {#acos}

```ante
acos: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L32)

---

## atan {#atan}

```ante
atan: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L34)

---

## atan2 {#atan2}

```ante
atan2: fn F64 F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L36)

---

## floor {#floor}

```ante
floor: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L39)

---

## ceil {#ceil}

```ante
ceil: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L41)

---

## round {#round}

```ante
round: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L43)

---

## trunc {#trunc}

```ante
trunc: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L45)

---

## fmod {#fmod}

```ante
fmod: fn F64 F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L47)

---

## hypot {#hypot}

```ante
hypot: fn F64 F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L49)

---

## f64_nan {#f64_nan}

```ante
f64_nan: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L53)

---

## f64_infinity {#f64_infinity}

```ante
f64_infinity: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L55)

---

## f64_neg_infinity {#f64_neg_infinity}

```ante
f64_neg_infinity: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L57)

---

## f32_nan {#f32_nan}

```ante
f32_nan: F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L60)

---

## f32_infinity {#f32_infinity}

```ante
f32_infinity: F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L62)

---

## f32_neg_infinity {#f32_neg_infinity}

```ante
f32_neg_infinity: F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L64)

---

## pi {#pi}

```ante
pi: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L67)

---

## tau {#tau}

```ante
tau: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L69)

---

## e {#e}

```ante
e: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L71)

---

## abs {#abs}

```ante
abs (x: t) {n: Num t} {_: Copy t}: t
```

Returns the absolute value of this integer
Note that `abs MIN` will return `MIN` since there is no corresponding positive integer that fits in the same bit size.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L76)

---

## gcd {#gcd}

```ante
gcd (a: t) (b: t) {n: Num t} {_: Mod t} {_: Copy t}: t
```

Finds the largest positive integer that divides two or more integers without a remainder, this is the Greatest Common Divisor.
For example, take the two numbers 8 and 12. When you divide them, they can both be divided by 1, 2, and 4. The greatest of these is 4,
therefore, `gcd 8 12 == 4`. This is the same as finding the highest common factor shared by both integers.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L85)

---

## lcm {#lcm}

```ante
lcm (a: t) (b: t) {n: Num t} {_: Mod t} {_: Copy t}: t
```

Finds the least common multiple (LCM) between two numbers. This is the smallest number that is divisible by both numbers. This is the inverse of the greatest common divisor (GCD).
For example, take the two numbers 4 and 6. The smallest multiple of 4 is itself, but 6 cannot fit into 4. The second smallest multiple of 4 is 8, but 6 cannot fit into 8 either, nor can its first multiple of 12.

The third smallest multiple of 4 is 12, which is also a multiple of 6. Therefore, `lcm 4 6 == 12`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L100)

---

## checked_add_i8 {#checked_add_i8}

```ante
checked_add_i8 (x: I8) (y: I8): I8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L108)

---

## checked_add_i16 {#checked_add_i16}

```ante
checked_add_i16 (x: I16) (y: I16): I16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L114)

---

## checked_add_i32 {#checked_add_i32}

```ante
checked_add_i32 (x: I32) (y: I32): I32 can Fail
```

Add two I32 values, failing on overflow.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L121)

---

## checked_add_i64 {#checked_add_i64}

```ante
checked_add_i64 (x: I64) (y: I64): I64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L127)

---

## checked_add_isz {#checked_add_isz}

```ante
checked_add_isz (x: Isz) (y: Isz): Isz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L133)

---

## checked_add_u8 {#checked_add_u8}

```ante
checked_add_u8 (x: U8) (y: U8): U8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L139)

---

## checked_add_u16 {#checked_add_u16}

```ante
checked_add_u16 (x: U16) (y: U16): U16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L145)

---

## checked_add_u32 {#checked_add_u32}

```ante
checked_add_u32 (x: U32) (y: U32): U32 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L151)

---

## checked_add_u64 {#checked_add_u64}

```ante
checked_add_u64 (x: U64) (y: U64): U64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L157)

---

## checked_add_usz {#checked_add_usz}

```ante
checked_add_usz (x: Usz) (y: Usz): Usz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L163)

---

## checked_sub_i8 {#checked_sub_i8}

```ante
checked_sub_i8 (x: I8) (y: I8): I8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L169)

---

## checked_sub_i16 {#checked_sub_i16}

```ante
checked_sub_i16 (x: I16) (y: I16): I16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L175)

---

## checked_sub_i32 {#checked_sub_i32}

```ante
checked_sub_i32 (x: I32) (y: I32): I32 can Fail
```

Subtract two I32 values, failing on overflow.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L182)

---

## checked_sub_i64 {#checked_sub_i64}

```ante
checked_sub_i64 (x: I64) (y: I64): I64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L188)

---

## checked_sub_isz {#checked_sub_isz}

```ante
checked_sub_isz (x: Isz) (y: Isz): Isz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L194)

---

## checked_sub_u8 {#checked_sub_u8}

```ante
checked_sub_u8 (x: U8) (y: U8): U8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L200)

---

## checked_sub_u16 {#checked_sub_u16}

```ante
checked_sub_u16 (x: U16) (y: U16): U16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L206)

---

## checked_sub_u32 {#checked_sub_u32}

```ante
checked_sub_u32 (x: U32) (y: U32): U32 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L212)

---

## checked_sub_u64 {#checked_sub_u64}

```ante
checked_sub_u64 (x: U64) (y: U64): U64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L218)

---

## checked_sub_usz {#checked_sub_usz}

```ante
checked_sub_usz (x: Usz) (y: Usz): Usz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L224)

---

## checked_mul_i8 {#checked_mul_i8}

```ante
checked_mul_i8 (x: I8) (y: I8): I8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L230)

---

## checked_mul_i16 {#checked_mul_i16}

```ante
checked_mul_i16 (x: I16) (y: I16): I16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L236)

---

## checked_mul_i32 {#checked_mul_i32}

```ante
checked_mul_i32 (x: I32) (y: I32): I32 can Fail
```

Multiply two I32 values, failing on overflow.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L243)

---

## checked_mul_i64 {#checked_mul_i64}

```ante
checked_mul_i64 (x: I64) (y: I64): I64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L249)

---

## checked_mul_isz {#checked_mul_isz}

```ante
checked_mul_isz (x: Isz) (y: Isz): Isz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L255)

---

## checked_mul_u8 {#checked_mul_u8}

```ante
checked_mul_u8 (x: U8) (y: U8): U8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L261)

---

## checked_mul_u16 {#checked_mul_u16}

```ante
checked_mul_u16 (x: U16) (y: U16): U16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L267)

---

## checked_mul_u32 {#checked_mul_u32}

```ante
checked_mul_u32 (x: U32) (y: U32): U32 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L273)

---

## checked_mul_u64 {#checked_mul_u64}

```ante
checked_mul_u64 (x: U64) (y: U64): U64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L279)

---

## checked_mul_usz {#checked_mul_usz}

```ante
checked_mul_usz (x: Usz) (y: Usz): Usz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L285)

---

## overflowing_add_i8 {#overflowing_add_i8}

```ante
overflowing_add_i8 (x: I8) (y: I8): I8, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L291)

---

## overflowing_add_i16 {#overflowing_add_i16}

```ante
overflowing_add_i16 (x: I16) (y: I16): I16, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L295)

---

## overflowing_add_i32 {#overflowing_add_i32}

```ante
overflowing_add_i32 (x: I32) (y: I32): I32, Bool
```

Add two I32 values, returning the wrapped result and whether overflow occurred.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L300)

---

## overflowing_add_i64 {#overflowing_add_i64}

```ante
overflowing_add_i64 (x: I64) (y: I64): I64, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L304)

---

## overflowing_add_isz {#overflowing_add_isz}

```ante
overflowing_add_isz (x: Isz) (y: Isz): Isz, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L308)

---

## overflowing_add_u8 {#overflowing_add_u8}

```ante
overflowing_add_u8 (x: U8) (y: U8): U8, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L312)

---

## overflowing_add_u16 {#overflowing_add_u16}

```ante
overflowing_add_u16 (x: U16) (y: U16): U16, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L316)

---

## overflowing_add_u32 {#overflowing_add_u32}

```ante
overflowing_add_u32 (x: U32) (y: U32): U32, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L320)

---

## overflowing_add_u64 {#overflowing_add_u64}

```ante
overflowing_add_u64 (x: U64) (y: U64): U64, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L324)

---

## overflowing_add_usz {#overflowing_add_usz}

```ante
overflowing_add_usz (x: Usz) (y: Usz): Usz, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L328)

---

## overflowing_sub_i8 {#overflowing_sub_i8}

```ante
overflowing_sub_i8 (x: I8) (y: I8): I8, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L332)

---

## overflowing_sub_i16 {#overflowing_sub_i16}

```ante
overflowing_sub_i16 (x: I16) (y: I16): I16, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L336)

---

## overflowing_sub_i32 {#overflowing_sub_i32}

```ante
overflowing_sub_i32 (x: I32) (y: I32): I32, Bool
```

Subtract two I32 values, returning the wrapped result and whether overflow occurred.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L341)

---

## overflowing_sub_i64 {#overflowing_sub_i64}

```ante
overflowing_sub_i64 (x: I64) (y: I64): I64, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L345)

---

## overflowing_sub_isz {#overflowing_sub_isz}

```ante
overflowing_sub_isz (x: Isz) (y: Isz): Isz, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L349)

---

## overflowing_sub_u8 {#overflowing_sub_u8}

```ante
overflowing_sub_u8 (x: U8) (y: U8): U8, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L353)

---

## overflowing_sub_u16 {#overflowing_sub_u16}

```ante
overflowing_sub_u16 (x: U16) (y: U16): U16, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L357)

---

## overflowing_sub_u32 {#overflowing_sub_u32}

```ante
overflowing_sub_u32 (x: U32) (y: U32): U32, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L361)

---

## overflowing_sub_u64 {#overflowing_sub_u64}

```ante
overflowing_sub_u64 (x: U64) (y: U64): U64, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L365)

---

## overflowing_sub_usz {#overflowing_sub_usz}

```ante
overflowing_sub_usz (x: Usz) (y: Usz): Usz, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L369)

---

## overflowing_mul_i8 {#overflowing_mul_i8}

```ante
overflowing_mul_i8 (x: I8) (y: I8): I8, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L373)

---

## overflowing_mul_i16 {#overflowing_mul_i16}

```ante
overflowing_mul_i16 (x: I16) (y: I16): I16, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L377)

---

## overflowing_mul_i32 {#overflowing_mul_i32}

```ante
overflowing_mul_i32 (x: I32) (y: I32): I32, Bool
```

Multiply two I32 values, returning the wrapped result and whether overflow occurred.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L382)

---

## overflowing_mul_i64 {#overflowing_mul_i64}

```ante
overflowing_mul_i64 (x: I64) (y: I64): I64, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L386)

---

## overflowing_mul_isz {#overflowing_mul_isz}

```ante
overflowing_mul_isz (x: Isz) (y: Isz): Isz, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L390)

---

## overflowing_mul_u8 {#overflowing_mul_u8}

```ante
overflowing_mul_u8 (x: U8) (y: U8): U8, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L394)

---

## overflowing_mul_u16 {#overflowing_mul_u16}

```ante
overflowing_mul_u16 (x: U16) (y: U16): U16, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L398)

---

## overflowing_mul_u32 {#overflowing_mul_u32}

```ante
overflowing_mul_u32 (x: U32) (y: U32): U32, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L402)

---

## overflowing_mul_u64 {#overflowing_mul_u64}

```ante
overflowing_mul_u64 (x: U64) (y: U64): U64, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L406)

---

## overflowing_mul_usz {#overflowing_mul_usz}

```ante
overflowing_mul_usz (x: Usz) (y: Usz): Usz, Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L410)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## checked_num_i8 {#checked_num_i8}

```ante
impl checked_num_i8: CheckedNum I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L420)

---

## checked_num_i16 {#checked_num_i16}

```ante
impl checked_num_i16: CheckedNum I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L426)

---

## checked_num_i32 {#checked_num_i32}

```ante
impl checked_num_i32: CheckedNum I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L432)

---

## checked_num_i64 {#checked_num_i64}

```ante
impl checked_num_i64: CheckedNum I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L438)

---

## checked_num_isz {#checked_num_isz}

```ante
impl checked_num_isz: CheckedNum Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L444)

---

## checked_num_u8 {#checked_num_u8}

```ante
impl checked_num_u8: CheckedNum U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L450)

---

## checked_num_u16 {#checked_num_u16}

```ante
impl checked_num_u16: CheckedNum U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L456)

---

## checked_num_u32 {#checked_num_u32}

```ante
impl checked_num_u32: CheckedNum U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L462)

---

## checked_num_u64 {#checked_num_u64}

```ante
impl checked_num_u64: CheckedNum U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L468)

---

## checked_num_usz {#checked_num_usz}

```ante
impl checked_num_usz: CheckedNum Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L474)

---

## bounded_i8 {#bounded_i8}

```ante
impl bounded_i8: Bounded I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L485)

---

## bounded_i16 {#bounded_i16}

```ante
impl bounded_i16: Bounded I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L490)

---

## bounded_i32 {#bounded_i32}

```ante
impl bounded_i32: Bounded I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L495)

---

## bounded_i64 {#bounded_i64}

```ante
impl bounded_i64: Bounded I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L500)

---

## bounded_isz {#bounded_isz}

```ante
impl bounded_isz: Bounded Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L506)

---

## bounded_u8 {#bounded_u8}

```ante
impl bounded_u8: Bounded U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L511)

---

## bounded_u16 {#bounded_u16}

```ante
impl bounded_u16: Bounded U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L516)

---

## bounded_u32 {#bounded_u32}

```ante
impl bounded_u32: Bounded U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L521)

---

## bounded_u64 {#bounded_u64}

```ante
impl bounded_u64: Bounded U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L526)

---

## bounded_usz {#bounded_usz}

```ante
impl bounded_usz: Bounded Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L532)

</details>

