import type { Short } from '../types';

const short: Short = {
  slug: 'else-if-nested',
  title: 'else-if ladder',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Batter scores {120}. What prints?',
      code: ['int runs = 120;', 'if (runs >= 50) printf("Fifty");', 'else if (runs >= 100) printf("Century");'],
      options: ['Century', 'Fifty', 'Both'],
      answer: 1,
      say: 'The batter scored 120 runs. What does this program print?',
      cap: [[4.6, 'Fifty?! Order matters']],
    },
    {
      kind: 'story',
      d: 7,
      head: 'A ladder: {first yes} wins',
      pic: 'trophy',
      cards: [
        ['100 or more?', 'Century'],
        ['Else, 50 or more?', 'Fifty'],
        ['Else', 'Keep going'],
      ],
      say: 'The ladder asks from the top, and the first yes wins.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Top to bottom, {stop} at true',
      code: [
        'int runs = 72;',
        'if (runs >= 100)',
        '    printf("Century");',
        'else if (runs >= 50)',
        '    printf("Fifty");',
        'else',
        '    printf("Keep going");',
      ],
      steps: [
        { at: 0.4, ln: 1 },
        { at: 0.9, vars: [{ n: 'runs', t: 'int', v: '72' }] },
        { at: 2, ln: 2 },
        { at: 3.4, check: ['72 >= 100', false] },
        { at: 4.6, ln: 4 },
        { at: 6.2, check: ['72 >= 50', true] },
        { at: 7.2, ln: 5 },
        { at: 8.2, out: 'Fifty' },
        { at: 9.6, ln: null },
      ],
      say: 'runs is 72. 100 or more? No. 50 or more? Yes, so Fifty prints, and the rest is skipped.',
      cap: [[10.4, 'Only one block runs']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Wrong order, {wrong} answer',
      code: ['int runs = 120;', 'if (runs >= 50)', '    printf("Fifty");', 'else if (runs >= 100)', '    printf("Century");'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'runs', t: 'int', v: '120' }] },
        { at: 1, ln: 2 },
        { at: 1.8, check: ['120 >= 50', true] },
        { at: 3.6, ln: 3 },
        { at: 4.6, out: 'Fifty' },
        { at: 6.2, ln: null, mark: { ln: 4, s: 'bad' } },
      ],
      say: '120 is 50 or more, so the ladder stops at Fifty. Century is never even checked.',
      cap: [[7.6, 'Strictest check first']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Separate ifs: {all} are checked',
      code: ['int runs = 120;', 'if (runs >= 100) printf("Century ");', 'if (runs >= 50) printf("Fifty");'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'runs', t: 'int', v: '120' }] },
        { at: 1, ln: 2 },
        { at: 1.8, check: ['120 >= 100', true] },
        { at: 2.8, out: 'Century ' },
        { at: 3.6, ln: 3 },
        { at: 4.6, check: ['120 >= 50', true] },
        { at: 6.2, out: 'Century Fifty' },
      ],
      say: 'Without else, each if is checked on its own. Both are true, so both print.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`else if`', 'one more question'],
        ['first true', 'wins, the rest skip'],
        ['order', 'strictest check first'],
        ['final `else`', 'when all are false'],
      ],
      say: 'First true wins, so the strictest check goes first, and else catches the rest.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int temp = 42;', 'if (temp >= 40) printf("Heatwave");', 'elseif (temp >= 30) printf("Warm");', 'else printf("Pleasant");'],
      bad: 3,
      options: ['else if (temp >= 30) printf("Warm");', 'elif (temp >= 30) printf("Warm");'],
      answer: 0,
      why: 'C has no elseif or elif keyword. Write else if, as two words.',
      say: 'Bug hunt! This ladder does not compile. Tap the right fix.',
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
    int runs = 72;
    if (runs >= 100)
        printf("Century!\\n");
    else if (runs >= 50)
        printf("Fifty!\\n");
    else if (runs >= 1)
        printf("Keep going\\n");
    else
        printf("Out for a duck\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['int temp = 42;', 'if (temp >= 40) printf("Heatwave ");', 'if (temp >= 30) printf("Warm");'],
      bad: 3,
      options: ['else if (temp >= 30) printf("Warm");', 'if (temp > 30) printf("Warm");'],
      answer: 0,
      why: 'Separate ifs are all checked, so both print. else if makes only one block run.',
    },
    {
      code: ['int temp = 25;', 'if (temp >= 40) printf("Hot");', 'else if (temp >= 30) printf("Warm");', 'else (temp < 30) printf("Cool");'],
      bad: 4,
      options: ['else printf("Cool");', 'else if printf("Cool");'],
      answer: 0,
      why: 'The final else takes no condition. It runs when every check above is false.',
    },
  ],
};
export default short;
