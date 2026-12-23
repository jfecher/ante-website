+++
title = "Std.Rc"
categories = ["docs"]
weight = 27
+++

```ante
import Std.Rc
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Rc.an)

---

# Types

---

## Rc {#Rc}

```ante
type Rc t 'p =
    ptr: Ptr (U32, t)
```

A non-threadsafe reference-counted pointer.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Rc.an#L6)

---

# Functions

---

## of {#of}

```ante
of (value: t): Rc t p
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Rc.an#L10)

---

## as_ref {#as_ref}

```ante
as_ref (rc: ref Rc t p): ref! t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Rc.an#L17)

---

## ref_count {#ref_count}

```ante
ref_count (rc: ref Rc t p): U32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Rc.an#L22)

---

## try_unwrap {#try_unwrap}

```ante
try_unwrap (rc: Rc t p): Result t (Rc t p)
```

If the reference count is 1, unwraps the Rc returning the value directly.
Otherwise, returns `Error rc` with the original Rc value.

If you always need to extract the inner value from the Rc, consider
using `unwrap_or_clone` which will clone the inner value in the shared case
instead of returning an error.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Rc.an#L41)

---

## unwrap_or_clone {#unwrap_or_clone}

```ante
unwrap_or_clone (rc: Rc t p) {_: Clone t} {_: Drop t e}: t can e
```

If the reference count is 1, unwraps the Rc returning the value directly.
Otherwise, clones the inner value.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Rc.an#L53)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## clone_rc {#clone_rc}

```ante
impl clone_rc: Clone (Rc t p)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Rc.an#L59)

---

## drop_rc {#drop_rc}

```ante
impl drop_rc {_: Drop t e}: Drop (Rc t p) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Rc.an#L66)

</details>

