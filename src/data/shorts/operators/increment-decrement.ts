import type { Short } from '../types';

const short: Short = {
  slug: 'increment-decrement',
  title: 'Increment and decrement',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Score 99. What is {y}?',
      code: ['int runs = 99;', 'int y = runs++;'],
      options: ['99', '100'],
      answer: 0,
      say: 'y gets runs plus plus. Is y 99, or 100?',
      cap: [[4.6, 'y is 99. runs is 100!']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Use first, or {add first}?',
      pic: 'trophy',
      cards: [
        ['Write 99, then add 1', 'y = runs++'],
        ['Add 1, then write 100', 'y = ++runs'],
        ['Just add a run', 'runs++;'],
      ],
      say: 'Write 99, then add the run. Or add the run first, then write 100.',
    },
    {
      kind: 'watch',
      d: 10,
      head: '`++` adds {1}, `--` takes 1',
      code: ['int runs = 99, balls = 6;', 'runs++;', 'balls--;', 'printf("%d %d", runs, balls);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'runs', t: 'int', v: '99' }, { n: 'balls', t: 'int', v: '6' }] },
        { at: 1, ln: 2 },
        { at: 2.2, vars: [{ n: 'runs', t: 'int', v: '100', s: 'hot' }, { n: 'balls', t: 'int', v: '6' }] },
        { at: 3.7, ln: 3 },
        { at: 5, vars: [{ n: 'runs', t: 'int', v: '100' }, { n: 'balls', t: 'int', v: '5', s: 'hot' }] },
        { at: 7.2, ln: 4 },
        { at: 7.8, out: '100 5' },
      ],
      say: 'Plus plus adds one, runs is 100. Minus minus takes one away, 5 balls left.',
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Before or {after}?',
      code: ['int runs = 99;', 'int a = runs++;', 'int b = ++runs;', 'printf("%d %d %d", a, b, runs);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'runs', t: 'int', v: '99' }] },
        { at: 1, ln: 2 },
        { at: 2.6, vars: [{ n: 'runs', t: 'int', v: '99' }, { n: 'a', t: 'int', v: '99', s: 'hot' }] },
        { at: 4.2, vars: [{ n: 'runs', t: 'int', v: '100', s: 'hot' }, { n: 'a', t: 'int', v: '99' }] },
        { at: 5.9, ln: 3 },
        { at: 8, vars: [{ n: 'runs', t: 'int', v: '101', s: 'hot' }, { n: 'a', t: 'int', v: '99' }] },
        { at: 9.8, vars: [{ n: 'runs', t: 'int', v: '101' }, { n: 'a', t: 'int', v: '99' }, { n: 'b', t: 'int', v: '101', s: 'hot' }] },
        { at: 11, ln: 4 },
        { at: 11.7, out: '99 101 101' },
      ],
      say: 'runs plus plus: a gets the old 99, then runs becomes 100. Plus plus runs: runs becomes 101 first, then b gets 101.',
      cap: [
        [3, 'Use first, then add'],
        [8.2, 'Add first, then use'],
      ],
    },
    {
      kind: 'watch',
      d: 7,
      head: '{Alone}, both just add 1',
      code: ['int x = 5;', 'x++;', '++x;', 'printf("%d", x);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'x', t: 'int', v: '5' }] },
        { at: 0.9, ln: 2, vars: [{ n: 'x', t: 'int', v: '6', s: 'hot' }] },
        { at: 1.8, ln: 3, vars: [{ n: 'x', t: 'int', v: '7', s: 'hot' }] },
        { at: 3.2, ln: 4 },
        { at: 4, out: '7' },
      ],
      say: 'Alone on a line, both just add one. So x is 7.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`x++`', 'use, then add'],
        ['`++x`', 'add, then use'],
        ['`x--`  `--x`', 'same, minus 1'],
      ],
      say: 'Plus plus after: use, then add. Plus plus before: add, then use.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int balls = 6;', 'balls++;   // one ball bowled', 'printf("%d left", balls);'],
      bad: 2,
      options: ['balls--;', 'balls+;'],
      answer: 0,
      why: 'One ball bowled means one less ball left. -- takes 1 away; ++ added 1.',
      say: 'Bug hunt! One ball was bowled, so it should print 5 left. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int main() {
    int runs = 99, balls = 6;
    int old = runs++;
    printf("Old score: %d, now: %d\\n", old, runs);
    int now = ++runs;
    printf("After one more run: %d\\n", now);
    balls--;
    printf("Balls left: %d\\n", balls);
    return 0;
}`,
  },
  more: [
    {
      code: ['int x = 5;', 'x = x++;', 'printf("%d", x);'],
      bad: 2,
      options: ['x++;', 'x = x + + 1;'],
      answer: 0,
      why: 'x = x++ changes x twice in one line, so C does not define the result. Just write x++;',
    },
    {
      code: ['int t = 7;', 'int my = t++;  // want 8', 'printf("%d", my);'],
      bad: 2,
      options: ['int my = ++t;', 'int my = t--;'],
      answer: 0,
      why: 't++ gives the old 7 first. ++t adds first, so my gets 8.',
    },
  ],
};
export default short;
