import type { Short } from '../types';

const short: Short = {
  slug: 'variables',
  title: 'Variables',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'The {sugar} jar has 5. Empty it, put 8. Now?',
      options: ['5', '8', '13'],
      answer: 1,
      say: 'Sugar jar has 5. Empty it, put in 8. What is inside?',
      cap: [[4.6, 'Just 8. Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A variable is a {labelled jar}',
      pic: 'jars',
      cards: [
        ['Label on the jar', 'name'],
        ['What is inside', 'value'],
        ['Size of the jar', 'type'],
      ],
      say: 'A variable is a labelled jar. The label is the name, inside is the value.',
      cap: [[6, 'Name stays, value changes']],
    },
    {
      kind: 'memory',
      d: 11,
      head: 'Each name, {its own box}',
      rows: [
        { label: 'sugar', cells: 4, note: 'int · 4 bytes' },
        { label: 'rice', cells: 4, note: 'int · 4 bytes' },
        { label: 'dal', cells: 4, note: 'int · 4 bytes' },
      ],
      foot: 'C remembers where each box is',
      say: 'Each variable gets its own box in RAM. An int box is four bytes.',
    },
    {
      kind: 'watch',
      d: 17,
      head: 'The value {changes}',
      code: ['int sugar = 5;', 'sugar = 8;', 'sugar = sugar + 2;', 'printf("%d", sugar);'],
      steps: [
        { at: 0.4, ln: 1 },
        { at: 1, vars: [{ n: 'sugar', t: 'int', v: '5' }] },
        { at: 4.5, ln: 2 },
        { at: 5.1, vars: [{ n: 'sugar', t: 'int', v: '8', s: 'hot' }] },
        { at: 9, ln: 3 },
        { at: 9.8, vars: [{ n: 'sugar', t: 'int', v: '10', s: 'hot' }] },
        { at: 13, ln: 4 },
        { at: 13.7, out: '10' },
      ],
      say: 'First, sugar gets 5. Then we put in 8, and the old 5 is gone. Next, sugar plus 2 makes 10, and it goes back into the same box. printf shows 10.',
      cap: [
        [5.5, 'Old value replaced'],
        [14.5, 'Same name, new value'],
      ],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`int x = 5;`', 'create it once'],
        ['`x = 8;`', 'replace the value'],
        ['`x = x + 2;`', 'use it, store back'],
      ],
      say: 'Type only once. Then use just the name. A new value replaces the old.',
    },
    {
      kind: 'bug',
      d: 12,
      code: ['int sugar = 5;', 'int sugar = 8;', 'printf("%d", sugar);'],
      bad: 2,
      options: ['sugar = 8;', 'int sugar == 8;'],
      answer: 0,
      why: 'sugar already exists. Writing int again creates it twice, which is an error. Just write sugar = 8;',
      say: 'Bug hunt! This program does not compile. Find the wrong line and tap the fix.',
    },
    {
      kind: 'finish',
      d: 8,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int main() {
    int sugar = 5;
    printf("sugar = %d\\n", sugar);
    sugar = 8;
    printf("sugar = %d\\n", sugar);
    sugar = sugar + 2;
    printf("sugar = %d\\n", sugar);
    return 0;
}`,
  },
  more: [
    {
      code: ['int total;', 'total = 50', 'printf("%d", total);'],
      bad: 2,
      options: ['total = 50;', 'total == 50'],
      answer: 0,
      why: 'Every statement in C ends with a semicolon.',
    },
    {
      code: ['int count = 0;', 'Count = count + 1;', 'printf("%d", count);'],
      bad: 2,
      options: ['count = count + 1;', 'int Count = count + 1;'],
      answer: 0,
      why: 'C is case-sensitive: Count and count are two different names.',
    },
  ],
};
export default short;
