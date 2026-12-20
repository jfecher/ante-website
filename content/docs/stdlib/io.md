+++
title = "Std.IO"
categories = ["docs"]
weight = 20
+++

```ante
import Std.IO
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO.an)

---

# Functions

---

## read_line {#read_line}

```ante
read_line (): String can Fs
```

Read a line from stdin, ending with (and not including) a terminating '\n'

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO.an#L8)

---

## read_file_bytes {#read_file_bytes}

```ante
read_file_bytes (path: String): Vec U8 can Fs, Fail
```

Read a line from stdin and gives a vector of bytes.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO.an#L28)

---

## read_file {#read_file}

```ante
read_file (path: String): String can Fs, Fail
```

Read the entire file at `path` into a String.
Fails if the file can't be read or its contents aren't UTF-8.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO.an#L48)

---

## create_dir {#create_dir}

```ante
create_dir (path: String): Unit can Fs, Fail
```

Create the directory at `path`.
Fails if it cannot be created, unless a directory already exists there.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO.an#L59)

---

## create_dir_all {#create_dir_all}

```ante
create_dir_all (path: String): Unit can Fs, Fail
```

Create each directory in `path` along with any missing parent directories.
Fails if any of them cannot be created.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/IO.an#L68)

