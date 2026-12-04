import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "What is a function?": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'Why do programmers split a program into functions?',
    check: {
      type: 'points',
      points: [{ label: 'Write a job once and reuse it; smaller parts are easier to read, test and fix', any: [/reuse|re-use|again|repeat|once|many times|smaller|parts|pieces|organi|readab|easier|debug|test|fix|manage/i] }],
    },
    answer: <p>So a job is written <b>once</b> and <b>reused</b> wherever it is needed, and the program is split into <b>small named parts</b> that are easier to read, test and fix.</p>,
  },
  {
    kind: 'Trace',
    q: 'Library functions from math.h. What does this print?',
    code: ['printf("%.1f %d", sqrt(25), abs(-3));'],
    check: { type: 'exact', answers: ['5.0 3'] },
    answer: <p><code>5.0 3</code>. sqrt(25) is 5.0 and abs(-3) is 3.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int square(int x) {', '    return x * x;', '}', '', 'int main() {', '    printf("%d", square(3) + square(4));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['25'] },
    answer: <p><code>25</code>. square(3) becomes 9 and square(4) becomes 16; 9 + 16 = 25.</p>,
  },
  {
    kind: 'Explain',
    q: <>What does it mean that "a call is replaced by its value", as in <code>y = square(5) + 1;</code>?</>,
    check: {
      type: 'points',
      points: [{ label: 'The function runs and its returned answer takes the place of the call (square(5) becomes 25)', any: [/25|return|answer|result|value|becomes|takes the place|replac/i] }],
    },
    answer: <p>The function runs and the value it <b>returns</b> takes the place of the call: square(5) <b>becomes 25</b>, so y = 25 + 1 = 26.</p>,
  },
  {
    kind: 'Trace',
    q: 'A string.h function. What does this print?',
    code: ['char s[] = "hi";', 'printf("%d", (int)strlen(s) * 10);'],
    check: { type: 'exact', answers: ['20'] },
    answer: <p><code>20</code>. strlen(s) is 2, then 2 × 10.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'wf-cube',
    level: 'Easy',
    title: 'Your own cube()',
    task: (
      <p>
        Finish the function <code>cube</code> so it returns x × x × x. main reads n and prints <code>Cube: 27</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int cube(int x) {', '    // return the cube of x', '    return 0;', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printf("Cube: %d\\n", cube(n));', '    return 0;', '}'],
    tests: [
      { input: '3', expect: 'Cube: 27\n' },
      { input: '5', expect: 'Cube: 125\n' },
      { input: '-2', expect: 'Cube: -8\n', hidden: true },
    ],
    hints: ['return x * x * x;'],
    solution: ['#include <stdio.h>', '', 'int cube(int x) {', '    return x * x * x;', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printf("Cube: %d\\n", cube(n));', '    return 0;', '}'],
  },
  {
    id: 'wf-hypotenuse',
    level: 'Easy',
    title: 'Ladder length with sqrt()',
    task: (
      <p>
        Read the two short sides a and b of a right triangle. Use <code>sqrt</code> from math.h to print the long side with 2 decimals: <code>Hypotenuse: 5.00</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <math.h>', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '', '    return 0;', '}'],
    tests: [
      { input: '3 4', expect: 'Hypotenuse: 5.00\n' },
      { input: '5 12', expect: 'Hypotenuse: 13.00\n' },
      { input: '1 1', expect: 'Hypotenuse: 1.41\n', hidden: true },
    ],
    hints: ['The long side is sqrt(a * a + b * b).'],
    solution: ['#include <stdio.h>', '#include <math.h>', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '    printf("Hypotenuse: %.2f\\n", sqrt(a * a + b * b));', '    return 0;', '}'],
  },
  {
    id: 'wf-max-of-three',
    level: 'Medium',
    title: 'Reuse max2() for three numbers',
    task: (
      <p>
        Finish <code>max2(a, b)</code> so it returns the bigger of two numbers. Then, in main, find the biggest of three numbers by calling max2 twice, and print <code>Max: 9</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int max2(int a, int b) {', '    return 0;', '}', '', 'int main() {', '    int x, y, z;', '    scanf("%d %d %d", &x, &y, &z);', '', '    return 0;', '}'],
    tests: [
      { input: '4 9 2', expect: 'Max: 9\n' },
      { input: '7 7 3', expect: 'Max: 7\n' },
      { input: '-5 -1 -9', expect: 'Max: -1\n', hidden: true },
    ],
    hints: ['In max2: if (a > b) return a; return b;', 'max2(max2(x, y), z) is the biggest of three.'],
    solution: ['#include <stdio.h>', '', 'int max2(int a, int b) {', '    if (a > b) {', '        return a;', '    }', '    return b;', '}', '', 'int main() {', '    int x, y, z;', '    scanf("%d %d %d", &x, &y, &z);', '    printf("Max: %d\\n", max2(max2(x, y), z));', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'functions', selfCheck, programs };
