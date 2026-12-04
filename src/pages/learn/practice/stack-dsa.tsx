import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Stack": written self-check questions and programs.
const STACK = ['int st[10];', 'int top = -1;', '', 'void push(int x) {', '    top++;', '    st[top] = x;', '}', '', 'int pop() {', '    int x = st[top];', '    top--;', '    return x;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', ...STACK, '', 'int main() {', '    push(1);', '    push(2);', '    push(3);', '    pop();', '    push(4);', '    while (top >= 0)', '        printf("%d ", pop());', '    return 0;', '}'],
    check: { type: 'exact', answers: ['4 2 1'] },
    answer: <p><code>4 2 1</code>. 3 was popped earlier; 4 went on top, so it comes off first.</p>,
  },
  {
    kind: 'Write a line',
    q: 'What does LIFO stand for?',
    check: { type: 'exact', answers: ['last in first out', 'last in, first out', 'last-in first-out', 'last-in, first-out'] },
    answer: <p><b>Last In, First Out</b>: the newest item is the first to come out.</p>,
  },
  {
    kind: 'Explain',
    q: 'What are stack overflow and stack underflow, and how does a program check for them?',
    check: {
      type: 'points',
      points: [
        { label: 'Overflow: pushing onto a full stack (top == size - 1)', any: [/overflow[^.,;]{0,60}(full|size|max|capacity)|(full|size\s*-\s*1|max)[^.,;]{0,40}overflow/i] },
        { label: 'Underflow: popping from an empty stack (top == -1)', any: [/underflow[^.,;]{0,60}(empty|-1|nothing)|(empty|top\s*==\s*-1)[^.,;]{0,40}underflow/i] },
      ],
    },
    answer: <p><b>Overflow</b>: push on a <b>full</b> stack; check <code>top == SIZE - 1</code> before pushing. <b>Underflow</b>: pop from an <b>empty</b> stack; check <code>top == -1</code> before popping.</p>,
  },
  {
    kind: 'Trace',
    q: 'A bracket checker on "(()". What does this print?',
    code: ['char s[] = "(()";', 'int top = -1, ok = 1;', "for (int i = 0; s[i] != '\\0'; i++) {", "    if (s[i] == '(')", '        top++;', '    else if (top == -1)', '        ok = 0;', '    else', '        top--;', '}', 'if (top != -1)', '    ok = 0;', 'printf("%d", ok);'],
    check: { type: 'exact', answers: ['0'] },
    answer: <p><code>0</code>. One '(' is still on the stack at the end, so the brackets are not balanced.</p>,
  },
  {
    kind: 'Explain',
    q: 'How can a stack reverse a word?',
    check: {
      type: 'points',
      points: [{ label: 'Push every letter, then pop them all: they come out in reverse order', any: [/push[\s\S]{0,60}pop|pop[\s\S]{0,60}reverse|last (letter|char)[\s\S]{0,30}first/i] }],
    },
    answer: <p><b>Push</b> every letter, then <b>pop</b> them all. The last letter pushed comes out first, so the word comes out reversed.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'stk-reverse-word',
    level: 'Easy',
    title: 'Reverse a word with a stack',
    task: (
      <p>
        Read a word. Push each letter onto a char stack, then pop them all to print the word reversed.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'char st[100];', 'int top = -1;', '', 'int main() {', '    char w[100];', '    scanf("%s", w);', '', '    return 0;', '}'],
    tests: [
      { input: 'stack', expect: 'kcats\n' },
      { input: 'ab', expect: 'ba\n' },
      { input: 'x', expect: 'x\n', hidden: true },
    ],
    hints: ["Push: for each letter, top++; st[top] = w[i];", 'Pop: while (top >= 0) { printf("%c", st[top]); top--; }'],
    solution: ['#include <stdio.h>', '', 'char st[100];', 'int top = -1;', '', 'int main() {', '    char w[100];', '    scanf("%s", w);', "    for (int i = 0; w[i] != '\\0'; i++) {", '        top++;', '        st[top] = w[i];', '    }', '    while (top >= 0) {', '        printf("%c", st[top]);', '        top--;', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'stk-operations',
    level: 'Medium',
    title: 'A stack of size 3',
    task: (
      <p>
        A stack holds at most 3 numbers. Read n commands: <code>1 x</code> pushes x (print <code>Overflow</code> if full), <code>2</code> pops and prints the value (print <code>Underflow</code> if empty). At the end print <code>Top: 5</code>, or <code>Empty</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int st[3];', 'int top = -1;', '', 'int main() {', '    int n, cmd, x;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '4 1 5 1 8 2 2', expect: '8\n5\nEmpty\n' },
      { input: '5 1 1 1 2 1 3 1 4 2', expect: 'Overflow\n3\nTop: 2\n' },
      { input: '2 2 1 9', expect: 'Underflow\nTop: 9\n', hidden: true },
    ],
    hints: ['cmd 1: if (top == 2) Overflow; else st[++top] = x;', 'cmd 2: if (top == -1) Underflow; else print st[top--];'],
    solution: ['#include <stdio.h>', '', 'int st[3];', 'int top = -1;', '', 'int main() {', '    int n, cmd, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &cmd);', '        if (cmd == 1) {', '            scanf("%d", &x);', '            if (top == 2) {', '                printf("Overflow\\n");', '            } else {', '                top++;', '                st[top] = x;', '            }', '        } else {', '            if (top == -1) {', '                printf("Underflow\\n");', '            } else {', '                printf("%d\\n", st[top]);', '                top--;', '            }', '        }', '    }', '    if (top == -1) {', '        printf("Empty\\n");', '    } else {', '        printf("Top: %d\\n", st[top]);', '    }', '    return 0;', '}'],
  },
  {
    id: 'stk-brackets',
    level: 'Hard',
    title: 'Balanced brackets',
    task: (
      <p>
        Read a string of brackets <code>( ) [ ] {'{ }'}</code>. Print <code>Balanced</code> if every bracket closes in the right order, else <code>Not balanced</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'char st[100];', 'int top = -1;', '', 'int main() {', '    char s[100];', '    int ok = 1;', '    scanf("%s", s);', '', '    return 0;', '}'],
    tests: [
      { input: '{[()]}', expect: 'Balanced\n' },
      { input: '([)]', expect: 'Not balanced\n' },
      { input: '((', expect: 'Not balanced\n' },
      { input: '())', expect: 'Not balanced\n', hidden: true },
      { input: '()[]{}', expect: 'Balanced\n', hidden: true },
    ],
    hints: ['Opening bracket: push it.', 'Closing bracket: the stack must not be empty and the top must be the matching opener; pop it. Otherwise ok = 0.', 'At the end the stack must be empty too.'],
    solution: ['#include <stdio.h>', '', 'char st[100];', 'int top = -1;', '', 'int main() {', '    char s[100];', '    int ok = 1;', '    scanf("%s", s);', "    for (int i = 0; s[i] != '\\0'; i++) {", '        char c = s[i];', "        if (c == '(' || c == '[' || c == '{') {", '            top++;', '            st[top] = c;', '        } else {', "            char want = c == ')' ? '(' : c == ']' ? '[' : '{';", '            if (top == -1 || st[top] != want) {', '                ok = 0;', '                break;', '            }', '            top--;', '        }', '    }', '    if (top != -1) {', '        ok = 0;', '    }', '    if (ok) {', '        printf("Balanced\\n");', '    } else {', '        printf("Not balanced\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'stacks', selfCheck, programs };
