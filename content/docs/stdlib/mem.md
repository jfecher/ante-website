+++
title = "Std.Mem"
categories = ["docs"]
weight = 23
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

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L15)

---

## offset_negative {#offset_negative}

```ante
offset_negative (ptr: Ptr t) (index: Usz): Ptr t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L19)

---

## deref_ptr {#deref_ptr}

```ante
deref_ptr (p: Ptr t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L24)

---

## ptr_store {#ptr_store}

```ante
ptr_store (p: Ptr a) (value: a): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L28)

---

## replace {#replace}

```ante
replace (slot: mut t) (value: t): t
```

Store `value` in `slot`, returning the previous value in the slot.

This is identical to `slot.* := value` except it returns the previous
value in the reference instead of dropping it.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L36)

---

## array_insert {#array_insert}

```ante
array_insert (p: Ptr a) (index: Usz) (value: a): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L42)

---

## ptr_to_ref {#ptr_to_ref}

```ante
ptr_to_ref: fn (Ptr a) -> ref a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L46)

---

## ref_to_ptr {#ref_to_ptr}

```ante
ref_to_ptr: fn (ref a) -> Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L48)

---

## null {#null}

```ante
null (): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L51)

---

## dangling {#dangling}

```ante
dangling (): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L54)

---

## forget {#forget}

```ante
forget (x: a): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L57)

---

## transmute {#transmute}

```ante
transmute (x: a): b
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Mem.an#L61)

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

