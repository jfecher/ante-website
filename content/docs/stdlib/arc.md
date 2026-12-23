+++
title = "Std.Sync.Arc"
categories = ["docs"]
weight = 31
+++

```ante
import Std.Sync.Arc
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Arc.an)

---

# Types

---

## Arc {#Arc}

```ante
type Arc t =
    ptr: Ptr (ArcInner t)
```

A thread-safe version of the `Rc` reference counted pointer. 

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Arc.an#L11)

---

# Functions

---

## of {#of}

```ante
of (value: t): Arc t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Arc.an#L14)

---

## as_ref {#as_ref}

```ante
as_ref (a: imm 'a Arc t): imm 'a t
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Arc.an#L21)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## clone_arc {#clone_arc}

```ante
impl clone_arc: Clone (Arc t)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Arc.an#L26)

---

## drop_arc {#drop_arc}

```ante
impl drop_arc {_: Drop t e}: Drop (Arc t) e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Sync/Arc.an#L33)

</details>

