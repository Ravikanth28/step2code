import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Reading and printing strings": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char city[30];', 'scanf("%s", city);', 'printf("[%s]", city);'],
    input: 'New Delhi',
    check: { type: 'exact', answers: ['[New]'], matchCase: true },
    answer: <p><code>[New]</code>. %s stops reading at the first space, so " Delhi" is left behind in the input.</p>,
  },
  {
    kind: 'Explain',
    q: 'How do you read a whole line, spaces included, like "Ravi Kumar"?',
    check: {
      type: 'points',
      points: [{ label: 'Use fgets(s, size, stdin) or scanf(" %[^\\n]", s)', any: [/fgets|%\[\^\\n\]|\[\^\\n\]|gets/i] }],
    },
    answer: <p>Use <code>fgets(s, sizeof(s), stdin);</code> or <code>scanf(" %[^\n]", s);</code>. Both read up to the end of the line, spaces included.</p>,
  },
  {
    kind: 'Explain',
    q: <>After <code>scanf("%d", &amp;age);</code> a program reads a name line, but the name comes out empty. Why, and how do you fix it?</>,
    check: {
      type: 'points',
      points: [
        { label: 'The Enter (\\n) left after the number is read as the line', any: [/enter|newline|new line|\\n|left (over|behind)|leftover|remain/i] },
        { label: 'Skip it: a space before %[^\\n], or getchar()', any: [/space|getchar|" %|skip|consume|clear|flush|eat/i] },
      ],
    },
    answer: <p>The <b>Enter</b> (the '\n') typed after the number is still waiting, so the line reader reads an empty line. <b>Skip it</b>: write a space before %[^\n] (<code>scanf(" %[^\n]", name)</code>) or call <code>getchar();</code> first.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['puts("Hi");', 'puts("there");'],
    check: { type: 'exact', answers: ['Hi\nthere'], matchCase: true },
    answer: <p><code>Hi</code> and <code>there</code> on two lines: puts adds a new line after the text.</p>,
  },
  {
    kind: 'Explain',
    q: <>Why is there no <code>&amp;</code> in <code>scanf("%s", name);</code>?</>,
    check: {
      type: 'points',
      points: [{ label: 'The array name is already the address of its first box', any: [/address|already|itself|pointer|first (box|element|char)|location/i] }],
    },
    answer: <p>An array's name already gives the <b>address</b> of its first box, so scanf already knows where to write.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'rp-welcome-line',
    level: 'Easy',
    title: 'Welcome a full name',
    task: (
      <p>
        Read a full name, spaces included, and print <code>Welcome, Ravi Kumar!</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char name[60];', '', '    return 0;', '}'],
    tests: [
      { input: 'Ravi Kumar', expect: 'Welcome, Ravi Kumar!\n' },
      { input: 'Anu', expect: 'Welcome, Anu!\n' },
      { input: 'Mary Ann Joseph', expect: 'Welcome, Mary Ann Joseph!\n', hidden: true },
    ],
    hints: ['scanf(" %[^\\n]", name); reads the whole line.', 'printf("Welcome, %s!\\n", name);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char name[60];', '    scanf(" %[^\\n]", name);', '    printf("Welcome, %s!\\n", name);', '    return 0;', '}'],
  },
  {
    id: 'rp-age-then-name',
    level: 'Medium',
    title: 'Number first, then a line',
    task: (
      <p>
        The first line is an age, the second line is a full name. Print <code>Ravi Kumar is 18</code>. Watch out for the leftover Enter!
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int age;', '    char name[60];', '    scanf("%d", &age);', '', '    return 0;', '}'],
    tests: [
      { input: '18\nRavi Kumar', expect: 'Ravi Kumar is 18\n' },
      { input: '20\nAnu', expect: 'Anu is 20\n' },
      { input: '19\nS R Iyer', expect: 'S R Iyer is 19\n', hidden: true },
    ],
    hints: ['The space in " %[^\\n]" skips the Enter left after the number.', 'printf("%s is %d\\n", name, age);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int age;', '    char name[60];', '    scanf("%d", &age);', '    scanf(" %[^\\n]", name);', '    printf("%s is %d\\n", name, age);', '    return 0;', '}'],
  },
  {
    id: 'rp-spell-out',
    level: 'Easy',
    title: 'Spell it out',
    task: (
      <p>
        Read one word and print its letters with a space after each: for <code>cat</code> print <code>c a t </code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[30];', '', '    return 0;', '}'],
    tests: [
      { input: 'cat', expect: 'c a t \n' },
      { input: 'Hi', expect: 'H i \n' },
      { input: 'C', expect: 'C \n', hidden: true },
    ],
    hints: ['scanf("%s", w);', 'Loop until \'\\0\' and printf("%c ", w[i]); then a new line.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[30];', '    scanf("%s", w);', "    for (int i = 0; w[i] != '\\0'; i++) {", '        printf("%c ", w[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'reading and printing strings', selfCheck, programs };
