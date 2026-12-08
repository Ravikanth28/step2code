import type { Short, VarBox } from '../types';

const CODE = ['int water = 0, mugs = 0;', 'while (water < 10) {', '    water += 3;', '    mugs++;', '}', 'printf("%d mugs", mugs);'];
/** the two boxes; `hot` lights the one that just changed */
const box = (water: string, mugs: string, hot?: 'water' | 'mugs'): VarBox[] =>
  [
    { n: 'water', t: 'int', v: water },
    { n: 'mugs', t: 'int', v: mugs },
  ].map((b) => (b.n === hot ? { ...b, s: 'hot' as const } : b));

const short: Short = {
  slug: 'while-loop',
  title: 'while loop',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'A mug adds {3 L}. Fill 10 L. How many mugs?',
      code: CODE,
      options: ['3 mugs', '4 mugs', '10 mugs'],
      answer: 1,
      say: '3 litres a mug, 10 litres to fill. How many mugs?',
      cap: [[4.6, '4! Watch each round']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'while = {as long as}',
      pic: 'droplets',
      cards: [
        ['Bucket not full?', 'water < 10'],
        ['Pour one more mug', 'the body'],
        ['Full: stop', 'the loop ends'],
      ],
      say: 'While the bucket is not full, you pour one more mug. That is while.',
    },
    {
      kind: 'watch',
      d: 10,
      head: '{Check} first, then pour',
      code: CODE,
      steps: [
        { at: 0.3, ln: 1, vars: box('0', '0') },
        { at: 2, ln: 2 },
        { at: 3.2, check: ['0 < 10', true] },
        { at: 6.2, ln: 3, vars: box('3', '0', 'water') },
        { at: 7.2, ln: 4, vars: box('3', '1', 'mugs') },
        { at: 8.8, ln: 2, check: null },
      ],
      say: 'while checks before every round. 0 is less than 10, true, so pour: water 3, mugs 1.',
      cap: [[8.9, 'Back to the check']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Until the check is {false}',
      code: CODE,
      steps: [
        { at: 0.3, ln: 2, vars: box('3', '1'), check: ['3 < 10', true] },
        { at: 1.2, ln: 4, vars: box('6', '2', 'water') },
        { at: 1.8, ln: 2, check: ['6 < 10', true] },
        { at: 2.2, ln: 4, vars: box('9', '3', 'water') },
        { at: 2.6, ln: 2, check: ['9 < 10', true] },
        { at: 3, ln: 4, vars: box('12', '4', 'water') },
        { at: 4.4, ln: 2, check: ['12 < 10', false] },
        { at: 8.6, ln: 6 },
        { at: 9.2, out: '4 mugs' },
      ],
      say: 'Round by round, 6, 9, then 12 litres. 12 is not less than 10, so the loop stops. 4 mugs.',
      cap: [[10, 'Rounds were not known before']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'False at the start? {0 rounds}',
      code: ['int water = 10, mugs = 0;', ...CODE.slice(1)],
      steps: [
        { at: 0.3, ln: 1, vars: box('10', '0') },
        { at: 2.6, ln: 2 },
        { at: 3.6, check: ['10 < 10', false] },
        { at: 6, ln: 6 },
        { at: 6.8, out: '0 mugs' },
      ],
      say: 'If the bucket is already full, the first check is false. The body runs 0 times.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`while (c)`', 'repeat while c is true'],
        ['the check', 'before every round'],
        ['false at start', 'runs 0 times'],
        ['the update', 'inside the body'],
      ],
      say: 'The check comes before every round, so a while loop can run 0 times.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int water = 0;', 'while (water < 10);', '{', '    water += 3;', '}'],
      bad: 2,
      options: ['while (water < 10)', 'while (water < 10) do'],
      answer: 0,
      why: 'The ; is an empty loop body. water never changes, so it loops forever and the block below never runs.',
      say: 'Bug hunt! This loop hangs forever. Find the wrong line and tap the fix.',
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
    int water = 0, mugs = 0;
    while (water < 10) {
        water += 3;
        mugs++;
        printf("Mug %d: %d litres\\n", mugs, water);
    }
    printf("Bucket full after %d mugs\\n", mugs);
    return 0;
}`,
  },
  more: [
    {
      code: ['int water = 0, mugs = 0;', 'while (water = 10) {', '    water += 3;', '    mugs++;', '}'],
      bad: 2,
      options: ['while (water < 10) {', 'while (water => 10) {'],
      answer: 0,
      why: 'water = 10 stores 10 every round. 10 is non-zero, so the loop never ends.',
    },
    {
      code: ['int level = 5;', 'while (level < 0) {', '    printf("%d ", level);', '    level--;', '}'],
      bad: 2,
      options: ['while (level > 0) {', 'while (level < 5) {'],
      answer: 0,
      why: 'The lift starts at level 5, so level < 0 is false at once and the loop runs 0 times. Go on while level > 0.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int water = 0, mugs = 0;',
      '    while (water < 15) {',
      '        water += 4;',
      '        mugs++;',
      '    }',
      '    printf("%d mugs\\n", mugs);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['water', 'mugs'],
    task: 'Fill water, mugs and T/F at every check.',
  },
};
export default short;
