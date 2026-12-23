+++
title = "Std.Collections.SeqMap"
categories = ["docs"]
weight = 14
+++

```ante
import Std.Collections.SeqMap
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an)

---

# Types

---

## SeqMap {#SeqMap}

```ante
type SeqMap k v (h = _) (mode = Local) =
    hasher: Hash k h
    log_len: U32
    count: U32
    data: Ptr (Data mode k v)
```

A persistent hash map based on Seq.
Performance is meant to be comparable to a mutable HashMap.

Common operations:
- insert, remove, get: O(1) amortized but can be O(N) with worst-case sharing patterns.
- clone: O(1)

Internally, a SeqMap is a Seq-like append-only log of entries. Inserts and removes
are each recorded by adding an event to the end of the log.

Each SeqMap remembers how much of the log it can see, which lets many SeqMaps share the
same log. Each SeqMap never reads past its own length, so a newer SeqMap can keep adding
to the shared log without disturbing any older ones. An older SeqMap simply skips any
versions of a key which were added after it.

A write only needs to copy when the log is out of room, or when the SeqMap being written
to would overwrite later entries already used by other SeqMaps. In the second case
its entries are compacted into a new log of its own.

This can be exploited to force an O(N) copy on every write by cloning at every step and
writing to both the original and the clone:
```ante
var map = empty ()
while true do
    other = clone map      // map and other now share the same log
    map := insert map 0 0  // add to the end of the shared log
    insert other 0 1       // other is now behind the end of the log, forcing a copy
```
This scenario should be rare. A more common usage would be for each clone to be a snapshot
of the map at a point in time, in which case writes to the original remain O(1) amortized.
If you need a persistent map type, SeqMap should still be a good default, but always
benchmark if performance is important.

Note that SeqMap is not thread-safe

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L44)

---

## ArcSeqMap {#ArcSeqMap}

```ante
type ArcSeqMap k v (h = _) = SeqMap k v h Shared
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L51)

---

# Functions

---

## len {#len}

```ante
len (map: ref SeqMap k v h mode): Usz
```

The number of entries in the map

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L196)

---

## is_empty {#is_empty}

```ante
is_empty (map: ref SeqMap k v h mode): Bool
```

True if there are no entries in this map

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L200)

---

## empty {#empty}

```ante
empty () {hasher: Hash k h}: SeqMap k v h
```

Return a fresh, empty map

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L204)

---

## arc_empty {#arc_empty}

```ante
arc_empty () {hasher: Hash k h}: ArcSeqMap k v h
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L207)

---

## of {#of}

```ante
of (stream: s) {_: Stream s (k, v) e} {_: Hash k h} {_: Eq k e} {_: Drop k d} {_: Drop v d}: SeqMap k v h can e, d
```

Create a map with the elements of the given stream.
Any repeated keys in the stream will overwrite their previous values.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L212)

---

## arc_of {#arc_of}

```ante
arc_of (stream: s) {_: Stream s (k, v) e} {_: Hash k h} {_: Eq k e} {_: Drop k d} {_: Drop v d}: ArcSeqMap k v h can e, d
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L216)

---

## insert {#insert}

```ante
insert (map: SeqMap k v h mode) (key: k) (value: v) {_: Eq k e} {_: Drop k d} {_: Drop v d}: SeqMap k v h mode can e, d
```

Insert a new key, value pair in the map. This will drop the previous entry of the
same key only if no other shared map is still holding onto it.

Runs in roughly O(1) amortized time, though can be O(N) over the shared chain with
worst-case sharing patterns.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L458)

---

## insert_with {#insert_with}

```ante
insert_with (map: SeqMap k v h mode) (key: k) (value: v) (update: once fn v -> v can e) {_: Eq k e} {_: Clone v} {_: Drop k d} {_: Drop v d}: SeqMap k v h mode can e, d
```

If the given key isn't already in the map, insert it with the given value.
Otherwise, if the key is in the map, update the previous value to a new one with the given function.

Runs in roughly O(1) amortized time, though can be O(N) over the shared chain with
worst-case sharing patterns.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L522)

---

## remove {#remove}

```ante
remove (map: SeqMap k v h mode) (key: ref k) {_: Eq k e} {_: Drop k d} {_: Drop v d}: SeqMap k v h mode can e, d
```

Removes the entry with the given key from the map, if it exists. This will drop the
removed entry only if no other shared map is still holding onto it.

Runs in roughly O(1) amortized time, though can be O(N) over the shared chain with
worst-case sharing patterns.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L558)

---

## get {#get}

```ante
get (map: imm SeqMap k v h mode) (key: ref k) {_: Eq k e}: Maybe (imm 'map! v) can e
```

Retrieves the entry with the given key from the map, if it exists.

Runs in roughly O(1) time, though can be O(N) over the shared chain with
worst-case sharing patterns.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L650)

---

## contains {#contains}

```ante
contains (map: ref SeqMap k v h mode) (key: ref k) {_: Eq k e}: Bool can e
```

True if the map contains the given key

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L674)

---

## keys {#keys}

```ante
(keys: fn (ref 'm (SeqMap k v h mode)) -> (once fn Unit [(once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))) (ref 'm! (Entry mode k v)) pure)), ((fn (ref 'm! (Entry mode k v)) -> ref 'm!.key k is pure), (Drop NoClosureEnv pure Unit)))] -> Unit can Emit (ref 'm!.key k)) is pure) (m: ref 'm (SeqMap k v h mode))
```

Stream references to the keys of this map

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L686)

---

## key_copies {#key_copies}

```ante
(key_copies: fn (ref 'm (SeqMap k v h mode)) {Copy k} -> (once fn Unit [(once fn Unit [(once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))) (ref 'm! (Entry mode k v)) pure)), ((fn (ref 'm! (Entry mode k v)) -> ref 'm!.key k is pure), (Drop NoClosureEnv pure Unit)))] -> Unit can Emit (ref 'm!.key k)), ((Stream (once fn Unit [(once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))) (ref 'm! (Entry mode k v)) pure)), ((fn (ref 'm! (Entry mode k v)) -> ref 'm!.key k is pure), (Drop NoClosureEnv pure Unit)))] -> Unit can Emit (ref 'm!.key k)) (ref 'm!.key k) pure (stream_once_fn ((once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))) (ref 'm! (Entry mode k v)) pure)), ((fn (ref 'm! (Entry mode k v)) -> ref 'm!.key k is pure), (Drop NoClosureEnv pure Unit)))) (ref 'm!.key k) pure)), ((fn (ref 'm!.key k) [Copy k] -> k is pure), (Drop (Copy k) pure Unit)))] -> Unit can Emit k) is pure) (m: ref 'm (SeqMap k v h mode)) {(_: Copy k)}
```

Stream copies to each key in this map

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L691)

---

## values {#values}

```ante
(values: fn (ref 'm (SeqMap k v h mode)) -> (once fn Unit [(once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))) (ref 'm! (Entry mode k v)) pure)), ((fn (ref 'm! (Entry mode k v)) -> ref 'm!.value v is pure), (Drop NoClosureEnv pure Unit)))] -> Unit can Emit (ref 'm!.value v)) is pure) (m: ref 'm (SeqMap k v h mode))
```

Stream references to the values of this map

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L696)

---

## value_copies {#value_copies}

```ante
(value_copies: fn (ref 'm (SeqMap k v h mode)) {Copy v} -> (once fn Unit [(once fn Unit [(once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))) (ref 'm! (Entry mode k v)) pure)), ((fn (ref 'm! (Entry mode k v)) -> ref 'm!.value v is pure), (Drop NoClosureEnv pure Unit)))] -> Unit can Emit (ref 'm!.value v)), ((Stream (once fn Unit [(once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))) (ref 'm! (Entry mode k v)) pure)), ((fn (ref 'm! (Entry mode k v)) -> ref 'm!.value v is pure), (Drop NoClosureEnv pure Unit)))] -> Unit can Emit (ref 'm!.value v)) (ref 'm!.value v) pure (stream_once_fn ((once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))), ((Stream (once fn Unit [(Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))] -> Unit can Emit (ref 'm! (Entry mode k v))) (ref 'm! (Entry mode k v)) pure (stream_once_fn ((Range U32), ((Stream (Range U32) U32 pure (stream_range U32 add_u32 sub_u32 mul_u32 div_u32 eq_u32 cmp_u32 num_u32 copy_u32)), ((fn U32 [ref 'm (SeqMap k v h mode)] -> ref 'm! (Entry mode k v) is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit)))) (ref 'm! (Entry mode k v)) pure)), ((Drop (ref 'm! (Entry mode k v)) pure Unit), ((fn (ref '#name-not-in-context (ref 'm! (Entry mode k v))) [ref 'm (SeqMap k v h mode)] -> Bool is pure), (Drop (ref 'm (SeqMap k v h mode)) pure Unit))))) (ref 'm! (Entry mode k v)) pure)), ((fn (ref 'm! (Entry mode k v)) -> ref 'm!.value v is pure), (Drop NoClosureEnv pure Unit)))) (ref 'm!.value v) pure)), ((fn (ref 'm!.value v) [Copy v] -> v is pure), (Drop (Copy v) pure Unit)))] -> Unit can Emit v) is pure) (m: ref 'm (SeqMap k v h mode)) {(_: Copy v)}
```

Stream copies to each value in this map

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L701)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## extract_seqmap {#extract_seqmap}

```ante
impl extract_seqmap {_: Eq k e}: Extract (ref 'm SeqMap k v h mode) (ref k) (ref (imm 'm!) v) Panic & e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L666)

---

## stream_seqmap {#stream_seqmap}

```ante
impl stream_seqmap: Stream (ref 'm SeqMap k v h mode) (ref 'm! k, ref 'm! v) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L705)

---

## stream_seqmap_copy {#stream_seqmap_copy}

```ante
impl stream_seqmap_copy {_: Copy k} {_: Copy v}: Stream (SeqMap k v h mode) (k, v) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L713)

---

## print_seqmap {#print_seqmap}

```ante
impl print_seqmap {_: Display k e} {_: Display v e}: Display (SeqMap k v h mode) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L719)

---

## eq_seqmap {#eq_seqmap}

```ante
impl eq_seqmap {_: Eq k e} {_: Eq v e}: Eq (SeqMap k v h mode) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L730)

---

## clone_seqmap {#clone_seqmap}

```ante
impl clone_seqmap: Clone (SeqMap k v h mode)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L743)

---

## drop_seqmap {#drop_seqmap}

```ante
impl drop_seqmap {_: Drop k e} {_: Drop v e}: Drop (SeqMap k v h mode) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/SeqMap.an#L752)

</details>

