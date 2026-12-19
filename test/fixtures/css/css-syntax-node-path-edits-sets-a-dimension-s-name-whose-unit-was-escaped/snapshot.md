## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,14|8,9|9,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="width" name[2,7] value[8,14]
      value: Dimension[8,14] name="em" value=1 integer name[9,14] value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1\65 m;
}

```

## prints {"mode":"minify"}: code

```
a{width:1\65 m}
```

## prints {"mode":"copy"}: code

```
a{width:1\65 m}
```
