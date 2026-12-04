import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Postfix evaluation": written self-check questions and programs.
const STACK = ['int st[50];', 'int top = -1;', 'void push(int x) { st[++top] = x; }', 'int pop() { return st[top--]; }'];
const EVAL = (first: string, second: string) => [
  'int evalPostfix(char s[]) {',
  "    for (int i = 0; s[i] != '\\0'; i++) {",
  '        char c = s[i];',
  "        if (c >= '0' && c <= '9') {",
  "            push(c - '0');",
  '        } else {',
  `            int ${first} = pop();`,
  `            int ${second} = pop();`,
  "            if (c == '+') push(a + b);",
  "            else if (c == '-') push(a - b);",
  "            else if (c == '*') push(a * b);",
  '            else push(a / b);',
  '        }',
  '    }',
  '    return pop();',
  '}',
];
const GOOD = EVAL('b', 'a');
const prog = (fn: string[], e: string) => ['#include <stdio.h>', '', ...STACK, '', ...fn, '', 'int main() {', `    printf("%d", evalPostfix("${e}"));`, '    return 0;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: prog(GOOD, '82-3*'),
    check: { type: 'exact', answers: ['18'] },
    answer: <p><code>18</code>. 8 2 − gives 6, then 6 3 × gives 18.</p>,
  },
  {
    kind: 'Explain',
    q: <>At an operator the code pops <code>b</code> first and <code>a</code> second, then pushes <code>a - b</code>. Why that order?</>,
    check: {
      type: 'points',
      points: [{ label: 'The top of the stack is the RIGHT-hand number (pushed last), so it is b; for - and / the order changes the answer', any: [/(top|first pop|popped first|last pushed|pushed last)[\s\S]{0,60}(right|second|b\b)|right[\s\S]{0,40}(top|first|last)|(minus|subtract|-|divi|\/)[\s\S]{0,40}order|order[\s\S]{0,40}(minus|subtract|-|divi|\/|matter)|\bb\b[\s\S]{0,30}(pushed last|last pushed|on top|at the top|popped first|comes? (off |out )?first)/i] }],
    },
    answer: <p>The number on <b>top</b> was pushed <b>last</b>, so it is the <b>right-hand</b> number b. For + and × the order does not matter, but for − and ÷ it does: 8 2 − must be 8 − 2, not 2 − 8.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Write <code>(2 + 3) * 4</code> in postfix (no spaces needed).</>,
    check: { type: 'exact', answers: ['23+4*', '2 3 + 4 *'] },
    answer: <p><code>2 3 + 4 *</code>. The bracket is worked first, so its + comes right after 2 3. No brackets are needed in postfix.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This version pops a first and b second. What does it print?',
    code: prog(EVAL('a', 'b'), '93-'),
    check: { type: 'exact', answers: ['-6'] },
    answer: <p><code>-6</code> instead of 6. a got the top (3) and b got 9, so it worked out 3 − 9. Pop the right-hand number <b>first</b>.</p>,
  },
  {
    kind: 'Explain',
    q: <>How does the stack show that an expression like <code>2+</code> or <code>234+</code> is wrong?</>,
    check: {
      type: 'points',
      points: [
        { label: 'Too few numbers: an operator finds fewer than two numbers on the stack (pop on empty)', any: [/(fewer|less) than (two|2)|not enough (numbers|operands|values)|(pop|popping)[\s\S]{0,30}empty|empty[\s\S]{0,30}(pop|stack)|underflow|only one number/i] },
        { label: 'Too many numbers: more than one number is left at the end', any: [/(more than (one|1)|two|2|extra|many)[\s\S]{0,40}(left|remain|end|stack)|(left|remain)[\s\S]{0,30}(more than|two|extra)|not (exactly )?one/i] },
      ],
    },
    answer: <p>A good expression leaves <b>exactly one</b> number. If an operator finds <b>fewer than two</b> numbers (popping an empty stack), an operand is missing, as in <code>2+</code>. If <b>more than one</b> number is left at the end, an operator is missing, as in <code>234+</code>.</p>,
  },
];

const MAIN_EVAL = ['int main() {', '    char s[50];', '    scanf("%s", s);', '    printf("%d\\n", evalPostfix(s));', '    return 0;', '}'];

const programs: TopicProgram[] = [
  {
    id: 'pe-valid',
    level: 'Easy',
    mem: true,
    title: 'Is it a valid postfix expression?',
    task: (
      <p>
        Read a postfix expression of single digits and + − × ÷. Without working it out, keep a <b>count</b> of numbers on the stack: a digit adds one; an operator needs at least two and leaves one. Print <code>Valid</code> if exactly one is left at the end, else <code>Invalid</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[50];', '    scanf("%s", s);', '', '    return 0;', '}'],
    tests: [
      { input: '23+', expect: 'Valid\n' },
      { input: '2+', expect: 'Invalid\n' },
      { input: '234+', expect: 'Invalid\n', hidden: true },
      { input: '23+4*', expect: 'Valid\n', hidden: true },
      { input: '+', expect: 'Invalid\n', hidden: true },
      { input: '7', expect: 'Valid\n', hidden: true },
    ],
    hints: ["count = 0. A digit: count++. An operator: if count < 2 it is invalid; else count-- (two out, one in).", 'At the end it is valid only if nothing went wrong and count == 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[50];', '    scanf("%s", s);', '    int count = 0, ok = 1;', "    for (int i = 0; s[i] != '\\0'; i++) {", "        if (s[i] >= '0' && s[i] <= '9') {", '            count++;', '        } else if (count < 2) {', '            ok = 0;', '        } else {', '            count--;', '        }', '    }', '    if (ok && count == 1) {', '        printf("Valid\\n");', '    } else {', '        printf("Invalid\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'pe-eval',
    level: 'Medium',
    mem: true,
    title: 'Postfix calculator',
    task: (
      <p>
        Finish <code>evalPostfix(s)</code> for single digits and + − × ÷ (whole-number division). <code>push()</code> and <code>pop()</code> are written. Watch the order for − and ÷.
      </p>
    ),
    starter: ['#include <stdio.h>', '', ...STACK, '', 'int evalPostfix(char s[]) {', '', '    return 0;', '}', '', ...MAIN_EVAL],
    tests: [
      { input: '23+4*', expect: '20\n' },
      { input: '82-3*', expect: '18\n' },
      { input: '93/', expect: '3\n', hidden: true },
      { input: '5', expect: '5\n', hidden: true },
      { input: '934*+2-', expect: '19\n', hidden: true },
    ],
    hints: ["A digit: push(c - '0').", 'An operator: int b = pop(); int a = pop(); push(a op b);  At the end return pop().'],
    solution: ['#include <stdio.h>', '', ...STACK, '', ...GOOD, '', ...MAIN_EVAL],
  },
  {
    id: 'pe-multi-digit',
    level: 'Hard',
    mem: true,
    title: 'Numbers bigger than 9',
    task: (
      <p>
        Now the parts are separated by spaces, so numbers can have many digits. Read n, then n parts (each a number or one of + − × ÷), and print the answer. <code>5  12 3 + 2 *</code> prints <code>30</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', ...STACK, '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        char t[20];', '        scanf("%s", t);', '', '    }', '    printf("%d\\n", pop());', '    return 0;', '}'],
    tests: [
      { input: '5  12 3 + 2 *', expect: '30\n' },
      { input: '3  100 25 /', expect: '4\n' },
      { input: '5  10 2 3 * -', expect: '4\n', hidden: true },
      { input: '1  42', expect: '42\n', hidden: true },
    ],
    hints: ["A part is an operator if t[1] == '\\0' and t[0] is + - * or /.", "Otherwise turn the digits into a number: v = v * 10 + (t[j] - '0'), then push(v)."],
    solution: ['#include <stdio.h>', '', ...STACK, '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        char t[20];', '        scanf("%s", t);', '        char c = t[0];', "        if (t[1] == '\\0' && (c == '+' || c == '-' || c == '*' || c == '/')) {", '            int b = pop();', '            int a = pop();', "            if (c == '+') push(a + b);", "            else if (c == '-') push(a - b);", "            else if (c == '*') push(a * b);", '            else push(a / b);', '        } else {', '            int v = 0;', "            for (int j = 0; t[j] != '\\0'; j++) {", "                v = v * 10 + (t[j] - '0');", '            }', '            push(v);', '        }', '    }', '    printf("%d\\n", pop());', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'postfix evaluation', selfCheck, programs };
