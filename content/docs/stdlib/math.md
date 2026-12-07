+++
title = "Std.Math"
categories = ["docs"]
weight = 19
+++

```ante
import Std.Math
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an)

---

# Traits

---

## CheckedNum

```ante
trait CheckedNum t =
    checked_add: fn t t -> t can Fail
    checked_sub: fn t t -> t can Fail
    checked_mul: fn t t -> t can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L333)

---

# Functions

---

## sqrt

```ante
sqrt: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L16)

---

## sqrtf

```ante
sqrtf: fn F32 -> F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L17)

---

## cbrt

```ante
cbrt: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L18)

---

## pow

```ante
pow: fn F64 F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L20)

---

## powf

```ante
powf: fn F32 F32 -> F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L21)

---

## exp

```ante
exp: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L23)

---

## log

```ante
log: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L24)

---

## log2

```ante
log2: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L25)

---

## log10

```ante
log10: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L26)

---

## sin

```ante
sin: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L28)

---

## cos

```ante
cos: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L29)

---

## tan

```ante
tan: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L30)

---

## asin

```ante
asin: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L31)

---

## acos

```ante
acos: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L32)

---

## atan

```ante
atan: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L33)

---

## atan2

```ante
atan2: fn F64 F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L34)

---

## floor

```ante
floor: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L36)

---

## ceil

```ante
ceil: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L37)

---

## round

```ante
round: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L38)

---

## trunc

```ante
trunc: fn F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L39)

---

## fmod

```ante
fmod: fn F64 F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L40)

---

## hypot

```ante
hypot: fn F64 F64 -> F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L41)

---

## f64_nan

```ante
f64_nan: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L44)

---

## f64_infinity

```ante
f64_infinity: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L45)

---

## f64_neg_infinity

```ante
f64_neg_infinity: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L46)

---

## f32_nan

```ante
f32_nan: F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L48)

---

## f32_infinity

```ante
f32_infinity: F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L49)

---

## f32_neg_infinity

```ante
f32_neg_infinity: F32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L50)

---

## pi

```ante
pi: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L52)

---

## tau

```ante
tau: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L53)

---

## e

```ante
e: F64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L54)

---

## abs

```ante
abs (x: t) {n: Num t} {_: Copy t}: t
```

Returns the absolute value of this integer
Note that `abs MIN` will return `MIN` since there is no corresponding positive integer that fits in the same bit size.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L58)

---

## gcd

```ante
gcd (a: t) (b: t) {n: Num t} {_: Mod t} {_: Copy t}: t
```

Finds the largest positive integer that divides two or more integers without a remainder, this is the Greatest Common Divisor.
For example, take the two numbers 8 and 12. When you divide them, they can both be divided by 1, 2, and 4. The greatest of these is 4,
therefore, `gcd 8 12 == 4`. This is the same as finding the highest common factor shared by both integers.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L66)

---

## lcm

```ante
lcm (a: t) (b: t) {n: Num t} {_: Mod t} {_: Copy t}: t
```

Finds the least common multiple (LCM) between two numbers. This is the smallest number that is divisible by both numbers. This is the inverse of the greatest common divisor (GCD).
For example, take the two numbers 4 and 6. The smallest multiple of 4 is itself, but 6 cannot fit into 4. The second smallest multiple of 4 is 8, but 6 cannot fit into 8 either, nor can its first multiple of 12.

The third smallest multiple of 4 is 12, which is also a multiple of 6. Therefore, `lcm 4 6 == 12`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L80)

---

## checked_add_i8

```ante
checked_add_i8 (x: I8) (y: I8): I8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L87)

---

## checked_add_i16

```ante
checked_add_i16 (x: I16) (y: I16): I16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L92)

---

## checked_add_i32

```ante
checked_add_i32 (x: I32) (y: I32): I32 can Fail
```

Add two I32 values, failing on overflow.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L98)

---

## checked_add_i64

```ante
checked_add_i64 (x: I64) (y: I64): I64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L103)

---

## checked_add_isz

```ante
checked_add_isz (x: Isz) (y: Isz): Isz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L108)

---

## checked_add_u8

```ante
checked_add_u8 (x: U8) (y: U8): U8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L113)

---

## checked_add_u16

```ante
checked_add_u16 (x: U16) (y: U16): U16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L118)

---

## checked_add_u32

```ante
checked_add_u32 (x: U32) (y: U32): U32 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L123)

---

## checked_add_u64

```ante
checked_add_u64 (x: U64) (y: U64): U64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L128)

---

## checked_add_usz

```ante
checked_add_usz (x: Usz) (y: Usz): Usz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L133)

---

## checked_sub_i8

```ante
checked_sub_i8 (x: I8) (y: I8): I8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L138)

---

## checked_sub_i16

```ante
checked_sub_i16 (x: I16) (y: I16): I16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L143)

---

## checked_sub_i32

```ante
checked_sub_i32 (x: I32) (y: I32): I32 can Fail
```

Subtract two I32 values, failing on overflow.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L149)

---

## checked_sub_i64

```ante
checked_sub_i64 (x: I64) (y: I64): I64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L154)

---

## checked_sub_isz

```ante
checked_sub_isz (x: Isz) (y: Isz): Isz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L159)

---

## checked_sub_u8

```ante
checked_sub_u8 (x: U8) (y: U8): U8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L164)

---

## checked_sub_u16

```ante
checked_sub_u16 (x: U16) (y: U16): U16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L169)

---

## checked_sub_u32

```ante
checked_sub_u32 (x: U32) (y: U32): U32 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L174)

---

## checked_sub_u64

```ante
checked_sub_u64 (x: U64) (y: U64): U64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L179)

---

## checked_sub_usz

```ante
checked_sub_usz (x: Usz) (y: Usz): Usz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L184)

---

## checked_mul_i8

```ante
checked_mul_i8 (x: I8) (y: I8): I8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L189)

---

## checked_mul_i16

```ante
checked_mul_i16 (x: I16) (y: I16): I16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L194)

---

## checked_mul_i32

```ante
checked_mul_i32 (x: I32) (y: I32): I32 can Fail
```

Multiply two I32 values, failing on overflow.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L200)

---

## checked_mul_i64

```ante
checked_mul_i64 (x: I64) (y: I64): I64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L205)

---

## checked_mul_isz

```ante
checked_mul_isz (x: Isz) (y: Isz): Isz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L210)

---

## checked_mul_u8

```ante
checked_mul_u8 (x: U8) (y: U8): U8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L215)

---

## checked_mul_u16

```ante
checked_mul_u16 (x: U16) (y: U16): U16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L220)

---

## checked_mul_u32

```ante
checked_mul_u32 (x: U32) (y: U32): U32 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L225)

---

## checked_mul_u64

```ante
checked_mul_u64 (x: U64) (y: U64): U64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L230)

---

## checked_mul_usz

```ante
checked_mul_usz (x: Usz) (y: Usz): Usz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L235)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## checked_num_i8

```ante
impl checked_num_i8: CheckedNum I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L338)

---

## checked_num_i16

```ante
impl checked_num_i16: CheckedNum I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L343)

---

## checked_num_i32

```ante
impl checked_num_i32: CheckedNum I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L348)

---

## checked_num_i64

```ante
impl checked_num_i64: CheckedNum I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L353)

---

## checked_num_isz

```ante
impl checked_num_isz: CheckedNum Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L358)

---

## checked_num_u8

```ante
impl checked_num_u8: CheckedNum U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L363)

---

## checked_num_u16

```ante
impl checked_num_u16: CheckedNum U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L368)

---

## checked_num_u32

```ante
impl checked_num_u32: CheckedNum U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L373)

---

## checked_num_u64

```ante
impl checked_num_u64: CheckedNum U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L378)

---

## checked_num_usz

```ante
impl checked_num_usz: CheckedNum Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Math.an#L383)

</details>

