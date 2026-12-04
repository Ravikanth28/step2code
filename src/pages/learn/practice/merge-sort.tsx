import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Merge sort": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Merging two sorted arrays. What does this print?',
    code: ['int a[3] = {1, 4, 7};', 'int b[3] = {2, 3, 9};', 'int i = 0, j = 0;', 'while (i < 3 && j < 3) {', '    if (a[i] <= b[j]) {', '        printf("%d ", a[i]);', '        i++;', '    } else {', '        printf("%d ", b[j]);', '        j++;', '    }', '}', 'while (i < 3) {', '    printf("%d ", a[i]);', '    i++;', '}', 'while (j < 3) {', '    printf("%d ", b[j]);', '    j++;', '}'],
    check: { type: 'exact', answers: ['1 2 3 4 7 9'] },
    answer: <p><code>1 2 3 4 7 9</code>. Each step takes the smaller of the two front values; the leftover 9 is copied at the end.</p>,
  },
  {
    kind: 'Explain',
    q: 'What are the three steps of merge sort?',
    check: {
      type: 'points',
      points: [
        { label: 'Split the array into two halves', any: [/split|divide|half|halves|break/i] },
        { label: 'Sort each half (recursively)', any: [/sort (each|both|the two)|recurs|each half|both halves/i] },
        { label: 'Merge the two sorted halves', any: [/merge|combine|join/i] },
      ],
    },
    answer: <p><b>Split</b> the array into two halves, <b>sort each half</b> (by calling merge sort again), then <b>merge</b> the two sorted halves into one.</p>,
  },
  {
    kind: 'Write a line',
    q: 'An array of 8 values is split in half again and again until each piece has 1 value. How many levels of splitting is that?',
    check: { type: 'exact', answers: ['3', '3 levels'] },
    answer: <p><b>3</b>: 8 → 4 → 2 → 1. That is log₂ 8.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why is merge sort O(n log n)?',
    check: {
      type: 'points',
      points: [
        { label: 'There are about log n levels of splitting', any: [/log|level|halv|depth/i] },
        { label: 'Each level merges all n values once', any: [/\bn\b[\s\S]{0,40}(each|every|per) level|(each|every|per) level[\s\S]{0,40}\bn\b|all (n|the) (values|elements)|n work|n steps|linear/i] },
      ],
    },
    answer: <p>Halving gives about <b>log n levels</b>, and merging <b>each level</b> touches all <b>n</b> values once. n work × log n levels = O(n log n).</p>,
  },
  {
    kind: 'Explain',
    q: 'What is the main cost of merge sort compared with bubble or insertion sort?',
    check: {
      type: 'points',
      points: [{ label: 'It needs extra memory: a temporary array for merging', any: [/memory|space|extra|temp|another array|second array|auxiliary/i] }],
    },
    answer: <p>It needs <b>extra memory</b>: a temporary array the size of the part being merged. The simple sorts work in place.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ms-merge-two',
    level: 'Medium',
    title: 'Merge two sorted lists',
    task: (
      <p>
        Read n and n sorted numbers, then m and m sorted numbers. Print one merged sorted list (without sorting again: merge them).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, m, a[50], b[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &m);', '    for (int i = 0; i < m; i++) {', '        scanf("%d", &b[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '3 1 4 7  3 2 3 9', expect: '1 2 3 4 7 9 \n' },
      { input: '2 5 6  1 1', expect: '1 5 6 \n' },
      { input: '1 3  4 1 2 3 4', expect: '1 2 3 3 4 \n', hidden: true },
    ],
    hints: ['i walks a, j walks b; print the smaller front value and move that index.', 'When one list runs out, print the rest of the other.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, m, a[50], b[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &m);', '    for (int i = 0; i < m; i++) {', '        scanf("%d", &b[i]);', '    }', '    int i = 0, j = 0;', '    while (i < n && j < m) {', '        if (a[i] <= b[j]) {', '            printf("%d ", a[i]);', '            i++;', '        } else {', '            printf("%d ", b[j]);', '            j++;', '        }', '    }', '    while (i < n) {', '        printf("%d ", a[i]);', '        i++;', '    }', '    while (j < m) {', '        printf("%d ", b[j]);', '        j++;', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'ms-merge-sort',
    level: 'Hard',
    title: 'Merge sort',
    task: (
      <p>
        Finish <code>merge(a, lo, mid, hi)</code>, which merges the sorted parts a[lo..mid] and a[mid+1..hi]. The recursive <code>mergeSort</code> and main are written.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'void merge(int a[], int lo, int mid, int hi) {', '    int t[100];', '    // merge a[lo..mid] and a[mid+1..hi] into t, then copy t back', '}', '', 'void mergeSort(int a[], int lo, int hi) {', '    if (lo >= hi) {', '        return;', '    }', '    int mid = (lo + hi) / 2;', '    mergeSort(a, lo, mid);', '    mergeSort(a, mid + 1, hi);', '    merge(a, lo, mid, hi);', '}', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    mergeSort(a, 0, n - 1);', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
    tests: [
      { input: '6 38 27 43 3 9 82', expect: '3 9 27 38 43 82 \n' },
      { input: '3 3 2 1', expect: '1 2 3 \n' },
      { input: '7 5 -1 5 0 2 -1 8', expect: '-1 -1 0 2 5 5 8 \n', hidden: true },
    ],
    hints: ['i = lo, j = mid + 1, k = 0. While both parts have values, copy the smaller into t[k].', 'Copy what is left of either part, then: for x from 0 to k - 1, a[lo + x] = t[x];'],
    solution: ['#include <stdio.h>', '', 'void merge(int a[], int lo, int mid, int hi) {', '    int t[100];', '    int i = lo, j = mid + 1, k = 0;', '    while (i <= mid && j <= hi) {', '        if (a[i] <= a[j]) {', '            t[k] = a[i];', '            i++;', '        } else {', '            t[k] = a[j];', '            j++;', '        }', '        k++;', '    }', '    while (i <= mid) {', '        t[k] = a[i];', '        i++;', '        k++;', '    }', '    while (j <= hi) {', '        t[k] = a[j];', '        j++;', '        k++;', '    }', '    for (int x = 0; x < k; x++) {', '        a[lo + x] = t[x];', '    }', '}', '', 'void mergeSort(int a[], int lo, int hi) {', '    if (lo >= hi) {', '        return;', '    }', '    int mid = (lo + hi) / 2;', '    mergeSort(a, lo, mid);', '    mergeSort(a, mid + 1, hi);', '    merge(a, lo, mid, hi);', '}', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    mergeSort(a, 0, n - 1);', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'merge sort', selfCheck, programs };
