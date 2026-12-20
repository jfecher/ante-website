+++
title = "Std.Sync.Atomic"
categories = ["docs"]
weight = 31
+++

```ante
import Std.Sync.Atomic
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an)

---

# Types

---

## Atomic {#Atomic}

```ante
type Atomic t =
    value: t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L13)

---

# Functions

---

## of {#of}

```ante
of (value: t): Atomic t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L16)

---

## load {#load}

```ante
load (a: ref Atomic t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L24)

---

## store {#store}

```ante
store (a: ref Atomic t) (value: t): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L28)

---

## swap {#swap}

```ante
swap (a: ref Atomic t) (value: t): t
```

Replace the value, returning the previous one.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L33)

---

## compare_and_swap {#compare_and_swap}

```ante
compare_and_swap (a: ref Atomic t) (current: t) (desired: t): t
```

If the current value equals `current`, replace it with `desired`.
Returns the previous value.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L39)

---

## fetch_add {#fetch_add}

```ante
fetch_add (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L43)

---

## fetch_sub {#fetch_sub}

```ante
fetch_sub (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L45)

---

## fetch_and {#fetch_and}

```ante
fetch_and (a: ref Atomic t) (mask: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L47)

---

## fetch_or {#fetch_or}

```ante
fetch_or (a: ref Atomic t) (mask: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L49)

---

## fetch_xor {#fetch_xor}

```ante
fetch_xor (a: ref Atomic t) (mask: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L51)

---

## load_acquire {#load_acquire}

```ante
load_acquire (a: ref Atomic t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L54)

---

## load_relaxed {#load_relaxed}

```ante
load_relaxed (a: ref Atomic t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L57)

---

## store_release {#store_release}

```ante
store_release (a: ref Atomic t) (value: t): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L60)

---

## store_relaxed {#store_relaxed}

```ante
store_relaxed (a: ref Atomic t) (value: t): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L63)

---

## fetch_add_relaxed {#fetch_add_relaxed}

```ante
fetch_add_relaxed (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L66)

---

## fetch_sub_release {#fetch_sub_release}

```ante
fetch_sub_release (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L69)

---

## fetch_sub_acq_rel {#fetch_sub_acq_rel}

```ante
fetch_sub_acq_rel (a: ref Atomic t) (delta: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L72)

---

## compare_and_swap_acquire {#compare_and_swap_acquire}

```ante
compare_and_swap_acquire (a: ref Atomic t) (current: t) (desired: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L75)

---

## compare_and_swap_acq_rel {#compare_and_swap_acq_rel}

```ante
compare_and_swap_acq_rel (a: ref Atomic t) (current: t) (desired: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L79)

---

## compare_and_swap_relaxed {#compare_and_swap_relaxed}

```ante
compare_and_swap_relaxed (a: ref Atomic t) (current: t) (desired: t): t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L83)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## drop_atomic {#drop_atomic}

```ante
impl drop_atomic {_: Drop t e}: Drop (Atomic t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Atomic.an#L20)

</details>

