+++
title = "Std.Unsafe"
categories = ["docs"]
weight = 41
+++

```ante
import Std.Unsafe
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Unsafe.an)

---

# Effects

---

## Unsafe {#Unsafe}

```ante
effect Unsafe =
    unsafe: fn Unit -> Unit
```

A marker effect meant to mark functions which may violate some
safety constraints and need to ensure careful use by users.
The exact nature of what is a safety violation is left to each
type's invariants, but one example would be a function constructing
a `String` from a raw pointer buffer without first validating if
it is valid UTF-8.

The actual `unsafe ()` call is expected to do nothing. It is only
intended to get the `Unsafe` marker in a function's effect row.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Unsafe.an#L11)

