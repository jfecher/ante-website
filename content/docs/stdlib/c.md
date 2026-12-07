+++
title = "Std.C"
categories = ["docs"]
weight = 3
+++

```ante
import Std.C
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an)

---

# Types

---

## String

```ante
type String =
    ptr: Ptr Char
```

A C string is a pointer to a null-terminated character array.
This is meant to be used qualified as `C.String`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L11)

---

## VoidPtr

```ante
type VoidPtr = Ptr U8
```

A convenience type for translating C APIs

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L33)

---

## File

```ante
type File =
    f: Ptr Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L72)

---

## FilePos

```ante
type FilePos =
    f: Ptr Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L73)

---

## Clock

```ante
type Clock =
    sec: I64
    nsec: I64
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L99)

---

# Functions

---

## from_string

```ante
from_string (s: Std.Prelude.String): String can Fail
```

Copy a prelude string, append a '\0', and return it as a new C.String
This always allocates, even if the original string already has a null terminator.
This is so the returned C.String can always be freed separately regardless of how it was created.
This will Fail if the string already contains any '\0' bytes.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L18)

---

## puts

```ante
puts: fn String -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L37)

---

## putchar

```ante
putchar: fn Char -> Unit can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L38)

---

## getchar

```ante
getchar: fn Unit -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L39)

---

## exit

```ante
exit: fn I32 -> Never
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L40)

---

## system

```ante
system: fn String -> I32 can Fs, Net
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L41)

---

## strlen

```ante
strlen: fn String -> Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L42)

---

## malloc

```ante
malloc (size: Usz): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L53)

---

## calloc

```ante
calloc (items: Usz) (size: Usz): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L56)

---

## realloc

```ante
realloc (ptr: Ptr a) (size: Usz): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L59)

---

## free

```ante
free (ptr: Ptr a): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L62)

---

## memcpy

```ante
memcpy (dest: Ptr a) (src: Ptr b) (count: Usz): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L65)

---

## memcmp

```ante
memcmp (lhs: Ptr a) (rhs: Ptr b) (size: Usz): I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L68)

---

## fopen

```ante
fopen: fn String String -> File can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L78)

---

## fclose

```ante
fclose: fn File -> Unit can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L79)

---

## fputs

```ante
fputs: fn String File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L81)

---

## fputc

```ante
fputc: fn I32 File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L82)

---

## fwrite

```ante
fwrite: fn VoidPtr Usz Usz File -> Usz can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L83)

---

## fgetc

```ante
fgetc: fn File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L85)

---

## fgets

```ante
fgets: fn String I32 File -> String can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L86)

---

## fread

```ante
fread: fn VoidPtr Usz Usz File -> Usz can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L87)

---

## ungetc

```ante
ungetc: fn I32 File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L88)

---

## fgetpos

```ante
fgetpos: fn File FilePos -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L90)

---

## ftell

```ante
ftell: fn File -> I64 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L91)

---

## fsetpos

```ante
fsetpos: fn File FilePos -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L92)

---

## fseek

```ante
fseek: fn File I64 I32 -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L93)

---

## feof

```ante
feof: fn File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L95)

---

## ferror

```ante
ferror: fn File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L96)

---

## clock_gettime

```ante
clock_gettime: fn I32 (Ptr Clock) -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L106)

---

## nanosleep

```ante
nanosleep: fn (Ptr Clock) (Ptr Clock) -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L107)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## copy_cstring

```ante
impl copy_cstring: Copy String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L12)

---

## copy_file

```ante
impl copy_file: Copy File
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L75)

---

## copy_clock

```ante
impl copy_clock: Copy Clock
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L103)

</details>

