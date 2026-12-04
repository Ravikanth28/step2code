import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Recursion programs": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int fib(int n) {', '    if (n < 2)', '        return n;', '    return fib(n - 1) + fib(n - 2);', '}', '', 'int main() {', '    printf("%d", fib(6));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['8'] },
    answer: <p><code>8</code>. The series is 0, 1, 1, 2, 3, 5, 8: fib(6) is 8.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int power(int b, int e) {', '    if (e == 0)', '        return 1;', '    return b * power(b, e - 1);', '}', '', 'int main() {', '    printf("%d", power(2, 5));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['32'] },
    answer: <p><code>32</code>. 2 × 2 × 2 × 2 × 2 × 1.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int sumDigits(int n) {', '    if (n == 0)', '        return 0;', '    return n % 10 + sumDigits(n / 10);', '}', '', 'int main() {', '    printf("%d", sumDigits(4096));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['19'] },
    answer: <p><code>19</code>. 6 + 9 + 0 + 4: each call takes the last digit and passes the rest on.</p>,
  },
  {
    kind: 'Trace',
    q: "Euclid's GCD. What does this print?",
    code: ['#include <stdio.h>', '', 'int gcd(int a, int b) {', '    if (b == 0)', '        return a;', '    return gcd(b, a % b);', '}', '', 'int main() {', '    printf("%d", gcd(48, 18));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['6'] },
    answer: <p><code>6</code>. gcd(48, 18) → gcd(18, 12) → gcd(12, 6) → gcd(6, 0) = 6.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why does the recursive fib(n) get very slow for n around 40?',
    check: {
      type: 'points',
      points: [{ label: 'It works out the same values again and again; the number of calls roughly doubles with each n', any: [/same[\s\S]{0,30}(again|repeat|many times|value)|again and again|repeat|recomput|re-?calculat|double|twice|exponential|tree|too many calls/i] }],
    },
    answer: <p>Each call makes <b>two</b> more calls, so the number of calls almost <b>doubles</b> with every n. Most of them work out the <b>same values again and again</b> (fib(2) is computed thousands of times).</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'rp-fib-series',
    level: 'Medium',
    title: 'Fibonacci series',
    task: (
      <p>
        Write the recursive <code>int fib(int n)</code> (fib(0) = 0, fib(1) = 1). main reads n (1 to 15) and prints the first n terms: <code>0 1 1 2 3 </code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write fib here', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5', expect: '0 1 1 2 3 \n' },
      { input: '1', expect: '0 \n' },
      { input: '10', expect: '0 1 1 2 3 5 8 13 21 34 \n', hidden: true },
    ],
    hints: ['if (n < 2) return n; return fib(n - 1) + fib(n - 2);', 'In main: for (int i = 0; i < n; i++) printf("%d ", fib(i));'],
    solution: ['#include <stdio.h>', '', 'int fib(int n) {', '    if (n < 2) {', '        return n;', '    }', '    return fib(n - 1) + fib(n - 2);', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        printf("%d ", fib(i));', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'rp-gcd-lcm',
    level: 'Medium',
    title: 'GCD and LCM',
    task: (
      <p>
        Write a recursive <code>int gcd(int a, int b)</code> (Euclid). main reads two positive numbers and prints <code>GCD: 6 LCM: 144</code>, using LCM = a / gcd × b.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write gcd here', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '', '    return 0;', '}'],
    tests: [
      { input: '48 18', expect: 'GCD: 6 LCM: 144\n' },
      { input: '7 5', expect: 'GCD: 1 LCM: 35\n' },
      { input: '12 12', expect: 'GCD: 12 LCM: 12\n', hidden: true },
    ],
    hints: ['if (b == 0) return a; return gcd(b, a % b);', 'int g = gcd(a, b); printf("GCD: %d LCM: %d\\n", g, a / g * b);'],
    solution: ['#include <stdio.h>', '', 'int gcd(int a, int b) {', '    if (b == 0) {', '        return a;', '    }', '    return gcd(b, a % b);', '}', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '    int g = gcd(a, b);', '    printf("GCD: %d LCM: %d\\n", g, a / g * b);', '    return 0;', '}'],
  },
  {
    id: 'rp-reverse-digits',
    level: 'Hard',
    title: 'Print the digits backwards',
    task: (
      <p>
        Write a recursive <code>void printReverse(int n)</code> that prints the digits of a positive n from last to first (no loops): 1234 → <code>4321</code>. main prints the new line.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write printReverse here (no loops!)', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printReverse(n);', '    printf("\\n");', '    return 0;', '}'],
    tests: [
      { input: '1234', expect: '4321\n' },
      { input: '7', expect: '7\n' },
      { input: '1200', expect: '0021\n', hidden: true },
    ],
    hints: ['Base case: if (n == 0) return;', 'Print n % 10 first, then call printReverse(n / 10).'],
    solution: ['#include <stdio.h>', '', 'void printReverse(int n) {', '    if (n == 0) {', '        return;', '    }', '    printf("%d", n % 10);', '    printReverse(n / 10);', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printReverse(n);', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'recursion programs', selfCheck, programs };
