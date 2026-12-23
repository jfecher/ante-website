+++
title = "Std.Collections.Seq"
categories = ["docs"]
weight = 13
+++

```ante
import Std.Collections.Seq
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an)

---

# Types

---

## Seq {#Seq}

```ante
type Seq t (mode = Local) =
    len: U32
    claim_start: U32
    data: Ptr (Data mode t)
```

A persistent, contiguous, and growable sequence of elements.
Performance is meant to be comparable to a mutable Vec.

Common operations:
- push: O(1) amortized but can be O(N) with worst-case sharing patterns.
- pop: O(1)
- get: O(1)
- clone: O(1)

Internally, each Seq holds its length as well as a Data object shared by potentially
many Seq objects. Each Data object holds the furthest length it has been pushed to,
its capacity, its reference count, and the inline array of elements. 

Many Seqs can share the same data even after the data is pushed to. When pushing an element,
we can push without forking if:
- The underlying array has capacity for more elements and
- The inner reference count is 1 or
- The index we're pushing to is greater than the largest index previously written to the shared data

The last point is the basis for the Seq data type. As long as each Seq stores its length
individually and does not read past that point, we can safely push past it without reallocating.

If there is not enough capacity in the Seq or the index written to has been written to before
and our reference count is not one, we will need to reallocate (if rc is 1) or fork to a new
array (if rc > 1). When this happens, the reference count becomes one again.

When forking the array, we memcpy each element and store a reference to the previous Seq before the fork,
keeping track of the length at the fork point. The fork also takes over the Seq's reference to the parent,
keeping its data alive. This removes the need to Clone each element.
Note that when a fork happens, elements are still stored inline, just as a bitwise copy. Links to parent
Seqs are only ever followed on Drop.

We can exploit the above to force push to re-allocate on each push, making it O(N) due to copying.
Since the rc becomes one after each copy, its not enough to reuse a Seq and one clone, we must clone
at every step and push to both the original and the clone to overwrite the same element in both Seqs
at every step, e.g:
```ante
var seq = empty ()
while true do
    other = clone seq // clone seq forcing both this and seq to be shared
    seq = seq.push 0  // push
    other.push 1      // then immediately overwrite the element, forcing a fork

// Or similarly:
seq = empty ()
seq_view := clone seq
seq_user := seq.push 0
while true do
    seq_clone = clone seq_view  // clone seq forcing both this and seq to be shared
    seq_clone.push 1            // then immediately overwrite the element, forcing a fork
```
This scenario should be rare but if optimal sharing is required here, a linked-list
can be used instead. A more common usage would be for each clone to be a snapshot of the sequence
at a point in time, or for the clone to be reused - in either of these scenarios, the original
sequence would still be O(1) amortized when pushed to.

Note that Seq is not thread-safe

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L64)

---

## ArcSeq {#ArcSeq}

```ante
type ArcSeq t = Seq t Shared
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L70)

---

# Functions

---

## empty {#empty}

```ante
empty (): Seq t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L92)

---

## arc_empty {#arc_empty}

```ante
arc_empty (): ArcSeq t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L95)

---

## of {#of}

```ante
of (stream: s) {_: Stream s t e} {_: Drop t e}: Seq t can e
```

Create a sequence holding each item from the given stream

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L99)

---

## arc_of {#arc_of}

```ante
arc_of (stream: s) {_: Stream s t e} {_: Drop t e}: ArcSeq t can e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L103)

---

## with_capacity {#with_capacity}

```ante
with_capacity (capacity: Usz): Seq t
```

Create a sequence with the given initial capacity

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L108)

---

## arc_with_capacity {#arc_with_capacity}

```ante
arc_with_capacity (capacity: Usz): ArcSeq t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L112)

---

## len {#len}

```ante
len (seq: ref Seq a mode): Usz
```

The number of elements currently in this Seq

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L152)

---

## is_empty {#is_empty}

```ante
is_empty (seq: ref Seq a mode): Bool
```

True if this Seq has no elements

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L156)

---

## push {#push}

```ante
push (var seq: Seq t mode) (elem: t) {_: Drop t e}: Seq t mode can e
```

Push an element to this sequence, returning a new sequence.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L160)

---

## pop {#pop}

```ante
pop (var seq: Seq t mode) {_: Copy t}: Seq t mode, Maybe t
```

Return a new `Seq t mode` without the last element.
Returns the popped element if this seq was non-empty.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L274)

---

## remove_last {#remove_last}

```ante
remove_last (var seq: Seq t mode): Seq t mode
```

Same as `pop` but does not return the last element, and thus
does not require a `Copy` constraint

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L285)

---

## get_copied {#get_copied}

```ante
get_copied (seq: ref Seq t mode) (index: Usz) {_: Copy t}: Maybe t
```

Retrieve the element at the given index and copy it.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L293)

---

## get {#get}

```ante
get (seq: imm Seq t mode) (index: Usz): Maybe (imm! t)
```

Retrieve the element at the given index

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L300)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## extract_seq {#extract_seq}

```ante
impl extract_seq: Extract (ref 's Seq t mode) Usz (imm 's! t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L307)

---

## print_seq {#print_seq}

```ante
impl print_seq {p: Display t e}: Display (Seq t mode) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L314)

---

## clone_seq {#clone_seq}

```ante
impl clone_seq: Clone (Seq t mode)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L333)

---

## drop_seq {#drop_seq}

```ante
impl drop_seq {_: Drop t e}: Drop (Seq t mode) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L344)

---

## stream_seq {#stream_seq}

```ante
impl stream_seq: Stream (ref Seq a mode) (ref a) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L412)

---

## eq_seq {#eq_seq}

```ante
impl eq_seq {_: Eq t e}: Eq (Seq t mode) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L418)

---

## cmp_seq {#cmp_seq}

```ante
impl cmp_seq {_: Cmp t}: Cmp (Seq t mode)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Seq.an#L429)

</details>

