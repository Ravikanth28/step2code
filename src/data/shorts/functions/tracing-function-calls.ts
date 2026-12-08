import type { Short } from '../types';

const STACK = 'Call stack';

const short: Short = {
  slug: 'tracing-function-calls',
  title: 'Tracing function calls',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'main → a → b. Who {finishes} first?',
      options: ['main', 'a', 'b'],
      answer: 2,
      say: 'main calls a, and a calls b. Which one finishes first?',
      cap: [[4.6, 'The newest call. Why?']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Calls wait {on hold}',
      pic: 'phone',
      cards: [
        ['Friend on hold', 'main waits'],
        ["Mom's call comes", 'new call on top'],
        ['Mom hangs up', 'return'],
        ['Back to friend', 'main goes on'],
      ],
      say: "Your friend waits on hold while Mom's newer call ends first.",
      cap: [[5.5, 'Newest call ends first']],
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Each call gets a {frame}',
      code: ['int sq(int x) {', '  return x * x;', '}', 'int sumSq(int a, int b) {', '  int s = sq(a) + sq(b);', '  return s;', '}', 'printf("%d", sumSq(3, 4));'],
      steps: [
        { at: 0.3, ln: 8, stack: { title: STACK, v: ['main()'], hl: 0 } },
        { at: 1.8, ln: 4, stack: { title: STACK, v: ['main()', 'sumSq(3, 4)'], hl: 1 }, vars: [{ n: 'a', v: '3' }, { n: 'b', v: '4' }] },
        { at: 4.2, ln: 5 },
        { at: 5, ln: 1, stack: { title: STACK, v: ['main()', 'sumSq(3, 4)', 'sq(3)'], hl: 2 }, vars: [{ n: 'x', v: '3' }] },
        { at: 6.6, ln: 2, stack: { title: STACK, v: ['main()', 'sumSq(3, 4)', 'sq(3) → 9'], hl: 2 } },
        { at: 8, ln: 5, stack: { title: STACK, v: ['main()', 'sumSq(3, 4)'], hl: 1 }, vars: [{ n: 'a', v: '3' }, { n: 'b', v: '4' }] },
        { at: 9.2, ln: 2, stack: { title: STACK, v: ['main()', 'sumSq(3, 4)', 'sq(4) → 16'], hl: 2 }, vars: [{ n: 'x', v: '4' }] },
        { at: 10.8, ln: 6, stack: { title: STACK, v: ['main()', 'sumSq(3, 4)'], hl: 1 }, vars: [{ n: 's', v: '25', s: 'hot' }] },
        { at: 12, ln: 8, stack: { title: STACK, v: ['main()'], hl: 0 }, vars: null },
        { at: 12.6, out: '25' },
      ],
      say: 'main calls sumSq, a frame goes on top. sumSq calls sq of 3, which returns 9 and leaves. sq of 4 returns 16, and 25 comes back.',
      cap: [[11.5, 'Last in, first out']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'The caller {waits} at its line',
      code: ['void inner() { printf("2 "); }', 'void outer() {', '  printf("1 ");', '  inner();', '  printf("3 ");', '}', 'outer();', 'printf("4");'],
      steps: [
        { at: 0.3, ln: 7, stack: { title: STACK, v: ['main()', 'outer()'], hl: 1 } },
        { at: 0.9, ln: 3, out: '1' },
        { at: 2.2, ln: 4 },
        { at: 4.2, ln: 1, stack: { title: STACK, v: ['main()', 'outer()', 'inner()'], hl: 2 }, out: '1 2' },
        { at: 6, ln: 4, stack: { title: STACK, v: ['main()', 'outer()'], hl: 1 } },
        { at: 7.4, ln: 5, out: '1 2 3' },
        { at: 9.4, ln: 8, stack: { title: STACK, v: ['main()'], hl: 0 }, out: '1 2 3 4' },
      ],
      say: 'outer prints 1, calls inner, and waits there. inner prints 2 and returns. outer goes on and prints 3.',
      cap: [[2.6, 'outer waits at this line']],
    },
    {
      kind: 'memory',
      d: 7,
      head: 'Same name, {own boxes}',
      rows: [
        { label: 'x in main', cells: 1, note: 'stays 5', vals: ['5'] },
        { label: 'x in addTen', cells: 1, note: 'its own x: 15', vals: ['15'] },
      ],
      foot: 'Each frame has its own boxes',
      say: 'Both functions have an x, but each frame gets its own box.',
    },
    {
      kind: 'rule',
      d: 6,
      head: 'The {call stack}',
      lines: [
        ['call', 'new frame on top'],
        ['caller', 'waits at its line'],
        ['return', 'top frame removed'],
        ['order', 'last in, first out'],
      ],
      say: 'Each call adds a frame on top, each return removes it.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int addTen(int x) {', '  int y = x + 10;', '  return y;', '}', 'int x = 5;', 'addTen(x);', 'printf("%d", y);'],
      bad: 7,
      options: ['printf("%d", addTen(x));', 'printf("%d", x);'],
      answer: 0,
      why: "y lives in addTen's frame, and that frame is gone after the return. Use the value the call gives back.",
      say: 'Bug hunt! main cannot see y. Find the line and tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int sq(int x) {
    return x * x;
}

int sumSq(int a, int b) {
    int s = sq(a) + sq(b);
    return s;
}

void inner() {
    printf("  inner runs\\n");
}

void outer() {
    printf("outer starts\\n");
    inner();
    printf("outer ends\\n");
}

int main() {
    int r = sumSq(3, 4);
    printf("3*3 + 4*4 = %d\\n", r);
    outer();
    printf("main ends\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['int sq(int x) {', '  return x * x;', '}', 'int r = sq(3, 4);', 'printf("%d", r);'],
      bad: 4,
      options: ['int r = sq(3) + sq(4);', 'int r = sq(3 4);'],
      answer: 0,
      why: 'sq takes one value. Call it twice: each call gets its own frame.',
    },
    {
      code: ['void hi() {', '  printf("hi");', '}', 'int x = hi();'],
      bad: 4,
      options: ['hi();', 'int x = hi;'],
      answer: 0,
      why: 'hi is void: its frame gives no value back, so there is nothing to store. Just call it.',
    },
  ],
};
export default short;
