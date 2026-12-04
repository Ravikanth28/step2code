import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Selection sort": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Only the FIRST pass of selection sort. What does this print?',
    code: ['int a[5] = {29, 10, 14, 37, 13};', 'int min = 0;', 'for (int j = 1; j < 5; j++)', '    if (a[j] < a[min])', '        min = j;', 'int t = a[0];', 'a[0] = a[min];', 'a[min] = t;', 'for (int i = 0; i < 5; i++)', '    printf("%d ", a[i]);'],
    check: { type: 'exact', answers: ['10 29 14 37 13'] },
    answer: <p><code>10 29 14 37 13</code>. The smallest (10, at index 1) swaps with the first box. Only those two move.</p>,
  },
  {
    kind: 'Explain',
    q: 'What does each pass of selection sort do?',
    check: {
      type: 'points',
      points: [
        { label: 'Find the smallest value in the unsorted part', any: [/(smallest|minimum|min|least|lowest)/i] },
        { label: 'Swap it to the front of the unsorted part', any: [/swap|front|start|beginning|first (place|position|box)|its place|put/i] },
      ],
    },
    answer: <p>It finds the <b>smallest</b> value in the unsorted part and <b>swaps</b> it to the front of that part. After pass k, the first k boxes are sorted.</p>,
  },
  {
    kind: 'Write a line',
    q: 'For n values, how many swaps does selection sort make at most? (Use n.)',
    check: { type: 'exact', answers: ['n-1', 'n - 1', 'n-1 swaps', 'n - 1 swaps'] },
    answer: <p><b>n − 1</b>: at most one swap per pass. That is why selection sort is good when swaps are expensive.</p>,
  },
  {
    kind: 'Trace',
    q: 'Counting comparisons. What does this print?',
    code: ['int n = 5, comps = 0;', 'for (int i = 0; i < n - 1; i++)', '    for (int j = i + 1; j < n; j++)', '        comps++;', 'printf("%d", comps);'],
    check: { type: 'exact', answers: ['10'] },
    answer: <p><code>10</code>: 4 + 3 + 2 + 1. In general n(n − 1)/2, so selection sort is O(n²).</p>,
  },
  {
    kind: 'Write a line',
    q: 'What is the time complexity of selection sort, even for an already sorted array?',
    check: { type: 'exact', answers: ['O(n^2)', 'O(n²)', 'O(n*n)', 'O(n2)', 'n^2', 'n²'] },
    answer: <p><b>O(n²)</b>. It always compares every pair to find each minimum, sorted input or not.</p>,
  },
];

const READ = ['    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }'];
const PRINT = ['    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");'];

const programs: TopicProgram[] = [
  {
    id: 'ss-sort',
    level: 'Medium',
    title: 'Selection sort',
    task: (
      <p>
        Read n numbers and sort them smallest first with selection sort. Printing is done for you.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', '    // selection sort here', '', ...PRINT, '    return 0;', '}'],
    tests: [
      { input: '5 29 10 14 37 13', expect: '10 13 14 29 37 \n' },
      { input: '3 3 2 1', expect: '1 2 3 \n' },
      { input: '6 4 -2 4 0 9 -8', expect: '-8 -2 0 4 4 9 \n', hidden: true },
    ],
    hints: ['For each i: min = i; look at j = i + 1 … n - 1 for something smaller.', 'Then swap a[i] and a[min].'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    for (int i = 0; i < n - 1; i++) {', '        int min = i;', '        for (int j = i + 1; j < n; j++) {', '            if (a[j] < a[min]) {', '                min = j;', '            }', '        }', '        int t = a[i];', '        a[i] = a[min];', '        a[min] = t;', '    }', ...PRINT, '    return 0;', '}'],
  },
  {
    id: 'ss-descending',
    level: 'Medium',
    title: 'Biggest first',
    task: (
      <p>
        Change selection sort to sort from biggest to smallest: pick the <b>largest</b> each pass.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', ...PRINT, '    return 0;', '}'],
    tests: [
      { input: '5 29 10 14 37 13', expect: '37 29 14 13 10 \n' },
      { input: '2 1 2', expect: '2 1 \n' },
      { input: '4 -1 -5 0 -3', expect: '0 -1 -3 -5 \n', hidden: true },
    ],
    hints: ['Track max instead of min: if (a[j] > a[max]) max = j;'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    for (int i = 0; i < n - 1; i++) {', '        int max = i;', '        for (int j = i + 1; j < n; j++) {', '            if (a[j] > a[max]) {', '                max = j;', '            }', '        }', '        int t = a[i];', '        a[i] = a[max];', '        a[max] = t;', '    }', ...PRINT, '    return 0;', '}'],
  },
  {
    id: 'ss-count-swaps',
    level: 'Hard',
    title: 'Only the swaps that matter',
    task: (
      <p>
        Selection sort smallest first, but swap only when the minimum is not already in place (min != i). Print the sorted array, then <code>Swaps: 2</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int swaps = 0;', '', '    return 0;', '}'],
    tests: [
      { input: '5 29 10 14 37 13', expect: '10 13 14 29 37 \nSwaps: 3\n' },
      { input: '4 1 2 3 4', expect: '1 2 3 4 \nSwaps: 0\n' },
      { input: '3 3 1 2', expect: '1 2 3 \nSwaps: 2\n', hidden: true },
    ],
    hints: ['if (min != i) { swap; swaps++; }', 'Print the array, then printf("Swaps: %d\\n", swaps);'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int swaps = 0;', '    for (int i = 0; i < n - 1; i++) {', '        int min = i;', '        for (int j = i + 1; j < n; j++) {', '            if (a[j] < a[min]) {', '                min = j;', '            }', '        }', '        if (min != i) {', '            int t = a[i];', '            a[i] = a[min];', '            a[min] = t;', '            swaps++;', '        }', '    }', ...PRINT, '    printf("Swaps: %d\\n", swaps);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'selection sort', selfCheck, programs };
