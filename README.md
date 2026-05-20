# Balancing labels

A greedy break can leave a single short word on the last line. This wrapper tries every possible last line and remembers the cheapest prefix. Unlike a paragraph formatter, it also charges for the ragged last line.

```js
import { wrap } from "./wrap.mjs";
console.log(wrap("a very long day", 11));
// ["a very", "long day"]
```

Pass a third argument like `s => context.measureText(s).width` for proportional fonts and give the width in pixels. The default counts Unicode code points. Whitespace collapses to single spaces. Words never split. Oversized words raise a RangeError.

Test with `node --test test.mjs`.
