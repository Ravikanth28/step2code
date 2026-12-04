import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "if-else": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'In an if-else, when does the else part run? Can both parts run?',
    check: {
      type: 'points',
      points: [
        { label: 'else runs when the condition is false', any: [/false|not true|fails|0\b|zero|wrong/i] },
        { label: 'Only one of the two parts runs, never both', any: [/only one|one of|never both|not both|cannot both|can't both|either|no\b|exactly one/i] },
      ],
    },
    answer: <p>The else part runs only when the condition is <b>false</b>. <b>Only one</b> of the two parts runs, never both.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This prints "Pass" even for 20 marks. Why?',
    code: ['if (marks >= 35);', '{', '    printf("Pass");', '}'],
    check: {
      type: 'points',
      points: [{ label: 'The ; right after if ( ) ends the if, so the block always runs: remove it', any: [/semi.?colon|;/i] }],
    },
    answer: <p>The <b>semicolon</b> after <code>if (marks &gt;= 35)</code> is an empty statement: the if ends there. The block in braces is not part of the if, so it always runs. Remove the <code>;</code>.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print? (Look carefully: there are no braces.)',
    code: ['int x = 3;', 'if (x > 5)', '    printf("A");', '    printf("B");'],
    check: { type: 'exact', answers: ['B'] },
    answer: <p><code>B</code>. Without braces, only the first line after if belongs to it. printf("B") always runs, whatever the indentation says.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a = 10, b = 20;', 'if (a > b)', '    printf("%d", a);', 'else', '    printf("%d", b);'],
    check: { type: 'exact', answers: ['20'] },
    answer: <p><code>20</code>. 10 &gt; 20 is false, so the else prints b.</p>,
  },
  {
    kind: 'Write a program',
    q: 'Write a full program: read a number n and print Even or Odd.',
    check: {
      type: 'code',
      tests: [
        { input: '4', expect: 'Even' },
        { input: '7', expect: 'Odd' },
        { input: '0', expect: 'Even' },
      ],
    },
    answer: <p>Even numbers leave remainder 0 when divided by 2:</p>,
    answerCode: ['#include <stdio.h>', 'int main() {', '    int n;', '    scanf("%d", &n);', '    if (n % 2 == 0) {', '        printf("Even\\n");', '    } else {', '        printf("Odd\\n");', '    }', '    return 0;', '}'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ie-pass-fail',
    level: 'Easy',
    title: 'Pass or fail',
    task: (
      <p>
        Read the marks. 35 or more is a pass. Print <code>Pass</code> or <code>Fail</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int marks;', '    scanf("%d", &marks);', '', '    return 0;', '}'],
    tests: [
      { input: '72', expect: 'Pass\n' },
      { input: '20', expect: 'Fail\n' },
      { input: '35', expect: 'Pass\n' },
      { input: '34', expect: 'Fail\n', hidden: true },
    ],
    hints: ['"35 or more" is marks >= 35.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int marks;', '    scanf("%d", &marks);', '    if (marks >= 35) {', '        printf("Pass\\n");', '    } else {', '        printf("Fail\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'ie-absolute',
    level: 'Easy',
    title: 'Absolute value',
    task: (
      <p>
        Read a whole number. Print its value without the minus sign (its distance from 0), like <code>7</code> for -7. Do not use abs(): use if.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '-7', expect: '7\n' },
      { input: '12', expect: '12\n' },
      { input: '0', expect: '0\n', hidden: true },
    ],
    hints: ['If n is negative, make it positive: n = -n;', 'Then print n.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    if (n < 0) {', '        n = -n;', '    }', '    printf("%d\\n", n);', '    return 0;', '}'],
  },
  {
    id: 'ie-bigger-or-equal',
    level: 'Medium',
    title: 'Bigger, or equal?',
    task: (
      <p>
        Read two numbers. Print <code>Bigger: 9</code> with the bigger number, or <code>Equal</code> if they are the same.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '', '    return 0;', '}'],
    tests: [
      { input: '4 9', expect: 'Bigger: 9\n' },
      { input: '6 6', expect: 'Equal\n' },
      { input: '15 2', expect: 'Bigger: 15\n' },
      { input: '-1 -5', expect: 'Bigger: -1\n', hidden: true },
    ],
    hints: ['Check for equal first: if (a == b).', 'Inside the else, use another if-else to pick the bigger one.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '    if (a == b) {', '        printf("Equal\\n");', '    } else {', '        if (a > b) {', '            printf("Bigger: %d\\n", a);', '        } else {', '            printf("Bigger: %d\\n", b);', '        }', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'if-else', selfCheck, programs };
