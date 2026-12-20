+++
title = "Std.Char"
categories = ["docs"]
weight = 5
+++

```ante
import Std.Char
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/Char.an)

---

# Functions

---

## is_ascii {#is_ascii}

```ante
is_ascii (c: Char): Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Char.an#L2)

---

## is_digit {#is_digit}

```ante
is_digit (c: Char): Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Char.an#L5)

---

## is_alpha {#is_alpha}

```ante
is_alpha (c: Char): Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Char.an#L9)

---

## is_alphanumeric {#is_alphanumeric}

```ante
is_alphanumeric (c: Char): Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Char.an#L13)

---

## is_whitespace {#is_whitespace}

```ante
is_whitespace (c: Char): Bool
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Char.an#L17)

---

## to_ascii_lower {#to_ascii_lower}

```ante
to_ascii_lower (c: Char): Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Char.an#L21)

---

## to_ascii_upper {#to_ascii_upper}

```ante
to_ascii_upper (c: Char): Char
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Char.an#L27)

---

## to_digit {#to_digit}

```ante
to_digit (c: Char): Maybe U8
```

If this char is a digit in base 10, return the digit as an integer.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/Char.an#L34)

