import type { Short } from '../types';

const BODY = [
  "if (c >= 'a' && c <= 'z')",
  '    out[k++] = c;',
  'else {',
  '    while (top >= 0 &&',
  '      prec(peek()) >= prec(c))',
  '        out[k++] = pop();',
  '    push(c);',
  '}',
];
const IN1 = ['a', '+', 'b', '*', 'c'];
const IN2 = ['a', '*', 'b', '+', 'c'];
const IN3 = ['(', 'a', '+', 'b', ')', '*', 'c'];
const S = (v: string[], hl?: number) => ({ title: 'Stack', v, hl });

const short: Short = {
  slug: 'infix-to-postfix',
  title: 'Infix to postfix',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '`a + b * c` in {postfix}?',
      options: ['a b + c *', 'a b c * +'],
      answer: 1,
      say: 'Turn a plus b times c into postfix. Which one is right?',
      cap: [[4.6, 'Times runs first. Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Postfix has {BODMAS} built in',
      pic: 'school',
      pic2: 'calculator',
      cards: [
        ['BODMAS: × before +', 'precedence'],
        ['a + b × c', 'infix'],
        ['a b c × +', 'postfix'],
        ['Letters keep order', 'only operators move'],
      ],
      say: 'BODMAS says times before plus. Postfix keeps that order: a b c times plus.',
      cap: [[6.4, 'No brackets, no rules']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Operators {wait} on a stack',
      code: BODY,
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 'in', v: IN1, hl: [0] }, { name: 'out', v: [] }], stack: S([]) },
        { at: 0.8, ln: 2, arr: [{ name: 'in', v: IN1, hl: [0] }, { name: 'out', v: ['a'] }] },
        { at: 2, ln: 4, arr: [{ name: 'in', v: IN1, hl: [1], ok: [0] }, { name: 'out', v: ['a'] }] },
        { at: 2.8, ln: 7, stack: S(['+'], 0) },
        { at: 3.6, ln: 2, arr: [{ name: 'in', v: IN1, hl: [2], ok: [0, 1] }, { name: 'out', v: ['a', 'b'] }] },
        { at: 4.6, ln: 5, arr: [{ name: 'in', v: IN1, hl: [3], ok: [0, 1, 2] }, { name: 'out', v: ['a', 'b'] }] },
        { at: 6.4, ln: 7, stack: S(['+', '*'], 1) },
        { at: 8.2, ln: 2, arr: [{ name: 'in', v: IN1, hl: [4], ok: [0, 1, 2, 3] }, { name: 'out', v: ['a', 'b', 'c'] }] },
        { at: 9.6, ln: null, arr: [{ name: 'in', v: IN1, ok: [0, 1, 2, 3, 4] }, { name: 'out', v: ['a', 'b', 'c', '*'] }], stack: S(['+']) },
        { at: 10.6, arr: [{ name: 'in', v: IN1, ok: [0, 1, 2, 3, 4] }, { name: 'out', v: ['a', 'b', 'c', '*', '+'], ok: [0, 1, 2, 3, 4] }], stack: S([]) },
      ],
      say: 'Letters go straight out, operators wait on the stack. Times is stronger than plus, so it sits on top. At the end, pop them all.',
      cap: [[12, 'a b c * +']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Stronger or equal {leaves first}',
      code: BODY,
      steps: [
        { at: 0.2, arr: [{ name: 'in', v: IN2, ok: [0, 1, 2] }, { name: 'out', v: ['a', 'b'] }], stack: S(['*']) },
        { at: 3.2, ln: 4, arr: [{ name: 'in', v: IN2, hl: [3], ok: [0, 1, 2] }, { name: 'out', v: ['a', 'b'] }] },
        { at: 4.6, ln: 5, stack: S(['*'], 0) },
        { at: 6, ln: 6, arr: [{ name: 'in', v: IN2, hl: [3], ok: [0, 1, 2] }, { name: 'out', v: ['a', 'b', '*'] }], stack: S([]) },
        { at: 7, ln: 7, stack: S(['+'], 0) },
        { at: 8, ln: 2, arr: [{ name: 'in', v: IN2, hl: [4], ok: [0, 1, 2, 3] }, { name: 'out', v: ['a', 'b', '*', 'c'] }] },
        { at: 8.9, ln: null, arr: [{ name: 'in', v: IN2, ok: [0, 1, 2, 3, 4] }, { name: 'out', v: ['a', 'b', '*', 'c', '+'], ok: [0, 1, 2, 3, 4] }], stack: S([]) },
      ],
      say: 'Now a times b plus c. When plus arrives, times is stronger, so times leaves first.',
      cap: [[9, 'a b * c +']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Brackets are a {wall}',
      code: ["if (c == '(') push(c);", "else if (c == ')') {", "    while (peek() != '(')", '        out[k++] = pop();', '    pop();   // drop the (', '}'],
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 'in', v: IN3, hl: [0] }, { name: 'out', v: [] }], stack: S(['('], 0) },
        { at: 1.4, ln: null, arr: [{ name: 'in', v: IN3, ok: [0, 1, 2, 3] }, { name: 'out', v: ['a', 'b'] }], stack: S(['(', '+'], 1) },
        { at: 3, ln: 2, arr: [{ name: 'in', v: IN3, hl: [4], ok: [0, 1, 2, 3] }, { name: 'out', v: ['a', 'b'] }] },
        { at: 3.8, ln: 4, arr: [{ name: 'in', v: IN3, hl: [4], ok: [0, 1, 2, 3] }, { name: 'out', v: ['a', 'b', '+'] }], stack: S(['('], 0) },
        { at: 5.2, ln: 5, stack: S([]) },
        { at: 6.6, ln: null, arr: [{ name: 'in', v: IN3, ok: [0, 1, 2, 3, 4, 5, 6] }, { name: 'out', v: ['a', 'b', '+', 'c', '*'], ok: [0, 1, 2, 3, 4] }] },
      ],
      say: 'Open bracket is a wall. Close bracket pops down to it, then both brackets vanish.',
      cap: [[7, '(a+b)*c → a b + c *']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['letter', 'straight to `out`'],
        ['operator', 'pop stronger or equal, push'],
        ['`)`', 'pop down to `(`'],
        ['end', 'pop everything'],
      ],
      say: 'Letters out, operators wait, stronger or equal leave first.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['while (top >= 0 &&', '       prec(peek()) > prec(c))', '    out[k++] = pop();', 'push(c);'],
      bad: 2,
      options: ['       prec(peek()) >= prec(c))', '       prec(peek()) < prec(c))'],
      answer: 0,
      why: 'a - b + c means (a - b) + c. An EQUAL operator on the stack must leave first, so use >=.',
      say: 'Bug hunt! a minus b plus c comes out wrong. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

char st[50];
int top = -1;
void push(char c) { st[++top] = c; }
char pop() { return st[top--]; }
char peek() { return st[top]; }
int prec(char c) {
    if (c == '*' || c == '/') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;                       // ( is the weakest
}

void toPostfix(char s[], char out[]) {
    int k = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        char c = s[i];
        if (c >= 'a' && c <= 'z') out[k++] = c;        // letter: straight out
        else if (c == '(') push(c);
        else if (c == ')') {
            while (peek() != '(') out[k++] = pop();    // down to the (
            pop();                                      // drop the (
        } else {
            while (top >= 0 && prec(peek()) >= prec(c)) out[k++] = pop();
            push(c);
        }
    }
    while (top >= 0) out[k++] = pop();                  // empty the stack
    out[k] = '\\0';
}

int main() {
    char e1[] = "a+b*c";
    char e2[] = "a*b+c";
    char e3[] = "(a+b)*c";
    char out[20];
    toPostfix(e1, out);
    printf("%s  ->  %s\\n", e1, out);
    toPostfix(e2, out);
    printf("%s  ->  %s\\n", e2, out);
    toPostfix(e3, out);
    printf("%s  ->  %s\\n", e3, out);
    return 0;
}`,
  },
  more: [
    {
      code: ["else if (c == ')') {", "    while (peek() != '(')", '        out[k++] = pop();', '    out[k++] = pop();', '}'],
      bad: 4,
      options: ['    pop();', '    push(c);'],
      answer: 0,
      why: 'The ( must be thrown away, not written out. Postfix never has brackets.',
    },
    {
      code: ['// input ended: empty the stack', 'while (top > 0)', '    out[k++] = pop();', "out[k] = '\\0';"],
      bad: 2,
      options: ['while (top >= 0)', 'while (top < 0)'],
      answer: 0,
      why: 'The bottom operator sits at index 0. top > 0 stops too early and leaves it on the stack.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int prec(char c) {',
      "    if (c == '*' || c == '/') return 2;",
      "    if (c == '+' || c == '-') return 1;",
      '    return 0;',
      '}',
      '',
      'int main() {',
      '    char s[] = "a+b*c";',
      '    char st[5];',
      '    char out[10];',
      '    int top = -1;',
      '    int k = 0;',
      "    for (int i = 0; s[i] != '\\0'; i++) {",
      '        char c = s[i];',
      "        if (c >= 'a' && c <= 'z') {",
      '            out[k++] = c;',
      '        } else {',
      '            while (top >= 0 && prec(st[top]) >= prec(c)) out[k++] = st[top--];',
      '            st[++top] = c;',
      '        }',
      '    }',
      '    while (top >= 0) out[k++] = st[top--];',
      "    out[k] = '\\0';",
      '    printf("%s\\n", out);',
      '    return 0;',
      '}',
    ],
    loopLine: 14,
    watch: ['i', 'k', 'top'],
    task: 'Fill i, k, top and T/F at every check.',
  },
};
export default short;
