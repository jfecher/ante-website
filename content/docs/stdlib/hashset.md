+++
title = "Std.Collections.HashSet"
categories = ["docs"]
weight = 9
+++

```ante
import Std.Collections.HashSet
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an)

---

# Types

---

## HashSet {#HashSet}

```ante
type HashSet k (h = _) =
    inner: HashMap k Unit h
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L7)

---

# Functions

---

## len {#len}

```ante
len (set: ref HashSet v): Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L11)

---

## is_empty {#is_empty}

```ante
is_empty (set: ref HashSet k): Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L14)

---

## empty {#empty}

```ante
empty () {_: Hash k h}: HashSet k h
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L18)

---

## of {#of}

```ante
of (stream: s) {_: Stream s k e} {_: Hash k h} {_: Eq k e} {_: Drop k d}: HashSet k h can Panic, e, d
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L21)

---

## clear {#clear}

```ante
clear (set: mut HashSet k) {_: Drop k d}: Unit can d, Mutate 'set
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L27)

---

## contains {#contains}

```ante
contains (set: ref HashSet k) (key: ref k) {_: Eq k e}: Bool can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L31)

---

## insert {#insert}

```ante
insert (set: mut HashSet k) (key: k) {_: Eq k e} {_: Drop k d}: Bool can Panic, e, d, Mutate 'set
```

Insert a new element into the HashSet
Returns True if the key is newly inserted
Returns False if the key already existed

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L38)

---

## remove {#remove}

```ante
remove (set: mut HashSet k) (key: ref k) {_: Eq k e} {_: Drop k d}: Bool can e, d, Mutate 'set
```

Remove an element from the HashSet
Returns True if the key existed and was removed
Return False if the key was not present in the HashSet

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L45)

---

## extend {#extend}

```ante
extend (set: mut HashSet k) (stream: s) {_: Stream s k e} {_: Eq k e} {_: Drop k d}: Unit can Panic, e, d, Mutate 'set
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L49)

---

## retain {#retain}

```ante
retain (set: mut HashSet k) (predicate: fn (ref k) [env] -> Bool) {_: Drop k d} {_: Drop env d}: Unit can d, Mutate 'set
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L54)

---

## merge {#merge}

```ante
merge (dst: mut HashSet k h) (src: HashSet k h) {_: Eq k e} {_: Drop k d}: Unit can Panic, e, d, Mutate 'dst
```

Insert every key of `src` into `dst`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L59)

---

## keys {#keys}

```ante
(keys: fn (ref 'set (HashSet k)) -> (fn Unit [ref 'set.inner (HashMap k Unit)] -> Unit can Emit (ref 'set.inner! k)) is pure) (set: ref 'set (HashSet k))
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L63)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## stream_set {#stream_set}

```ante
impl stream_set: Stream (HashSet k) k pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L67)

---

## stream_ref_hashset {#stream_ref_hashset}

```ante
impl stream_ref_hashset: Stream (ref 'm HashSet k) (ref 'm.inner! k) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L71)

---

## clone_hashset {#clone_hashset}

```ante
impl clone_hashset {_: Clone k}: Clone (HashSet k)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L75)

---

## print_hashset {#print_hashset}

```ante
impl print_hashset {_: Display k e}: Display (HashSet k) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L79)

---

## drop_hashset {#drop_hashset}

```ante
impl drop_hashset {_: Drop k d}: Drop (HashSet k h) d
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/HashSet.an#L94)

</details>

