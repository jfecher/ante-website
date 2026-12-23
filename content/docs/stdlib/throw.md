+++
title = "Std.Throw"
categories = ["docs"]
weight = 37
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
catch (f: a can Throw t, e): Result a t can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L6)

---

## catch_or {#catch_or}

```ante
catch_or (f: a can Throw t, e) (default: a) {_: Drop a d} {_: Drop t d}: a can e, d
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L11)

---

## catch_or_else {#catch_or_else}

```ante
catch_or_else (f: a can Throw t, e) (default: once fn t [env] -> a can e) {_: Drop env d}: a can e, d
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L16)

---

## on_err {#on_err}

```ante
on_err (f: a can Throw t, e) (on_err: once fn t [env] -> Unit can e) {_: Drop a d} {_: Drop env d}: Unit can e, d
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L21)

---

## map_err {#map_err}

```ante
map_err (f: a can Throw t1, e) (f2: once fn t1 [env] -> t2 can e) {_: Drop env d}: a can Throw t2, e, d
```

Apply the given function to the thrown value and re-throw it

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Throw.an#L28)

---

## unwrap_err {#unwrap_err}

```ante
unwrap_err (f: a can Throw t, e) {_: Drop a d}: t can Fail, e, d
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

