+++
title = "Std.Collections.OrdMap"
categories = ["docs"]
weight = 10
+++

```ante
import Std.Collections.OrdMap
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an)

---

# Types

---

## OrdMap {#OrdMap}

```ante
type OrdMap k v (c = _) =
    cmp: Cmp k c
    root: Ptr (Node k v)
    count: Usz
```

An ordered map using an AVL tree.

The map stores a `Cmp` impl to order its keys.
Two keys are equal if neither is less than the other.
Get, insert and remove take O(log n) time.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L10)

---

# Functions

---

## empty {#empty}

```ante
empty () {cmp: Cmp k c}: OrdMap k v c
```

Create an empty map without allocating memory.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L17)

---

## of {#of}

```ante
of (pairs: s) {_: Stream s (k, v) e} {_: Cmp k c} {_: Drop k d} {_: Drop v d}: OrdMap k v c can Panic, e, d
```

Create a map from the given stream.
Keep the first key and last value for equal keys.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L22)

---

## extend {#extend}

```ante
extend (map: mut OrdMap k v) (pairs: s) {_: Stream s (k, v) e} {_: Drop k d} {_: Drop v d}: Unit can Panic, e, d, Mutate 'map
```

Insert each pair from `pairs`. Replace old values for equal keys.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L29)

---

## len {#len}

```ante
len (map: ref OrdMap k v): Usz
```

Returns the number of entries.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L34)

---

## is_empty {#is_empty}

```ante
is_empty (map: ref OrdMap k v): Bool
```

Returns true if the map is empty.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L38)

---

## get {#get}

```ante
get (map: ref 'm OrdMap k v) (key: ref k): ref 'm! v can Fail
```

Get a reference to the value at `key`. Fails if the key is missing.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L42)

---

## contains {#contains}

```ante
contains (map: ref OrdMap k v) (key: ref k): Bool
```

Returns true if the key is in the map.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L51)

---

## insert {#insert}

```ante
insert (map: mut OrdMap k v) (key: k) (value: v) {_: Drop k d}: Maybe v can Panic, d, Mutate 'map
```

Insert a key-value pair into the map.
If the key exists, keep it, replace its value and return the old value.
Returns None for a new key.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L57)

---

## remove {#remove}

```ante
remove (map: mut OrdMap k v) (key: ref k) {_: Drop k d}: Maybe v can d, Mutate 'map
```

Remove the key and return its value. Returns None if the key is missing.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L66)

---

## clear {#clear}

```ante
clear (map: mut OrdMap k v) {_: Drop k d} {_: Drop v d}: Unit can d, Mutate 'map
```

Remove and drop every entry.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L79)

---

## keys {#keys}

```ante
(keys: fn (ref 'm (OrdMap k v)) -> (fn Unit [ref 'm (OrdMap k v)] -> Unit can Emit (ref 'm! k)) is pure) (map: ref 'm (OrdMap k v))
```

Emit a reference to each key in sorted order.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L87)

---

## values {#values}

```ante
(values: fn (ref 'm (OrdMap k v)) -> (fn Unit [ref 'm (OrdMap k v)] -> Unit can Emit (ref 'm! v)) is pure) (map: ref 'm (OrdMap k v))
```

Emit a reference to each value in key order.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L95)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## stream_ordmap {#stream_ordmap}

```ante
impl stream_ordmap: Stream (OrdMap k v) (k, v) pure
```

Streams key-value pairs in key order.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L103)

---

## stream_ref_ordmap {#stream_ref_ordmap}

```ante
impl stream_ref_ordmap: Stream (ref 'm OrdMap k v) (ref 'm! k, ref 'm! v) pure
```

Streams references to keys and values in key order.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L111)

---

## drop_ordmap {#drop_ordmap}

```ante
impl drop_ordmap {_: Drop k d} {_: Drop v d}: Drop (OrdMap k v c) d
```

Drop all keys and values and free the tree nodes.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/OrdMap.an#L121)

</details>

