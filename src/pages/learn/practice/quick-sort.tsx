import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Quick sort": written self-check questions and programs.
const PARTITION = ['int partition(int a[], int lo, int hi) {', '    int p = a[hi], i = lo - 1;', '    for (int j = lo; j < hi; j++) {', '        if (a[j] < p) {', '            i++;', '            int t = a[i];', '            a[i] = a[j];', '            a[j] = t;', '        }', '    }', '    int t = a[i + 1];', '    a[i + 1] = a[hi];', '    a[hi] = t;', '    return i + 1;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'One partition with the last value (3) as pivot. What does this print?',
    code: ['#include <stdio.h>', '', ...PARTITION, '', 'int main() {', '    int a[6] = {5, 2, 9, 1, 7, 3};', '    int p = partition(a, 0, 5);', '    for (int i = 0; i < 6; i++)', '        printf("%d ", a[i]);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['2 1 3 5 7 9'] },
    answer: <p><code>2 1 3 5 7 9</code>. 2 and 1 (smaller than 3) move to the front, then the pivot 3 is swapped in right after them.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same partition. What index does it return?',
    code: ['#include <stdio.h>', '', ...PARTITION, '', 'int main() {', '    int a[6] = {5, 2, 9, 1, 7, 3};', '    printf("%d", partition(a, 0, 5));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['2'] },
    answer: <p><code>2</code>. The pivot 3 ends up at index 2: its final sorted place.</p>,
  },
  {
    kind: 'Explain',
    q: 'After one partition, what is true about the pivot and the two sides?',
    check: {
      type: 'points',
      points: [
        { label: 'The pivot is in its final sorted place', any: [/final|correct|right (place|position)|its place|sorted (place|position)|never moves/i] },
        { label: 'Smaller values are on its left, bigger (or equal) on its right', any: [/(smaller|less)[\s\S]{0,40}left|left[\s\S]{0,40}(smaller|less)|(bigger|greater|larger)[\s\S]{0,40}right/i] },
      ],
    },
    answer: <p>The pivot is in its <b>final place</b>. Everything <b>smaller is on its left</b> and everything bigger or equal is on its right, so the two sides can be sorted separately.</p>,
  },
  {
    kind: 'Explain',
    q: 'With the last value as pivot, when does quick sort hit its worst case, and what is it?',
    check: {
      type: 'points',
      points: [
        { label: 'When the array is already sorted (or reverse sorted): every split is 0 and n − 1', any: [/sorted|in order|reverse|already/i] },
        { label: 'O(n²)', any: [/n\^?2|n²|n\s*\*\s*n|square|quadratic/i] },
      ],
    },
    answer: <p>When the array is <b>already sorted</b> (or reverse sorted): the pivot is always the biggest, so one side is empty and the other has n − 1 values. That is <b>O(n²)</b>.</p>,
  },
  {
    kind: 'Write a line',
    q: 'What is the average time complexity of quick sort?',
    check: { type: 'exact', answers: ['O(n log n)', 'O(nlogn)', 'n log n', 'nlogn', 'O(n logn)'] },
    answer: <p><b>O(n log n)</b>, when pivots split the array into fairly even parts.</p>,
  },
];

const MAIN = ['int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }'];

const programs: TopicProgram[] = [
  {
    id: 'qs-partition',
    level: 'Medium',
    title: 'One partition',
    task: (
      <p>
        Finish <code>partition</code> (pivot = last value; move smaller values to the front; put the pivot after them; return its index). main prints the array and <code>Pivot at 2</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int partition(int a[], int lo, int hi) {', '    int p = a[hi], i = lo - 1;', '', '    return 0;', '}', '', ...MAIN, '    int k = partition(a, 0, n - 1);', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\nPivot at %d\\n", k);', '    return 0;', '}'],
    tests: [
      { input: '6 5 2 9 1 7 3', expect: '2 1 3 5 7 9 \nPivot at 2\n' },
      { input: '3 1 2 3', expect: '1 2 3 \nPivot at 2\n' },
      { input: '4 8 7 6 1', expect: '1 7 6 8 \nPivot at 0\n', hidden: true },
    ],
    hints: ['for j from lo to hi - 1: if (a[j] < p) { i++; swap a[i] and a[j]; }', 'Then swap a[i + 1] with a[hi] and return i + 1.'],
    solution: ['#include <stdio.h>', '', ...PARTITION, '', ...MAIN, '    int k = partition(a, 0, n - 1);', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\nPivot at %d\\n", k);', '    return 0;', '}'],
  },
  {
    id: 'qs-quick-sort',
    level: 'Hard',
    title: 'Quick sort',
    task: (
      <p>
        <code>partition</code> is written. Write the recursive <code>quickSort(a, lo, hi)</code>: if lo &lt; hi, partition, then sort the left side and the right side. Print the sorted array.
      </p>
    ),
    starter: ['#include <stdio.h>', '', ...PARTITION, '', '// write quickSort(a, lo, hi) here', '', ...MAIN, '', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
    tests: [
      { input: '8 5 2 9 1 7 3 8 4', expect: '1 2 3 4 5 7 8 9 \n' },
      { input: '2 2 1', expect: '1 2 \n' },
      { input: '6 3 3 -1 0 3 -1', expect: '-1 -1 0 3 3 3 \n', hidden: true },
    ],
    hints: ['void quickSort(int a[], int lo, int hi) { if (lo < hi) { int p = partition(a, lo, hi); … } }', 'quickSort(a, lo, p - 1); quickSort(a, p + 1, hi);  and call quickSort(a, 0, n - 1) in main.'],
    solution: ['#include <stdio.h>', '', ...PARTITION, '', 'void quickSort(int a[], int lo, int hi) {', '    if (lo < hi) {', '        int p = partition(a, lo, hi);', '        quickSort(a, lo, p - 1);', '        quickSort(a, p + 1, hi);', '    }', '}', '', ...MAIN, '    quickSort(a, 0, n - 1);', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'quick sort', selfCheck, programs };
