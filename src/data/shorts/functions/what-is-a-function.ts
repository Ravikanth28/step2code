import type { Short } from '../types';

const short: Short = {
  slug: 'what-is-a-function',
  title: 'What is a function?',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Which of these is a {function}?',
      options: ['printf', 'main', 'both'],
      answer: 2,
      say: 'printf or main. Which one is a function?',
      cap: [[4.6, 'Both! You use them already']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A key that {does one job}',
      pic: 'calculator',
      cards: [
        ['The √ key', 'sqrt( )'],
        ['You type 16', 'the input'],
        ['Screen shows 4', 'the result'],
        ['Press it again', 'call it again'],
      ],
      say: 'A calculator key, built once, pressed any time. A number in, an answer out.',
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Functions you {already use}',
      code: ['printf("%.0f ", sqrt(81));', 'printf("%d", strlen("Kochi"));'],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 1.2, vars: [{ n: 'sqrt(81)', t: 'math.h', v: '9', s: 'hot' }] },
        { at: 1.8, out: '9' },
        { at: 2.1, ln: 2 },
        { at: 3.6, vars: [{ n: 'sqrt(81)', t: 'math.h', v: '9' }, { n: 'strlen("Kochi")', t: 'string.h', v: '5', s: 'hot' }] },
        { at: 4.2, out: '9 5' },
      ],
      say: 'sqrt of 81 gives 9, strlen of Kochi gives 5. Someone wrote them once, you just call them.',
      cap: [[7, 'Library functions']],
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Write your {own}',
      code: [
        'int square(int x) {',
        '    return x * x;',
        '}',
        'int main() {',
        '    int a = square(4);',
        '    printf("%d %d", a, square(3));',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 2.2, ln: 2 },
        { at: 4.9, ln: 4, stack: { title: 'call stack', v: ['main()'] } },
        { at: 5.3, ln: 5 },
        { at: 6.2, ln: 1, stack: { title: 'call stack', v: ['main()', 'square(4)'], hl: 1 }, vars: [{ n: 'x', t: 'int', v: '4' }] },
        { at: 7, ln: 2 },
        { at: 8, ln: 5, stack: { title: 'call stack', v: ['main()'], hl: 0 }, vars: [{ n: 'a', t: 'int', v: '16', s: 'hot' }] },
        { at: 9.4, ln: 6 },
        { at: 10.2, ln: 2, stack: { title: 'call stack', v: ['main()', 'square(3)'], hl: 1 }, vars: [{ n: 'x', t: 'int', v: '3' }] },
        { at: 11, ln: 6, stack: { title: 'call stack', v: ['main()'], hl: 0 }, vars: [{ n: 'a', t: 'int', v: '16' }] },
        { at: 11.4, out: '16 9' },
      ],
      say: 'Our own function, square, takes x and returns x times x. main calls square of 4, and the call becomes 16. Call it again with 3, get 9.',
      cap: [[8.4, 'square(4) became 16']],
    },
    {
      kind: 'memory',
      d: 7,
      head: 'Write once, {call many}',
      rows: [
        { label: 'copy-paste', cells: 5, note: '5 copies, 5 fixes', vals: ['{}', '{}', '{}', '{}', '{}'] },
        { label: 'function', cells: 1, note: '1 copy, 5 calls', vals: ['{}'] },
      ],
      foot: 'A bug is fixed in one place',
      say: 'Five copies of code means five fixes. Write it once, call it.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Two {kinds}',
      lines: [
        ['library', '`printf` `sqrt` `strlen`'],
        ['user-defined', 'your own, like `square`'],
        ['`main`', 'a function too'],
        ['`square(4)`', 'becomes its value, 16'],
      ],
      say: 'Library functions come with C. User defined ones, you write.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int square(int x) {', '    return x * x;', '}', 'int main() {', '    int r = square;', '    printf("%d", r);', '}'],
      bad: 5,
      options: ['    int r = square(5);', '    int r = square[5];'],
      answer: 0,
      why: 'A function runs only when you call it, with brackets and a value inside.',
      say: 'Bug hunt! This never runs square. Find the wrong line.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>
#include <math.h>
#include <string.h>

int square(int x) {
    return x * x;
}

int main() {
    printf("sqrt(81) = %.0f\\n", sqrt(81));
    printf("strlen(\\"Kochi\\") = %d\\n", strlen("Kochi"));
    printf("square(4) = %d\\n", square(4));
    printf("square(3) + square(4) = %d\\n", square(3) + square(4));
    return 0;
}`,
  },
  more: [
    {
      code: ['#include <stdio.h>', '#include <maths.h>', 'int main() {', '    printf("%.1f", sqrt(25));', '}'],
      bad: 2,
      options: ['#include <math.h>', '#include <sqrt.h>'],
      answer: 0,
      why: 'sqrt lives in math.h. Each library function needs its own header.',
    },
    {
      code: ['int twice(int x) {', '    return 2 * x;', '}', 'int main() {', '    printf("%d", twice());', '}'],
      bad: 5,
      options: ['    printf("%d", twice(6));', '    printf("%d", twice);'],
      answer: 0,
      why: 'twice needs a value for x. Put it inside the brackets of the call.',
    },
  ],
};
export default short;
