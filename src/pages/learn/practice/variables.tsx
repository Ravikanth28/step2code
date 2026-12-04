import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Variables": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'In the line int age = 19; what are the three parts called?',
    check: {
      type: 'points',
      points: [
        { label: 'int is the data type', any: [/\bint\b[\s\S]{0,30}type/i, /type[\s\S]{0,30}\bint\b/i] },
        { label: 'age is the variable name', any: [/age[\s\S]{0,30}(name|identifier|variable)/i, /(name|identifier)[\s\S]{0,30}age/i] },
        { label: '19 is the value', any: [/19[\s\S]{0,30}(value|data|stored)/i, /value[\s\S]{0,30}19/i] },
      ],
    },
    answer: <p><b>int</b> is the data type (what kind of box), <b>age</b> is the variable name, and <b>19</b> is the value put in the box.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a = 5;', 'int b = a;', 'a = 10;', 'printf("%d %d", a, b);'],
    check: { type: 'exact', answers: ['10 5'] },
    answer: <p><code>10 5</code>. <code>b = a</code> copies the value 5 into b. Changing a later does not change b.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'Write only the names that are NOT valid, separated by commas:  2marks, total_marks, int, my age, _count',
    check: { type: 'exact', answers: ['2marks, int, my age', '2marks, my age, int', 'int, 2marks, my age', 'int, my age, 2marks', 'my age, 2marks, int', 'my age, int, 2marks'] },
    answer: (
      <p>
        <b>2marks</b> starts with a digit, <b>int</b> is a keyword (reserved by C), and <b>my age</b> has a space. total_marks and _count are fine.
      </p>
    ),
  },
  {
    kind: 'Find the bug',
    q: 'Why does this give a compile error?',
    code: ['const int MAX = 10;', 'MAX = 20;'],
    check: {
      type: 'points',
      points: [{ label: 'MAX is a constant (const), so its value cannot be changed', any: [/(const|constant)[\s\S]{0,60}(can ?not|can't|cannot|not allowed|never|fixed|read.only|no change|not change|unchang)/i, /(can ?not|can't|cannot|not allowed|never)[\s\S]{0,30}(change|modif|assign|update)/i, /read.only|fixed value/i] }],
    },
    answer: <p>MAX is declared <b>const</b>, so it is a constant: its value is fixed and <b>cannot be changed</b> after it is set.</p>,
  },
  {
    kind: 'Write a line',
    q: 'Write one line that declares a float variable named cgpa and gives it the value 8.5.',
    check: {
      type: 'code',
      wrap: (line) => ['#include <stdio.h>', 'int main() {', `    ${line.trim()}`, '    printf("%.1f", cgpa);', '    return 0;', '}'].join('\n'),
      tests: [{ input: '', expect: '8.5' }],
    },
    answer: <p>Declare and initialise in one line (we print cgpa after your line to check it):</p>,
    answerCode: ['float cgpa = 8.5;'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'var-swap',
    level: 'Easy',
    title: 'Swap two numbers',
    task: (
      <p>
        Read <code>a</code> and <code>b</code>. Swap their values using a third variable <code>temp</code>, then print <code>a = 7, b = 3</code> (for input 3 7).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b, temp;', '    scanf("%d %d", &a, &b);', '', '    // swap a and b using temp', '', '    printf("a = %d, b = %d\\n", a, b);', '    return 0;', '}'],
    tests: [
      { input: '3 7', expect: 'a = 7, b = 3\n' },
      { input: '10 -2', expect: 'a = -2, b = 10\n' },
      { input: '5 5', expect: 'a = 5, b = 5\n', hidden: true },
    ],
    hints: ['Like swapping two glasses of juice: you need an empty third glass.', 'temp = a;  a = b;  b = temp;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b, temp;', '    scanf("%d %d", &a, &b);', '    temp = a;', '    a = b;', '    b = temp;', '    printf("a = %d, b = %d\\n", a, b);', '    return 0;', '}'],
  },
  {
    id: 'var-wallet',
    level: 'Medium',
    title: 'Pocket money',
    task: (
      <p>
        Read three numbers: the money you have, the money you spent, and the money you got from home. Change the <b>same variable</b> <code>money</code> step by step, then print <code>Left: </code> and the amount.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int money, spent, got;', '    scanf("%d %d %d", &money, &spent, &got);', '', '    // update money twice, then print it', '', '    return 0;', '}'],
    tests: [
      { input: '500 120 200', expect: 'Left: 580\n' },
      { input: '100 100 50', expect: 'Left: 50\n' },
      { input: '0 0 0', expect: 'Left: 0\n', hidden: true },
    ],
    hints: ['money = money - spent;', 'money = money + got;', 'printf("Left: %d\\n", money);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int money, spent, got;', '    scanf("%d %d %d", &money, &spent, &got);', '    money = money - spent;', '    money = money + got;', '    printf("Left: %d\\n", money);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'variables', selfCheck, programs };
