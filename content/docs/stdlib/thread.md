+++
title = "Std.Sync.Thread"
categories = ["docs"]
weight = 36
+++

```ante
import Std.Sync.Thread
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Thread.an)

---

# Types

---

## Thread {#Thread}

```ante
type Thread a =
    raw: VoidPtr
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Thread.an#L15)

---

# Functions

---

## spawn {#spawn}

```ante
spawn (f: once fn Unit [e] -> a is pure): Thread a can Panic
```

Spawn a new OS thread running `f`. The returned thread must be joined or detached.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Thread.an#L19)

---

## join {#join}

```ante
join (t: Thread a): a can Panic
```

Block until the thread finishes and return its result.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Thread.an#L47)

---

## detach {#detach}

```ante
detach (t: Thread a): Unit can Panic
```

Detach the thread so its resources are reclaimed automatically on exit.
The result value is leaked; use `join` if you need it.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Thread.an#L62)

