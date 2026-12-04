import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Loops with conditions": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int count = 0;', 'for (int i = 1; i <= 10; i++) {', '    if (i % 2 == 0) {', '        count++;', '    }', '}', 'printf("%d", count);'],
    check: { type: 'exact', answers: ['5'] },
    answer: <p><code>5</code>. The even numbers 2, 4, 6, 8, 10 each add 1 to count.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int even = 0, odd = 0;', 'for (int i = 1; i <= 6; i++) {', '    if (i % 2 == 0)', '        even += i;', '    else', '        odd += i;', '}', 'printf("%d %d", even, odd);'],
    check: { type: 'exact', answers: ['12 9'] },
    answer: <p><code>12 9</code>. Even: 2 + 4 + 6 = 12. Odd: 1 + 3 + 5 = 9.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int x, max;', 'scanf("%d", &max);', 'for (int i = 2; i <= 5; i++) {', '    scanf("%d", &x);', '    if (x > max)', '        max = x;', '}', 'printf("%d", max);'],
    input: '45 82 67 91 30',
    check: { type: 'exact', answers: ['91'] },
    answer: <p><code>91</code>. max starts as 45, then becomes 82, then 91. 67 and 30 are smaller, so they change nothing.</p>,
  },
  {
    kind: 'Explain',
    q: 'To find the highest mark, why is it better to start max with the first number read, instead of max = 0?',
    check: {
      type: 'points',
      points: [{ label: 'If all numbers are negative (below 0), max = 0 gives a wrong answer', any: [/negative|minus|below 0|less than 0|below zero|less than zero|smaller than 0/i] }],
    },
    answer: <p>If every number is <b>negative</b> (like temperatures -5, -2, -9), max = 0 is bigger than all of them and is never replaced, so the answer 0 is wrong. Starting with the first number always works.</p>,
  },
  {
    kind: 'Write a program',
    q: 'Write a full program: read n, then n marks. Print how many marks are 35 or more.',
    check: {
      type: 'code',
      numbers: true,
      tests: [
        { input: '5 40 20 35 90 10', expect: '3' },
        { input: '3 10 20 30', expect: '0' },
        { input: '2 35 100', expect: '2' },
      ],
    },
    answer: <p>A counter inside the loop, increased only when the if is true:</p>,
    answerCode: ['#include <stdio.h>', 'int main() {', '    int n, m, pass = 0;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        scanf("%d", &m);', '        if (m >= 35) {', '            pass++;', '        }', '    }', '    printf("Passed: %d\\n", pass);', '    return 0;', '}'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'lc-multiples-of-3',
    level: 'Easy',
    title: 'Count the multiples of 3',
    task: (
      <p>
        Read n. Print how many numbers from 1 to n are divisible by 3, like <code>Count: 3</code> for 10 (3, 6, 9).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, count = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '10', expect: 'Count: 3\n' },
      { input: '2', expect: 'Count: 0\n' },
      { input: '30', expect: 'Count: 10\n', hidden: true },
    ],
    hints: ['Loop i from 1 to n.', 'if (i % 3 == 0) count++;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, count = 0;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        if (i % 3 == 0) {', '            count++;', '        }', '    }', '    printf("Count: %d\\n", count);', '    return 0;', '}'],
  },
  {
    id: 'lc-topper',
    level: 'Medium',
    title: "The topper's mark",
    task: (
      <p>
        Read n, then n marks. Print the highest one like <code>Highest: 91</code>. It must work even if all the numbers are negative.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, x, max;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5 45 82 67 91 30', expect: 'Highest: 91\n' },
      { input: '1 50', expect: 'Highest: 50\n' },
      { input: '3 -5 -2 -9', expect: 'Highest: -2\n', hidden: true },
    ],
    hints: ['Read the first mark straight into max.', 'Then loop for the remaining n - 1 marks: if (x > max) max = x;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, x, max;', '    scanf("%d", &n);', '    scanf("%d", &max);', '    for (int i = 2; i <= n; i++) {', '        scanf("%d", &x);', '        if (x > max) {', '            max = x;', '        }', '    }', '    printf("Highest: %d\\n", max);', '    return 0;', '}'],
  },
  {
    id: 'lc-even-odd-sum',
    level: 'Medium',
    title: 'Even sum and odd sum',
    task: (
      <p>
        Read n, then n numbers. Print the sum of the even ones and the sum of the odd ones: <code>Even: 12</code> and <code>Odd: 9</code> on two lines.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, x, even = 0, odd = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '6 1 2 3 4 5 6', expect: 'Even: 12\nOdd: 9\n' },
      { input: '3 7 7 7', expect: 'Even: 0\nOdd: 21\n' },
      { input: '4 10 -3 0 8', expect: 'Even: 18\nOdd: -3\n', hidden: true },
    ],
    hints: ['Read each number inside the loop.', 'if (x % 2 == 0) even += x; else odd += x;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, x, even = 0, odd = 0;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        scanf("%d", &x);', '        if (x % 2 == 0) {', '            even += x;', '        } else {', '            odd += x;', '        }', '    }', '    printf("Even: %d\\n", even);', '    printf("Odd: %d\\n", odd);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'loops with conditions', selfCheck, programs };
