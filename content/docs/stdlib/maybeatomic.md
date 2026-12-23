+++
title = "Std.Sync.MaybeAtomic"
categories = ["docs"]
weight = 34
+++

```ante
import Std.Sync.MaybeAtomic
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an)

---

# Types

---

## MaybeAtomic {#MaybeAtomic}

```ante
type MaybeAtomic n m =
    value: n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L9)

---

## Local {#Local}

```ante
type Local =
    local_marker: Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L12)

---

## Shared {#Shared}

```ante
type Shared =
    shared_marker: U8
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L15)

---

# Functions

---

## is_shared {#is_shared}

```ante
is_shared (marker: Type m): Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L19)

---

## atomic_load {#atomic_load}

```ante
atomic_load (p: ref n): n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L22)

---

## atomic_store {#atomic_store}

```ante
atomic_store (p: ref n) (value: n): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L25)

---

## atomic_add {#atomic_add}

```ante
atomic_add (p: ref n) (delta: n): n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L28)

---

## atomic_sub {#atomic_sub}

```ante
atomic_sub (p: ref n) (delta: n): n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L31)

---

## atomic_swap_if {#atomic_swap_if}

```ante
atomic_swap_if (p: ref n) (current: n) (desired: n): n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L34)

---

## load_acquire {#load_acquire}

```ante
load_acquire (cell: ref MaybeAtomic n m) {_: Copy n}: n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L37)

---

## store_release {#store_release}

```ante
store_release (cell: ref MaybeAtomic n m) (value: n): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L42)

---

## fetch_add_relaxed {#fetch_add_relaxed}

```ante
fetch_add_relaxed (cell: ref MaybeAtomic n m) (delta: n) {_: Copy n} {_: Add n}: n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L47)

---

## fetch_sub_acq_rel {#fetch_sub_acq_rel}

```ante
fetch_sub_acq_rel (cell: ref MaybeAtomic n m) (delta: n) {_: Copy n} {_: Sub n}: n
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L55)

---

## compare_and_swap_acq_rel {#compare_and_swap_acq_rel}

```ante
compare_and_swap_acq_rel (cell: ref MaybeAtomic n m) (current: n) (desired: n) {_: Copy n} {_: Eq n e}: n can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/MaybeAtomic.an#L63)

