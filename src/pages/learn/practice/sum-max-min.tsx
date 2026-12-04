import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Sum, max and min": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a[3] = {4, 8, 6};', 'int sum = 0;', 'for (int i = 0; i < 3; i++)', '    sum += a[i];', 'printf("%d %.2f", sum, sum / 3.0);'],
    check: { type: 'exact', answers: ['18 6.00'] },
    answer: <p><code>18 6.00</code>. Dividing by 3.0 (not 3) keeps the decimals.</p>,
  },
  {
    kind: 'Trace',
    q: 'Topper and position. What does this print?',
    code: ['int a[5] = {12, 45, 7, 45, 30};', 'int max = a[0], pos = 0;', 'for (int i = 1; i < 5; i++) {', '    if (a[i] > max) {', '        max = a[i];', '        pos = i;', '    }', '}', 'printf("%d %d", max, pos);'],
    check: { type: 'exact', answers: ['45 1'] },
    answer: <p><code>45 1</code>. The second 45 is not <b>bigger</b> than 45, so the first position (index 1) is kept.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This should find the lowest mark of a class, but it always prints 0. Why?',
    code: ['int min = 0;', 'for (int i = 0; i < n; i++)', '    if (a[i] < min)', '        min = a[i];'],
    check: {
      type: 'points',
      points: [{ label: 'min must start with a[0]: 0 is smaller than every mark, so it never changes', any: [/a\[0\]|first (value|element|mark|number|box)|0 is (smaller|less|lower)|never (changes|updated)|no mark is (less|smaller)/i] }],
    },
    answer: <p>min starts at 0, and no mark is smaller than 0, so it never changes. Start with the <b>first value</b>: <code>int min = a[0];</code></p>,
  },
  {
    kind: 'Trace',
    q: 'How many values are above the average? What does this print?',
    code: ['int a[4] = {2, 4, 6, 8};', 'int sum = 0, c = 0;', 'for (int i = 0; i < 4; i++)', '    sum += a[i];', 'float avg = sum / 4.0;', 'for (int i = 0; i < 4; i++)', '    if (a[i] > avg)', '        c++;', 'printf("%d", c);'],
    check: { type: 'exact', answers: ['2'] },
    answer: <p><code>2</code>. The average is 5.0; only 6 and 8 are above it. This needs two loops: one for the average, one to compare.</p>,
  },
  {
    kind: 'Write a program',
    q: 'Write a full program: read n, then n numbers into an array, and print the smallest one.',
    check: {
      type: 'code',
      numbers: true,
      tests: [
        { input: '5 7 3 9 1 4', expect: '1' },
        { input: '3 -2 -8 5', expect: '-8' },
        { input: '1 42', expect: '42' },
      ],
    },
    answer: <p>Start min with a[0] and compare the rest:</p>,
    answerCode: ['#include <stdio.h>', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++)', '        scanf("%d", &a[i]);', '    int min = a[0];', '    for (int i = 1; i < n; i++)', '        if (a[i] < min)', '            min = a[i];', '    printf("Smallest = %d\\n", min);', '    return 0;', '}'],
  },
];

const READ = ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    // your code here', '', '    return 0;', '}'];

const programs: TopicProgram[] = [
  {
    id: 'smm-total-average',
    level: 'Easy',
    title: 'Total and average',
    task: (
      <p>
        The array is read for you. Print <code>Total = 18, Average = 6.00</code> (average with 2 decimals).
      </p>
    ),
    starter: READ,
    tests: [
      { input: '3 4 8 6', expect: 'Total = 18, Average = 6.00\n' },
      { input: '4 1 2 3 5', expect: 'Total = 11, Average = 2.75\n' },
      { input: '1 7', expect: 'Total = 7, Average = 7.00\n', hidden: true },
    ],
    hints: ['Add every box into sum.', 'Average: (float)sum / n, or sum / (float)n.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int sum = 0;', '    for (int i = 0; i < n; i++) {', '        sum += a[i];', '    }', '    printf("Total = %d, Average = %.2f\\n", sum, (float)sum / n);', '    return 0;', '}'],
  },
  {
    id: 'smm-topper-lowest',
    level: 'Medium',
    title: 'Topper and lowest, with position',
    task: (
      <p>
        The marks are read for you. Print the highest and lowest with the student number (1 to n; if two are equal, the first one wins): <code>Highest: 91 (student 4)</code> and <code>Lowest: 30 (student 5)</code>.
      </p>
    ),
    starter: READ,
    tests: [
      { input: '5 45 82 67 91 30', expect: 'Highest: 91 (student 4)\nLowest: 30 (student 5)\n' },
      { input: '3 50 50 50', expect: 'Highest: 50 (student 1)\nLowest: 50 (student 1)\n' },
      { input: '4 10 99 5 99', expect: 'Highest: 99 (student 2)\nLowest: 5 (student 3)\n', hidden: true },
    ],
    hints: ['Keep max, maxPos, min and minPos, all starting from box 0.', 'Use > and < (not >=), so the first one stays on a tie.', 'Student number = index + 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int max = a[0], maxPos = 0, min = a[0], minPos = 0;', '    for (int i = 1; i < n; i++) {', '        if (a[i] > max) {', '            max = a[i];', '            maxPos = i;', '        }', '        if (a[i] < min) {', '            min = a[i];', '            minPos = i;', '        }', '    }', '    printf("Highest: %d (student %d)\\n", max, maxPos + 1);', '    printf("Lowest: %d (student %d)\\n", min, minPos + 1);', '    return 0;', '}'],
  },
  {
    id: 'smm-above-average',
    level: 'Medium',
    title: 'How many are above average?',
    task: (
      <p>
        The marks are read for you. Print the average with 2 decimals and how many marks are above it: <code>Average: 5.00</code> then <code>Above: 2</code>.
      </p>
    ),
    starter: READ,
    tests: [
      { input: '4 2 4 6 8', expect: 'Average: 5.00\nAbove: 2\n' },
      { input: '3 10 10 10', expect: 'Average: 10.00\nAbove: 0\n' },
      { input: '5 1 1 1 1 6', expect: 'Average: 2.00\nAbove: 1\n', hidden: true },
    ],
    hints: ['First loop: the sum. Then float avg = (float)sum / n;', 'Second loop: count a[i] > avg.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int sum = 0, above = 0;', '    for (int i = 0; i < n; i++) {', '        sum += a[i];', '    }', '    float avg = (float)sum / n;', '    for (int i = 0; i < n; i++) {', '        if (a[i] > avg) {', '            above++;', '        }', '    }', '    printf("Average: %.2f\\n", avg);', '    printf("Above: %d\\n", above);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'sum, max and min', selfCheck, programs };
