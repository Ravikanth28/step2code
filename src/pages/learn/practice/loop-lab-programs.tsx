import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Loop lab programs": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int f = 1;', 'for (int i = 1; i <= 5; i++) {', '    f *= i;', '}', 'printf("%d", f);'],
    check: { type: 'exact', answers: ['120'] },
    answer: <p><code>120</code>: 5! = 1 × 2 × 3 × 4 × 5. (f must start at 1, not 0.)</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int n = 352, sum = 0;', 'while (n > 0) {', '    sum += n % 10;', '    n /= 10;', '}', 'printf("%d", sum);'],
    check: { type: 'exact', answers: ['10'] },
    answer: <p><code>10</code>. Digits come off the end: 2, then 5, then 3. 2 + 5 + 3 = 10.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int n = 123, rev = 0;', 'while (n > 0) {', '    rev = rev * 10 + n % 10;', '    n /= 10;', '}', 'printf("%d", rev);'],
    check: { type: 'exact', answers: ['321'] },
    answer: <p><code>321</code>. rev: 3 → 32 → 321. Each round shifts rev left one place and adds the next last digit.</p>,
  },
  {
    kind: 'Explain',
    q: 'What makes a number prime, and how does a loop check it?',
    check: {
      type: 'points',
      points: [
        { label: 'A prime has no divisors except 1 and itself', any: [/1 and itself|one and itself|only (two|2) (factors|divisors)|itself and 1|no (other )?(divisor|factor)/i] },
        { label: 'The loop tries dividing by 2, 3 … and looks for remainder 0', any: [/(from )?2\b|% ?i|remainder|divid|divisible|mod/i] },
      ],
    },
    answer: <p>A prime (bigger than 1) has <b>no divisors except 1 and itself</b>. The loop tries i = <b>2, 3 … n − 1</b>; if any n % i == 0, it is not prime.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a = 0, b = 1, c;', 'for (int i = 1; i <= 7; i++) {', '    printf("%d ", a);', '    c = a + b;', '    a = b;', '    b = c;', '}'],
    check: { type: 'exact', answers: ['0 1 1 2 3 5 8'] },
    answer: <p><code>0 1 1 2 3 5 8</code>: the Fibonacci series. Each term is the sum of the two before it.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'lab-factorial',
    level: 'Easy',
    title: 'Factorial',
    task: (
      <p>
        Read n (0 to 12). Print n! like <code>5! = 120</code>. Remember 0! is 1.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5', expect: '5! = 120\n' },
      { input: '0', expect: '0! = 1\n' },
      { input: '10', expect: '10! = 3628800\n', hidden: true },
    ],
    hints: ['int f = 1; then multiply by every i from 1 to n.', 'printf("%d! = %d\\n", n, f);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, f = 1;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        f *= i;', '    }', '    printf("%d! = %d\\n", n, f);', '    return 0;', '}'],
  },
  {
    id: 'lab-palindrome',
    level: 'Medium',
    title: 'Palindrome number',
    task: (
      <p>
        Read a number. If it reads the same backwards (like 121 or 4554), print <code>Palindrome</code>, otherwise <code>Not palindrome</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, rev = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '121', expect: 'Palindrome\n' },
      { input: '123', expect: 'Not palindrome\n' },
      { input: '4554', expect: 'Palindrome\n' },
      { input: '7', expect: 'Palindrome\n', hidden: true },
      { input: '10', expect: 'Not palindrome\n', hidden: true },
    ],
    hints: ['Reversing changes n, so copy it first: int original = n;', 'Reverse with rev = rev * 10 + n % 10; n /= 10;', 'Then compare rev == original.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, rev = 0;', '    scanf("%d", &n);', '    int original = n;', '    while (n > 0) {', '        rev = rev * 10 + n % 10;', '        n /= 10;', '    }', '    if (rev == original) {', '        printf("Palindrome\\n");', '    } else {', '        printf("Not palindrome\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'lab-prime',
    level: 'Medium',
    title: 'Prime check',
    task: (
      <p>
        Read a number n (1 or more). Print <code>Prime</code> or <code>Not prime</code>. Remember: 1 is not prime.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, isPrime = 1;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '7', expect: 'Prime\n' },
      { input: '12', expect: 'Not prime\n' },
      { input: '2', expect: 'Prime\n' },
      { input: '1', expect: 'Not prime\n', hidden: true },
      { input: '97', expect: 'Prime\n', hidden: true },
      { input: '91', expect: 'Not prime\n', hidden: true },
    ],
    hints: ['If n < 2 it is not prime.', 'for (int i = 2; i < n; i++) if (n % i == 0) { isPrime = 0; break; }'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, isPrime = 1;', '    scanf("%d", &n);', '    if (n < 2) {', '        isPrime = 0;', '    }', '    for (int i = 2; i < n; i++) {', '        if (n % i == 0) {', '            isPrime = 0;', '            break;', '        }', '    }', '    if (isPrime) {', '        printf("Prime\\n");', '    } else {', '        printf("Not prime\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'lab-fibonacci',
    level: 'Medium',
    title: 'Fibonacci series',
    task: (
      <p>
        Read n. Print the first n Fibonacci terms on one line with a space after each: <code>0 1 1 2 3 </code> for 5.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a = 0, b = 1, c;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5', expect: '0 1 1 2 3 \n' },
      { input: '1', expect: '0 \n' },
      { input: '10', expect: '0 1 1 2 3 5 8 13 21 34 \n', hidden: true },
    ],
    hints: ['Each round: print a, then c = a + b; a = b; b = c;', 'Print \\n after the loop.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a = 0, b = 1, c;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        printf("%d ", a);', '        c = a + b;', '        a = b;', '        b = c;', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'lab programs', selfCheck, programs };
