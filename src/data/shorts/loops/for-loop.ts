import type { Short, VarBox } from '../types';

const c = (v: string): VarBox[] => [{ n: 'c', t: 'int', v }];

const short: Short = {
  slug: 'for-loop',
  title: 'for loop',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'We want coaches {S1 to S4}. What prints?',
      code: ['for (int c = 1; c < 4; c++)', '    printf("S%d ", c);'],
      options: ['S1 S2 S3', 'S1 S2 S3 S4'],
      answer: 0,
      say: 'We want coaches S1 to S4. What does this loop print?',
      cap: [[4.6, 'S4 is missing! Watch']],
    },
    {
      kind: 'story',
      d: 7,
      head: 'All 3 parts in {one line}',
      pic: 'train',
      cards: [
        ['Start at S1', 'int c = 1'],
        ['Up to S4?', 'c <= 4'],
        ['Next coach', 'c++'],
      ],
      say: 'for puts the start, the check and the update together in one line.',
    },
    {
      kind: 'watch',
      d: 16,
      head: 'Start, check, body, {update}',
      code: ['for (int c = 1; c <= 4; c++) {', '    printf("S%d ", c);', '}', 'printf("End");'],
      steps: [
        { at: 0.4, ln: 1, vars: c('1') },
        { at: 3, check: ['1 <= 4', true] },
        { at: 4.6, ln: 2, out: 'S1 ' },
        { at: 7.2, ln: 1, vars: c('2') },
        { at: 9.8, check: ['2 <= 4', true] },
        { at: 10.3, ln: 2, out: 'S1 S2 ' },
        { at: 10.7, ln: 1, vars: c('3'), check: ['3 <= 4', true] },
        { at: 11.1, ln: 2, out: 'S1 S2 S3 ' },
        { at: 11.5, ln: 1, vars: c('4'), check: ['4 <= 4', true] },
        { at: 11.9, ln: 2, out: 'S1 S2 S3 S4 ' },
        { at: 12.4, ln: 1, vars: c('5'), check: ['5 <= 4', false] },
        { at: 14.2, ln: 4, out: 'S1 S2 S3 S4 End' },
      ],
      say: 'Start runs once: c is 1. The check is true, so it prints S1. Then the update, c plus plus, and the check again. At 5, it is false.',
      cap: [[14.6, 'Update runs after the body']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Off by {one}',
      code: ['for (int c = 1; c < 4; c++) {', '    printf("S%d ", c);', '}'],
      steps: [
        { at: 0.3, ln: 1, vars: c('1') },
        { at: 0.8, ln: 2, out: 'S1 ' },
        { at: 1.2, ln: 1, vars: c('2') },
        { at: 1.4, ln: 2, out: 'S1 S2 ' },
        { at: 1.8, ln: 1, vars: c('3') },
        { at: 2, ln: 2, out: 'S1 S2 S3 ' },
        { at: 2.4, ln: 1, vars: c('4'), check: ['4 < 4', false] },
        { at: 4.4, mark: { ln: 1, s: 'bad' } },
      ],
      say: 'With less than, 4 less than 4 is false, so coach S4 is missed!',
      cap: [[6.4, 'Use <= 4 to include S4']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Count {down} too',
      code: ['for (int c = 4; c >= 1; c--) {', '    printf("S%d ", c);', '}'],
      steps: [
        { at: 0.3, ln: 1, vars: c('4') },
        { at: 1.4, ln: 2, out: 'S4 ' },
        { at: 2.2, ln: 1, vars: c('3') },
        { at: 2.4, ln: 2, out: 'S4 S3 ' },
        { at: 3, ln: 1, vars: c('2') },
        { at: 3.2, ln: 2, out: 'S4 S3 S2 ' },
        { at: 3.8, ln: 1, vars: c('1') },
        { at: 4, ln: 2, out: 'S4 S3 S2 S1 ' },
        { at: 4.8, ln: 1, vars: c('0'), check: ['0 >= 1', false] },
      ],
      say: 'Start at 4 and use minus minus. The same loop now counts down.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`for (s; c; u)`', 's once, then c, body, u'],
        ['`i = 1; i <= n`', 'counts 1 to n'],
        ['`i = 0; i < n`', 'counts 0 to n − 1'],
        ['the 3 parts', 'split by ; not ,'],
      ],
      say: 'Start once, then check, body, update, and repeat until the check is false.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['for (int p = 1, p <= 5, p++)', '    printf("Page %d ", p);'],
      bad: 1,
      options: ['for (int p = 1; p <= 5; p++)', 'for (int p = 1: p <= 5: p++)'],
      answer: 0,
      why: 'The three parts of a for header are separated by semicolons, not commas.',
      say: 'Bug hunt! This for loop does not compile. Tap the right fix.',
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
    for (int c = 1; c <= 4; c++) {
        printf("Coach S%d\\n", c);
    }
    printf("Train ready!\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['for (int c = 1; c <= 4; c++);', '{', '    printf("Coach ");', '}'],
      bad: 1,
      options: ['for (int c = 1; c <= 4; c++)', 'for (int c = 1; c <= 4; c++) do'],
      answer: 0,
      why: 'The ; after for ( ) is an empty body. The loop runs 4 empty rounds, then Coach prints just once.',
    },
    {
      code: ['// print 5 stars', 'for (int i = 0; i <= 5; i++)', '    printf("*");'],
      bad: 2,
      options: ['for (int i = 0; i < 5; i++)', 'for (int i = 1; i < 5; i++)'],
      answer: 0,
      why: 'From 0, i <= 5 runs 6 times (0 to 5). i < 5 gives exactly 5 rounds.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int seats = 0;',
      '    for (int c = 1; c <= 4; c++) {',
      '        seats += 72;',
      '    }',
      '    printf("Seats: %d\\n", seats);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['c', 'seats'],
    task: 'Fill c, seats and T/F at every check.',
  },
};
export default short;
