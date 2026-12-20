+++
title = "Std.Time.Instant"
categories = ["docs"]
weight = 38
+++

```ante
import Std.Time.Instant
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Instant.an)

---

# Types

---

## Instant {#Instant}

```ante
type Instant =
    nanos: I64
```

A monotonic time point in nanoseconds since an arbitrary epoch.
Only meaningful relative to another `Instant`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Instant.an#L6)

---

# Functions

---

## now {#now}

```ante
now (): Instant can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Instant.an#L14)

---

## elapsed {#elapsed}

```ante
elapsed (start: Instant): Duration can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Instant.an#L18)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## copy_instant {#copy_instant}

```ante
impl copy_instant: Copy Instant
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Instant.an#L9)

</details>

