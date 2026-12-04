import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Infix to postfix": written self-check questions and programs.
const PREC = ['int prec(char c) {', "    if (c == '*' || c == '/') return 2;", "    if (c == '+' || c == '-') return 1;", '    return 0;', '}'];
const TO_POSTFIX = [
  'char st[50];',
  'int top = -1;',
  '',
  ...PREC,
  '',
  'void toPostfix(char s[]) {',
  "    for (int i = 0; s[i] != '\\0'; i++) {",
  '        char c = s[i];',
  "        if (c >= 'a' && c <= 'z') {",
  '            printf("%c", c);',
  "        } else if (c == '(') {",
  '            st[++top] = c;',
  "        } else if (c == ')') {",
  "            while (st[top] != '(')",
  '                printf("%c", st[top--]);',
  '            top--;',
  '        } else {',
  '            while (top >= 0 && prec(st[top]) >= prec(c))',
  '                printf("%c", st[top--]);',
  '            st[++top] = c;',
  '        }',
  '    }',
  '    while (top >= 0)',
  '        printf("%c", st[top--]);',
  '}',
];
const prog = (e: string) => ['#include <stdio.h>', '', ...TO_POSTFIX, '', 'int main() {', `    toPostfix("${e}");`, '    return 0;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: prog('a+b*c'),
    check: { type: 'exact', answers: ['abc*+'] },
    answer: <p><code>abc*+</code>. × is stronger than +, so it waits on top of + and leaves first.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same code with brackets. What does it print?',
    code: prog('(a+b)*c'),
    check: { type: 'exact', answers: ['ab+c*'] },
    answer: <p><code>ab+c*</code>. The ')' pushes + out before × arrives, so a + b is done first.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Convert <code>a*b+c</code> to postfix by hand.</>,
    check: { type: 'exact', answers: ['ab*c+'] },
    answer: <p><code>ab*c+</code>. When + arrives, the stronger × on the stack leaves first.</p>,
  },
  {
    kind: 'Explain',
    q: <>The code pops while the top has <b>greater or equal</b> precedence (<code>&gt;=</code>). Why also equal? Think of <code>a-b-c</code>.</>,
    check: {
      type: 'points',
      points: [{ label: 'Operators of the same level work left to right: a-b-c is (a-b)-c, so ab-c-; with > only you would get abc-- = a-(b-c)', any: [/left to right|left-to-right|(a\s*-\s*b)\s*\)?\s*-\s*c|ab-c-|first (one|minus|operator)[\s\S]{0,30}first|abc--|a\s*-\s*\(\s*b\s*-\s*c\s*\)|earlier (one|operator)/i] }],
    },
    answer: <p>Operators of the <b>same level go left to right</b>: a − b − c means (a − b) − c, which is <code>ab-c-</code>. With only <code>&gt;</code>, the first − would stay and you would get <code>abc--</code>, which means a − (b − c).</p>,
  },
  {
    kind: 'Explain',
    q: <>What happens when the code reads a <code>)</code>?</>,
    check: {
      type: 'points',
      points: [
        { label: 'Pop and print operators until the matching (', any: [/(pop|print|output|out)[\s\S]{0,50}(until|till|up to|reach)[\s\S]{0,30}\(|until[\s\S]{0,20}(open|\()/i] },
        { label: 'Then throw the ( away: brackets are never printed', any: [/(throw|discard|remove|drop|pop)[\s\S]{0,30}(\(|open|bracket)|bracket[\s\S]{0,30}(never|not) (print|output)|not printed|never printed/i] },
      ],
    },
    answer: <p>It <b>pops and prints operators until it reaches the matching (</b>, then <b>throws the ( away</b>. Brackets are never printed: postfix does not need them.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ip-left-to-right',
    level: 'Easy',
    mem: true,
    title: 'Plus and minus, left to right',
    task: (
      <p>
        Read an expression of single digits with only + and −, like <code>9-3+2</code>. Work it out left to right (the reason same-level operators pop each other) and print the answer: <code>8</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[50];', '    scanf("%s", s);', '', '    return 0;', '}'],
    tests: [
      { input: '9-3+2', expect: '8\n' },
      { input: '5', expect: '5\n' },
      { input: '1-2-3', expect: '-4\n', hidden: true },
      { input: '4+4+4-1', expect: '11\n', hidden: true },
    ],
    hints: ["result = s[0] - '0'. Then look at pairs: the operator at s[i], the digit at s[i + 1].", 'Step i by 2 each time.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[50];', '    scanf("%s", s);', "    int result = s[0] - '0';", "    for (int i = 1; s[i] != '\\0'; i += 2) {", "        int d = s[i + 1] - '0';", "        if (s[i] == '+') {", '            result += d;', '        } else {', '            result -= d;', '        }', '    }', '    printf("%d\\n", result);', '    return 0;', '}'],
  },
  {
    id: 'ip-convert',
    level: 'Medium',
    mem: true,
    title: 'Infix to postfix',
    task: (
      <p>
        Read an infix expression of letters a–z, + − × ÷ and brackets. Print it in postfix. <code>prec()</code> and the char stack are ready.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'char st[50];', 'int top = -1;', '', ...PREC, '', 'int main() {', '    char s[50];', '    scanf("%s", s);', '', '    printf("\\n");', '    return 0;', '}'],
    tests: [
      { input: 'a+b*c', expect: 'abc*+\n' },
      { input: '(a+b)*c', expect: 'ab+c*\n' },
      { input: 'a-b-c', expect: 'ab-c-\n', hidden: true },
      { input: 'a*(b+c)/d', expect: 'abc+*d/\n', hidden: true },
      { input: 'x', expect: 'x\n', hidden: true },
    ],
    hints: ["Letter: print it. '(': push. ')': pop and print until '(', then pop the '('.", 'Operator: while the top has prec >= this one, pop and print; then push it. At the end pop and print everything.'],
    solution: ['#include <stdio.h>', '', ...TO_POSTFIX, '', 'int main() {', '    char s[50];', '    scanf("%s", s);', '    toPostfix(s);', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'ip-calculate',
    level: 'Hard',
    mem: true,
    title: 'Convert, then calculate',
    task: (
      <p>
        Read an infix expression of single <b>digits</b>, + − × ÷ and brackets. Print the postfix, then work it out: <code>2+3*4</code> prints <code>Postfix: 234*+</code> and <code>Value: 14</code>. Keep the postfix in a string, then evaluate it with a second (int) stack.
      </p>
    ),
    starter: ['#include <stdio.h>', '', ...PREC, '', 'int main() {', '    char s[50];', '    scanf("%s", s);', '', '    return 0;', '}'],
    tests: [
      { input: '2+3*4', expect: 'Postfix: 234*+\nValue: 14\n' },
      { input: '(2+3)*4', expect: 'Postfix: 23+4*\nValue: 20\n' },
      { input: '8/2-3', expect: 'Postfix: 82/3-\nValue: 1\n', hidden: true },
      { input: '9-(4-2)', expect: 'Postfix: 942--\nValue: 7\n', hidden: true },
    ],
    hints: ["Same conversion as before, but digits instead of letters, and add each output character to out[k++]. End it with out[k] = '\\0'.", 'Then walk out[] with an int stack: digit push, operator b = pop, a = pop, push(a op b).'],
    solution: ['#include <stdio.h>', '', ...PREC, '', 'int main() {', '    char s[50], out[50], ops[50];', '    int k = 0, top = -1;', '    scanf("%s", s);', "    for (int i = 0; s[i] != '\\0'; i++) {", '        char c = s[i];', "        if (c >= '0' && c <= '9') {", '            out[k++] = c;', "        } else if (c == '(') {", '            ops[++top] = c;', "        } else if (c == ')') {", "            while (ops[top] != '(')", '                out[k++] = ops[top--];', '            top--;', '        } else {', '            while (top >= 0 && prec(ops[top]) >= prec(c))', '                out[k++] = ops[top--];', '            ops[++top] = c;', '        }', '    }', '    while (top >= 0)', '        out[k++] = ops[top--];', "    out[k] = '\\0';", '    printf("Postfix: %s\\n", out);', '    int st[50];', '    int t = -1;', '    for (int i = 0; i < k; i++) {', '        char c = out[i];', "        if (c >= '0' && c <= '9') {", "            st[++t] = c - '0';", '        } else {', '            int b = st[t--];', '            int a = st[t--];', "            if (c == '+') st[++t] = a + b;", "            else if (c == '-') st[++t] = a - b;", "            else if (c == '*') st[++t] = a * b;", '            else st[++t] = a / b;', '        }', '    }', '    printf("Value: %d\\n", st[t]);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'infix to postfix', selfCheck, programs };
