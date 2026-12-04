import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Characters and ASCII": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ["printf(\"%d %c\", 'A', 'a' - 32);"],
    check: { type: 'exact', answers: ['65 A'], matchCase: true },
    answer: <p><code>65 A</code>. 'A' is 65. 'a' is 97, and 97 − 32 = 65, which is 'A'.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ["char d = '7';", "printf(\"%d %d\", d, d - '0');"],
    check: { type: 'exact', answers: ['55 7'] },
    answer: <p><code>55 7</code>. The character '7' has code 55. Taking away '0' (48) gives its digit value 7.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Write the condition that is true when the char <code>c</code> is a capital letter, without ctype.h.</>,
    check: { type: 'exact', answers: ["c >= 'A' && c <= 'Z'", "(c >= 'A' && c <= 'Z')", "c >= 65 && c <= 90", "c <= 'Z' && c >= 'A'"] },
    answer: <p><code>c &gt;= 'A' &amp;&amp; c &lt;= 'Z'</code>. Capital letters sit next to each other, from 65 to 90.</p>,
  },
  {
    kind: 'Trace',
    q: 'A char as a loop counter. What does this print?',
    code: ["for (char c = 'a'; c <= 'e'; c++)", '    printf("%c", c);'],
    check: { type: 'exact', answers: ['abcde'] },
    answer: <p><code>abcde</code>. c++ moves to the next code: 'a' (97) up to 'e' (101).</p>,
  },
  {
    kind: 'Explain',
    q: <>Why does <code>'a' - 'A'</code> work to change case, and what is its value?</>,
    check: {
      type: 'points',
      points: [{ label: 'It is 32: every small letter is exactly 32 more than its capital', any: [/32/] }],
    },
    answer: <p>Small letters are exactly <b>32</b> more than their capitals ('a' 97, 'A' 65). So add 32 to go small, take away 32 to go capital.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ca-what-kind',
    level: 'Easy',
    title: 'What kind of character?',
    task: (
      <p>
        Read one character. Print <code>Capital</code>, <code>Small</code>, <code>Digit</code> or <code>Other</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char c;', '    scanf(" %c", &c);', '', '    return 0;', '}'],
    tests: [
      { input: 'G', expect: 'Capital\n' },
      { input: 'q', expect: 'Small\n' },
      { input: '5', expect: 'Digit\n' },
      { input: '#', expect: 'Other\n', hidden: true },
      { input: 'Z', expect: 'Capital\n', hidden: true },
    ],
    hints: ["if (c >= 'A' && c <= 'Z') … else if (c >= 'a' && c <= 'z') …", "Digits: c >= '0' && c <= '9'."],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char c;', '    scanf(" %c", &c);', "    if (c >= 'A' && c <= 'Z') {", '        printf("Capital\\n");', "    } else if (c >= 'a' && c <= 'z') {", '        printf("Small\\n");', "    } else if (c >= '0' && c <= '9') {", '        printf("Digit\\n");', '    } else {', '        printf("Other\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'ca-digit-sum',
    level: 'Medium',
    title: 'Add the digits in a word',
    task: (
      <p>
        Read a word that mixes letters and digits, like <code>a1b22</code>. Add the digit values and print <code>Sum: 5</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int sum = 0;', '    scanf("%s", w);', '', '    return 0;', '}'],
    tests: [
      { input: 'a1b22', expect: 'Sum: 5\n' },
      { input: 'abc', expect: 'Sum: 0\n' },
      { input: '9x9y9', expect: 'Sum: 27\n', hidden: true },
    ],
    hints: ["If w[i] is a digit ('0' to '9'), add w[i] - '0'."],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int sum = 0;', '    scanf("%s", w);', "    for (int i = 0; w[i] != '\\0'; i++) {", "        if (w[i] >= '0' && w[i] <= '9') {", "            sum += w[i] - '0';", '        }', '    }', '    printf("Sum: %d\\n", sum);', '    return 0;', '}'],
  },
  {
    id: 'ca-caesar',
    level: 'Hard',
    title: 'Secret code (Caesar cipher)',
    task: (
      <p>
        Read a word of small letters and a shift k (0 to 25). Move every letter k places forward, wrapping from z back to a. For <code>xyz 2</code> print <code>zab</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int k;', '    scanf("%s %d", w, &k);', '', '    return 0;', '}'],
    tests: [
      { input: 'xyz 2', expect: 'zab\n' },
      { input: 'hello 3', expect: 'khoor\n' },
      { input: 'abc 0', expect: 'abc\n', hidden: true },
      { input: 'zoo 25', expect: 'ynn\n', hidden: true },
    ],
    hints: ["Turn the letter into 0–25: w[i] - 'a'.", "Shift and wrap: (w[i] - 'a' + k) % 26, then add 'a' back."],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int k;', '    scanf("%s %d", w, &k);', "    for (int i = 0; w[i] != '\\0'; i++) {", "        w[i] = 'a' + (w[i] - 'a' + k) % 26;", '    }', '    printf("%s\\n", w);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'characters and ASCII', selfCheck, programs };
