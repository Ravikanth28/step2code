import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Relational and logical operators": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'What is the difference between = and == in C?',
    check: {
      type: 'points',
      points: [
        { label: '= stores (assigns) a value', any: [/(=|single)[\s\S]{0,40}(assign|store|put|give|set|save)/i, /(assign|store)[\s\S]{0,30}=/i] },
        { label: '== compares (checks if equal)', any: [/(==|double)[\s\S]{0,40}(compar|check|equal|test|same)/i, /(compar|check)[\s\S]{0,30}==/i] },
      ],
    },
    answer: <p><code>=</code> <b>stores</b> a value in a variable (assignment). <code>==</code> <b>compares</b> two values and gives 1 if they are equal, 0 if not.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int x = 5, y = 8;', 'printf("%d %d %d", x < y, x == y, x != y);'],
    check: { type: 'exact', answers: ['1 0 1'] },
    answer: <p><code>1 0 1</code>. 5 &lt; 8 is true (1), 5 == 8 is false (0), 5 != 8 is true (1).</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a = 1, b = 0;', 'printf("%d %d %d", a && b, a || b, !b);'],
    check: { type: 'exact', answers: ['0 1 1'] },
    answer: <p><code>0 1 1</code>. AND needs both true (b is 0, so 0). OR needs one true (a is 1, so 1). NOT flips b: !0 is 1.</p>,
  },
  {
    kind: 'Write a line',
    q: 'age is an int that is already read. Write one printf that prints 1 if age is from 18 to 60 (both included), else 0.',
    check: {
      type: 'code',
      wrap: (line) => ['#include <stdio.h>', 'int main() {', '    int age;', '    scanf("%d", &age);', `    ${line.trim()}`, '    return 0;', '}'].join('\n'),
      numbers: true,
      tests: [
        { input: '18', expect: '1' },
        { input: '60', expect: '1' },
        { input: '35', expect: '1' },
        { input: '17', expect: '0' },
        { input: '61', expect: '0' },
      ],
    },
    answer: <p>Check both ends and join them with &&. (Writing 18 &lt;= age &lt;= 60 does NOT work in C.)</p>,
    answerCode: ['printf("%d\\n", age >= 18 && age <= 60);'],
  },
  {
    kind: 'Explain',
    q: 'x is 0. Why does  x != 0 && 10 / x > 1  NOT crash with "division by zero"?',
    check: {
      type: 'points',
      points: [
        { label: 'The first part (x != 0) is false', any: [/(first|left|x\s*!=\s*0)[\s\S]{0,50}(false|0|fails)/i, /false/i] },
        { label: 'so && stops and never does 10 / x (short-circuit)', any: [/short.?circuit|stop|skip|not (check|run|evaluat|done|calculat)|never|doesn't (check|run|evaluat|go)|does not (check|run|evaluat|go)|ignor/i] },
      ],
    },
    answer: <p>The left part <code>x != 0</code> is <b>false</b>. For &&, one false part makes the whole thing false, so C <b>stops early</b> (short-circuit) and never works out 10 / x.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'rl-exam-eligible',
    level: 'Easy',
    title: 'Can you write the exam?',
    task: (
      <p>
        Read the attendance percentage and the internal marks. A student can write the exam if attendance is at least 75 <b>and</b> marks are at least 40. Print <code>Eligible: 1</code> or <code>Eligible: 0</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int att, marks;', '    scanf("%d %d", &att, &marks);', '', '    return 0;', '}'],
    tests: [
      { input: '80 55', expect: 'Eligible: 1\n' },
      { input: '70 90', expect: 'Eligible: 0\n' },
      { input: '75 40', expect: 'Eligible: 1\n' },
      { input: '90 39', expect: 'Eligible: 0\n', hidden: true },
    ],
    hints: ['"at least 75" means >= 75.', 'printf("Eligible: %d\\n", att >= 75 && marks >= 40);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int att, marks;', '    scanf("%d %d", &att, &marks);', '    printf("Eligible: %d\\n", att >= 75 && marks >= 40);', '    return 0;', '}'],
  },
  {
    id: 'rl-leap-year',
    level: 'Hard',
    title: 'Leap year without if',
    task: (
      <p>
        Read a year. It is a leap year if it is divisible by 4 but not by 100, <b>or</b> if it is divisible by 400. Print <code>Leap: 1</code> or <code>Leap: 0</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int y;', '    scanf("%d", &y);', '', '    return 0;', '}'],
    tests: [
      { input: '2024', expect: 'Leap: 1\n' },
      { input: '1900', expect: 'Leap: 0\n' },
      { input: '2000', expect: 'Leap: 1\n' },
      { input: '2023', expect: 'Leap: 0\n', hidden: true },
    ],
    hints: ['"divisible by 4" is y % 4 == 0. "not by 100" is y % 100 != 0.', 'Join the first two with &&, then || with y % 400 == 0. Use brackets to be clear.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int y;', '    scanf("%d", &y);', '    int leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;', '    printf("Leap: %d\\n", leap);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'relational and logical operators', selfCheck, programs };
