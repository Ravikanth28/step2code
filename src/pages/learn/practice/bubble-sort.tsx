import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Sorting (bubble sort)": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Only the FIRST pass of bubble sort. What does this print?',
    code: ['int a[5] = {5, 1, 4, 2, 8};', 'for (int j = 0; j < 4; j++) {', '    if (a[j] > a[j + 1]) {', '        int t = a[j];', '        a[j] = a[j + 1];', '        a[j + 1] = t;', '    }', '}', 'for (int i = 0; i < 5; i++)', '    printf("%d ", a[i]);'],
    check: { type: 'exact', answers: ['1 4 2 5 8'] },
    answer: <p><code>1 4 2 5 8</code>. 5 is swapped past 1, 4 and 2; then 5 &lt; 8, no swap. The biggest value (8) is at the end.</p>,
  },
  {
    kind: 'Explain',
    q: 'What is true about the array after each pass of bubble sort?',
    check: {
      type: 'points',
      points: [{ label: 'The largest remaining value has moved (bubbled) to its place at the end', any: [/(largest|biggest|maximum|max|highest|heaviest)[\s\S]{0,60}(end|last|right|place|bubble|correct)/i, /(end|last)[\s\S]{0,40}(largest|biggest|max)/i] }],
    },
    answer: <p>After each pass, the <b>largest</b> value still unsorted has <b>bubbled to the end</b>, into its final place. So each pass can check one box fewer.</p>,
  },
  {
    kind: 'Write a line',
    q: 'For n values, how many passes does bubble sort need at most? (Write it using n.)',
    check: { type: 'exact', answers: ['n-1', 'n - 1', 'n-1 passes', 'n - 1 passes'] },
    answer: <p><b>n − 1</b>. After n − 1 values are in place, the last one is in place too.</p>,
  },
  {
    kind: 'Explain',
    q: 'How do you change bubble sort to sort from biggest to smallest?',
    check: {
      type: 'points',
      points: [{ label: 'Change the comparison from > to <', any: [/<|less than|smaller|change (the )?(>|comparison|sign|condition)/i] }],
    },
    answer: <p>Flip the comparison: swap when <code>a[j] &lt; a[j + 1]</code> instead of &gt;. Now the smallest values bubble to the end.</p>,
  },
  {
    kind: 'Explain',
    q: 'How can bubble sort stop early when the array becomes sorted before n − 1 passes?',
    check: {
      type: 'points',
      points: [{ label: 'If a whole pass makes no swap, the array is sorted: stop (use a swapped flag)', any: [/no swap|not swapped|zero swaps|0 swaps|flag|swapped\s*=|nothing (was )?swapped|without (any )?swap/i] }],
    },
    answer: <p>Use a <b>swapped</b> flag: set it to 0 before a pass and to 1 on every swap. If a pass ends with <b>no swaps</b>, the array is already sorted, so break.</p>,
  },
];

const READ = ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    // sort here', '', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'];
const SORT_UP = ['    for (int i = 0; i < n - 1; i++) {', '        for (int j = 0; j < n - 1 - i; j++) {', '            if (a[j] > a[j + 1]) {', '                int t = a[j];', '                a[j] = a[j + 1];', '                a[j + 1] = t;', '            }', '        }', '    }'];

const programs: TopicProgram[] = [
  {
    id: 'bs-sort-ascending',
    level: 'Medium',
    title: 'Sort smallest first',
    task: (
      <p>
        Read n numbers and sort them from smallest to biggest with bubble sort. Reading and printing are done for you.
      </p>
    ),
    starter: READ,
    tests: [
      { input: '5 5 1 4 2 8', expect: '1 2 4 5 8 \n' },
      { input: '3 3 2 1', expect: '1 2 3 \n' },
      { input: '6 4 -1 4 0 9 -7', expect: '-7 -1 0 4 4 9 \n', hidden: true },
      { input: '1 42', expect: '42 \n', hidden: true },
    ],
    hints: ['Outer loop: i from 0 to n - 2 (the passes).', 'Inner loop: j from 0 to n - 2 - i; swap when a[j] > a[j + 1].'],
    solution: [...READ.slice(0, 9), ...SORT_UP, ...READ.slice(11)],
  },
  {
    id: 'bs-top-three',
    level: 'Medium',
    title: 'Rank the toppers',
    task: (
      <p>
        Read n marks (n is 3 or more). Sort them from biggest to smallest and print the top three: <code>Top 3: 95 88 76</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '5 76 95 40 88 61', expect: 'Top 3: 95 88 76\n' },
      { input: '3 10 30 20', expect: 'Top 3: 30 20 10\n' },
      { input: '4 50 90 90 70', expect: 'Top 3: 90 90 70\n', hidden: true },
    ],
    hints: ['Bubble sort with < instead of > sorts biggest first.', 'Then print a[0], a[1], a[2].'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    for (int i = 0; i < n - 1; i++) {', '        for (int j = 0; j < n - 1 - i; j++) {', '            if (a[j] < a[j + 1]) {', '                int t = a[j];', '                a[j] = a[j + 1];', '                a[j + 1] = t;', '            }', '        }', '    }', '    printf("Top 3: %d %d %d\\n", a[0], a[1], a[2]);', '    return 0;', '}'],
  },
  {
    id: 'bs-count-swaps',
    level: 'Hard',
    title: 'Count the swaps',
    task: (
      <p>
        Read n numbers. Sort them smallest first with bubble sort, and count every swap. Print the sorted numbers on one line, then a line like <code>Swaps: 4</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], swaps = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '5 5 1 4 2 8', expect: '1 2 4 5 8 \nSwaps: 4\n' },
      { input: '3 1 2 3', expect: '1 2 3 \nSwaps: 0\n' },
      { input: '4 4 3 2 1', expect: '1 2 3 4 \nSwaps: 6\n', hidden: true },
    ],
    hints: ['Add swaps++; inside the if, next to the swap.', 'Print the array, then printf("Swaps: %d\\n", swaps);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], swaps = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    for (int i = 0; i < n - 1; i++) {', '        for (int j = 0; j < n - 1 - i; j++) {', '            if (a[j] > a[j + 1]) {', '                int t = a[j];', '                a[j] = a[j + 1];', '                a[j + 1] = t;', '                swaps++;', '            }', '        }', '    }', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\nSwaps: %d\\n", swaps);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'sorting', selfCheck, programs };
