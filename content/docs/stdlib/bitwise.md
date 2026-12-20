+++
title = "Std.Bitwise"
categories = ["docs"]
weight = 2
+++

```ante
import Std.Bitwise
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an)

---

# Traits

---

## Bitwise {#Bitwise}

```ante
trait Bitwise t =
    band: fn t t -> t
    bor: fn t t -> t
    bxor: fn t t -> t
    shl: fn t t -> t
    shr: fn t t -> t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L2)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## bitwise_i8 {#bitwise_i8}

```ante
impl bitwise_i8: Bitwise I8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L10)

---

## bitwise_i16 {#bitwise_i16}

```ante
impl bitwise_i16: Bitwise I16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L18)

---

## bitwise_i32 {#bitwise_i32}

```ante
impl bitwise_i32: Bitwise I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L26)

---

## bitwise_i64 {#bitwise_i64}

```ante
impl bitwise_i64: Bitwise I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L34)

---

## bitwise_isz {#bitwise_isz}

```ante
impl bitwise_isz: Bitwise Isz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L42)

---

## bitwise_u8 {#bitwise_u8}

```ante
impl bitwise_u8: Bitwise U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L50)

---

## bitwise_u16 {#bitwise_u16}

```ante
impl bitwise_u16: Bitwise U16
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L58)

---

## bitwise_u32 {#bitwise_u32}

```ante
impl bitwise_u32: Bitwise U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L66)

---

## bitwise_u64 {#bitwise_u64}

```ante
impl bitwise_u64: Bitwise U64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L74)

---

## bitwise_usz {#bitwise_usz}

```ante
impl bitwise_usz: Bitwise Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Bitwise.an#L82)

</details>

