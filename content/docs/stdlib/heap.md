+++
title = "Std.Collections.Heap"
categories = ["docs"]
weight = 9
+++

```ante
import Std.Collections.Heap
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an)

---

# Types

---

## MaxHeap {#MaxHeap}

```ante
type MaxHeap t (cmp = _) =
    cmp: Cmp t cmp
    data: Vec t
```

A priority queue where elements are popped from largest to smallest.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L5)

---

## MinHeap {#MinHeap}

```ante
type MinHeap t (cmp = _) = MaxHeap t (Std.Num.cmp_reverse (Cmp t cmp))
```

A priority queue where elements are popped from smallest to largest.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L11)

---

# Functions

---

## empty_maxheap {#empty_maxheap}

```ante
empty_maxheap {cmp: Cmp t c}: MaxHeap t c
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L14)

---

## empty_minheap {#empty_minheap}

```ante
empty_minheap: fn {_} -> MinHeap _ _
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L17)

---

## maxheap_with_capacity {#maxheap_with_capacity}

```ante
maxheap_with_capacity (capacity: Usz) {cmp: Cmp t c}: MaxHeap t c can Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L20)

---

## minheap_with_capacity {#minheap_with_capacity}

```ante
minheap_with_capacity: fn _ {_} -> MinHeap _ _
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L26)

---

## maxheap_of {#maxheap_of}

```ante
maxheap_of (stream: s) {cmp: Cmp t c} {_: Stream s t e}: MaxHeap t c can Panic, e
```

Create a new MaxHeap with the elements from the given stream

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L30)

---

## minheap_of {#minheap_of}

```ante
minheap_of: fn _ {_} {_} -> MinHeap t c
```

Create a new MinHeap with the elements from the given stream

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L37)

---

## extend {#extend}

```ante
extend (heap: mut MaxHeap t) (stream: s) {_: Stream s t e}: Unit can Panic, e, Mutate 'heap
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L40)

---

## is_empty {#is_empty}

```ante
is_empty (heap: ref MaxHeap t): Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L44)

---

## len {#len}

```ante
len (heap: ref MaxHeap t): Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L47)

---

## push {#push}

```ante
push (heap: mut MaxHeap t) (elem: t): Unit can Panic, Mutate 'heap
```

Push an element onto the heap in O(log n) time

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L88)

---

## pop {#pop}

```ante
pop (heap: mut MaxHeap t): Maybe t can Mutate 'heap
```

Remove and return the greatest element in O(log n) time.
Returns None if the heap is empty.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L95)

---

## peek {#peek}

```ante
peek (heap: ref MaxHeap t): ref t can Fail
```

A reference to the greatest element. Fails if the heap is empty.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L105)

---

## clear {#clear}

```ante
clear (heap: mut MaxHeap t) {_: Drop t e}: Unit can e, Mutate 'heap
```

Remove and drop every element

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L111)

---

## into_vec {#into_vec}

```ante
into_vec (heap: MaxHeap t): Vec t
```

The heap's elements in an unspecified order. Does not allocate.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L116)

---

## into_sorted_vec {#into_sorted_vec}

```ante
into_sorted_vec (heap: MaxHeap t): Vec t
```

The heap's elements sorted in ascending order of the heap's `Cmp` impl

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L120)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## print_heap {#print_heap}

```ante
impl print_heap {_: Display t e}: Display (MaxHeap t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L131)

---

## stream_heap {#stream_heap}

```ante
impl stream_heap: Stream (MaxHeap a) a pure
```

Streams elements in an unspecified order

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L136)

---

## stream_ref_heap {#stream_ref_heap}

```ante
impl stream_ref_heap: Stream (ref 'h MaxHeap a) (ref 'h.data! a) pure
```

Streams elements in an unspecified order

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L141)

---

## clone_heap {#clone_heap}

```ante
impl clone_heap {_: Clone t}: Clone (MaxHeap t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L145)

---

## drop_heap {#drop_heap}

```ante
impl drop_heap {_: Drop t e}: Drop (MaxHeap t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Heap.an#L149)

</details>

