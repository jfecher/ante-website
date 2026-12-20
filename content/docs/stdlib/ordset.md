+++
title = "Std.Collections.OrdSet"
categories = ["docs"]
weight = 11
+++

```ante
import Std.Collections.OrdSet
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an)

---

# Types

---

## OrdSet {#OrdSet}

```ante
type OrdSet k (c = _) =
    inner: OrdMap k Unit c
```

An ordered set using an OrdMap.
Uses `Cmp` to order elements and check if they are equal.
Contains, insert and remove take O(log n) time.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L7)

---

# Functions

---

## empty {#empty}

```ante
empty () {_: Cmp k c}: OrdSet k c
```

Create an empty set without allocating memory.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L12)

---

## of {#of}

```ante
of (items: s) {_: Stream s k e} {_: Cmp k c} {_: Drop k d}: OrdSet k c can Panic, e, d
```

Create a set from the given stream.
Keep the first of any equal elements.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L17)

---

## extend {#extend}

```ante
extend (set: mut OrdSet k) (items: s) {_: Stream s k e} {_: Drop k d}: Unit can Panic, e, d, Mutate 'set
```

Add each element from `items` to the set.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L24)

---

## len {#len}

```ante
len (set: ref OrdSet k): Usz
```

Returns the number of elements.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L29)

---

## is_empty {#is_empty}

```ante
is_empty (set: ref OrdSet k): Bool
```

Returns true if the set is empty.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L33)

---

## contains {#contains}

```ante
contains (set: ref OrdSet k) (key: ref k): Bool
```

Returns true if the element is in the set.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L37)

---

## insert {#insert}

```ante
insert (set: mut OrdSet k) (key: k) {_: Drop k d}: Bool can Panic, d, Mutate 'set
```

Add an element to the set. Returns true if it is new.
Keep the old element if an equal one exists.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L42)

---

## remove {#remove}

```ante
remove (set: mut OrdSet k) (key: ref k) {_: Drop k d}: Bool can d, Mutate 'set
```

Remove an element from the set. Returns true if it was removed.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L47)

---

## clear {#clear}

```ante
clear (set: mut OrdSet k) {_: Drop k d}: Unit can d, Mutate 'set
```

Remove and drop every element.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L52)

---

## keys {#keys}

```ante
(keys: fn (ref 'set (OrdSet k)) -> (fn Unit [ref 'set.inner (OrdMap k Unit)] -> Unit can Emit (ref 'set.inner! k)) is pure) (set: ref 'set (OrdSet k))
```

Emit a reference to each element in sorted order.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L57)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## stream_ordset {#stream_ordset}

```ante
impl stream_ordset: Stream (OrdSet k) k pure
```

Streams elements in sorted order.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L61)

---

## stream_ref_ordset {#stream_ref_ordset}

```ante
impl stream_ref_ordset: Stream (ref 's OrdSet k) (ref 's.inner! k) pure
```

Streams references to elements in sorted order.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L66)

---

## drop_ordset {#drop_ordset}

```ante
impl drop_ordset {_: Drop k d}: Drop (OrdSet k c) d
```

Drop the inner map.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdSet.an#L71)

</details>

