import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

/** Puts the student's lines inside main(), unless they wrote the whole program. */
const inMain = (code: string) => (/\bmain\s*\(/.test(code) ? code : ['#include <stdio.h>', 'int main() {', code, '    return 0;', '}'].join('\n'));

// Practice for the lesson "Your first C program": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'Why do we write #include <stdio.h> at the top of the program?',
    check: {
      type: 'points',
      points: [
        { label: 'It brings in (includes) the standard input/output header', any: [/include|add|bring|import|attach|link|header|library|file/i] },
        { label: 'So we can use printf / scanf (input and output)', any: [/printf|scanf|input|output|i\/o/i] },
      ],
    },
    answer: <p>It <b>includes the standard input/output header</b> file. Without it the compiler does not know <b>printf</b> and <b>scanf</b>.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This line gives a compile error. What is missing?',
    code: ['printf("Hello")'],
    check: {
      type: 'points',
      points: [{ label: 'The semicolon ; at the end is missing', any: [/semi.?colon|;/i] }],
    },
    answer: <p>The <b>semicolon</b> is missing. Every statement in C ends with <code>;</code>, so it must be <code>printf("Hello");</code></p>,
  },
  {
    kind: 'Find the bug',
    q: 'The compiler says "Printf" is not known. The spelling looks right. What is the problem?',
    code: ['Printf("Hi");'],
    check: {
      type: 'points',
      points: [{ label: 'C is case-sensitive: it must be small p (printf)', any: [/case|capital|small|lower|upper|\bp\b|printf/i] }],
    },
    answer: <p>C is <b>case-sensitive</b>: <code>Printf</code> and <code>printf</code> are different names. Write it with a <b>small p</b>.</p>,
  },
  {
    kind: 'Trace',
    q: 'Without running it, write exactly what this program prints.',
    code: ['#include <stdio.h>', 'int main() {', '    // printf("One ");', '    printf("Two ");', '    /* printf("Three "); */', '    printf("Four");', '    return 0;', '}'],
    check: { type: 'exact', answers: ['Two Four'] },
    answer: <p><code>Two Four</code>. Lines inside comments (<code>//</code> and <code>/* */</code>) are for humans: the computer skips them.</p>,
  },
  {
    kind: 'Write a line',
    q: 'Write the one line of C that prints: I love C',
    check: { type: 'code', wrap: inMain, tests: [{ input: '', expect: 'I love C' }] },
    answer: <p>One correct answer (we put your line inside main and run it):</p>,
    answerCode: ['printf("I love C\\n");'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'soc-hello-world',
    level: 'Easy',
    title: 'Hello, World! from memory',
    task: (
      <p>
        Write the whole program yourself: it prints <code>Hello, World!</code> on one line. Try not to look back at the lesson.
      </p>
    ),
    starter: ['// write the whole program here', ''],
    tests: [{ input: '', expect: 'Hello, World!\n' }],
    hints: ['First line: #include <stdio.h>', 'Then int main() { ... } with printf inside and return 0; at the end.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    printf("Hello, World!\\n");', '    return 0;', '}'],
  },
  {
    id: 'soc-star-box',
    level: 'Easy',
    title: 'Print a box',
    task: (
      <p>
        Print this box exactly, using one printf per line:
        <br />
        <code>*****</code>
        <br />
        <code>* C *</code>
        <br />
        <code>*****</code>
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    // 3 printf lines', '', '    return 0;', '}'],
    tests: [{ input: '', expect: '*****\n* C *\n*****\n' }],
    hints: ['printf("*****\\n");', 'The middle line is star, space, C, space, star.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    printf("*****\\n");', '    printf("* C *\\n");', '    printf("*****\\n");', '    return 0;', '}'],
  },
  {
    id: 'soc-fix-the-program',
    level: 'Medium',
    title: 'Fix the broken program',
    task: (
      <p>
        This program has <b>3 mistakes</b>. Fix them so it prints <code>Welcome to C</code> and then <code>Let us code</code> on the next line.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    printf("Welcome to C\\n")', '    Printf("Let us code\\n");', '    return 0;', ''],
    tests: [{ input: '', expect: 'Welcome to C\nLet us code\n' }],
    hints: ['Look at the end of the first printf line.', 'C is case-sensitive: check the second printf.', 'Every { needs a } to close it.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    printf("Welcome to C\\n");', '    printf("Let us code\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'your first C program', selfCheck, programs };
