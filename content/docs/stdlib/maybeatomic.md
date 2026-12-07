+++
title = "Std.Sync.MaybeAtomic"
categories = ["docs"]
weight = 31
+++

```ante
import Std.Sync.MaybeAtomic
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an)

---

# Types

---

## MaybeAtomic

```ante
type MaybeAtomic n m =
    value: n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L8)

---

## Local

```ante
type Local =
    local_marker: Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L10)

---

## Shared

```ante
type Shared =
    shared_marker: U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L11)

---

# Functions

---

## is_shared

```ante
is_shared (marker: Type m): Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L13)

---

## atomic_load

```ante
atomic_load (p: ref n): n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L15)

---

## atomic_store

```ante
atomic_store (p: ref n) (value: n): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L16)

---

## atomic_add

```ante
atomic_add (p: ref n) (delta: n): n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L17)

---

## atomic_sub

```ante
atomic_sub (p: ref n) (delta: n): n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L18)

---

## atomic_swap_if

```ante
atomic_swap_if (p: ref n) (current: n) (desired: n): n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L19)

---

## load_acquire

```ante
load_acquire (cell: ref MaybeAtomic n m) {_: Copy n}: n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L21)

---

## store_release

```ante
store_release (cell: ref MaybeAtomic n m) (value: n): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L25)

---

## fetch_add_relaxed

```ante
fetch_add_relaxed (cell: ref MaybeAtomic n m) (delta: n) {_: Copy n} {_: Add n}: n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L29)

---

## fetch_sub_acq_rel

```ante
fetch_sub_acq_rel (cell: ref MaybeAtomic n m) (delta: n) {_: Copy n} {_: Sub n}: n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L36)

---

## compare_and_swap_acq_rel

```ante
compare_and_swap_acq_rel (cell: ref MaybeAtomic n m) (current: n) (desired: n) {_: Copy n} {_: Eq n e}: n can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L43)

