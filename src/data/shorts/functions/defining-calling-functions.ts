import type { Short } from '../types';

const ST = (...v: string[]) => ({ title: 'call stack', v, hl: v.length - 1 });

const short: Short = {
  slug: 'defining-calling-functions',
  title: 'Defining and calling',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does this {print}?',
      code: ['void hi() {', '  printf("Hi ");', '}', 'int main() {', '  printf("Bye");', '}'],
      options: ['Hi Bye', 'Bye'],
      answer: 1,
      say: 'hi is defined, but look at main. What prints?',
      cap: [[4.6, 'Never called = never runs']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Record once, {play anytime}',
      pic: 'megaphone',
      cards: [
        ['Record the message', 'define the function'],
        ['Press play', 'call it: name();'],
        ['Back to normal work', 'return to main'],
      ],
      say: 'Stations record one announcement and play it for every train. Define once, call often.',
    },
    {
      kind: 'watch',
      d: 15,
      head: 'The {jump} and back',
      code: ['void greet() {', '    printf("Hello! ");', '}', 'int main() {', '    printf("Start ");', '    greet();', '    printf("End");', '}'],
      steps: [
        { at: 0.3, ln: 4, stack: ST('main()') },
        { at: 1, ln: 5 },
        { at: 1.6, out: 'Start' },
        { at: 2.9, ln: 6 },
        { at: 4.6, ln: 1, stack: ST('main()', 'greet()') },
        { at: 5.2, ln: 2 },
        { at: 5.7, out: 'Start Hello!' },
        { at: 7.4, ln: 3 },
        { at: 8.4, ln: 6, stack: ST('main()') },
        { at: 9.3, ln: 7 },
        { at: 10, out: 'Start Hello! End' },
      ],
      say: 'It starts in main and prints Start. At greet, main pauses and jumps in, and Hello prints. When greet ends, we come back to the next line.',
      cap: [
        [4.2, 'main waits at line 6'],
        [8.8, 'back to the next line'],
      ],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Call it {twice}',
      code: ['void greet() {', '    printf("Hi ");', '}', 'int main() {', '    greet();', '    greet();', '}'],
      steps: [
        { at: 0.3, ln: 5, stack: ST('main()') },
        { at: 0.8, ln: 2, stack: ST('main()', 'greet()'), out: 'Hi' },
        { at: 1.8, ln: 6, stack: ST('main()') },
        { at: 2.4, ln: 2, stack: ST('main()', 'greet()'), out: 'Hi Hi' },
        { at: 3.4, ln: 7, stack: ST('main()') },
      ],
      say: 'Call it twice, and it runs twice. Same code, no copy paste.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Functions call {functions}',
      code: [
        'void line() {',
        '    printf("-- ");',
        '}',
        'void box() {',
        '    line(); printf("C "); line();',
        '}',
        'int main() { box(); }',
      ],
      steps: [
        { at: 0.3, ln: 7, stack: ST('main()') },
        { at: 2.9, ln: 5, stack: ST('main()', 'box()') },
        { at: 4.1, ln: 2, stack: ST('main()', 'box()', 'line()'), out: '--' },
        { at: 4.7, ln: 5, stack: ST('main()', 'box()'), out: '-- C' },
        { at: 5.2, ln: 2, stack: ST('main()', 'box()', 'line()'), out: '-- C --' },
        { at: 6, ln: 5, stack: ST('main()', 'box()') },
        { at: 6.8, ln: 7, stack: ST('main()') },
      ],
      say: 'Functions can call functions. main calls box, box calls line twice, and each call comes back.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Define, then {call}',
      lines: [
        ['`void greet()`', 'define: gives nothing back'],
        ['`greet();`', 'call: run it now'],
        ['`greet;`', 'not a call, nothing runs'],
        ['above `main`', 'where to write it'],
      ],
      say: 'void gives nothing back, brackets make the call, and write it above main.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['void greet() {', '    printf("Hi");', '}', 'int main() {', '    greet;', '}'],
      bad: 5,
      options: ['    greet();', '    void greet();'],
      answer: 0,
      why: 'Without the brackets it is not a call, so greet never runs.',
      say: 'Bug hunt! This compiles but prints nothing. Find the wrong line.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

void line() {
    printf("----------------\\n");
}

void header() {
    line();
    printf("  HOSTEL MESS MENU\\n");
    line();
}

int main() {
    header();
    printf("Mon: Idli\\n");
    printf("Tue: Poha\\n");
    line();
    return 0;
}`,
  },
  more: [
    {
      code: ['void greet() {', '    printf("Hi");', '}', 'int main() {', '    int x = greet();', '}'],
      bad: 5,
      options: ['    greet();', '    int x = greet;'],
      answer: 0,
      why: 'greet is void, so it gives back no value to store. Just call it.',
    },
    {
      code: ['void greet();', '{', '    printf("Hi");', '}'],
      bad: 1,
      options: ['void greet()', 'void greet;'],
      answer: 0,
      why: 'A definition has no semicolon after the brackets. The body comes right after.',
    },
  ],
};
export default short;
