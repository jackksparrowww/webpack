## tokenizes: tokens

```
enter:setext-heading[0,29] enter:chunk-text[0,24] enter:data[0,14] exit:data[0,14] enter:hard-break-escape[14,16] exit:hard-break-escape[14,16] enter:data[16,24] exit:data[16,24] exit:chunk-text[0,24] enter:setext-heading-line[25,29] exit:setext-heading-line[25,29] exit:setext-heading[0,29] end=29
```

## parses: tree

```
Root[0,29]
  children: Heading[0,29] value=1 setext
    children[0]: Text[0,14] value="Title line one"
    children[1]: Break[14,16]
    children[2]: Text[16,24] value="line two"
```

## prints {"mode":"beautify"}: code

```
Title line one\
line two
===
```

## prints {"mode":"copy"}: code

```
Title line one\
line two
===

```
