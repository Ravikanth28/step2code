import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "What is an operator?": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'In the line total = price * qty; which are the operators and which are the operands?',
    check: {
      type: 'points',
      points: [
        { label: '= and * are the operators', any: [/(=|\*)[\s\S]{0,40}operator|operators?[\s\S]{0,40}(=|\*)/i] },
        { label: 'total, price and qty are the operands', any: [/(price|qty)[\s\S]{0,60}operand|operands?[\s\S]{0,60}(price|qty)/i] },
      ],
    },
    answer: <p>The operators are <b>=</b> and <b>*</b> (the action symbols). The operands are <b>total, price and qty</b> (the values they work on).</p>,
  },
  {
    kind: 'Trace',
    q: 'How many operands does a ternary operator (like c ? a : b) work on?',
    check: { type: 'exact', answers: ['3', 'three', '3 operands'] },
    answer: <p><b>3</b>: the condition c, and the two values a and b. Unary works on 1, binary on 2, ternary on 3.</p>,
  },
  {
    kind: 'Write a line',
    q: 'Unary, binary or ternary? Write one word for each, in order:   -x     a + b     ok ? 1 : 0',
    check: { type: 'exact', answers: ['unary binary ternary'] },
    answer: <p><b>unary</b> (-x has 1 operand), <b>binary</b> (a + b has 2), <b>ternary</b> (ok ? 1 : 0 has 3).</p>,
  },
  {
    kind: 'Write a line',
    q: 'Name the family of each operator, in order:   &&     ==     +=     %',
    check: { type: 'exact', answers: ['logical relational assignment arithmetic', 'logical comparison assignment arithmetic'] },
    answer: <p><b>logical</b> (&&), <b>relational</b> (==, it compares), <b>assignment</b> (+=), <b>arithmetic</b> (%).</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a = 7, b = 2;', 'printf("%d %d", a + b, a > b);'],
    check: { type: 'exact', answers: ['9 1'] },
    answer: <p><code>9 1</code>. a + b is 9. a &gt; b is true, and in C a true comparison gives <b>1</b>.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'op-calculator',
    level: 'Easy',
    title: 'Mini calculator',
    task: (
      <p>
        Read two whole numbers a and b. Print 3 lines: <code>Sum = </code>, <code>Product = </code> and <code>a bigger: </code> followed by the value of <code>a &gt; b</code> (1 or 0).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '', '    // 3 printf lines', '', '    return 0;', '}'],
    tests: [
      { input: '9 4', expect: 'Sum = 13\nProduct = 36\na bigger: 1\n' },
      { input: '2 5', expect: 'Sum = 7\nProduct = 10\na bigger: 0\n' },
      { input: '3 3', expect: 'Sum = 6\nProduct = 9\na bigger: 0\n', hidden: true },
    ],
    hints: ['Expressions can go straight into printf: printf("Sum = %d\\n", a + b);', 'a > b gives 1 when true and 0 when false. Print it with %d.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '    printf("Sum = %d\\n", a + b);', '    printf("Product = %d\\n", a * b);', '    printf("a bigger: %d\\n", a > b);', '    return 0;', '}'],
  },
  {
    id: 'op-ternary-bigger',
    level: 'Medium',
    title: 'The bigger number with ?:',
    task: (
      <p>
        Read two numbers. Use the ternary operator <code>? :</code> to store the bigger one in <code>big</code>, then print <code>Bigger: 9</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b, big;', '    scanf("%d %d", &a, &b);', '', '    // big = condition ? value if true : value if false;', '', '    return 0;', '}'],
    tests: [
      { input: '4 9', expect: 'Bigger: 9\n' },
      { input: '12 7', expect: 'Bigger: 12\n' },
      { input: '-3 -8', expect: 'Bigger: -3\n', hidden: true },
    ],
    hints: ['The condition is a > b.', 'big = a > b ? a : b;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b, big;', '    scanf("%d %d", &a, &b);', '    big = a > b ? a : b;', '    printf("Bigger: %d\\n", big);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'operators', selfCheck, programs };
