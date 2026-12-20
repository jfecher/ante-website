+++
title = "Std.Sync.Mutex"
categories = ["docs"]
weight = 34
+++

```ante
import Std.Sync.Mutex
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Mutex.an)

---

# Types

---

## Mutex {#Mutex}

```ante
type Mutex t =
    raw: VoidPtr
    value: t
```

A mutual exclusion primitive that is useful for protecting data shared between threads. Can be created using `Mutex.of`.

When locked (e.g. via `with_lock`) other threads trying to acquire the lock will block until the lock has been released by the original thread.

If the thread that locked this mutex has aborted without releasing the lock, it may leave the mutex locked, potentially continuing to block other threads forever.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Mutex.an#L19)

---

# Functions

---

## of {#of}

```ante
of (value: t): Mutex t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Mutex.an#L25)

---

## with_lock {#with_lock}

```ante
with_lock (m: ref Mutex t) (f: once fn (mut t) [_] -> r): r
```

Acquires the lock, blocking until it can be acquired, then runs `f`, then releases the
lock, returning the result of `f`.

This may deadlock 

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Mutex.an#L35)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## drop_mutex {#drop_mutex}

```ante
impl drop_mutex {_: Drop t e}: Drop (Mutex t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Mutex.an#L46)

</details>

