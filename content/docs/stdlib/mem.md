+++
title = "Std.Mem"
categories = ["docs"]
weight = 22
+++

```ante
import Std.Mem
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an)

---

# Types

---

## Type {#Type}

```ante
type Type t =
    | MkType
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L2)

---

# Functions

---

## size_of {#size_of}

```ante
size_of (v: Type t): Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L8)

---

## offset {#offset}

```ante
offset (ptr: Ptr t) (index: Usz): Ptr t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L11)

---

## offset_bytes {#offset_bytes}

```ante
offset_bytes (ptr: Ptr t) (index: Usz): Ptr t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L17)

---

## offset_negative {#offset_negative}

```ante
offset_negative (ptr: Ptr t) (index: Usz): Ptr t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L22)

---

## deref_ptr {#deref_ptr}

```ante
deref_ptr (p: Ptr t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L27)

---

## ptr_store {#ptr_store}

```ante
ptr_store (p: Ptr a) (value: a): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L31)

---

## array_insert {#array_insert}

```ante
array_insert (p: Ptr a) (index: Usz) (value: a): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L35)

---

## ptr_to_ref {#ptr_to_ref}

```ante
ptr_to_ref: fn (Ptr a) -> ref a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L39)

---

## ref_to_ptr {#ref_to_ptr}

```ante
ref_to_ptr: fn (ref a) -> Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L41)

---

## null {#null}

```ante
null (): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L44)

---

## dangling {#dangling}

```ante
dangling (): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L47)

---

## forget {#forget}

```ante
forget (x: a): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L50)

---

## transmute {#transmute}

```ante
transmute (x: a): b
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L54)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## copy_type {#copy_type}

```ante
impl copy_type: Copy (Type t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L5)

</details>

