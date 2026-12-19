## tokenizes: tokens

```
enter:setext-heading[0,28] enter:chunk-text[0,23] enter:data[0,23] exit:data[0,23] exit:chunk-text[0,23] enter:setext-heading-line[24,28] exit:setext-heading-line[24,28] exit:setext-heading[0,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,34] enter:chunk-text[29,33] enter:data[29,33] exit:data[29,33] exit:chunk-text[29,33] exit:paragraph[29,34] end=34
```

## parses: tree

```
Root[0,34]
  children[0]: Heading[0,28] value=1 setext
    children[0]: Text[0,14] value="Title line one"
    children[1]: Text[14,15] value="\n"
    children[2]: Text[15,23] value="line two"
  children[1]: Paragraph[29,34]
    children: Text[29,33] value="body"
```

## prints {"mode":"beautify"}: code

```
Title line one
line two
===

body
```

## prints {"mode":"copy"}: code

```
Title line one
line two
===

body

```
