+++
title = "Std.Cast"
categories = ["docs"]
weight = 5
+++

```ante
import Std.Cast
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an)

---

# Traits

---

## Cast {#Cast}

```ante
trait Cast a b (e: effect) =
    cast: fn a -> b can e
```

A type conversion from a to b

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L6)

---

## TryCast {#TryCast}

```ante
trait TryCast a b (e: effect) =
    try_cast: fn a -> b can Fail, e
```

Represents a failable type cast from a to b

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L335)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## cast_same {#cast_same}

```ante
impl cast_same: Cast a a pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L10)

---

## cast_ptr_usz {#cast_ptr_usz}

```ante
impl cast_ptr_usz: Cast (Ptr a) Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L14)

---

## cast_usz_ptr {#cast_usz_ptr}

```ante
impl cast_usz_ptr: Cast Usz (Ptr a) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L18)

---

## cast_u8_u16 {#cast_u8_u16}

```ante
impl cast_u8_u16: Cast U8 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L24)

---

## cast_u8_u32 {#cast_u8_u32}

```ante
impl cast_u8_u32: Cast U8 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L26)

---

## cast_u8_u64 {#cast_u8_u64}

```ante
impl cast_u8_u64: Cast U8 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L28)

---

## cast_u8_usz {#cast_u8_usz}

```ante
impl cast_u8_usz: Cast U8 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L30)

---

## cast_u16_u8 {#cast_u16_u8}

```ante
impl cast_u16_u8: Cast U16 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L33)

---

## cast_u16_u32 {#cast_u16_u32}

```ante
impl cast_u16_u32: Cast U16 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L35)

---

## cast_u16_u64 {#cast_u16_u64}

```ante
impl cast_u16_u64: Cast U16 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L37)

---

## cast_u16_usz {#cast_u16_usz}

```ante
impl cast_u16_usz: Cast U16 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L39)

---

## cast_u32_u8 {#cast_u32_u8}

```ante
impl cast_u32_u8: Cast U32 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L42)

---

## cast_u32_u16 {#cast_u32_u16}

```ante
impl cast_u32_u16: Cast U32 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L44)

---

## cast_u32_u64 {#cast_u32_u64}

```ante
impl cast_u32_u64: Cast U32 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L46)

---

## cast_u32_usz {#cast_u32_usz}

```ante
impl cast_u32_usz: Cast U32 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L48)

---

## cast_u64_u8 {#cast_u64_u8}

```ante
impl cast_u64_u8: Cast U64 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L51)

---

## cast_u64_u16 {#cast_u64_u16}

```ante
impl cast_u64_u16: Cast U64 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L53)

---

## cast_u64_u32 {#cast_u64_u32}

```ante
impl cast_u64_u32: Cast U64 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L55)

---

## cast_u64_usz {#cast_u64_usz}

```ante
impl cast_u64_usz: Cast U64 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L57)

---

## cast_usz_u8 {#cast_usz_u8}

```ante
impl cast_usz_u8: Cast Usz U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L60)

---

## cast_usz_u16 {#cast_usz_u16}

```ante
impl cast_usz_u16: Cast Usz U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L62)

---

## cast_usz_u32 {#cast_usz_u32}

```ante
impl cast_usz_u32: Cast Usz U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L64)

---

## cast_usz_u64 {#cast_usz_u64}

```ante
impl cast_usz_u64: Cast Usz U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L66)

---

## cast_u8_i32 {#cast_u8_i32}

```ante
impl cast_u8_i32: Cast U8 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L69)

---

## cast_i8_i16 {#cast_i8_i16}

```ante
impl cast_i8_i16: Cast I8 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L73)

---

## cast_i8_i32 {#cast_i8_i32}

```ante
impl cast_i8_i32: Cast I8 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L75)

---

## cast_i8_i64 {#cast_i8_i64}

```ante
impl cast_i8_i64: Cast I8 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L77)

---

## cast_i8_isz {#cast_i8_isz}

```ante
impl cast_i8_isz: Cast I8 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L79)

---

## cast_i16_i8 {#cast_i16_i8}

```ante
impl cast_i16_i8: Cast I16 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L82)

---

## cast_i16_i32 {#cast_i16_i32}

```ante
impl cast_i16_i32: Cast I16 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L84)

---

## cast_i16_i64 {#cast_i16_i64}

```ante
impl cast_i16_i64: Cast I16 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L86)

---

## cast_i16_isz {#cast_i16_isz}

```ante
impl cast_i16_isz: Cast I16 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L88)

---

## cast_i32_i8 {#cast_i32_i8}

```ante
impl cast_i32_i8: Cast I32 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L91)

---

## cast_i32_i16 {#cast_i32_i16}

```ante
impl cast_i32_i16: Cast I32 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L93)

---

## cast_i32_i64 {#cast_i32_i64}

```ante
impl cast_i32_i64: Cast I32 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L95)

---

## cast_i32_isz {#cast_i32_isz}

```ante
impl cast_i32_isz: Cast I32 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L97)

---

## cast_i64_i8 {#cast_i64_i8}

```ante
impl cast_i64_i8: Cast I64 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L100)

---

## cast_i64_i16 {#cast_i64_i16}

```ante
impl cast_i64_i16: Cast I64 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L102)

---

## cast_i64_i32 {#cast_i64_i32}

```ante
impl cast_i64_i32: Cast I64 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L104)

---

## cast_i64_isz {#cast_i64_isz}

```ante
impl cast_i64_isz: Cast I64 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L106)

---

## cast_isz_i8 {#cast_isz_i8}

```ante
impl cast_isz_i8: Cast Isz I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L109)

---

## cast_isz_i16 {#cast_isz_i16}

```ante
impl cast_isz_i16: Cast Isz I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L111)

---

## cast_isz_i32 {#cast_isz_i32}

```ante
impl cast_isz_i32: Cast Isz I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L113)

---

## cast_isz_i64 {#cast_isz_i64}

```ante
impl cast_isz_i64: Cast Isz I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L115)

---

## cast_i8_f32 {#cast_i8_f32}

```ante
impl cast_i8_f32: Cast I8 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L119)

---

## cast_i16_f32 {#cast_i16_f32}

```ante
impl cast_i16_f32: Cast I16 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L121)

---

## cast_i32_f32 {#cast_i32_f32}

```ante
impl cast_i32_f32: Cast I32 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L123)

---

## cast_i64_f32 {#cast_i64_f32}

```ante
impl cast_i64_f32: Cast I64 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L125)

---

## cast_isz_f32 {#cast_isz_f32}

```ante
impl cast_isz_f32: Cast Isz F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L127)

---

## cast_i8_f64 {#cast_i8_f64}

```ante
impl cast_i8_f64: Cast I8 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L129)

---

## cast_i16_f64 {#cast_i16_f64}

```ante
impl cast_i16_f64: Cast I16 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L131)

---

## cast_i32_f64 {#cast_i32_f64}

```ante
impl cast_i32_f64: Cast I32 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L133)

---

## cast_i64_f64 {#cast_i64_f64}

```ante
impl cast_i64_f64: Cast I64 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L135)

---

## cast_isz_f64 {#cast_isz_f64}

```ante
impl cast_isz_f64: Cast Isz F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L137)

---

## cast_u8_f32 {#cast_u8_f32}

```ante
impl cast_u8_f32: Cast U8 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L140)

---

## cast_u16_f32 {#cast_u16_f32}

```ante
impl cast_u16_f32: Cast U16 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L142)

---

## cast_u32_f32 {#cast_u32_f32}

```ante
impl cast_u32_f32: Cast U32 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L144)

---

## cast_u64_f32 {#cast_u64_f32}

```ante
impl cast_u64_f32: Cast U64 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L146)

---

## cast_usz_f32 {#cast_usz_f32}

```ante
impl cast_usz_f32: Cast Usz F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L148)

---

## cast_u8_f64 {#cast_u8_f64}

```ante
impl cast_u8_f64: Cast U8 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L150)

---

## cast_u16_f64 {#cast_u16_f64}

```ante
impl cast_u16_f64: Cast U16 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L152)

---

## cast_u32_f64 {#cast_u32_f64}

```ante
impl cast_u32_f64: Cast U32 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L154)

---

## cast_u64_f64 {#cast_u64_f64}

```ante
impl cast_u64_f64: Cast U64 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L156)

---

## cast_usz_f64 {#cast_usz_f64}

```ante
impl cast_usz_f64: Cast Usz F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L158)

---

## cast_f32_i8 {#cast_f32_i8}

```ante
impl cast_f32_i8: Cast F32 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L161)

---

## cast_f32_i16 {#cast_f32_i16}

```ante
impl cast_f32_i16: Cast F32 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L163)

---

## cast_f32_i32 {#cast_f32_i32}

```ante
impl cast_f32_i32: Cast F32 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L165)

---

## cast_f32_i64 {#cast_f32_i64}

```ante
impl cast_f32_i64: Cast F32 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L167)

---

## cast_f32_isz {#cast_f32_isz}

```ante
impl cast_f32_isz: Cast F32 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L169)

---

## cast_f64_i8 {#cast_f64_i8}

```ante
impl cast_f64_i8: Cast F64 I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L171)

---

## cast_f64_i16 {#cast_f64_i16}

```ante
impl cast_f64_i16: Cast F64 I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L173)

---

## cast_f64_i32 {#cast_f64_i32}

```ante
impl cast_f64_i32: Cast F64 I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L175)

---

## cast_f64_i64 {#cast_f64_i64}

```ante
impl cast_f64_i64: Cast F64 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L177)

---

## cast_f64_isz {#cast_f64_isz}

```ante
impl cast_f64_isz: Cast F64 Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L179)

---

## cast_f32_u8 {#cast_f32_u8}

```ante
impl cast_f32_u8: Cast F32 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L182)

---

## cast_f32_u16 {#cast_f32_u16}

```ante
impl cast_f32_u16: Cast F32 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L184)

---

## cast_f32_u32 {#cast_f32_u32}

```ante
impl cast_f32_u32: Cast F32 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L186)

---

## cast_f32_u64 {#cast_f32_u64}

```ante
impl cast_f32_u64: Cast F32 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L188)

---

## cast_f32_usz {#cast_f32_usz}

```ante
impl cast_f32_usz: Cast F32 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L190)

---

## cast_f64_u8 {#cast_f64_u8}

```ante
impl cast_f64_u8: Cast F64 U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L192)

---

## cast_f64_u16 {#cast_f64_u16}

```ante
impl cast_f64_u16: Cast F64 U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L194)

---

## cast_f64_u32 {#cast_f64_u32}

```ante
impl cast_f64_u32: Cast F64 U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L196)

---

## cast_f64_u64 {#cast_f64_u64}

```ante
impl cast_f64_u64: Cast F64 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L198)

---

## cast_f64_usz {#cast_f64_usz}

```ante
impl cast_f64_usz: Cast F64 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L200)

---

## cast_f64_f32 {#cast_f64_f32}

```ante
impl cast_f64_f32: Cast F64 F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L203)

---

## cast_f32_f64 {#cast_f32_f64}

```ante
impl cast_f32_f64: Cast F32 F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L205)

---

## cast_i8_char {#cast_i8_char}

```ante
impl cast_i8_char: Cast I8 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L209)

---

## cast_i16_char {#cast_i16_char}

```ante
impl cast_i16_char: Cast I16 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L211)

---

## cast_i32_char {#cast_i32_char}

```ante
impl cast_i32_char: Cast I32 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L213)

---

## cast_i64_char {#cast_i64_char}

```ante
impl cast_i64_char: Cast I64 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L215)

---

## cast_isz_char {#cast_isz_char}

```ante
impl cast_isz_char: Cast Isz Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L217)

---

## cast_u8_char {#cast_u8_char}

```ante
impl cast_u8_char: Cast U8 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L220)

---

## cast_u16_char {#cast_u16_char}

```ante
impl cast_u16_char: Cast U16 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L222)

---

## cast_u32_char {#cast_u32_char}

```ante
impl cast_u32_char: Cast U32 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L224)

---

## cast_u64_char {#cast_u64_char}

```ante
impl cast_u64_char: Cast U64 Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L226)

---

## cast_usz_char {#cast_usz_char}

```ante
impl cast_usz_char: Cast Usz Char pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L228)

---

## cast_i32_usz {#cast_i32_usz}

```ante
impl cast_i32_usz: Cast I32 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L232)

---

## cast_usz_i64 {#cast_usz_i64}

```ante
impl cast_usz_i64: Cast Usz I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L238)

---

## cast_i64_usz {#cast_i64_usz}

```ante
impl cast_i64_usz: Cast I64 Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L240)

---

## cast_char_u8 {#cast_char_u8}

```ante
impl cast_char_u8: Cast Char U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L244)

---

## cast_char_i32 {#cast_char_i32}

```ante
impl cast_char_i32: Cast Char I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L246)

---

## cast_char_u64 {#cast_char_u64}

```ante
impl cast_char_u64: Cast Char U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L248)

---

## cast_bool_i32 {#cast_bool_i32}

```ante
impl cast_bool_i32: Cast Bool I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L251)

---

## cast_bool_u8 {#cast_bool_u8}

```ante
impl cast_bool_u8: Cast Bool U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L253)

---

## cast_u8_string {#cast_u8_string}

```ante
impl cast_u8_string: Cast U8 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L286)

---

## cast_u16_string {#cast_u16_string}

```ante
impl cast_u16_string: Cast U16 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L288)

---

## cast_u32_string {#cast_u32_string}

```ante
impl cast_u32_string: Cast U32 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L290)

---

## cast_u64_string {#cast_u64_string}

```ante
impl cast_u64_string: Cast U64 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L292)

---

## cast_usz_string {#cast_usz_string}

```ante
impl cast_usz_string: Cast Usz String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L294)

---

## cast_i8_string {#cast_i8_string}

```ante
impl cast_i8_string: Cast I8 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L296)

---

## cast_i16_string {#cast_i16_string}

```ante
impl cast_i16_string: Cast I16 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L298)

---

## cast_i32_string {#cast_i32_string}

```ante
impl cast_i32_string: Cast I32 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L300)

---

## cast_i64_string {#cast_i64_string}

```ante
impl cast_i64_string: Cast I64 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L302)

---

## cast_isz_string {#cast_isz_string}

```ante
impl cast_isz_string: Cast Isz String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L304)

---

## cast_char_string {#cast_char_string}

```ante
impl cast_char_string: Cast Char String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L307)

---

## cast_bool_string {#cast_bool_string}

```ante
impl cast_bool_string: Cast Bool String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L314)

---

## cast_f32_string {#cast_f32_string}

```ante
impl cast_f32_string: Cast F32 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L326)

---

## cast_f64_string {#cast_f64_string}

```ante
impl cast_f64_string: Cast F64 String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L330)

---

## try_cast_from_cast {#try_cast_from_cast}

```ante
impl try_cast_from_cast {_: Cast a b e}: TryCast a b e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L339)

---

## try_cast_i64_u64 {#try_cast_i64_u64}

```ante
impl try_cast_i64_u64: TryCast I64 U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L343)

---

## try_cast_u64 {#try_cast_u64}

```ante
impl try_cast_u64: TryCast U64 I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Cast.an#L349)

</details>

