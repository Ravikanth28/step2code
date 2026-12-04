import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "What is a string?": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'How many char boxes does the text "Hello" need in C?',
    check: { type: 'exact', answers: ['6', '6 boxes'] },
    answer: <p><b>6</b>: 5 letters plus the hidden <code>'\0'</code> at the end.</p>,
  },
  {
    kind: 'Explain',
    q: <>What is the <code>'\0'</code> at the end of a string for?</>,
    check: {
      type: 'points',
      points: [{ label: 'It marks where the text ends (the stop sign)', any: [/end|stop|finish|last|where.*(text|string).*(ends|over)|terminat|null/i] }],
    },
    answer: <p>It is the <b>stop sign</b>: it marks where the text <b>ends</b>. printf("%s") and every string loop stop when they reach it.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "Hi";', 'printf("%c%c", s[1], s[0]);'],
    check: { type: 'exact', answers: ['iH'], matchCase: true },
    answer: <p><code>iH</code>. s[0] is 'H' and s[1] is 'i'; they are printed in the order s[1], s[0].</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char name[10] = "Ravi";', 'printf("Hello, %s!", name);'],
    check: { type: 'exact', answers: ['Hello, Ravi!'], matchCase: true },
    answer: <p><code>Hello, Ravi!</code>. %s prints the letters of name until the '\0'.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "cat";', "for (int i = 0; s[i] != '\\0'; i++)", '    printf("%c-", s[i]);'],
    check: { type: 'exact', answers: ['c-a-t-'] },
    answer: <p><code>c-a-t-</code>. The loop visits s[0], s[1], s[2] and stops at the '\0'.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ws-hello-name',
    level: 'Easy',
    title: 'Hello, name!',
    task: (
      <p>
        Read one name (a single word) into a char array and print <code>Hello, Ravi!</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char name[30];', '', '    return 0;', '}'],
    tests: [
      { input: 'Ravi', expect: 'Hello, Ravi!\n' },
      { input: 'Meena', expect: 'Hello, Meena!\n' },
      { input: 'Al', expect: 'Hello, Al!\n', hidden: true },
    ],
    hints: ['scanf("%s", name); — no & for an array.', 'printf("Hello, %s!\\n", name);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char name[30];', '    scanf("%s", name);', '    printf("Hello, %s!\\n", name);', '    return 0;', '}'],
  },
  {
    id: 'ws-letter-lines',
    level: 'Easy',
    title: 'One letter per line',
    task: (
      <p>
        Read a word and print each letter on its own line, using a loop that stops at <code>'\0'</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[30];', '    scanf("%s", w);', '', '    return 0;', '}'],
    tests: [
      { input: 'cat', expect: 'c\na\nt\n' },
      { input: 'Go', expect: 'G\no\n' },
      { input: 'x', expect: 'x\n', hidden: true },
    ],
    hints: ["for (int i = 0; w[i] != '\\0'; i++)", 'printf("%c\\n", w[i]);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[30];', '    scanf("%s", w);', "    for (int i = 0; w[i] != '\\0'; i++) {", '        printf("%c\\n", w[i]);', '    }', '    return 0;', '}'],
  },
  {
    id: 'ws-boxes-needed',
    level: 'Medium',
    title: 'How many boxes?',
    task: (
      <p>
        Read a word. Count its letters with a loop (no strlen) and print how many char boxes it needs, counting the '\0': for <code>Hello</code> print <code>Boxes needed: 6</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int n = 0;', '    scanf("%s", w);', '', '    return 0;', '}'],
    tests: [
      { input: 'Hello', expect: 'Boxes needed: 6\n' },
      { input: 'C', expect: 'Boxes needed: 2\n' },
      { input: 'programming', expect: 'Boxes needed: 12\n', hidden: true },
    ],
    hints: ["while (w[n] != '\\0') n++;", 'The answer is n + 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int n = 0;', '    scanf("%s", w);', "    while (w[n] != '\\0') {", '        n++;', '    }', '    printf("Boxes needed: %d\\n", n + 1);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'strings', selfCheck, programs };
