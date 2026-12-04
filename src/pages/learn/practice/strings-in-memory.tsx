import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Strings in memory": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[10] = "cat";', 'printf("%d %d", (int)sizeof(s), (int)strlen(s));'],
    check: { type: 'exact', answers: ['10 3'] },
    answer: <p><code>10 3</code>. sizeof counts all 10 boxes of the array; strlen counts only the letters before '\0'.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "AB";', 'printf("%d %d %d", s[0], s[1], s[2]);'],
    check: { type: 'exact', answers: ['65 66 0'] },
    answer: <p><code>65 66 0</code>. Each box holds a number: the ASCII code of the letter. The last box is '\0', which is 0.</p>,
  },
  {
    kind: 'Trace',
    q: 'The stop sign moves. What does this print?',
    code: ['char s[] = "hello";', "s[2] = '\\0';", 'printf("%s", s);'],
    check: { type: 'exact', answers: ['he'] },
    answer: <p><code>he</code>. %s stops at the first '\0', which is now in box 2. The "llo" is still in memory but not printed.</p>,
  },
  {
    kind: 'Explain',
    q: 'What is the difference between sizeof(s) and strlen(s)?',
    check: {
      type: 'points',
      points: [
        { label: 'sizeof gives the size of the whole array (all boxes, \\0 and spare ones too)', any: [/sizeof[\s\S]{0,80}(array|box|all|total|memory|byte|declared|space|including|\\0|null)/i] },
        { label: 'strlen counts only the letters before \\0', any: [/strlen[\s\S]{0,80}(letter|char|before|until|till|without|excluding|not.*\\0|text|actual)/i] },
      ],
    },
    answer: <p><b>sizeof</b> gives the size of the whole array in bytes: every box, including '\0' and unused ones. <b>strlen</b> counts only the letters before the '\0'.</p>,
  },
  {
    kind: 'Write a line',
    q: 'How many bytes does one char take in memory?',
    check: { type: 'exact', answers: ['1', '1 byte', 'one', 'one byte'] },
    answer: <p><b>1 byte</b>. So a string of n letters takes n + 1 bytes (with '\0').</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'sm-ascii-codes',
    level: 'Easy',
    title: 'The numbers behind the letters',
    task: (
      <p>
        Read a word and print each letter with its ASCII code, one per line: for <code>Hi</code> print <code>H 72</code> then <code>i 105</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[30];', '    scanf("%s", w);', '', '    return 0;', '}'],
    tests: [
      { input: 'Hi', expect: 'H 72\ni 105\n' },
      { input: 'abc', expect: 'a 97\nb 98\nc 99\n' },
      { input: 'Z9', expect: 'Z 90\n9 57\n', hidden: true },
    ],
    hints: ['A char printed with %d shows its code.', 'printf("%c %d\\n", w[i], w[i]);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[30];', '    scanf("%s", w);', "    for (int i = 0; w[i] != '\\0'; i++) {", '        printf("%c %d\\n", w[i], w[i]);', '    }', '    return 0;', '}'],
  },
  {
    id: 'sm-cut-word',
    level: 'Medium',
    title: 'Move the stop sign',
    task: (
      <p>
        Read a word and a number n (n is not more than the length). Keep only the first n letters by putting <code>'\0'</code> in box n, then print the word with %s.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int n;', '    scanf("%s %d", w, &n);', '', '    return 0;', '}'],
    tests: [
      { input: 'hello 2', expect: 'he\n' },
      { input: 'program 4', expect: 'prog\n' },
      { input: 'cat 3', expect: 'cat\n', hidden: true },
    ],
    hints: ["w[n] = '\\0';", 'printf("%s\\n", w);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int n;', '    scanf("%s %d", w, &n);', "    w[n] = '\\0';", '    printf("%s\\n", w);', '    return 0;', '}'],
  },
  {
    id: 'sm-code-sum',
    level: 'Medium',
    title: 'Add up the codes',
    task: (
      <p>
        Read a word and add up the ASCII codes of its letters. For <code>abc</code> print <code>Sum: 294</code> (97 + 98 + 99). Also print the bytes the word needs with its '\0': <code>Bytes: 4</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int sum = 0, n = 0;', '    scanf("%s", w);', '', '    return 0;', '}'],
    tests: [
      { input: 'abc', expect: 'Sum: 294\nBytes: 4\n' },
      { input: 'A', expect: 'Sum: 65\nBytes: 2\n' },
      { input: 'Hi5', expect: 'Sum: 230\nBytes: 4\n', hidden: true },
    ],
    hints: ['In the loop: sum += w[n]; n++;', 'Bytes is n + 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int sum = 0, n = 0;', '    scanf("%s", w);', "    while (w[n] != '\\0') {", '        sum += w[n];', '        n++;', '    }', '    printf("Sum: %d\\n", sum);', '    printf("Bytes: %d\\n", n + 1);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'strings in memory', selfCheck, programs };
