+++
title = "Std.Sync.Atomic"
categories = ["docs"]
weight = 29
+++

```ante
import Std.Sync.Atomic
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an)

---

# Types

---

## Atomic

```ante
type Atomic t =
    value: t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L16)

---

# Functions

---

## of

```ante
of (value: t): Atomic t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L18)

---

## load

```ante
load (a: ref Atomic t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L24)

---

## store

```ante
store (a: ref Atomic t) (value: t): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L27)

---

## swap

```ante
swap (a: ref Atomic t) (value: t): t
```

Replace the value, returning the previous one.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L31)

---

## compare_and_swap

```ante
compare_and_swap (a: ref Atomic t) (current: t) (desired: t): t
```

If the current value equals `current`, replace it with `desired`.
Returns the previous value.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L36)

---

## fetch_add

```ante
fetch_add (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L39)

---

## fetch_sub

```ante
fetch_sub (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L40)

---

## fetch_and

```ante
fetch_and (a: ref Atomic t) (mask: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L41)

---

## fetch_or

```ante
fetch_or (a: ref Atomic t) (mask: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L42)

---

## fetch_xor

```ante
fetch_xor (a: ref Atomic t) (mask: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L43)

---

## load_acquire

```ante
load_acquire (a: ref Atomic t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L45)

---

## load_relaxed

```ante
load_relaxed (a: ref Atomic t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L47)

---

## store_release

```ante
store_release (a: ref Atomic t) (value: t): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L49)

---

## store_relaxed

```ante
store_relaxed (a: ref Atomic t) (value: t): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L51)

---

## fetch_add_relaxed

```ante
fetch_add_relaxed (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L53)

---

## fetch_sub_release

```ante
fetch_sub_release (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L55)

---

## fetch_sub_acq_rel

```ante
fetch_sub_acq_rel (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L57)

---

## compare_and_swap_acquire

```ante
compare_and_swap_acquire (a: ref Atomic t) (current: t) (desired: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L59)

---

## compare_and_swap_acq_rel

```ante
compare_and_swap_acq_rel (a: ref Atomic t) (current: t) (desired: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L62)

---

## compare_and_swap_relaxed

```ante
compare_and_swap_relaxed (a: ref Atomic t) (current: t) (desired: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L65)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## drop_atomic

```ante
impl drop_atomic {_: Drop t e}: Drop (Atomic t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L21)

</details>

