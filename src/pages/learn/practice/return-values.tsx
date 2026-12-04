import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Return values": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'A call inside a call. What does this print?',
    code: ['#include <stdio.h>', '', 'int twice(int x) {', '    return 2 * x;', '}', '', 'int main() {', '    printf("%d", twice(twice(3)));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['12'] },
    answer: <p><code>12</code>. The inner call gives 6, then twice(6) gives 12.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int sign(int n) {', '    if (n > 0)', '        return 1;', '    return -1;', '    printf("never");', '}', '', 'int main() {', '    printf("%d %d", sign(5), sign(-2));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 -1'] },
    answer: <p><code>1 -1</code>. return ends the function at once, so the printf after it never runs.</p>,
  },
  {
    kind: 'Trace',
    q: 'The return type matters. What does this print?',
    code: ['#include <stdio.h>', '', 'float avgF(int a, int b) {', '    return (a + b) / 2.0;', '}', '', 'int avgI(int a, int b) {', '    return (a + b) / 2.0;', '}', '', 'int main() {', '    printf("%.1f %d", avgF(3, 4), avgI(3, 4));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['3.5 3'] },
    answer: <p><code>3.5 3</code>. Both work out 3.5, but avgI returns an int, so the .5 is cut off.</p>,
  },
  {
    kind: 'Explain',
    q: 'An int function returns a value only inside an if. What happens when the if is false?',
    check: {
      type: 'points',
      points: [{ label: 'No return runs, so the caller gets a garbage / unknown value', any: [/garbage|random|unknown|undefined|junk|unpredictable|any value|nothing|no (return|value)|missing/i] }],
    },
    answer: <p>No return runs, so the caller gets a <b>garbage</b> (unknown) value. Every path through an int function must end with a return.</p>,
  },
  {
    kind: 'Trace',
    q: 'Returning a char. What does this print?',
    code: ['#include <stdio.h>', '', 'char grade(int m) {', '    if (m >= 80)', "        return 'A';", '    if (m >= 60)', "        return 'B';", "    return 'C';", '}', '', 'int main() {', '    printf("%c%c%c", grade(85), grade(60), grade(20));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['ABC'], matchCase: true },
    answer: <p><code>ABC</code>. 85 → 'A', 60 → 'B' (60 ≥ 60), 20 → 'C'.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'rv-is-even',
    level: 'Easy',
    title: 'isEven()',
    task: (
      <p>
        Finish <code>int isEven(int n)</code> so it returns 1 for even numbers and 0 for odd ones. main prints <code>Even</code> or <code>Odd</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int isEven(int n) {', '    return 0;', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    if (isEven(n)) {', '        printf("Even\\n");', '    } else {', '        printf("Odd\\n");', '    }', '    return 0;', '}'],
    tests: [
      { input: '4', expect: 'Even\n' },
      { input: '7', expect: 'Odd\n' },
      { input: '0', expect: 'Even\n', hidden: true },
      { input: '-3', expect: 'Odd\n', hidden: true },
    ],
    hints: ['return n % 2 == 0;'],
    solution: ['#include <stdio.h>', '', 'int isEven(int n) {', '    return n % 2 == 0;', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    if (isEven(n)) {', '        printf("Even\\n");', '    } else {', '        printf("Odd\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'rv-grade',
    level: 'Medium',
    title: 'Grades for the class',
    task: (
      <p>
        Write <code>char grade(int m)</code>: A for 90 and above, B for 75 and above, C for 50 and above, else F. main reads n marks and prints each grade on one line: <code>A C F</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write grade(m) here', '', 'int main() {', '    int n, m;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3 95 60 30', expect: 'A C F \n' },
      { input: '4 90 75 50 49', expect: 'A B C F \n' },
      { input: '2 100 74', expect: 'A C \n', hidden: true },
    ],
    hints: ["char grade(int m) { if (m >= 90) return 'A'; … return 'F'; }", 'In main: read each mark and printf("%c ", grade(m)); then a new line.'],
    solution: ['#include <stdio.h>', '', 'char grade(int m) {', '    if (m >= 90) {', "        return 'A';", '    }', '    if (m >= 75) {', "        return 'B';", '    }', '    if (m >= 50) {', "        return 'C';", '    }', "    return 'F';", '}', '', 'int main() {', '    int n, m;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &m);', '        printf("%c ", grade(m));', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'rv-power',
    level: 'Medium',
    title: 'power(base, exp)',
    task: (
      <p>
        Write <code>int power(int b, int e)</code> that returns b to the power e (e ≥ 0) using a loop. main reads b and e and prints <code>2^10 = 1024</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write power(b, e) here', '', 'int main() {', '    int b, e;', '    scanf("%d %d", &b, &e);', '', '    return 0;', '}'],
    tests: [
      { input: '2 10', expect: '2^10 = 1024\n' },
      { input: '5 3', expect: '5^3 = 125\n' },
      { input: '7 0', expect: '7^0 = 1\n', hidden: true },
      { input: '-2 3', expect: '-2^3 = -8\n', hidden: true },
    ],
    hints: ['Start with r = 1 and multiply by b, e times.', 'printf("%d^%d = %d\\n", b, e, power(b, e));'],
    solution: ['#include <stdio.h>', '', 'int power(int b, int e) {', '    int r = 1;', '    for (int i = 0; i < e; i++) {', '        r *= b;', '    }', '    return r;', '}', '', 'int main() {', '    int b, e;', '    scanf("%d %d", &b, &e);', '    printf("%d^%d = %d\\n", b, e, power(b, e));', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'return values', selfCheck, programs };
