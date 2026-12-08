import type { Short } from '../types';

const short: Short = {
  slug: 'searching-arrays',
  title: 'Linear search',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Find {15} from the left. How many checks?',
      code: ['int a[6] = {23, 8, 42, 15, 42, 4};'],
      options: ['1', '4', '6'],
      answer: 1,
      say: 'We search for 15 from the left. How many boxes get checked?',
      cap: [[4.6, 'Four checks. Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Check {one by one}',
      pic: 'package',
      pic2: 'search',
      cards: [
        ['Parcels at the gate', 'the array'],
        ['Your room number', 'key'],
        ['Read each label', 'a[i] == key'],
        ['Yours? Stop', 'break'],
      ],
      say: 'At the hostel gate, you read parcel labels one by one, and stop at yours.',
      cap: [[6.4, 'This is linear search']],
    },
    {
      kind: 'memory',
      d: 9,
      head: 'How many {checks}?',
      rows: [
        { label: 'find 23', cells: 1, note: '1 check', vals: ['23'] },
        { label: 'find 15', cells: 4, note: '4 checks', vals: ['23', '8', '42', '15'] },
        { label: 'find 99', cells: 6, note: '6 checks, missing', vals: ['23', '8', '42', '15', '42', '4'] },
      ],
      foot: 'Missing? Every box gets checked',
      say: 'Search starts at box 0. 23 takes one check, 15 takes four, and missing 99 takes all six.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Stop at the {first match}',
      code: [
        'int a[6] = {23, 8, 42, 15, 42, 4};',
        'int key = 15, pos = -1;',
        'for (int i = 0; i < 6; i++)',
        '  if (a[i] == key) {',
        '    pos = i;',
        '    break;',
        '  }',
        'printf("found at %d", pos);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'] }] },
        { at: 0.8, ln: 2 },
        { at: 1.2, ln: 4, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 0 }, hl: [0] }], check: ['23 == 15', false] },
        { at: 3.4, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 1 }, hl: [1] }], check: ['8 == 15', false] },
        { at: 4.5, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 2 }, hl: [2] }], check: ['42 == 15', false] },
        { at: 6.6, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 3 }, hl: [3] }], check: ['15 == 15', true] },
        { at: 9.3, ln: 5, check: null, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 3 }, ok: [3] }], vars: [{ n: 'pos', t: 'int', v: '3', s: 'good' }] },
        { at: 10.7, ln: 6 },
        { at: 12.2, ln: 8 },
        { at: 12.8, out: 'found at 3' },
      ],
      say: 'Box 0 has 23, no. Then 8, no, 42, no. Box 3 has 15, a match, so pos becomes 3 and break stops the loop.',
      cap: [[13.1, 'break = stop looking']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Decide {after the loop}',
      code: [
        'int a[6] = {23, 8, 42, 15, 42, 4};',
        'int key = 99, pos = -1;',
        'for (int i = 0; i < 6; i++)',
        '  if (a[i] == key) { pos = i; break; }',
        'if (pos == -1) printf("not found");',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'] }] },
        { at: 0.6, ln: 2, vars: [{ n: 'pos', t: 'int', v: '-1' }] },
        { at: 1.6, ln: 4, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 0 }, bad: [0] }] },
        { at: 1.9, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 1 }, bad: [0, 1] }] },
        { at: 2.2, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 2 }, bad: [0, 1, 2] }] },
        { at: 2.5, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 3 }, bad: [0, 1, 2, 3] }] },
        { at: 2.8, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 4 }, bad: [0, 1, 2, 3, 4] }] },
        { at: 3.1, arr: [{ name: 'a', v: ['23', '8', '42', '15', '42', '4'], ptr: { i: 5 }, bad: [0, 1, 2, 3, 4, 5] }] },
        { at: 3.8, vars: [{ n: 'pos', t: 'int', v: '-1', s: 'hot' }] },
        { at: 5.9, ln: 5 },
        { at: 7.6, out: 'not found' },
      ],
      say: 'Now 99. No box matches, so pos stays minus 1. After the loop, print not found.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`pos = -1`', 'not found yet'],
        ['`a[i] == key`', 'compare, box by box'],
        ['`break`', 'stop at the first match'],
        ['after the loop', 'decide "not found"'],
      ],
      say: 'pos starts at minus 1. Break on a match. Decide after the loop.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int pos = -1;', 'for (int i = 0; i < 6; i++)', '  if (a[i] = key) { pos = i; break; }', 'printf("%d", pos);'],
      bad: 3,
      options: ['  if (a[i] == key) { pos = i; break; }', '  if (a[i] != key) { pos = i; break; }'],
      answer: 0,
      why: '= copies key into the box, which counts as true for any non-zero key, so it stops at box 0. == compares.',
      say: 'Bug hunt! This search always stops at box 0. Tap the fix.',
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
    int room[6] = {23, 8, 42, 15, 42, 4};
    int key, pos = -1;
    printf("Room to find: ");
    scanf("%d", &key);
    for (int i = 0; i < 6; i++) {
        if (room[i] == key) {
            pos = i;
            break;
        }
    }
    if (pos == -1) printf("%d not found\\n", key);
    else printf("%d found at index %d\\n", key, pos);
    return 0;
}`,
    input: '15\n',
  },
  more: [
    {
      code: ['int pos;', 'for (int i = 0; i < 6; i++)', '  if (a[i] == key) { pos = i; break; }', 'printf("%d", pos);'],
      bad: 1,
      options: ['int pos = -1;', 'int pos = 0;'],
      answer: 0,
      why: 'If key is missing, pos is never set and prints garbage. Start at -1, because 0 is a real index.',
    },
    {
      code: ['for (int i = 0; i < 6; i++)', '  if (a[i] == key) {', '    pos = a[i];', '    break;', '  }'],
      bad: 3,
      options: ['    pos = i;', '    pos = key;'],
      answer: 0,
      why: 'pos should save the index i. a[i] is the value in the box, not its position.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[6] = {12, 7, 30, 18, 7, 25};',
      '    int key = 18, pos = -1;',
      '    for (int i = 0; i < 6; i++) {',
      '        if (a[i] == key) {',
      '            pos = i;',
      '            break;',
      '        }',
      '    }',
      '    printf("%d\\n", pos);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'pos'],
    task: 'Fill i, pos and T/F at every check.',
  },
};
export default short;
