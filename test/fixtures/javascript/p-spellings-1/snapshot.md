## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,22] =[23,24] name[25,31] .[31,32] name[32,39] ,[39,40] name[42,45] =[46,47] name[48,54] .[54,55] name[55,71] ,[71,72] name[74,77] =[78,79] name[80,86] .[86,87] name[87,103] ,[103,104] name[106,110] =[111,112] name[113,119] .[119,120] name[120,129] ;[129,130] name[131,138] .[138,139] name[139,142] ([142,143] name[143,150] ,[150,151] name[152,155] ,[155,156] name[157,160] ,[160,161] name[162,166] ,[166,167] name[168,169] +/-[170,171] name[172,178] .[178,179] name[179,195] ,[195,196] name[197,198] *[199,200] name[201,207] .[207,208] name[208,215] )[215,216] ;[216,217] name[218,225] .[225,226] name[226,229] ([229,230] +/-[230,231] name[231,237] .[237,238] name[238,245] ,[245,246] name[247,253] .[253,254] name[254,261] .[261,262] name[262,269] ([269,270] num[270,271] )[271,272] ,[272,273] name[274,275] </>/<=/>=[276,277] name[278,284] .[284,285] name[285,301] )[301,302] ;[302,303] name[304,311] .[311,312] name[312,315] ([315,316] name[316,322] .[322,323] name[323,339] *[340,341] num[342,343] ,[343,344] name[345,351] .[351,352] name[352,368] /[369,370] num[371,372] ,[372,373] name[374,380] .[380,381] name[381,397] %[398,399] num[400,401] ,[401,402] name[403,409] .[409,410] name[410,426] *[427,428] name[429,435] .[435,436] name[436,452] ,[452,453] num[454,455] +/-[456,457] name[458,464] .[464,465] name[465,481] /[482,483] num[484,485] ,[485,486] num[487,488] *[489,490] name[491,497] .[497,498] name[498,514] )[514,515] ;[515,516] end=517
```

## parses: tree

```
Program[0,517] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=3 raw="3"
  body[1]: VariableDeclaration[11,130] kind="var"
    declarations[0]: VariableDeclarator[15,39]
      id: Identifier[15,22] name="epsilon"
      init: MemberExpression[25,39]
        object: Identifier[25,31] name="Number"
        property: Identifier[32,39] name="EPSILON"
    declarations[1]: VariableDeclarator[42,71]
      id: Identifier[42,45] name="max"
      init: MemberExpression[48,71]
        object: Identifier[48,54] name="Number"
        property: Identifier[55,71] name="MAX_SAFE_INTEGER"
    declarations[2]: VariableDeclarator[74,103]
      id: Identifier[74,77] name="min"
      init: MemberExpression[80,103]
        object: Identifier[80,86] name="Number"
        property: Identifier[87,103] name="MIN_SAFE_INTEGER"
    declarations[3]: VariableDeclarator[106,129]
      id: Identifier[106,110] name="tiny"
      init: MemberExpression[113,129]
        object: Identifier[113,119] name="Number"
        property: Identifier[120,129] name="MIN_VALUE"
  body[2]: ExpressionStatement[131,217]
    expression: CallExpression[131,216]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments[0]: Identifier[143,150] name="epsilon"
      arguments[1]: Identifier[152,155] name="max"
      arguments[2]: Identifier[157,160] name="min"
      arguments[3]: Identifier[162,166] name="tiny"
      arguments[4]: BinaryExpression[168,195] operator="-"
        left: Identifier[168,169] name="x"
        right: MemberExpression[172,195]
          object: Identifier[172,178] name="Number"
          property: Identifier[179,195] name="MAX_SAFE_INTEGER"
      arguments[5]: BinaryExpression[197,215] operator="*"
        left: Identifier[197,198] name="x"
        right: MemberExpression[201,215]
          object: Identifier[201,207] name="Number"
          property: Identifier[208,215] name="EPSILON"
  body[3]: ExpressionStatement[218,303]
    expression: CallExpression[218,302]
      callee: MemberExpression[218,229]
        object: Identifier[218,225] name="console"
        property: Identifier[226,229] name="log"
      arguments[0]: UnaryExpression[230,245] prefix operator="-"
        argument: MemberExpression[231,245]
          object: Identifier[231,237] name="Number"
          property: Identifier[238,245] name="EPSILON"
      arguments[1]: CallExpression[247,272]
        callee: MemberExpression[247,269]
          object: MemberExpression[247,261]
            object: Identifier[247,253] name="Number"
            property: Identifier[254,261] name="EPSILON"
          property: Identifier[262,269] name="toFixed"
        arguments: Literal[270,271] value=2 raw="2"
      arguments[2]: BinaryExpression[274,301] operator="<"
        left: Identifier[274,275] name="x"
        right: MemberExpression[278,301]
          object: Identifier[278,284] name="Number"
          property: Identifier[285,301] name="MAX_SAFE_INTEGER"
  body[4]: ExpressionStatement[304,516]
    expression: CallExpression[304,515]
      callee: MemberExpression[304,315]
        object: Identifier[304,311] name="console"
        property: Identifier[312,315] name="log"
      arguments[0]: BinaryExpression[316,343] operator="*"
        left: MemberExpression[316,339]
          object: Identifier[316,322] name="Number"
          property: Identifier[323,339] name="MAX_SAFE_INTEGER"
        right: Literal[342,343] value=2 raw="2"
      arguments[1]: BinaryExpression[345,372] operator="/"
        left: MemberExpression[345,368]
          object: Identifier[345,351] name="Number"
          property: Identifier[352,368] name="MAX_SAFE_INTEGER"
        right: Literal[371,372] value=2 raw="2"
      arguments[2]: BinaryExpression[374,401] operator="%"
        left: MemberExpression[374,397]
          object: Identifier[374,380] name="Number"
          property: Identifier[381,397] name="MAX_SAFE_INTEGER"
        right: Literal[400,401] value=3 raw="3"
      arguments[3]: BinaryExpression[403,452] operator="*"
        left: MemberExpression[403,426]
          object: Identifier[403,409] name="Number"
          property: Identifier[410,426] name="MAX_SAFE_INTEGER"
        right: MemberExpression[429,452]
          object: Identifier[429,435] name="Number"
          property: Identifier[436,452] name="MAX_SAFE_INTEGER"
      arguments[4]: BinaryExpression[454,485] operator="+"
        left: Literal[454,455] value=1 raw="1"
        right: BinaryExpression[458,485] operator="/"
          left: MemberExpression[458,481]
            object: Identifier[458,464] name="Number"
            property: Identifier[465,481] name="MAX_SAFE_INTEGER"
          right: Literal[484,485] value=2 raw="2"
      arguments[5]: BinaryExpression[487,514] operator="*"
        left: Literal[487,488] value=2 raw="2"
        right: MemberExpression[491,514]
          object: Identifier[491,497] name="Number"
          property: Identifier[498,514] name="MAX_SAFE_INTEGER"
```

## prints {"mode":"beautify"}: code

```
var x = 3;
var epsilon = Number.EPSILON,
max = Number.MAX_SAFE_INTEGER,
min = Number.MIN_SAFE_INTEGER,
tiny = Number.MIN_VALUE;
console.log(
  epsilon,
  max,
  min,
  tiny,
  x - Number.MAX_SAFE_INTEGER,
  x * Number.EPSILON
);
console.log(
  -Number.EPSILON,
  Number.EPSILON.toFixed(2),
  x < Number.MAX_SAFE_INTEGER
);
console.log(
  Number.MAX_SAFE_INTEGER * 2,
  Number.MAX_SAFE_INTEGER / 2,
  Number.MAX_SAFE_INTEGER % 3,
  Number.MAX_SAFE_INTEGER * Number.MAX_SAFE_INTEGER,
  1 + Number.MAX_SAFE_INTEGER / 2,
  2 * Number.MAX_SAFE_INTEGER
);
```

## prints {"mode":"minify"}: code

```
var x=3;var epsilon=Number.EPSILON,max=Number.MAX_SAFE_INTEGER,min=Number.MIN_SAFE_INTEGER,tiny=Number.MIN_VALUE;console.log(epsilon,max,min,tiny,x-Number.MAX_SAFE_INTEGER,x*Number.EPSILON);console.log(-Number.EPSILON,Number.EPSILON.toFixed(2),x<Number.MAX_SAFE_INTEGER);console.log(Number.MAX_SAFE_INTEGER*2,Number.MAX_SAFE_INTEGER/2,Number.MAX_SAFE_INTEGER%3,Number.MAX_SAFE_INTEGER*Number.MAX_SAFE_INTEGER,1+Number.MAX_SAFE_INTEGER/2,2*Number.MAX_SAFE_INTEGER);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
var x=3,epsilon=2**-52,max=2**53-1,min=-(2**53-1),tiny=5e-324;console.log(epsilon,max,min,tiny,x-(2**53-1),x*(2**-52)),console.log(-(2**-52),(2**-52).toFixed(2),x<2**53-1),console.log((2**53-1)*2,(2**53-1)/2,(2**53-1)%3,(2**53-1)*(2**53-1),1+(2**53-1)/2,2*(2**53-1));
```

## prints {"mode":"minify","compress":{},"ecma":2015,"mangle":false}: code

```
var x=3,epsilon=Number.EPSILON,max=Number.MAX_SAFE_INTEGER,min=Number.MIN_SAFE_INTEGER,tiny=5e-324;console.log(epsilon,max,min,tiny,x-Number.MAX_SAFE_INTEGER,x*Number.EPSILON),console.log(-Number.EPSILON,Number.EPSILON.toFixed(2),x<Number.MAX_SAFE_INTEGER),console.log(Number.MAX_SAFE_INTEGER*2,Number.MAX_SAFE_INTEGER/2,Number.MAX_SAFE_INTEGER%3,Number.MAX_SAFE_INTEGER*Number.MAX_SAFE_INTEGER,1+Number.MAX_SAFE_INTEGER/2,2*Number.MAX_SAFE_INTEGER);
```

## prints {"mode":"copy"}: code

```
var x = 3;
var epsilon = Number.EPSILON,
	max = Number.MAX_SAFE_INTEGER,
	min = Number.MIN_SAFE_INTEGER,
	tiny = Number.MIN_VALUE;
console.log(epsilon, max, min, tiny, x - Number.MAX_SAFE_INTEGER, x * Number.EPSILON);
console.log(-Number.EPSILON, Number.EPSILON.toFixed(2), x < Number.MAX_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER * 2, Number.MAX_SAFE_INTEGER / 2, Number.MAX_SAFE_INTEGER % 3, Number.MAX_SAFE_INTEGER * Number.MAX_SAFE_INTEGER, 1 + Number.MAX_SAFE_INTEGER / 2, 2 * Number.MAX_SAFE_INTEGER);

```
