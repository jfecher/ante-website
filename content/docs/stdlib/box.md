+++
title = "Std.Box"
categories = ["docs"]
weight = 3
+++

```ante
import Std.Box
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an)

---

# Types

---

## Box {#Box}

```ante
type Box t =
    ptr: Ptr t
```

An owned pointer to a heap-allocated value

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L6)

---

# Functions

---

## of {#of}

```ante
of (value: t): Box t
```

Create a new Box containing the given value

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L10)

---

## as_ref {#as_ref}

```ante
as_ref (box: ref Box t): ref 'box! t
```

Return a reference to the element in the box

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L17)

---

## unbox {#unbox}

```ante
unbox (box: Box t): t
```

Moves the value out of the box, freeing the box.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L22)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## clone_box {#clone_box}

```ante
impl clone_box {_: Clone t}: Clone (Box t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L29)

---

## drop_box {#drop_box}

```ante
impl drop_box {_: Drop t e}: Drop (Box t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L33)

---

## eq_box {#eq_box}

```ante
impl eq_box {_: Eq t e}: Eq (Box t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L37)

---

## cmp_box {#cmp_box}

```ante
impl cmp_box {_: Cmp t}: Cmp (Box t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L41)

---

## hash_box {#hash_box}

```ante
impl hash_box {_: Hash t}: Hash (Box t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L45)

---

## print_box {#print_box}

```ante
impl print_box {_: Display t e}: Display (Box t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Box.an#L49)

</details>

