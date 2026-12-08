import type { Short } from '../types';

const V0 = ['60', '15', '70', '25', '40', '35'];
const V1 = ['15', '60', '70', '25', '40', '35'];
const V2 = ['15', '25', '70', '60', '40', '35'];
const V3 = ['15', '25', '35', '60', '40', '70'];
const VS = ['15', '25', '35', '40', '60', '70'];
const iv = (v: string) => [{ n: 'i', t: 'int', v }];

const short: Short = {
  slug: 'quick-sort',
  title: 'Quick sort',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'After one {partition}, where is the pivot?',
      options: ['Final place', 'Still last', 'At index 0'],
      answer: 0,
      say: 'Quick sort picks a pivot. After one partition, where does it land?',
      cap: [[4.6, 'Its final sorted place']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Lighter left, {heavier} right',
      pic: 'package',
      pic2: 'scale',
      cards: [
        ['Pick one parcel', 'pivot = a[high]'],
        ['Lighter ones go left', 'a[j] < pivot'],
        ['Heavier ones: right', 'the right part'],
        ['Pivot goes between', 'its final place'],
      ],
      say: 'One parcel is the pivot. Lighter go left, heavier right, pivot in between.',
      cap: [[6.2, 'Then do the same on each side']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Partition: grow the {small} zone',
      code: [
        'int a[6] = {60, 15, 70, 25, 40, 35};',
        'int pivot = a[5], i = -1, t;',
        'for (int j = 0; j < 5; j++)',
        '  if (a[j] < pivot) {',
        '    i++;',
        '    t = a[i]; a[i] = a[j]; a[j] = t;',
        '  }',
        'printf("small zone ends at %d", i);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: V0 }] },
        { at: 1.0, ln: 2, arr: [{ name: 'a', v: V0, hl: [5], ptr: { pivot: 5 } }], vars: iv('-1') },
        { at: 3.2, ln: 4, arr: [{ name: 'a', v: V0, hl: [5], ptr: { j: 0, pivot: 5 } }] },
        { at: 4.2, ln: 4, arr: [{ name: 'a', v: V0, hl: [1, 5], ptr: { j: 1, pivot: 5 } }] },
        { at: 5.2, ln: 5, arr: [{ name: 'a', v: V0, hl: [1, 5], ptr: { i: 0, j: 1, pivot: 5 } }], vars: iv('0') },
        { at: 6.4, ln: 6, arr: [{ name: 'a', v: V1, ok: [0], hl: [5], ptr: { i: 0, j: 1, pivot: 5 } }] },
        { at: 8.6, ln: 4, arr: [{ name: 'a', v: V1, ok: [0], hl: [5], ptr: { i: 0, j: 2, pivot: 5 } }] },
        { at: 9.5, ln: 5, arr: [{ name: 'a', v: V1, ok: [0], hl: [3, 5], ptr: { i: 1, j: 3, pivot: 5 } }], vars: iv('1') },
        { at: 10.1, ln: 6, arr: [{ name: 'a', v: V2, ok: [0, 1], hl: [5], ptr: { i: 1, j: 3, pivot: 5 } }] },
        { at: 10.9, ln: 4, arr: [{ name: 'a', v: V2, ok: [0, 1], hl: [5], ptr: { i: 1, j: 4, pivot: 5 } }] },
        { at: 11.8, ln: 8, out: 'small zone ends at 1' },
      ],
      say: 'pivot is 35. j walks along: 60 stays, 15 is smaller, so it swaps into the left zone. 70 stays, 25 swaps in, 40 stays.',
      cap: [[7.6, 'Smaller than pivot: swap in']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'The pivot {jumps} into place',
      code: ['int a[6] = {15, 25, 70, 60, 40, 35};', 'int i = 1, t;', 't = a[i + 1]; a[i + 1] = a[5]; a[5] = t;', 'printf("35 is now at %d", i + 1);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: V2, ok: [0, 1], hl: [5], ptr: { pivot: 5 } }] },
        { at: 1.0, ln: 2, arr: [{ name: 'a', v: V2, ok: [0, 1], hl: [2, 5], ptr: { i: 1, pivot: 5 } }] },
        { at: 3.6, ln: 3, arr: [{ name: 'a', v: V3, ok: [2], ptr: { i: 1 } }] },
        { at: 5.6, ln: 4, out: '35 is now at 2' },
      ],
      say: 'Swap the pivot into the box after the zone. 35 lands at index 2, its final place.',
      cap: [[6.6, 'Left < 35 < right']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Then sort {each side}',
      code: [
        'void quickSort(int a[], int l, int h) {',
        '  if (l < h) {',
        '    int p = partition(a, l, h);',
        '    quickSort(a, l, p - 1);',
        '    quickSort(a, p + 1, h);',
        '  }',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 3, arr: [{ name: 'a', v: V3, ok: [2], ptr: { p: 2 } }], stack: { title: 'calls', v: ['quickSort(0,5)'], hl: 0 } },
        { at: 2.4, ln: 4, arr: [{ name: 'a', v: V3, ok: [2], hl: [0, 1], ptr: { l: 0, h: 1 } }], stack: { title: 'calls', v: ['quickSort(0,5)', 'quickSort(0,1)'], hl: 1 } },
        { at: 4.2, arr: [{ name: 'a', v: V3, ok: [0, 1, 2] }], stack: { title: 'calls', v: ['quickSort(0,5)'], hl: 0 } },
        { at: 5.3, ln: 5, arr: [{ name: 'a', v: V3, ok: [0, 1, 2], hl: [3, 4, 5], ptr: { l: 3, h: 5 } }], stack: { title: 'calls', v: ['quickSort(0,5)', 'quickSort(3,5)'], hl: 1 } },
        { at: 6.8, arr: [{ name: 'a', v: VS, ok: [0, 1, 2, 3, 4, 5] }], stack: { title: 'calls', v: ['quickSort(0,5)'], hl: 0 } },
        { at: 7.8, ln: 7 },
      ],
      say: 'The pivot is done. quickSort calls itself on the left side, then the right side. No merging needed.',
      cap: [[8.4, 'Average O(n log n)']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`pivot = a[high]`', 'the last item'],
        ['`a[j] < pivot`', 'swap into the left zone'],
        ['`a[i + 1]`', 'where the pivot lands'],
        ['sorted input', 'worst case O(n²)'],
      ],
      say: 'Smaller ones left, pivot in between, average n log n.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'void quickSort(int a[], int l, int h) {',
        '  if (l < h) {',
        '    int p = partition(a, l, h);',
        '    quickSort(a, l, p);',
        '    quickSort(a, p + 1, h);',
        '  }',
        '}',
      ],
      bad: 4,
      options: ['    quickSort(a, l, p - 1);', '    quickSort(a, l, p + 1);'],
      answer: 0,
      why: 'The pivot is already in its final place, so leave it out. With p, when the pivot is the biggest, the same range repeats forever.',
      say: 'Bug hunt! On some arrays this recursion never ends. Find the wrong line.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int partition(int a[], int low, int high) {
    int pivot = a[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (a[j] < pivot) {
            i++;
            int t = a[i];
            a[i] = a[j];
            a[j] = t;
        }
    }
    int t = a[i + 1];
    a[i + 1] = a[high];
    a[high] = t;
    return i + 1;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}

int main() {
    int a[6] = {60, 15, 70, 25, 40, 35};
    quickSort(a, 0, 5);
    for (int i = 0; i < 6; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['void quickSort(int a[], int l, int h) {', '  if (l > h) {', '    int p = partition(a, l, h);', '    quickSort(a, l, p - 1);', '    quickSort(a, p + 1, h);', '  }', '}'],
      bad: 2,
      options: ['  if (l < h) {', '  if (l == h) {'],
      answer: 0,
      why: 'Sorting is needed only when the range has 2 or more items, that is l < h. With l > h nothing ever gets sorted.',
    },
    {
      code: ['int pivot = a[high], t;', 'int i = low;', 'for (int j = low; j < high; j++)', '  if (a[j] < pivot) {', '    i++;', '    t = a[i]; a[i] = a[j]; a[j] = t;', '  }'],
      bad: 2,
      options: ['int i = low - 1;', 'int i = high;'],
      answer: 0,
      why: 'The small zone starts empty, so i begins one box before low. Starting at low skips box low, and a big number there stays on the left.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[6] = {60, 15, 70, 25, 40, 35};',
      '    int pivot = a[5], i = -1, t;',
      '    for (int j = 0; j < 5; j++) {',
      '        if (a[j] < pivot) {',
      '            i++;',
      '            t = a[i];',
      '            a[i] = a[j];',
      '            a[j] = t;',
      '        }',
      '    }',
      '    t = a[i + 1];',
      '    a[i + 1] = a[5];',
      '    a[5] = t;',
      '    printf("pivot 35 is now at index %d\\n", i + 1);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['j', 'i'],
    task: 'Fill j, i and T/F at every check.',
  },
};
export default short;
