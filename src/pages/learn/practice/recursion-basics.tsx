import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Recursion basics": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int fact(int n) {', '    if (n <= 1)', '        return 1;', '    return n * fact(n - 1);', '}', '', 'int main() {', '    printf("%d", fact(4));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['24'] },
    answer: <p><code>24</code>. fact(4) = 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1) = 4 × 3 × 2 × 1.</p>,
  },
  {
    kind: 'Explain',
    q: 'In the fact function above, what is the base case and what is the recursive case?',
    check: {
      type: 'points',
      points: [
        { label: 'Base case: n <= 1 returns 1 without calling again (it stops the recursion)', any: [/base[\s\S]{0,60}(n\s*<=?\s*1|n\s*==\s*[01]|stop|return 1|1)/i, /(n\s*<=?\s*1|n\s*==\s*1)[\s\S]{0,40}(base|stop)/i] },
        { label: 'Recursive case: n * fact(n - 1) calls itself with a smaller n', any: [/fact\s*\(\s*n\s*-\s*1\s*\)|calls? itself|smaller|n\s*-\s*1/i] },
      ],
    },
    answer: <p>The <b>base case</b> is <code>n &lt;= 1</code>: it returns 1 without another call, so the recursion stops. The <b>recursive case</b> returns <code>n * fact(n - 1)</code>: it calls itself with a <b>smaller</b> n.</p>,
  },
  {
    kind: 'Trace',
    q: 'Printing before and after the call. What does this print?',
    code: ['#include <stdio.h>', '', 'void down(int n) {', '    if (n == 0)', '        return;', '    printf("%d ", n);', '    down(n - 1);', '    printf("%d ", n);', '}', '', 'int main() {', '    down(3);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['3 2 1 1 2 3'] },
    answer: <p><code>3 2 1 1 2 3</code>. The first printf runs while the calls go down; the second runs as each call returns, newest first.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'What happens when this runs, and why?',
    code: ['int fact(int n) {', '    return n * fact(n - 1);', '}'],
    check: {
      type: 'points',
      points: [{ label: 'There is no base case, so it calls itself forever until the stack overflows', any: [/base|stop|never (ends|stops)|forever|infinite|overflow|crash|endless/i] }],
    },
    answer: <p>There is <b>no base case</b>, so it calls itself <b>forever</b>: 3, 2, 1, 0, −1, … until the call stack is full (<b>stack overflow</b>) and the program crashes.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int sum(int n) {', '    if (n == 0)', '        return 0;', '    return n + sum(n - 1);', '}', '', 'int main() {', '    printf("%d", sum(5));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['15'] },
    answer: <p><code>15</code>. 5 + 4 + 3 + 2 + 1 + 0.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'rb-factorial',
    level: 'Easy',
    title: 'Factorial, recursively',
    task: (
      <p>
        Finish the recursive <code>int fact(int n)</code>. main reads n (0 to 12) and prints <code>5! = 120</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int fact(int n) {', '    // base case, then the recursive case', '    return 0;', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printf("%d! = %d\\n", n, fact(n));', '    return 0;', '}'],
    tests: [
      { input: '5', expect: '5! = 120\n' },
      { input: '1', expect: '1! = 1\n' },
      { input: '0', expect: '0! = 1\n', hidden: true },
      { input: '10', expect: '10! = 3628800\n', hidden: true },
    ],
    hints: ['Base case: if (n <= 1) return 1;', 'Recursive case: return n * fact(n - 1);'],
    solution: ['#include <stdio.h>', '', 'int fact(int n) {', '    if (n <= 1) {', '        return 1;', '    }', '    return n * fact(n - 1);', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printf("%d! = %d\\n", n, fact(n));', '    return 0;', '}'],
  },
  {
    id: 'rb-sum-to-n',
    level: 'Easy',
    title: 'Sum 1 to n, recursively',
    task: (
      <p>
        Write a recursive <code>int sumTo(int n)</code> that returns 1 + 2 + … + n (no loops). main reads n (0 to 30) and prints <code>Sum: 15</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write sumTo here (no loops!)', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5', expect: 'Sum: 15\n' },
      { input: '1', expect: 'Sum: 1\n' },
      { input: '0', expect: 'Sum: 0\n', hidden: true },
      { input: '30', expect: 'Sum: 465\n', hidden: true },
    ],
    hints: ['Base case: if (n == 0) return 0;', 'Recursive case: return n + sumTo(n - 1);'],
    solution: ['#include <stdio.h>', '', 'int sumTo(int n) {', '    if (n == 0) {', '        return 0;', '    }', '    return n + sumTo(n - 1);', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printf("Sum: %d\\n", sumTo(n));', '    return 0;', '}'],
  },
  {
    id: 'rb-countdown',
    level: 'Medium',
    title: 'Countdown, recursively',
    task: (
      <p>
        Write a recursive <code>void countdown(int n)</code> that prints n, n − 1, … 1, each on its own line, and then <code>Go!</code> when it reaches 0. No loops.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write countdown here (no loops!)', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    countdown(n);', '    return 0;', '}'],
    tests: [
      { input: '3', expect: '3\n2\n1\nGo!\n' },
      { input: '1', expect: '1\nGo!\n' },
      { input: '0', expect: 'Go!\n', hidden: true },
    ],
    hints: ['Base case: if (n == 0) { printf("Go!\\n"); return; }', 'Otherwise print n, then call countdown(n - 1).'],
    solution: ['#include <stdio.h>', '', 'void countdown(int n) {', '    if (n == 0) {', '        printf("Go!\\n");', '        return;', '    }', '    printf("%d\\n", n);', '    countdown(n - 1);', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    countdown(n);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'recursion', selfCheck, programs };
