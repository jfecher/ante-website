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

## String {#String}

```ante
type String =
    ptr: Ptr Char
```

A C string is a pointer to a null-terminated character array.
This is meant to be used qualified as `C.String`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L6)

---

## VoidPtr {#VoidPtr}

```ante
type VoidPtr = Ptr U8
```

A convenience type for translating C APIs

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L31)

---

## File {#File}

```ante
type File =
    f: Ptr Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L85)

---

## FilePos {#FilePos}

```ante
type FilePos =
    f: Ptr Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L87)

---

# Functions

---

## from_string {#from_string}

```ante
from_string (s: Std.Prelude.String): String can Fail
```

Copy a prelude string, append a '\0', and return it as a new C.String
This always allocates, even if the original string already has a null terminator.
This is so the returned C.String can always be freed separately regardless of how it was created.
This will Fail if the string already contains any '\0' bytes.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L15)

---

## puts {#puts}

```ante
puts: fn String -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L36)

---

## putchar {#putchar}

```ante
putchar: fn Char -> Unit can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L38)

---

## getchar {#getchar}

```ante
getchar: fn Unit -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L40)

---

## exit {#exit}

```ante
exit: fn I32 -> Never
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L42)

---

## system {#system}

```ante
system: fn String -> I32 can Fs, Net
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L44)

---

## strlen {#strlen}

```ante
strlen: fn String -> Usz
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L46)

---

## strerror {#strerror}

```ante
strerror: fn I32 -> String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L48)

---

## malloc {#malloc}

```ante
malloc (size: Usz): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L60)

---

## calloc {#calloc}

```ante
calloc (items: Usz) (size: Usz): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L64)

---

## realloc {#realloc}

```ante
realloc (ptr: Ptr a) (size: Usz): Ptr a
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L68)

---

## free {#free}

```ante
free (ptr: Ptr a): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L72)

---

## memcpy {#memcpy}

```ante
memcpy (dest: Ptr a) (src: Ptr b) (count: Usz): Unit
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L76)

---

## memcmp {#memcmp}

```ante
memcmp (lhs: Ptr a) (rhs: Ptr b) (size: Usz): I32
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L80)

---

## fopen {#fopen}

```ante
fopen: fn String String -> File can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L94)

---

## fclose {#fclose}

```ante
fclose: fn File -> Unit can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L96)

---

## fputs {#fputs}

```ante
fputs: fn String File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L99)

---

## fputc {#fputc}

```ante
fputc: fn I32 File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L101)

---

## fwrite {#fwrite}

```ante
fwrite: fn VoidPtr Usz Usz File -> Usz can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L103)

---

## fgetc {#fgetc}

```ante
fgetc: fn File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L106)

---

## fgets {#fgets}

```ante
fgets: fn String I32 File -> String can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L108)

---

## fread {#fread}

```ante
fread: fn VoidPtr Usz Usz File -> Usz can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L110)

---

## ungetc {#ungetc}

```ante
ungetc: fn I32 File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L112)

---

## fgetpos {#fgetpos}

```ante
fgetpos: fn File FilePos -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L115)

---

## ftell {#ftell}

```ante
ftell: fn File -> I64 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L117)

---

## fsetpos {#fsetpos}

```ante
fsetpos: fn File FilePos -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L119)

---

## fseek {#fseek}

```ante
fseek: fn File I64 I32 -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L121)

---

## feof {#feof}

```ante
feof: fn File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L124)

---

## ferror {#ferror}

```ante
ferror: fn File -> I32 can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L126)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## copy_cstring {#copy_cstring}

```ante
impl copy_cstring: Copy String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L8)

---

## copy_file {#copy_file}

```ante
impl copy_file: Copy File
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/C.an#L90)

</details>

