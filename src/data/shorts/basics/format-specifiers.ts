import type { Short } from '../types';

const short: Short = {
  slug: 'format-specifiers',
  title: 'Format specifiers',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does `%.2f` {print}?',
      code: ['float p = 49.5;', 'printf("%.2f", p);'],
      options: ['49.5', '49.50', '49.500000'],
      answer: 1,
      say: 'Price is 49.5, printed with percent dot 2 f. What shows?',
      cap: [[4.6, 'Two decimals. Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A {marksheet} has a format',
      pic: 'clipboard-list',
      cards: [
        ['Name: Priya', '%s'],
        ['Marks in a column', '%5d'],
        ['Percent 87.50', '%.2f'],
        ['The % sign', '%%'],
      ],
      say: 'A marksheet has a name, marks in a neat column, and a percentage with two decimals.',
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Choose your {decimals}',
      code: ['double pct = 87.456;', 'printf("%f\\n", pct);', 'printf("%.2f", pct);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'pct', t: 'double', v: '87.456' }] },
        { at: 1.2, ln: 2 },
        { at: 2.6, out: '87.456000\n' },
        { at: 3.8, ln: 3 },
        { at: 5.4, out: '87.456000\n87.46' },
      ],
      say: 'Plain percent f always shows six decimals. Percent dot 2 f keeps two, and rounds if needed.',
      cap: [[8.4, '.456 rounds to .46']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Width: {%5d}',
      code: ['int a = 95, b = 100;', 'printf("%5d\\n", a);', 'printf("%5d", b);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'a', t: 'int', v: '95' }, { n: 'b', t: 'int', v: '100' }] },
        { at: 1.5, ln: 2 },
        { at: 3, out: '   95\n' },
        { at: 4, ln: 3 },
        { at: 5, out: '   95\n  100' },
      ],
      say: 'Percent 5 d gives each number 5 places, with spaces on the left. Now 95 and 100 line up.',
      cap: [[6.8, 'Right-aligned in 5 places']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Text {%s} and the {%%} sign',
      code: ['char name[] = "Ravi";', 'int p = 92;', 'printf("%s got %d%%", name, p);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'name', v: ['R', 'a', 'v', 'i', '\\0'] }] },
        { at: 0.8, ln: 2, vars: [{ n: 'p', t: 'int', v: '92' }] },
        { at: 1.4, ln: 3 },
        { at: 2.2, out: 'Ravi got 92%' },
      ],
      say: 'Percent s prints text. Two percent signs print one percent sign.',
      cap: [[4.2, '%% prints %']],
    },
    {
      kind: 'rule',
      d: 8,
      head: 'Remember {this}',
      lines: [
        ['`%.2f`', '2 decimals'],
        ['`%5d`', 'width 5, right side'],
        ['`%s`', 'text (a string)'],
        ['`%%`', 'a % sign'],
      ],
      say: 'Dot 2 for decimals, 5 for width, percent s for text, double percent for the sign.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['char name[] = "Ravi";', 'int p = 92;', 'printf("%d got %d", name, p);'],
      bad: 3,
      options: ['printf("%s got %d", name, p);', 'printf("%c got %d", name, p);'],
      answer: 0,
      why: 'name is text, so its blank is %s. %d is only for an int, and %c for one char.',
      say: 'Bug hunt! This prints a strange number instead of Ravi. Tap the fix.',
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
    char name[] = "Priya";
    int marks = 438;
    double pct = 87.6;
    printf("Name : %s\\n", name);
    printf("Marks: %5d\\n", marks);
    printf("Score: %.2f%%\\n", pct);
    return 0;
}`,
  },
  more: [
    {
      code: ['int off = 20;', 'printf("%d% off", off);'],
      bad: 2,
      options: ['printf("%d%% off", off);', 'printf("%d\\% off", off);'],
      answer: 0,
      why: 'A single % starts a specifier. To print a % sign, write %%.',
    },
    {
      code: ['double km = 12.5;', 'printf("%2f", km);  // want 12.50'],
      bad: 2,
      options: ['printf("%.2f", km);', 'printf("%f2", km);'],
      answer: 0,
      why: '%2f sets the width, not the decimals. The dot matters: %.2f keeps 2 decimals.',
    },
  ],
};
export default short;
