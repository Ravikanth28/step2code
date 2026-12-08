import type { Short } from '../types';

const T0 = ['-1', '-1', '-1', '-1', '-1', '-1', '-1'];
const T1 = ['-1', '-1', '-1', '10', '17', '24', '-1'];
const SEARCH = (key: number, last: string) => [
  'int t[7] = {-1,-1,-1,10,17,24,-1};',
  `int h = ${key} % 7;`,
  `while (t[h] != -1 && t[h] != ${key})`,
  '    h = (h + 1) % 7;',
  last,
];

const short: Short = {
  slug: 'hash-collisions-probing',
  title: 'Linear probing',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '10, 17, 24 all hash to slot 3. Where is {24}?',
      options: ['Slot 3', 'Slot 5', 'Lost'],
      answer: 1,
      say: '10, 17 and 24 all want slot 3. Where does 24 go?',
      cap: [[4.6, 'Next free slot. Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The college {bike stand}',
      pic: 'bike',
      cards: [
        ['Sticker: slot 3', 'h = key % SIZE'],
        ['Slot 3 is taken', 'a collision'],
        ['Try 4, then 5…', 'h = (h + 1) % SIZE'],
        ['After the last slot', 'back to slot 0'],
      ],
      say: 'Sticker says slot 3, but it is taken? Take the next free slot.',
      cap: [[6.4, 'One bike per slot']],
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Taken? Try the {next slot}',
      code: [
        'int t[7] = {-1,-1,-1,-1,-1,-1,-1};',
        'int keys[] = {10, 17, 24};',
        'for (int k = 0; k < 3; k++) {',
        '    int h = keys[k] % 7;',
        '    while (t[h] != -1) h = (h + 1) % 7;',
        '    t[h] = keys[k];',
        '    printf("%d ", h);',
        '}',
      ],
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 't', v: T0 }], out: '' },
        { at: 0.8, ln: 4, vars: [{ n: 'key', v: '10' }, { n: 'h', v: '3' }], arr: [{ name: 't', v: T0, ptr: { h: 3 }, hl: [3] }] },
        { at: 1.6, ln: 5 },
        { at: 2.2, ln: 6, arr: [{ name: 't', v: ['-1', '-1', '-1', '10', '-1', '-1', '-1'], ptr: { h: 3 }, ok: [3] }] },
        { at: 2.8, ln: 7, out: '3' },
        { at: 3.3, ln: 4, vars: [{ n: 'key', v: '17' }, { n: 'h', v: '3' }], arr: [{ name: 't', v: ['-1', '-1', '-1', '10', '-1', '-1', '-1'], ptr: { h: 3 }, hl: [3] }] },
        { at: 4.9, ln: 5, arr: [{ name: 't', v: ['-1', '-1', '-1', '10', '-1', '-1', '-1'], ptr: { h: 3 }, bad: [3] }] },
        { at: 5.8, vars: [{ n: 'key', v: '17' }, { n: 'h', v: '4', s: 'hot' }], arr: [{ name: 't', v: ['-1', '-1', '-1', '10', '-1', '-1', '-1'], ptr: { h: 4 }, hl: [4] }] },
        { at: 6.6, ln: 6, arr: [{ name: 't', v: ['-1', '-1', '-1', '10', '17', '-1', '-1'], ptr: { h: 4 }, ok: [3, 4] }] },
        { at: 7.3, ln: 7, out: '3 4' },
        { at: 8.1, ln: 4, vars: [{ n: 'key', v: '24' }, { n: 'h', v: '3' }], arr: [{ name: 't', v: ['-1', '-1', '-1', '10', '17', '-1', '-1'], ptr: { h: 3 }, bad: [3] }] },
        { at: 9.2, ln: 5, vars: [{ n: 'key', v: '24' }, { n: 'h', v: '4', s: 'hot' }], arr: [{ name: 't', v: ['-1', '-1', '-1', '10', '17', '-1', '-1'], ptr: { h: 4 }, bad: [3, 4] }] },
        { at: 10.4, vars: [{ n: 'key', v: '24' }, { n: 'h', v: '5', s: 'hot' }], arr: [{ name: 't', v: ['-1', '-1', '-1', '10', '17', '-1', '-1'], ptr: { h: 5 }, hl: [5], bad: [3, 4] }] },
        { at: 11.2, ln: 6, arr: [{ name: 't', v: T1, ptr: { h: 5 }, ok: [3, 4, 5] }] },
        { at: 12, ln: 7, out: '3 4 5' },
      ],
      say: '10 goes home to slot 3. 17 also wants 3: taken, so it moves to 4. 24 tries 3 and 4, both taken, and parks in 5.',
      cap: [[13.2, 'A cluster: 3, 4, 5']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Search walks the {same path}',
      code: SEARCH(24, 'printf("24 is in slot %d", h);'),
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 't', v: T1 }], out: '' },
        { at: 1, ln: 2, vars: [{ n: 'h', v: '3' }], arr: [{ name: 't', v: T1, ptr: { h: 3 } }] },
        { at: 2.3, ln: 3, arr: [{ name: 't', v: T1, ptr: { h: 3 }, hl: [3] }] },
        { at: 3.2, ln: 4, vars: [{ n: 'h', v: '4', s: 'hot' }], arr: [{ name: 't', v: T1, ptr: { h: 4 } }] },
        { at: 4, ln: 3, arr: [{ name: 't', v: T1, ptr: { h: 4 }, hl: [4] }] },
        { at: 4.9, ln: 4, vars: [{ n: 'h', v: '5', s: 'hot' }], arr: [{ name: 't', v: T1, ptr: { h: 5 } }] },
        { at: 5.7, ln: 3, arr: [{ name: 't', v: T1, ptr: { h: 5 }, hl: [5] }] },
        { at: 7.9, ln: 5, arr: [{ name: 't', v: T1, ptr: { h: 5 }, ok: [5] }], out: '24 is in slot 5' },
      ],
      say: 'Search walks the same path: slot 3 has 10, slot 4 has 17, slot 5 has 24. Found!',
      cap: [[8.6, 'Same path as insert']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'An {empty} slot ends it',
      code: SEARCH(31, 'if (t[h] == -1) printf("not found");'),
      steps: [
        { at: 0.2, ln: 2, vars: [{ n: 'h', v: '3' }], arr: [{ name: 't', v: T1, ptr: { h: 3 }, hl: [3] }], out: '' },
        { at: 2.3, ln: 4, vars: [{ n: 'h', v: '4' }], arr: [{ name: 't', v: T1, ptr: { h: 4 }, hl: [4] }] },
        { at: 3, vars: [{ n: 'h', v: '5' }], arr: [{ name: 't', v: T1, ptr: { h: 5 }, hl: [5] }] },
        { at: 3.8, vars: [{ n: 'h', v: '6', s: 'hot' }], arr: [{ name: 't', v: T1, ptr: { h: 6 }, hl: [6] }] },
        { at: 4.8, ln: 3 },
        { at: 5.6, ln: 5, out: 'not found' },
      ],
      say: '31 starts at 3 too, walks to the empty slot 6, and stops: not found.',
      cap: [[6.4, 'Empty slot = not here']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`key % SIZE`', 'the home slot'],
        ['`h = (h + 1) % SIZE`', 'next slot, wraps to 0'],
        ['`-1`', 'empty: search stops'],
      ],
      say: 'Try home, then next, wrapping round. Empty slot: stop.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['void insert(int key) {', '    int h = key % SIZE;', '    while (table[h] != -1)', '        h = h + 1;', '    table[h] = key;', '}'],
      bad: 4,
      options: ['        h = (h + 1) % SIZE;', '        h = h - 1;'],
      answer: 0,
      why: 'After the last slot, h must go back to 0. Without % SIZE it runs past the end of the array.',
      say: 'Bug hunt! Near the last slot, this writes past the array. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>
#define SIZE 7

int table[SIZE];                   // -1 means an empty slot

void insert(int key) {
    int h = key % SIZE;            // the home slot
    while (table[h] != -1)         // taken?
        h = (h + 1) % SIZE;        // try the next one (wrap round)
    table[h] = key;
}

int search(int key) {
    int h = key % SIZE;
    while (table[h] != -1) {       // an empty slot ends the search
        if (table[h] == key) return h;
        h = (h + 1) % SIZE;
    }
    return -1;                     // not in the table
}

int main() {
    for (int i = 0; i < SIZE; i++) table[i] = -1;
    insert(10);
    insert(17);
    insert(24);
    insert(6);
    insert(13);                    // 6 is taken, wraps round to slot 0
    for (int i = 0; i < SIZE; i++) printf("%d ", table[i]);
    printf("\\n");
    printf("search(24) = %d\\n", search(24));
    printf("search(31) = %d\\n", search(31));
    return 0;
}`,
  },
  more: [
    {
      code: ['int table[SIZE];', 'for (int i = 0; i < SIZE; i++)', '    table[i] = 0;'],
      bad: 3,
      options: ['    table[i] = -1;', '    table[i] = i;'],
      answer: 0,
      why: '-1 marks an empty slot. With 0, every slot looks taken to insert, and 0 could also be a real key.',
    },
    {
      code: ['// delete 17', 'int h = search(17);', 'table[h] = -1;'],
      bad: 3,
      options: ['table[h] = -2;   // deleted', 'table[h] = 0;'],
      answer: 0,
      why: 'A hole in the middle would stop a search for 24 too early. Mark the slot deleted (-2) so search keeps walking.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int t[7] = {20, 34, -1, -1, -1, 12, 6};',
      '    int key = 13;',
      '    int h = key % 7;',
      '    while (t[h] != -1) {',
      '        h = (h + 1) % 7;',
      '    }',
      '    t[h] = key;',
      '    printf("%d goes to slot %d\\n", key, h);',
      '    return 0;',
      '}',
    ],
    loopLine: 6,
    watch: ['h'],
    task: 'Fill h and T/F at every check.',
  },
};
export default short;
