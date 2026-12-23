+++
title = "Std.IO.File"
categories = ["docs"]
weight = 20
+++

```ante
import Std.IO.File
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an)

---

# Types

---

## File {#File}

```ante
type File =
    c_file: C.File
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L7)

---

## FileMode {#FileMode}

```ante
type FileMode =
    | Read
    | Write
    | Append
    | ReadWrite
    | ReadBinary
    | WriteBinary
    | AppendBinary
    | ReadWriteBinary
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L10)

---

# Functions

---

## open {#open}

```ante
open (path: String) (mode: FileMode): File can Fs, Fail
```

Open the file at `path` with the given `FileMode`.
Fails if it cannot be opened.

`path` will eventually become a proper path type.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L41)

---

## close {#close}

```ante
close (file: File): Unit can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L50)

---

## eof {#eof}

```ante
eof (f: ref File): Bool can Fs
```

Convenience function for using feof with better types

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L60)

---

## write {#write}

```ante
write (f: mut File) (text: String): Unit can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L64)

---

## print_to_file {#print_to_file}

```ante
print_to_file (file: ref File) (f: a can Print, e): a can Fs, e
```

Handles `Print` by writing everything printed to `file`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L69)

---

## next_char {#next_char}

```ante
next_char (f: ref File): Char can Fs, Fail
```

Read the next character.
Fails if at the end of the file or on a read error.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L75)

---

## next_line {#next_line}

```ante
next_line (f: mut File): String can Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L81)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## copy_filemode {#copy_filemode}

```ante
impl copy_filemode: Copy FileMode
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L21)

---

## drop_file {#drop_file}

```ante
impl drop_file: Drop File Fs
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L54)

---

## stream_file {#stream_file}

```ante
impl stream_file: Stream File String Fs
```

Consumes the file, emitting each line. The file is closed when the stream ends.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L102)

---

## stream_file_mut {#stream_file_mut}

```ante
impl stream_file_mut: Stream (mut File) String Fs
```

Streaming a File emits each line

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO/File.an#L107)

</details>

