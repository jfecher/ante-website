+++
title = "Std.Collections.Deque"
categories = ["docs"]
weight = 7
+++

```ante
import Std.Collections.Deque
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an)

---

# Types

---

## Deque {#Deque}

```ante
type Deque t =
    data: Ptr t
    head: Usz
    len: Usz
    cap: Usz
```

A double-ended queue implemented as a growable ring buffer.
Pushing and popping from either end is O(1) amortized.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L7)

---

# Functions

---

## empty {#empty}

```ante
(empty: fn Unit -> Deque _ is pure) ()
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L14)

---

## with_capacity {#with_capacity}

```ante
with_capacity (cap: Usz): Deque t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L17)

---

## of {#of}

```ante
of (stream: s) {_: Stream s t e}: Deque t can Panic, e
```

Create a new Deque with the elements from the given stream

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L27)

---

## extend {#extend}

```ante
extend (deque: mut Deque t) (stream: s) {_: Stream s t e}: Unit can Panic, Mutate 'deque, e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L33)

---

## is_empty {#is_empty}

```ante
(is_empty: fn (ref 'd (Deque t)) -> Bool is pure) (d: ref 'd (Deque t))
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L37)

---

## len {#len}

```ante
(len: fn (ref 'd (Deque t)) -> Usz is pure) (d: ref 'd (Deque t))
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L40)

---

## capacity {#capacity}

```ante
(capacity: fn (ref 'd (Deque t)) -> Usz is pure) (d: ref 'd (Deque t))
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L43)

---

## reserve {#reserve}

```ante
reserve (d: mut Deque t) (additional: Usz): Unit can Panic, Mutate 'd
```

Reserve space for at least `additional` more elements, moving the
elements to the front of a new buffer if it must grow.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L64)

---

## push_back {#push_back}

```ante
push_back (d: mut Deque t) (elem: t): Unit can Panic, Mutate 'd
```

Push an element onto the back of the deque

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L89)

---

## push_front {#push_front}

```ante
push_front (d: mut Deque t) (elem: t): Unit can Panic, Mutate 'd
```

Push an element onto the front of the deque

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L98)

---

## pop_back {#pop_back}

```ante
pop_back (d: mut Deque t): Maybe t can Mutate 'd
```

Remove and return the last element, returning None if the deque was empty

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L107)

---

## pop_front {#pop_front}

```ante
pop_front (d: mut Deque t): Maybe t can Mutate 'd
```

Remove and return the first element, returning None if the deque was empty

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L115)

---

## get {#get}

```ante
get (d: ref Deque t) (i: Usz): ref! t can Fail
```

Retrieves a reference to the element at the given 0-based index from the front.
Fails if the index is out of bounds.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L126)

---

## front {#front}

```ante
front (d: ref Deque t): ref! t can Fail
```

A reference to the first element. Fails if the deque is empty.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L132)

---

## back {#back}

```ante
back (d: ref Deque t): ref! t can Fail
```

A reference to the last element. Fails if the deque is empty.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L136)

---

## clear {#clear}

```ante
clear (d: mut Deque t) {_: Drop t e}: Unit can e, Mutate 'd
```

Remove and drop every element. The capacity is unchanged.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L143)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## print_deque {#print_deque}

```ante
impl print_deque {_: Display t e}: Display (Deque t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L150)

---

## extract_deque {#extract_deque}

```ante
impl extract_deque: Extract (ref 'd Deque t) Usz (ref 'd! t) Panic
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L159)

---

## insert_deque {#insert_deque}

```ante
impl insert_deque {_: Drop t e}: Insert (mut 'd Deque t) Usz t Panic & Mutate 'd! & e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L166)

---

## stream_deque {#stream_deque}

```ante
impl stream_deque: Stream (Deque a) a pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L172)

---

## stream_ref_deque {#stream_ref_deque}

```ante
impl stream_ref_deque: Stream (ref 'd Deque a) (ref 'd! a) pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L183)

---

## eq_deque {#eq_deque}

```ante
impl eq_deque {_: Eq t e}: Eq (Deque t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L189)

---

## clone_deque {#clone_deque}

```ante
impl clone_deque {_: Clone t}: Clone (Deque t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L199)

---

## drop_deque {#drop_deque}

```ante
impl drop_deque {_: Drop t e}: Drop (Deque t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Collections/Deque.an#L209)

</details>

