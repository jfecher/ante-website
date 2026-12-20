+++
title = "Std.Array"
categories = ["docs"]
weight = 1
+++

```ante
import Std.Array
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an)

---

# Functions

---

## array_len {#array_len}

```ante
array_len (_array: ref Array n t): Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L5)

---

## array_get_unchecked {#array_get_unchecked}

```ante
array_get_unchecked (array: ref Array n t) (i: Usz): ref t
```

Unsafe get without bounds-checking

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L10)

---

## array_set_unchecked {#array_set_unchecked}

```ante
array_set_unchecked (array: mut Array n t) (i: Usz) (v: t): Unit can Mutate 'array
```

Unsafe set without bounds-checking

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L16)

---

## array_get {#array_get}

```ante
array_get (array: ref Array n t) (index: Usz): ref t can Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L21)

---

## array_set {#array_set}

```ante
array_set (array: mut Array n t) (index: Usz) elem: Unit can Panic, Mutate 'array
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L27)

---

## slice {#slice}

```ante
slice (array: ref 'a Array n t): Slice 'a t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L33)

---

## slice_range {#slice_range}

```ante
slice_range (array: ref 'a Array n t) (start: Usz) (end: Usz): Slice 'a t can Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L37)

---

## slice_from {#slice_from}

```ante
slice_from (array: ref 'a Array n t) (start: Usz): Slice 'a t can Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L41)

---

## slice_until {#slice_until}

```ante
slice_until (array: ref 'a Array n t) (end: Usz): Slice 'a t can Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L45)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## extract_array {#extract_array}

```ante
impl extract_array: Extract (ref 'a Array n t) Usz (ref 'a t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L49)

---

## insert_array {#insert_array}

```ante
impl insert_array: Insert (mut 'a Array n t) Usz t Panic & Mutate 'a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L53)

---

## copy_array {#copy_array}

```ante
impl copy_array {_: Copy t}: Copy (Array n t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L57)

---

## drop_array {#drop_array}

```ante
impl drop_array {_: Drop t e}: Drop (Array n t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L61)

---

## cmp_array {#cmp_array}

```ante
impl cmp_array {_: Cmp t}: Cmp (Array n t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L67)

---

## print_array {#print_array}

```ante
impl print_array {_: Display t e}: Display (Array n t) Panic & e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Array.an#L77)

</details>

