import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Tracing function calls": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Nested calls. What does this print?',
    code: ['#include <stdio.h>', '', 'int a(int x) {', '    return x + 1;', '}', '', 'int b(int x) {', '    return a(x) * 2;', '}', '', 'int main() {', '    printf("%d", b(3));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['8'] },
    answer: <p><code>8</code>. b(3) calls a(3), which returns 4. Back in b: 4 × 2 = 8.</p>,
  },
  {
    kind: 'Trace',
    q: 'Follow the jumps. What does this print?',
    code: ['#include <stdio.h>', '', 'void inner() {', '    printf("2");', '}', '', 'void outer() {', '    printf("1");', '    inner();', '    printf("3");', '}', '', 'int main() {', '    printf("0");', '    outer();', '    printf("4");', '    return 0;', '}'],
    check: { type: 'exact', answers: ['01234'] },
    answer: <p><code>01234</code>. outer stops at the call, inner runs completely, then outer carries on with "3".</p>,
  },
  {
    kind: 'Explain',
    q: 'main calls f, and f calls g. Which function finishes first, and why is the stack called "last in, first out"?',
    check: {
      type: 'points',
      points: [{ label: 'g finishes first: the last frame pushed (newest call) is the first popped', any: [/\bg\b|last (called|one|call|in|pushed|frame)|newest|innermost|most recent/i] }],
    },
    answer: <p><b>g</b> finishes first. Its frame was pushed <b>last</b>, on top of the stack, so it is popped <b>first</b>. Then f finishes, then main.</p>,
  },
  {
    kind: 'Explain',
    q: <>main and a function <code>f</code> both have a variable called <code>x</code>. Do they clash?</>,
    check: {
      type: 'points',
      points: [{ label: 'No: each call has its own frame with its own boxes', any: [/own|separate|different|frame|local|not (the )?same|(don.?t|do not|won.?t|will not|no) clash/i] }],
    },
    answer: <p><b>No.</b> Each function call gets its <b>own frame</b> with its own boxes. f's x and main's x are two different variables that happen to share a name.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int f(int n) {', '    int x = n * 2;', '    return x + 1;', '}', '', 'int main() {', '    int x = 5;', '    printf("%d %d", f(x), x);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['11 5'] },
    answer: <p><code>11 5</code>. f's own x is 10 and it returns 11. main's x is still 5.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'tc-sum-squares',
    level: 'Easy',
    title: 'A function that uses a function',
    task: (
      <p>
        Finish <code>square(x)</code> and <code>sumSquares(a, b)</code>. sumSquares must call square. For 3 and 4, main prints <code>25</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int square(int x) {', '    return 0;', '}', '', 'int sumSquares(int a, int b) {', '    return 0;', '}', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '    printf("%d\\n", sumSquares(a, b));', '    return 0;', '}'],
    tests: [
      { input: '3 4', expect: '25\n' },
      { input: '1 1', expect: '2\n' },
      { input: '-2 5', expect: '29\n', hidden: true },
    ],
    hints: ['square: return x * x;', 'sumSquares: return square(a) + square(b);'],
    solution: ['#include <stdio.h>', '', 'int square(int x) {', '    return x * x;', '}', '', 'int sumSquares(int a, int b) {', '    return square(a) + square(b);', '}', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '    printf("%d\\n", sumSquares(a, b));', '    return 0;', '}'],
  },
  {
    id: 'tc-digit-tools',
    level: 'Medium',
    title: 'Digit tools',
    task: (
      <p>
        Write <code>countDigits(n)</code> and <code>sumDigits(n)</code> for a positive n. main reads n and prints <code>Digits: 3 Sum: 6</code> for 123.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write countDigits(n) and sumDigits(n) here', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '123', expect: 'Digits: 3 Sum: 6\n' },
      { input: '9', expect: 'Digits: 1 Sum: 9\n' },
      { input: '40050', expect: 'Digits: 5 Sum: 9\n', hidden: true },
    ],
    hints: ['Both use while (n > 0) { … n = n / 10; }', 'Each function has its own copy of n, so changing it inside does not change main\'s n.'],
    solution: ['#include <stdio.h>', '', 'int countDigits(int n) {', '    int c = 0;', '    while (n > 0) {', '        c++;', '        n = n / 10;', '    }', '    return c;', '}', '', 'int sumDigits(int n) {', '    int s = 0;', '    while (n > 0) {', '        s += n % 10;', '        n = n / 10;', '    }', '    return s;', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printf("Digits: %d Sum: %d\\n", countDigits(n), sumDigits(n));', '    return 0;', '}'],
  },
  {
    id: 'tc-final-price',
    level: 'Medium',
    title: 'Price after tax and delivery',
    task: (
      <p>
        Write three functions: <code>addTax(p)</code> adds 10% (use p + p / 10), <code>addDelivery(p)</code> adds 40 only if p is below 500, and <code>finalPrice(p)</code> returns addDelivery(addTax(p)). For 400, print <code>Final: 480</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write addTax, addDelivery and finalPrice here', '', 'int main() {', '    int p;', '    scanf("%d", &p);', '', '    return 0;', '}'],
    tests: [
      { input: '400', expect: 'Final: 480\n' },
      { input: '500', expect: 'Final: 550\n' },
      { input: '455', expect: 'Final: 500\n', hidden: true },
    ],
    hints: ['400 → addTax → 440 → below 500, so + 40 → 480.', 'printf("Final: %d\\n", finalPrice(p));'],
    solution: ['#include <stdio.h>', '', 'int addTax(int p) {', '    return p + p / 10;', '}', '', 'int addDelivery(int p) {', '    if (p < 500) {', '        return p + 40;', '    }', '    return p;', '}', '', 'int finalPrice(int p) {', '    return addDelivery(addTax(p));', '}', '', 'int main() {', '    int p;', '    scanf("%d", &p);', '    printf("Final: %d\\n", finalPrice(p));', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'tracing function calls', selfCheck, programs };
