import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Function lab programs": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int isPrime(int n) {', '    if (n < 2)', '        return 0;', '    for (int i = 2; i * i <= n; i++)', '        if (n % i == 0)', '            return 0;', '    return 1;', '}', '', 'int main() {', '    for (int i = 1; i <= 10; i++)', '        if (isPrime(i))', '            printf("%d ", i);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['2 3 5 7'] },
    answer: <p><code>2 3 5 7</code>. 1 is not prime (n &lt; 2); 4, 6, 8, 9, 10 have a divisor.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why should isPrime return 1 or 0 instead of printing "Prime" itself?',
    check: {
      type: 'points',
      points: [{ label: 'Then it can be reused anywhere (in ifs, loops, counting); the caller (main) decides what to print', any: [/reuse|re-use|anywhere|other (places|programs)|if|loop|count|main decides|caller|flexib|use the (answer|result)/i] }],
    },
    answer: <p>A yes/no answer can be <b>reused</b>: in an if, in a loop, to count primes, to print primes in a range. The <b>caller</b> (main) decides what to print.</p>,
  },
  {
    kind: 'Trace',
    q: 'Armstrong check. What does this print?',
    code: ['#include <stdio.h>', '', 'int cubeSum(int n) {', '    int s = 0;', '    while (n > 0) {', '        int d = n % 10;', '        s += d * d * d;', '        n /= 10;', '    }', '    return s;', '}', '', 'int main() {', '    printf("%d %d", cubeSum(153) == 153, cubeSum(154) == 154);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 0'] },
    answer: <p><code>1 0</code>. 1 + 125 + 27 = 153, so 153 is an Armstrong number. 1 + 125 + 64 = 190, not 154.</p>,
  },
  {
    kind: 'Explain',
    q: 'In a menu-driven program, how do you keep showing the menu until the user picks Exit?',
    check: {
      type: 'points',
      points: [{ label: 'Put the menu and the switch in a loop (do-while / while) that repeats until the choice is Exit', any: [/loop|do.?while|while|repeat|again/i] }],
    },
    answer: <p>Put the menu, the scanf and the switch inside a <b>loop</b>, usually a <b>do-while</b> that repeats <code>while (choice != 0)</code> (or whatever Exit is).</p>,
  },
  {
    kind: 'Trace',
    q: 'Perfect numbers. What does this print?',
    code: ['#include <stdio.h>', '', 'int isPerfect(int n) {', '    int s = 0;', '    for (int i = 1; i < n; i++)', '        if (n % i == 0)', '            s += i;', '    return s == n;', '}', '', 'int main() {', '    printf("%d %d %d", isPerfect(6), isPerfect(8), isPerfect(28));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 0 1'] },
    answer: <p><code>1 0 1</code>. 1 + 2 + 3 = 6 and 1 + 2 + 4 + 7 + 14 = 28, but 1 + 2 + 4 = 7 for 8.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'fl-primes-range',
    level: 'Medium',
    title: 'Primes in a range',
    task: (
      <p>
        Write <code>int isPrime(int n)</code>. main reads a and b and prints every prime from a to b on one line, then <code>Count: 4</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write isPrime here', '', 'int main() {', '    int a, b, count = 0;', '    scanf("%d %d", &a, &b);', '', '    return 0;', '}'],
    tests: [
      { input: '10 20', expect: '11 13 17 19 \nCount: 4\n' },
      { input: '1 5', expect: '2 3 5 \nCount: 3\n' },
      { input: '24 28', expect: '\nCount: 0\n', hidden: true },
      { input: '90 100', expect: '97 \nCount: 1\n', hidden: true },
    ],
    hints: ['isPrime: n < 2 → 0; any divisor from 2 while i * i <= n → 0; else 1.', 'for (int i = a; i <= b; i++) if (isPrime(i)) { printf("%d ", i); count++; }'],
    solution: ['#include <stdio.h>', '', 'int isPrime(int n) {', '    if (n < 2) {', '        return 0;', '    }', '    for (int i = 2; i * i <= n; i++) {', '        if (n % i == 0) {', '            return 0;', '        }', '    }', '    return 1;', '}', '', 'int main() {', '    int a, b, count = 0;', '    scanf("%d %d", &a, &b);', '    for (int i = a; i <= b; i++) {', '        if (isPrime(i)) {', '            printf("%d ", i);', '            count++;', '        }', '    }', '    printf("\\nCount: %d\\n", count);', '    return 0;', '}'],
  },
  {
    id: 'fl-armstrong-range',
    level: 'Hard',
    title: 'Armstrong numbers in a range',
    task: (
      <p>
        An Armstrong number equals the sum of its digits, each raised to the number of digits (153 = 1³ + 5³ + 3³). Write <code>int isArmstrong(int n)</code> using helper functions, and print all of them from a to b on one line, or <code>None</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write countDigits, power and isArmstrong here', '', 'int main() {', '    int a, b, any = 0;', '    scanf("%d %d", &a, &b);', '', '    return 0;', '}'],
    tests: [
      { input: '100 500', expect: '153 370 371 407 \n' },
      { input: '1 9', expect: '1 2 3 4 5 6 7 8 9 \n' },
      { input: '10 99', expect: 'None\n', hidden: true },
    ],
    hints: ['countDigits(n): divide by 10 until 0. power(b, e): multiply in a loop.', 'isArmstrong: d = countDigits(n); add power(digit, d) for every digit; return sum == n;', 'Print None if nothing was printed (use the any flag).'],
    solution: ['#include <stdio.h>', '', 'int countDigits(int n) {', '    int c = 0;', '    while (n > 0) {', '        c++;', '        n /= 10;', '    }', '    return c;', '}', '', 'int power(int b, int e) {', '    int r = 1;', '    for (int i = 0; i < e; i++) {', '        r *= b;', '    }', '    return r;', '}', '', 'int isArmstrong(int n) {', '    int d = countDigits(n), s = 0, t = n;', '    while (t > 0) {', '        s += power(t % 10, d);', '        t /= 10;', '    }', '    return s == n;', '}', '', 'int main() {', '    int a, b, any = 0;', '    scanf("%d %d", &a, &b);', '    for (int i = a; i <= b; i++) {', '        if (isArmstrong(i)) {', '            printf("%d ", i);', '            any = 1;', '        }', '    }', '    if (any) {', '        printf("\\n");', '    } else {', '        printf("None\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'fl-calculator',
    level: 'Medium',
    title: 'Menu-driven calculator',
    task: (
      <p>
        Keep reading a choice: 1 add, 2 subtract, 3 multiply, 4 divide (whole numbers), 0 exit. For 1–4 read two numbers and print <code>= 12</code>. Dividing by 0 prints <code>Cannot divide by 0</code>. Use one function per operation.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write add, sub, mul and divide here', '', 'int main() {', '    int choice, a, b;', '', '    return 0;', '}'],
    tests: [
      { input: '1 5 7\n3 4 3\n0', expect: '= 12\n= 12\n' },
      { input: '4 9 2\n4 9 0\n2 1 5\n0', expect: '= 4\nCannot divide by 0\n= -4\n' },
      { input: '0', expect: '', hidden: true },
    ],
    hints: ['do { scanf("%d", &choice); if (choice == 0) break; scanf("%d %d", &a, &b); … } while (choice != 0);', 'Use a switch on choice; check b == 0 before calling divide.'],
    solution: ['#include <stdio.h>', '', 'int add(int a, int b) {', '    return a + b;', '}', '', 'int sub(int a, int b) {', '    return a - b;', '}', '', 'int mul(int a, int b) {', '    return a * b;', '}', '', 'int divide(int a, int b) {', '    return a / b;', '}', '', 'int main() {', '    int choice, a, b;', '    do {', '        scanf("%d", &choice);', '        if (choice == 0) {', '            break;', '        }', '        scanf("%d %d", &a, &b);', '        switch (choice) {', '            case 1:', '                printf("= %d\\n", add(a, b));', '                break;', '            case 2:', '                printf("= %d\\n", sub(a, b));', '                break;', '            case 3:', '                printf("= %d\\n", mul(a, b));', '                break;', '            case 4:', '                if (b == 0) {', '                    printf("Cannot divide by 0\\n");', '                } else {', '                    printf("= %d\\n", divide(a, b));', '                }', '                break;', '        }', '    } while (choice != 0);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'function lab programs', selfCheck, programs };
