import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "else-if ladder and nested if": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int m;', 'scanf("%d", &m);', 'if (m >= 90)', '    printf("A");', 'else if (m >= 75)', '    printf("B");', 'else if (m >= 50)', '    printf("C");', 'else', '    printf("F");'],
    input: '80',
    check: { type: 'exact', answers: ['B'] },
    answer: <p><code>B</code>. 80 &gt;= 90 is false, 80 &gt;= 75 is true, so it prints B and skips the rest of the ladder.</p>,
  },
  {
    kind: 'Explain',
    q: 'With marks = 95, why do three separate ifs (m >= 90, m >= 75, m >= 50) print A, B and C, but an else-if ladder prints only A?',
    check: {
      type: 'points',
      points: [
        { label: 'Separate ifs are each checked, and all three are true', any: [/(separate|each|every|all)[\s\S]{0,60}(check|true|run|test)/i, /(all|three)[\s\S]{0,30}true/i] },
        { label: 'A ladder stops at the first true condition', any: [/(stop|skip|first true|only (one|first)|rest (are|is) (skipped|not)|ignore|leaves)/i] },
      ],
    },
    answer: <p>Separate ifs are <b>each checked</b>, and for 95 all three are true, so all three print. In a ladder, C <b>stops at the first true</b> condition and skips the rest.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int n;', 'scanf("%d", &n);', 'if (n > 0)', '    printf("Positive");', 'else if (n < 0)', '    printf("Negative");', 'else', '    printf("Zero");'],
    input: '-4',
    check: { type: 'exact', answers: ['Negative'] },
    answer: <p><code>Negative</code>. -4 &gt; 0 is false, -4 &lt; 0 is true.</p>,
  },
  {
    kind: 'Trace',
    q: 'The dangling else: what does this print? (If it prints nothing, write: nothing)',
    code: ['int x = 5;', 'if (x > 10)', '    if (x > 20)', '        printf("A");', 'else', '    printf("B");'],
    check: { type: 'exact', answers: ['nothing'] },
    answer: <p><b>Nothing.</b> An else belongs to the <b>nearest</b> if (x &gt; 20), whatever the indentation says. x &gt; 10 is false, so the whole inner part is skipped. Use braces to make it clear.</p>,
  },
  {
    kind: 'Write a program',
    q: 'Write a full program: read three numbers and print the largest one.',
    check: {
      type: 'code',
      numbers: true,
      tests: [
        { input: '3 9 5', expect: '9' },
        { input: '8 2 1', expect: '8' },
        { input: '4 6 7', expect: '7' },
        { input: '5 5 2', expect: '5' },
      ],
    },
    answer: <p>One way, with an else-if ladder:</p>,
    answerCode: ['#include <stdio.h>', 'int main() {', '    int a, b, c;', '    scanf("%d %d %d", &a, &b, &c);', '    if (a >= b && a >= c) {', '        printf("%d\\n", a);', '    } else if (b >= c) {', '        printf("%d\\n", b);', '    } else {', '        printf("%d\\n", c);', '    }', '    return 0;', '}'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ei-grade',
    level: 'Easy',
    title: 'Grade calculator',
    task: (
      <p>
        Read the marks (0 to 100). Print the grade: 90 and above <code>A</code>, 75 to 89 <code>B</code>, 50 to 74 <code>C</code>, below 50 <code>F</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int m;', '    scanf("%d", &m);', '', '    // else-if ladder: highest first', '', '    return 0;', '}'],
    tests: [
      { input: '95', expect: 'A\n' },
      { input: '80', expect: 'B\n' },
      { input: '50', expect: 'C\n' },
      { input: '49', expect: 'F\n' },
      { input: '90', expect: 'A\n', hidden: true },
      { input: '74', expect: 'C\n', hidden: true },
    ],
    hints: ['Check the biggest range first: if (m >= 90) ... else if (m >= 75) ...', 'Because the ladder stops at the first true, you do not need to write m < 90 again.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int m;', '    scanf("%d", &m);', '    if (m >= 90) {', '        printf("A\\n");', '    } else if (m >= 75) {', '        printf("B\\n");', '    } else if (m >= 50) {', '        printf("C\\n");', '    } else {', '        printf("F\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'ei-traffic',
    level: 'Easy',
    title: 'Traffic light',
    task: (
      <p>
        Read one letter: <code>R</code>, <code>Y</code> or <code>G</code>. Print <code>Stop</code>, <code>Wait</code> or <code>Go</code>. For any other letter print <code>Invalid</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char c;', '    scanf(" %c", &c);', '', '    return 0;', '}'],
    tests: [
      { input: 'R', expect: 'Stop\n' },
      { input: 'G', expect: 'Go\n' },
      { input: 'Y', expect: 'Wait\n' },
      { input: 'B', expect: 'Invalid\n', hidden: true },
    ],
    hints: ["Compare characters with single quotes: if (c == 'R')", 'The last else catches every other letter.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char c;', '    scanf(" %c", &c);', "    if (c == 'R') {", '        printf("Stop\\n");', "    } else if (c == 'Y') {", '        printf("Wait\\n");', "    } else if (c == 'G') {", '        printf("Go\\n");', '    } else {', '        printf("Invalid\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'ei-triangle-type',
    level: 'Medium',
    title: 'Type of triangle',
    task: (
      <p>
        Read three sides of a triangle. Print <code>Equilateral</code> (all equal), <code>Isosceles</code> (exactly two equal) or <code>Scalene</code> (all different).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b, c;', '    scanf("%d %d %d", &a, &b, &c);', '', '    return 0;', '}'],
    tests: [
      { input: '5 5 5', expect: 'Equilateral\n' },
      { input: '5 5 3', expect: 'Isosceles\n' },
      { input: '3 4 5', expect: 'Scalene\n' },
      { input: '4 7 7', expect: 'Isosceles\n', hidden: true },
      { input: '6 2 6', expect: 'Isosceles\n', hidden: true },
    ],
    hints: ['Check "all equal" first: a == b && b == c.', 'Then "any two equal": a == b || b == c || a == c.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b, c;', '    scanf("%d %d %d", &a, &b, &c);', '    if (a == b && b == c) {', '        printf("Equilateral\\n");', '    } else if (a == b || b == c || a == c) {', '        printf("Isosceles\\n");', '    } else {', '        printf("Scalene\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'else-if and nested if', selfCheck, programs };
