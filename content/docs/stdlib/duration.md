+++
title = "Std.Time.Duration"
categories = ["docs"]
weight = 38
+++

```ante
import Std.Time.Duration
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an)

---

# Types

---

## Duration {#Duration}

```ante
type Duration =
    nanos: I64
```

A duration in nanoseconds

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L3)

---

# Functions

---

## from_secs {#from_secs}

```ante
from_secs (s: I64): Duration
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L9)

---

## from_millis {#from_millis}

```ante
from_millis (ms: I64): Duration
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L11)

---

## from_micros {#from_micros}

```ante
from_micros (us: I64): Duration
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L13)

---

## from_nanos {#from_nanos}

```ante
from_nanos (ns: I64): Duration
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L15)

---

## as_secs {#as_secs}

```ante
as_secs (d: Duration): I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L18)

---

## as_millis {#as_millis}

```ante
as_millis (d: Duration): I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L20)

---

## as_micros {#as_micros}

```ante
as_micros (d: Duration): I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L22)

---

## as_nanos {#as_nanos}

```ante
as_nanos (d: Duration): I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L24)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## copy_duration {#copy_duration}

```ante
impl copy_duration: Copy Duration
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Time/Duration.an#L6)

</details>

