import type { Short } from '../types';

const A = ['5', '12', '19', '27', '34', '46', '58'];
const SEARCH = (key: number) => [
  'int a[7] = {5, 12, 19, 27, 34, 46, 58};',
  'int low = 0, high = 6, mid;',
  'while (low <= high) {',
  '  mid = (low + high) / 2;',
  `  if (a[mid] == ${key}) break;`,
  `  if (${key} < a[mid]) high = mid - 1;`,
  '  else low = mid + 1;',
  '}',
];

const short: Short = {
  slug: 'binary-search',
  title: 'Binary search',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '{10 lakh} sorted numbers. Checks to find one?',
      options: ['10 lakh', 'About 20', 'About 1000'],
      answer: 1,
      say: 'Ten lakh sorted numbers. How many checks to find one?',
      cap: [[4.6, 'Just 20! Halve each time']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Look in the {middle}',
      pic: 'clipboard-list',
      cards: [
        ['Roll list, in order', 'sorted array'],
        ['Open the middle', 'mid'],
        ['Yours is smaller?', 'keep the left half'],
        ['Yours is bigger?', 'keep the right half'],
      ],
      say: 'Find your roll number in a sorted list: look at the middle, then throw away half.',
      cap: [[6.4, 'Only works on sorted data']],
    },
    {
      kind: 'watch',
      d: 16,
      head: 'Find {34}: low, mid, high',
      code: SEARCH(34),
      steps: [
        { at: 0.3, ln: 2, arr: [{ name: 'a', v: A, ptr: { low: 0, high: 6 } }] },
        { at: 0.9, ln: 4, arr: [{ name: 'a', v: A, ptr: { low: 0, mid: 3, high: 6 }, hl: [3] }] },
        { at: 1.6, ln: 5, check: ['a[3] == 34', false] },
        { at: 4.2, ln: 7, check: null, arr: [{ name: 'a', v: A, ptr: { low: 4, high: 6 }, bad: [0, 1, 2, 3] }] },
        { at: 6.4, ln: 4, arr: [{ name: 'a', v: A, ptr: { low: 4, mid: 5, high: 6 }, hl: [5], bad: [0, 1, 2, 3] }] },
        { at: 8.4, ln: 6, check: ['34 < 46', true] },
        { at: 9.6, check: null, arr: [{ name: 'a', v: A, ptr: { low: 4, high: 4 }, bad: [0, 1, 2, 3, 5, 6] }] },
        { at: 11.2, ln: 4, arr: [{ name: 'a', v: A, ptr: { low: 4, mid: 4, high: 4 }, hl: [4], bad: [0, 1, 2, 3, 5, 6] }] },
        { at: 11.8, ln: 5, arr: [{ name: 'a', v: A, ptr: { low: 4, mid: 4, high: 4 }, ok: [4], bad: [0, 1, 2, 3, 5, 6] }], check: ['a[4] == 34', true] },
      ],
      say: 'Check the middle, 27. 34 is bigger, so low jumps to 4. Middle now 46, too big, so high comes to 4. Then 34, found in 3 checks.',
      cap: [[13, 'Found in 3 checks']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Missing? {low passes high}',
      code: SEARCH(30),
      steps: [
        { at: 0.3, ln: 4, arr: [{ name: 'a', v: A, ptr: { low: 0, mid: 3, high: 6 }, hl: [3] }] },
        { at: 1.5, ln: 7, arr: [{ name: 'a', v: A, ptr: { low: 4, mid: 5, high: 6 }, hl: [5], bad: [0, 1, 2, 3] }] },
        { at: 2.7, ln: 6, arr: [{ name: 'a', v: A, ptr: { low: 4, mid: 4, high: 4 }, hl: [4], bad: [0, 1, 2, 3, 5, 6] }] },
        { at: 3.9, ln: 3, arr: [{ name: 'a', v: A, ptr: { high: 3, low: 4 }, bad: [0, 1, 2, 3, 4, 5, 6] }], check: ['low <= high', false] },
      ],
      say: 'For 30, the range shrinks until low is 4 and high is 3. Not found.',
      cap: [[6, 'Not found: stop']],
    },
    {
      kind: 'memory',
      d: 7,
      head: '{O(log n)}: halve each time',
      rows: [
        { label: 'n = 7', cells: 3, note: '3 checks' },
        { label: 'n = 1000', cells: 10, note: '10 checks' },
        { label: 'n = 10 lakh', cells: 20, note: '20 checks' },
      ],
      foot: 'Linear search: up to n checks',
      say: 'Each check halves the list. Even ten lakh numbers need only 20 checks.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'The binary search {pattern}',
      lines: [
        ['needs', 'a sorted array'],
        ['`mid = (low + high) / 2`', 'check the middle'],
        ['key smaller', '`high = mid - 1`'],
        ['key bigger', '`low = mid + 1`'],
      ],
      say: 'Sorted only: check the middle and keep the half that can hold the key.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int low = 0, high = 6, mid;', 'while (low < high) {', '  mid = (low + high) / 2;', '  if (a[mid] == key) break;', '  if (key < a[mid]) high = mid - 1;', '  else low = mid + 1;', '}'],
      bad: 2,
      options: ['while (low <= high) {', 'while (low != high) {'],
      answer: 0,
      why: 'When low equals high, one box is still left to check. low < high stops too early and misses it.',
      say: 'Bug hunt! This search misses the last box. Find the wrong line.',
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
    int a[7] = {5, 12, 19, 27, 34, 46, 58};
    int key, low = 0, high = 6, mid, pos = -1, checks = 0;
    scanf("%d", &key);
    while (low <= high) {
        mid = (low + high) / 2;
        checks++;
        if (a[mid] == key) {
            pos = mid;
            break;
        } else if (key < a[mid]) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    if (pos == -1) printf("%d not found (%d checks)\\n", key, checks);
    else printf("%d found at index %d (%d checks)\\n", key, pos, checks);
    return 0;
}`,
    input: '34\n',
  },
  more: [
    {
      code: ['while (low <= high) {', '  mid = (low + high) / 2;', '  if (a[mid] == key) break;', '  if (key < a[mid]) high = mid;', '  else low = mid + 1;', '}'],
      bad: 4,
      options: ['  if (key < a[mid]) high = mid - 1;', '  if (key < a[mid]) high = mid + 1;'],
      answer: 0,
      why: 'a[mid] is already checked, so drop it: high = mid - 1. With high = mid the range can stop shrinking and loop forever.',
    },
    {
      code: ['while (low <= high) {', '  mid = low + high / 2;', '  if (a[mid] == key) break;', '  if (key < a[mid]) high = mid - 1;', '  else low = mid + 1;', '}'],
      bad: 2,
      options: ['  mid = (low + high) / 2;', '  mid = (low + high) * 2;'],
      answer: 0,
      why: '/ runs before +, so low + high / 2 is not the middle. Brackets add first, then halve.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[7] = {5, 12, 19, 27, 34, 46, 58};',
      '    int key = 30, low = 0, high = 6, mid = 0;',
      '    while (low <= high) {',
      '        mid = (low + high) / 2;',
      '        if (a[mid] == key) break;',
      '        if (key < a[mid]) high = mid - 1;',
      '        else low = mid + 1;',
      '    }',
      '    if (low > high) printf("%d not found\\n", key);',
      '    else printf("%d found at %d\\n", key, mid);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['low', 'high', 'mid'],
    task: 'Fill low, high, mid and T/F at every check.',
  },
};
export default short;
