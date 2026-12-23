+++
title = "Std.String"
categories = ["docs"]
weight = 30
+++

```ante
import Std.String
```


[Source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an)

---

# Types

---

## String {#String}

```ante
type String =
    characters: Ptr Char
    header: Ptr Header
    len: U32
```

A container for working with text.

String is a persistent data type that is thread-safe with fast appends and substrings.
Internally, it is an ArcSeq specialized to Char elements (with all the Drop machinary removed).

Strings generally own or share their data, but can also refer to read-only memory (string literals).
Mutating a string stored in read-only memory will allocate.

Common operations:
- clone: O(1)
- substr: O(1), sharing the original string's characters
- `l ++ r`: amortized O(len r) when repeatedly appending to the same l
- chars: O(n), stream the characters in the string
- lines: O(n), stream a substring of each line in the original string, excluding the newline character itself.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L30)

---

# Functions

---

## uninitialized {#uninitialized}

```ante
uninitialized (length: Usz): String
```

Construct a fresh, unaliased string whose characters are not yet initialized.

Unsafe: Each character must be written through `characters` before the string is read or shared.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L68)

---

## copy_from {#copy_from}

```ante
copy_from (pointer: Ptr Char) (length: Usz): String
```

Construct a fresh, unaliased string by copying `length` characters from the given pointer.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L74)

---

## with_capacity {#with_capacity}

```ante
with_capacity (capacity: Usz): String
```

Construct an empty string with room to append at least `capacity` characters without reallocating.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L81)

---

## push {#push}

```ante
push (s: String) (c: Char): String
```

Append a character to the end of the string.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L87)

---

## extend_uninitialized {#extend_uninitialized}

```ante
extend_uninitialized (var s: String) (extra: Usz): String
```

Lengthen `s` by `extra` uninitialized characters which only the returned string can access.

Unsafe: Each new character must be written through `characters` before the string is read or shared.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L101)

---

## len {#len}

```ante
len (s: ref String): Usz
```

Returns the length of the string in bytes

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L143)

---

## is_empty {#is_empty}

```ante
is_empty (s: ref String): Bool
```

True if the string is the empty string ""

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L147)

---

## is_valid_utf8_bytes {#is_valid_utf8_bytes}

```ante
is_valid_utf8_bytes (data: Ptr U8) (len: Usz): Bool
```

A UTF-8 checker for the bytes of a string.

This is based on the https://bjoern.hoehrmann.de/utf-8/decoder/dfa algorithm

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L179)

---

## is_valid_utf8 {#is_valid_utf8}

```ante
is_valid_utf8 (s: ref String): Bool
```

A UTF-8 checker for a string.

This is based on the https://bjoern.hoehrmann.de/utf-8/decoder/dfa algorithm

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L214)

---

## reverse {#reverse}

```ante
reverse (var s: String): String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L224)

---

## split {#split}

```ante
(split: fn String Char -> (once fn Unit [String, Char] -> Unit can Emit String) is pure) (s: String) (c: Char)
```

Split a string at the given character. Emits substrings
separated by the given character.

For example `split "foo bar  baz "` will emit all of:
["foo", "bar", "", "baz", ""]

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L250)

---

## split_str {#split_str}

```ante
(split_str: fn String String -> (once fn Unit [String, String] -> Unit can Emit String) is pure) (s: String) (separator: String)
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L263)

---

## lines {#lines}

```ante
(lines: fn String -> (once fn Unit [String, Char] -> Unit can Emit String) is pure) (s: String)
```

Emit each line of a string. Excludes the newline character.
Empty lines are emitted as empty strings.

Shorthand for `s.split '\n'`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L284)

---

## substr {#substr}

```ante
substr (var s: String) (begin: Usz) (end: Usz): String
```

Returns a substring into the given string. The given
`begin..end` range represents an end-exclusive byte range
of the substring to create.

This function does not allocate - the resulting substring
increments the reference count of the original string.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L294)

---

## string_of {#string_of}

```ante
string_of (stream: s) {_: Stream s Char e}: String can Fail, e
```

Collect each character from the given stream into a String

This fails if all bytes are not valid UTF-8

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L308)

---

## from_utf8 {#from_utf8}

```ante
from_utf8 (v: Vec Char): String can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L314)

---

## from_bytes {#from_bytes}

```ante
from_bytes (v: Vec U8): String can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L319)

---

## from_utf8_unchecked {#from_utf8_unchecked}

```ante
from_utf8_unchecked (v: Vec Char): String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L324)

---

## from_bytes_unchecked {#from_bytes_unchecked}

```ante
from_bytes_unchecked (v: Vec U8): String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L328)

---

## join {#join}

```ante
join (stream: s) {_: Stream s String e}: String can e
```

Join each string from the stream into one string.

If a separator is desired between each string, use this
in combination with `intersperse`, e.g. `join <| intersperse my_stream (fn () -> "")`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L336)

---

## bytes {#bytes}

```ante
(bytes: fn String -> (fn Unit [String] -> Unit can Emit U8) is pure) (s: String)
```

Emits each byte in this string

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L341)

---

## chars {#chars}

```ante
(chars: fn String -> (once fn Unit [(fn Unit [String] -> Unit can Emit U8), ((Stream (fn Unit [String] -> Unit can Emit U8) U8 pure (stream_fn String pure drop_string U8)), ((fn U8 -> Char is pure), (Drop NoClosureEnv pure Unit)))] -> Unit can Emit Char) is pure) (s: String)
```

Emits each character in this string

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L347)

---

## byte_at_unchecked {#byte_at_unchecked}

```ante
byte_at_unchecked (s: ref String) (i: Usz): U8
```

Accesses the byte at the `i` index of this string. This is an unchecked version of `byte_at` and should be avoided unless you can verify that `i` does not go out of bounds. This can cause UB if the invariant was not followed.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L352)

---

## byte_at {#byte_at}

```ante
byte_at (s: ref String) (i: Usz): U8 can Panic
```

Accesses the byte at the `i` index of this string. Panics if `i` is out of bounds. `byte_at_unchecked` is the unchecked version of this function

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L357)

---

## char_at {#char_at}

```ante
char_at (s: ref String) (i: Usz): Char can Panic
```

Accesses the character at the `i` index of this string. This is an unchecked version of `char_at` and should be avoided unless you can verify that `i` does not go out of bounds. This can cause UB if the invariant was not followed.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L365)

---

## char_at_unchecked {#char_at_unchecked}

```ante
char_at_unchecked (s: ref String) (i: Usz): Char
```

Accesses the character at the `i` index of this string. Panics if `i` is out of bounds. `char_at_unchecked` is the unchecked version of this function

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L371)

---

## replace {#replace}

```ante
replace (s: String) (target: String) (replacement: String): String can Panic, Fail
```

Replaces every `target` inside of the string provided with the replacement and returns a new string.

Example: `replace "Hello, Arnold!" "Arnold" "Roger" // Hello, Roger!`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L379)

---

## octal {#octal}

```ante
octal (n: U64): String
```

Converts the number provided to a string that contains the octal representation of `n`.

Example: `octal 8 // The result: octal 8 == "10"`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L391)

---

## hex {#hex}

```ante
hex (n: U64): String
```

Converts the number provided to a string that contains the hex representation of the number provided.

Example: `hex 15 // The result: hex 15 == "F"`

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L398)

---

## starts_with {#starts_with}

```ante
starts_with (s: ref String) (prefix: ref String): Bool
```

True if `s` begins with `prefix`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L422)

---

## ends_with {#ends_with}

```ante
ends_with (s: ref String) (suffix: ref String): Bool
```

True if `s` ends with `suffix`.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L428)

---

## contains {#contains}

```ante
contains (s: ref String) (needle: ref String): Bool
```

True if `needle` appears anywhere in `s`. O(n*m) naive scan.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L436)

---

## index_of {#index_of}

```ante
index_of (s: ref String) (needle: ref String): Maybe Usz
```

Returns the index of the first letter that matches the first letter of `needle` if `needle` appears anywhere in `s`. O(n*m) naive scan.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L441)

---

## trim_start {#trim_start}

```ante
trim_start (s: String): String
```

Return a substring with leading ASCII whitespace removed.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L462)

---

## trim_end {#trim_end}

```ante
trim_end (s: String): String
```

Return a substring with trailing ASCII whitespace removed.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L472)

---

## trim {#trim}

```ante
trim (s: String): String
```

Return a substring with both leading and trailing ASCII whitespace removed.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L484)

---

## parse_i8 {#parse_i8}

```ante
parse_i8 (s: String): I8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L488)

---

## parse_i16 {#parse_i16}

```ante
parse_i16 (s: String): I16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L492)

---

## parse_i32 {#parse_i32}

```ante
parse_i32 (s: String): I32 can Fail
```

Parse a base-10 I32 from a string.

Fails for empty strings, sign-only strings, non-digits, or overflow.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L499)

---

## parse_i64 {#parse_i64}

```ante
parse_i64 (s: String): I64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L503)

---

## parse_isz {#parse_isz}

```ante
parse_isz (s: String): Isz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L507)

---

## parse_u8 {#parse_u8}

```ante
parse_u8 (s: String): U8 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L511)

---

## parse_u16 {#parse_u16}

```ante
parse_u16 (s: String): U16 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L515)

---

## parse_u32 {#parse_u32}

```ante
parse_u32 (s: String): U32 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L519)

---

## parse_u64 {#parse_u64}

```ante
parse_u64 (s: String): U64 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L523)

---

## parse_usz {#parse_usz}

```ante
parse_usz (s: String): Usz can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L527)

---

## parse_signed_int {#parse_signed_int}

```ante
parse_signed_int (s: String) {n: Num t} {_: CheckedNum t} {_: Cast I32 t e} {_: Copy t}: t can Fail, e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L531)

---

## parse_f32 {#parse_f32}

```ante
parse_f32 (s: String): F32 can Fail
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L567)

---

## parse_f64 {#parse_f64}

```ante
parse_f64 (s: String): F64 can Fail
```

Parse a String to an F64. Will fail if the string is an invalid number.

Supports exponentials and negatives such as -3.2e7, and conversions from `NaN`, `Infinity` and `-Infinity` (case-sensitive)

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L574)

---

## parse_unsigned_int {#parse_unsigned_int}

```ante
parse_unsigned_int (s: String) {n: Num t} {_: CheckedNum t} {_: Cast U8 t e} {_: Copy t}: t can Fail, e
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L671)

---

## from_c_string {#from_c_string}

```ante
from_c_string (cstr: C.String): String can Fail
```

Copy a null-terminated C string into a new string.

Fails if the C string contains invalid UTF-8.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L749)

---

## c_string_view {#c_string_view}

```ante
c_string_view (cstr: C.String): String
```

A string view of a C string

Unsafe: It is up to callers to ensure the C string is not freed while this String is still used.
Unsafe: The input C string is not checked for utf-8 compliance

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L760)

---

## to_ascii_lowercase {#to_ascii_lowercase}

```ante
to_ascii_lowercase (s: ref String): String
```

Returns the given string with each ASCII letter converted to lowercase.
The original string is never mutated.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L766)

---

## to_ascii_uppercase {#to_ascii_uppercase}

```ante
to_ascii_uppercase (s: ref String): String
```

Returns the given string with each ASCII letter converted to uppercase.
The original string is never mutated.

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L779)

---

# Implicits

---

<details>
<summary>Show Implicits</summary>

## eq_string {#eq_string}

```ante
impl eq_string: Eq String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L218)

---

## try_cast_string_i8 {#try_cast_string_i8}

```ante
impl try_cast_string_i8: TryCast String I8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L698)

---

## try_cast_string_i16 {#try_cast_string_i16}

```ante
impl try_cast_string_i16: TryCast String I16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L702)

---

## try_cast_string_i32 {#try_cast_string_i32}

```ante
impl try_cast_string_i32: TryCast String I32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L706)

---

## try_cast_string_i64 {#try_cast_string_i64}

```ante
impl try_cast_string_i64: TryCast String I64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L710)

---

## try_cast_string_isz {#try_cast_string_isz}

```ante
impl try_cast_string_isz: TryCast String Isz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L714)

---

## try_cast_string_u8 {#try_cast_string_u8}

```ante
impl try_cast_string_u8: TryCast String U8 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L718)

---

## try_cast_string_u16 {#try_cast_string_u16}

```ante
impl try_cast_string_u16: TryCast String U16 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L722)

---

## try_cast_string_u32 {#try_cast_string_u32}

```ante
impl try_cast_string_u32: TryCast String U32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L726)

---

## try_cast_string_u64 {#try_cast_string_u64}

```ante
impl try_cast_string_u64: TryCast String U64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L730)

---

## try_cast_string_usz {#try_cast_string_usz}

```ante
impl try_cast_string_usz: TryCast String Usz pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L734)

---

## try_cast_string_f32 {#try_cast_string_f32}

```ante
impl try_cast_string_f32: TryCast String F32 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L738)

---

## try_cast_string_f64 {#try_cast_string_f64}

```ante
impl try_cast_string_f64: TryCast String F64 pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L742)

---

## cmp_string {#cmp_string}

```ante
impl cmp_string: Cmp String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L790)

---

## append_string {#append_string}

```ante
impl append_string: Append String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L798)

---

## clone_string {#clone_string}

```ante
impl clone_string: Clone String
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L809)

---

## drop_string {#drop_string}

```ante
impl drop_string: Drop String pure
```

[source](https://github.com/jfecher/ante/blob/master/stdlib/src/String.an#L816)

</details>

