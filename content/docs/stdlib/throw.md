+++
title = "Std.Throw"
categories = ["docs"]
weight = 36
+++

```ante
import Std.Throw
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an)

---

# Effects

---

## Throw {#Throw}

```ante
effect Throw t =
    throw: fn t -> Never
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L2)

---

# Functions

---

## catch {#catch}

```ante
catch (f: a can Throw e): Result a e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L6)

---

## catch_or {#catch_or}

```ante
catch_or (f: a can Throw e) (default: a) {_: Drop a d} {_: Drop e d}: a can d
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L11)

---

## catch_or_else {#catch_or_else}

```ante
catch_or_else (f: a can Throw e) (default: once fn e [env] -> a) {_: Drop env d}: a can d
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L16)

---

## on_err {#on_err}

```ante
on_err (f: a can Throw e) (on_err: once fn e [env] -> Unit) {_: Drop a d} {_: Drop env d}: Unit can d
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L21)

---

## map_err {#map_err}

```ante
map_err (f: t can Throw e1) (f2: once fn e1 [env] -> e2) {_: Drop env d}: t can Throw e2, d
```

Apply the given function to the thrown value and re-throw it

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L28)

---

## unwrap_err {#unwrap_err}

```ante
unwrap_err (f: t can Throw e) {_: Drop t d}: e can Fail, d
```

Returns the error when thrown or fails if the operation finishes without throwing.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L35)

---

## abort_on_throw {#abort_on_throw}

```ante
abort_on_throw (f: a can Throw t, e) {_: Display t e2}: a can Fs, e, e2
```

If an error is thrown when running `f`, print it to stderr and abort

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L43)

