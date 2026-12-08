import type { Short } from '../types';

const BODY = [
  "if (c >= '0' && c <= '9')",
  "    push(c - '0');",
  'else {',
  '    int b = pop();',
  '    int a = pop();',
  "    if (c == '-') push(a - b);",
  "    if (c == '*') push(a * b);",
  '}',
];

const short: Short = {
  slug: 'postfix-evaluation',
  title: 'Evaluate postfix',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Postfix `8 2 - 3 *`. The {answer}?',
      options: ['2', '18', '-18'],
      answer: 1,
      say: 'Postfix: 8, 2, minus, 3, times. What is the answer?',
      cap: [[4.6, 'A stack does it. Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The shop {bill spike}',
      pic: 'receipt',
      cards: [
        ['Slip on the spike', 'push a number'],
        ['"Add!" → pull top 2', 'operator: pop 2'],
        ['Total slip back on', 'push the result'],
        ['Last slip left', 'the answer'],
      ],
      say: 'Slips go on a spike. To add, pull the top two, then spike the total.',
      cap: [[6.4, 'Last in, first out']],
    },
    {
      kind: 'memory',
      d: 8,
      head: 'The stack is an {array}',
      rows: [
        { label: 'push(8)', cells: 5, vals: ['8'], note: 'top = 0' },
        { label: 'push(2)', cells: 5, vals: ['8', '2'], note: 'top = 1' },
        { label: 'pop()', cells: 5, vals: ['8'], note: 'gives 2, top = 0' },
      ],
      foot: 'push: st[++top] = x   pop: st[top--]',
      say: 'Our stack is an array and top. Push adds, pop takes the top off.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Read {left to right}',
      code: BODY,
      steps: [
        { at: 0.2, ln: 1, vars: [{ n: 'c', t: 'char', v: "'8'" }], stack: { title: 'Stack', v: [] } },
        { at: 1.6, ln: 2, stack: { title: 'Stack', v: ['8'], hl: 0 } },
        { at: 3.3, ln: 1, vars: [{ n: 'c', t: 'char', v: "'2'" }] },
        { at: 4.3, ln: 2, stack: { title: 'Stack', v: ['8', '2'], hl: 1 } },
        { at: 5.6, ln: 1, vars: [{ n: 'c', t: 'char', v: "'-'" }] },
        { at: 6.6, ln: 4, vars: [{ n: 'c', t: 'char', v: "'-'" }, { n: 'b', t: 'int', v: '2', s: 'hot' }], stack: { title: 'Stack', v: ['8'] } },
        {
          at: 7.9,
          ln: 5,
          vars: [
            { n: 'c', t: 'char', v: "'-'" },
            { n: 'b', t: 'int', v: '2' },
            { n: 'a', t: 'int', v: '8', s: 'hot' },
          ],
          stack: { title: 'Stack', v: [] },
        },
        { at: 9.6, ln: 6, stack: { title: 'Stack', v: ['6'], hl: 0 } },
      ],
      say: '8 is a number, push it. 2, push it too. Minus? Pop b, 2, then a, 8, and push 8 minus 2, that is 6.',
      cap: [[7.4, 'First pop = right number']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'One number left = {answer}',
      code: ['char s[] = "82-3*";', "for (i = 0; s[i] != '\\0'; i++) {", '    c = s[i];', '    // number: push it', '    // operator: pop b, pop a, push', '}', 'printf("%d", pop());'],
      steps: [
        { at: 0.2, ln: 3, vars: [{ n: 'c', t: 'char', v: "'3'" }], stack: { title: 'Stack', v: ['6'] }, out: '' },
        { at: 0.9, ln: 4, stack: { title: 'Stack', v: ['6', '3'], hl: 1 } },
        { at: 2, ln: 3, vars: [{ n: 'c', t: 'char', v: "'*'" }] },
        { at: 2.6, ln: 5, vars: [{ n: 'c', t: 'char', v: "'*'" }, { n: 'b', t: 'int', v: '3', s: 'hot' }], stack: { title: 'Stack', v: ['6'] } },
        {
          at: 3.4,
          vars: [
            { n: 'c', t: 'char', v: "'*'" },
            { n: 'b', t: 'int', v: '3' },
            { n: 'a', t: 'int', v: '6', s: 'hot' },
          ],
          stack: { title: 'Stack', v: [] },
        },
        { at: 4.2, stack: { title: 'Stack', v: ['18'], hl: 0 } },
        { at: 5.6, ln: 2, vars: null },
        { at: 7.2, ln: 7, stack: { title: 'Stack', v: [] }, out: '18' },
      ],
      say: '3, push it. Times pops 3 and 6, pushes 18. One number is left: the answer.',
      cap: [[8, 'Answer: 18']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ["`push(c - '0')`", 'a number'],
        ['`b = pop()`', 'the right number first'],
        ['`a = pop()`', 'then the left'],
        ['`push(a - b)`', 'the result goes back'],
      ],
      say: 'Number, push. Operator: pop b, pop a, push the result.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int b = pop();', 'int a = pop();', "if (c == '-') push(b - a);"],
      bad: 3,
      options: ["if (c == '-') push(a - b);", "if (c == '-') push(a + b);"],
      answer: 0,
      why: 'b was popped first, so b is the RIGHT number. Left minus right is a - b, so 8 2 - gives 6.',
      say: 'Bug hunt! 8, 2, minus gives minus 6. Find the wrong line.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int st[50];
int top = -1;
void push(int x) { st[++top] = x; }
int pop() { return st[top--]; }

int evalPostfix(char s[]) {
    for (int i = 0; s[i] != '\\0'; i++) {
        char c = s[i];
        if (c >= '0' && c <= '9') push(c - '0');   // a number: push it
        else {
            int b = pop();          // the RIGHT number comes off first
            int a = pop();          // then the LEFT number
            if (c == '+') push(a + b);
            else if (c == '-') push(a - b);
            else if (c == '*') push(a * b);
            else push(a / b);
        }
    }
    return pop();                   // the one number left
}

int main() {
    char e1[] = "82-3*";
    char e2[] = "23*5+";
    printf("8 2 - 3 *  =  %d\\n", evalPostfix(e1));
    printf("2 3 * 5 +  =  %d\\n", evalPostfix(e2));
    return 0;
}`,
  },
  more: [
    {
      code: ["if (c >= '0' && c <= '9')", '    push(c);', 'else {', '    int b = pop();', '    int a = pop();', "    if (c == '+') push(a + b);", '}'],
      bad: 2,
      options: ["    push(c - '0');", "    push(c + '0');"],
      answer: 0,
      why: "'2' is the character code 50, not the number 2. c - '0' turns a digit character into its number, so 2 3 + gives 5, not 101.",
    },
    {
      code: ['int st[50];', 'int top = -1;', 'void push(int x) { st[++top] = x; }', 'int pop() { return st[--top]; }'],
      bad: 4,
      options: ['int pop() { return st[top--]; }', 'int pop() { return st[top++]; }'],
      answer: 0,
      why: 'top is the index of the top item. Read it first, then move down: st[top--].',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    char s[] = "82-3*";',
      '    int st[5];',
      '    int top = -1;',
      "    for (int i = 0; s[i] != '\\0'; i++) {",
      '        char c = s[i];',
      "        if (c >= '0' && c <= '9') {",
      "            st[++top] = c - '0';",
      '        } else {',
      '            int b = st[top--];',
      '            int a = st[top--];',
      "            if (c == '-') st[++top] = a - b;",
      "            if (c == '*') st[++top] = a * b;",
      '        }',
      '    }',
      '    printf("%d\\n", st[top]);',
      '    return 0;',
      '}',
    ],
    loopLine: 6,
    watch: ['i', 'top'],
    task: 'Fill i, top and T/F at every check.',
  },
};
export default short;
