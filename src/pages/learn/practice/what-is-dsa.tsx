import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "What is DSA?": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'What is the difference between a data structure and an algorithm?',
    check: {
      type: 'points',
      points: [
        { label: 'A data structure is a way to store / organise data', any: [/(data structure|structure)[\s\S]{0,60}(store|organi[sz]e|arrange|hold|keep)/i, /(store|organi[sz]e|arrange|hold)[\s\S]{0,40}data/i] },
        { label: 'An algorithm is the steps to solve a problem', any: [/algorithm[\s\S]{0,60}(step|procedure|method|recipe|instructions|solve|process)/i, /(steps|procedure|recipe)[\s\S]{0,40}solve/i] },
      ],
    },
    answer: <p>A <b>data structure</b> is a way to <b>store and organise</b> data (an array, a stack, a queue). An <b>algorithm</b> is the list of <b>steps</b> that solves a problem with that data (linear search, sorting).</p>,
  },
  {
    kind: 'Trace',
    q: 'Linear search with a step counter. What does this print?',
    code: ['int a[4] = {4, 9, 7, 1};', 'int key = 7, steps = 0, at = -1;', 'for (int i = 0; i < 4; i++) {', '    steps++;', '    if (a[i] == key) {', '        at = i;', '        break;', '    }', '}', 'printf("%d %d", at, steps);'],
    check: { type: 'exact', answers: ['2 3'] },
    answer: <p><code>2 3</code>. 7 is found at index 2 after checking 3 boxes.</p>,
  },
  {
    kind: 'Write a line',
    q: 'Linear search on 1000 values. In the worst case, how many comparisons does it make?',
    check: { type: 'exact', answers: ['1000', '1000 comparisons', 'n'] },
    answer: <p><b>1000</b>: when the key is in the last box, or not there at all, every box is checked.</p>,
  },
  {
    kind: 'Explain',
    q: 'An editor keeps your changes so that Undo removes the most recent one first. Which data structure fits, and why?',
    check: {
      type: 'points',
      points: [{ label: 'A stack: last in, first out (the newest change comes off first)', any: [/stack|lifo|last in/i] }],
    },
    answer: <p>A <b>stack</b>: last in, first out. The newest change sits on top, so Undo takes it off first.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int find(int a[], int n, int key) {', '    for (int i = 0; i < n; i++)', '        if (a[i] == key)', '            return i;', '    return -1;', '}', '', 'int main() {', '    int a[4] = {4, 9, 7, 1};', '    printf("%d %d", find(a, 4, 9), find(a, 4, 5));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 -1'] },
    answer: <p><code>1 -1</code>. 9 is at index 1; 5 is not there, so the function returns −1.</p>,
  },
];

const READ = ['    int n, a[100], key;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &key);'];

const programs: TopicProgram[] = [
  {
    id: 'dsa-linear-search',
    level: 'Easy',
    title: 'Linear search',
    task: (
      <p>
        Read n numbers and a key. Print <code>Found at 3</code> (position from 1, first match) or <code>Not found</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', '    return 0;', '}'],
    tests: [
      { input: '4 4 9 7 1 7', expect: 'Found at 3\n' },
      { input: '3 1 2 3 8', expect: 'Not found\n' },
      { input: '3 5 5 5 5', expect: 'Found at 1\n', hidden: true },
    ],
    hints: ['Check each box; stop (break) at the first match.', 'Keep at = -1 until something is found.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int at = -1;', '    for (int i = 0; i < n; i++) {', '        if (a[i] == key) {', '            at = i;', '            break;', '        }', '    }', '    if (at == -1) {', '        printf("Not found\\n");', '    } else {', '        printf("Found at %d\\n", at + 1);', '    }', '    return 0;', '}'],
  },
  {
    id: 'dsa-count-checks',
    level: 'Medium',
    title: 'Count the comparisons',
    task: (
      <p>
        Linear search again, but count every comparison. Print <code>Found after 3 checks</code> or <code>Not found after 4 checks</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int checks = 0, found = 0;', '', '    return 0;', '}'],
    tests: [
      { input: '4 4 9 7 1 7', expect: 'Found after 3 checks\n' },
      { input: '4 4 9 7 1 8', expect: 'Not found after 4 checks\n' },
      { input: '2 6 3 6', expect: 'Found after 1 checks\n', hidden: true },
    ],
    hints: ['checks++ before every comparison.', 'Break as soon as it is found.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int checks = 0, found = 0;', '    for (int i = 0; i < n; i++) {', '        checks++;', '        if (a[i] == key) {', '            found = 1;', '            break;', '        }', '    }', '    if (found) {', '        printf("Found after %d checks\\n", checks);', '    } else {', '        printf("Not found after %d checks\\n", checks);', '    }', '    return 0;', '}'],
  },
  {
    id: 'dsa-all-positions',
    level: 'Medium',
    title: 'Every position of the key',
    task: (
      <p>
        Read n numbers and a key. Print every position (from 1) where the key appears, on one line, then <code>Count: 2</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int count = 0;', '', '    return 0;', '}'],
    tests: [
      { input: '5 3 8 3 1 3 3', expect: '1 3 5 \nCount: 3\n' },
      { input: '3 1 2 3 9', expect: '\nCount: 0\n' },
      { input: '2 7 7 7', expect: '1 2 \nCount: 2\n', hidden: true },
    ],
    hints: ['No break this time: check every box.', 'Print i + 1 and count++ on every match.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int count = 0;', '    for (int i = 0; i < n; i++) {', '        if (a[i] == key) {', '            printf("%d ", i + 1);', '            count++;', '        }', '    }', '    printf("\\nCount: %d\\n", count);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'DSA basics', selfCheck, programs };
