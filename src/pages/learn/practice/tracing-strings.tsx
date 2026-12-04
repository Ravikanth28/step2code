import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Tracing strings": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Your own strlen. What does this print?',
    code: ['char s[] = "banana";', 'int n = 0;', "while (s[n] != '\\0')", '    n++;', 'printf("%d", n);'],
    check: { type: 'exact', answers: ['6'] },
    answer: <p><code>6</code>. n moves past b, a, n, a, n, a and stops at the '\0' in box 6.</p>,
  },
  {
    kind: 'Trace',
    q: "Counting the a's. What does this print?",
    code: ['char s[] = "banana";', 'int c = 0;', "for (int i = 0; s[i] != '\\0'; i++)", "    if (s[i] == 'a')", '        c++;', 'printf("%d", c);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. Boxes 1, 3 and 5 hold 'a'.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "hello";', "for (int i = 0; s[i] != '\\0'; i++)", "    if (s[i] == 'l')", "        s[i] = '*';", 'printf("%s", s);'],
    check: { type: 'exact', answers: ['he**o'] },
    answer: <p><code>he**o</code>. Both l's are replaced; the other letters stay.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "abc";', 'int n = 3;', 'for (int i = n - 1; i >= 0; i--)', '    printf("%c", s[i]);'],
    check: { type: 'exact', answers: ['cba'] },
    answer: <p><code>cba</code>. The loop starts at the last letter (box n − 1) and walks back to box 0.</p>,
  },
  {
    kind: 'Explain',
    q: <>Why do string loops use <code>s[i] != '\0'</code> instead of <code>i &lt; 50</code> (the array size)?</>,
    check: {
      type: 'points',
      points: [{ label: 'The text is usually shorter than the array: stop where the text ends, not at the last box', any: [/short|less|smaller|end of (the )?(text|string|word)|where (the )?(text|string|word) ends|garbage|rubbish|unused|spare|empty|rest|actual|length/i] }],
    },
    answer: <p>The text is usually <b>shorter</b> than the array. The boxes after '\0' are unused (often garbage), so the loop must stop where the text ends, at '\0'.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ts-my-strlen',
    level: 'Easy',
    title: 'Your own strlen',
    task: (
      <p>
        Read a word and count its letters with a loop (no strlen). Print <code>Length: 5</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int n = 0;', '    scanf("%s", w);', '', '    return 0;', '}'],
    tests: [
      { input: 'hello', expect: 'Length: 5\n' },
      { input: 'a', expect: 'Length: 1\n' },
      { input: 'Programming', expect: 'Length: 11\n', hidden: true },
    ],
    hints: ["while (w[n] != '\\0') n++;"],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int n = 0;', '    scanf("%s", w);', "    while (w[n] != '\\0') {", '        n++;', '    }', '    printf("Length: %d\\n", n);', '    return 0;', '}'],
  },
  {
    id: 'ts-replace-char',
    level: 'Medium',
    title: 'Replace a letter',
    task: (
      <p>
        Read a word, then two characters: <code>old</code> and <code>new</code>. Replace every <code>old</code> in the word with <code>new</code> and print the word. For <code>banana a o</code> print <code>bonono</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[50], from, to;', '    scanf("%s %c %c", w, &from, &to);', '', '    return 0;', '}'],
    tests: [
      { input: 'banana a o', expect: 'bonono\n' },
      { input: 'hello l L', expect: 'heLLo\n' },
      { input: 'cat z y', expect: 'cat\n', hidden: true },
    ],
    hints: ['Loop to the \'\\0\'; if (w[i] == from) w[i] = to;', 'Then printf("%s\\n", w);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[50], from, to;', '    scanf("%s %c %c", w, &from, &to);', "    for (int i = 0; w[i] != '\\0'; i++) {", '        if (w[i] == from) {', '            w[i] = to;', '        }', '    }', '    printf("%s\\n", w);', '    return 0;', '}'],
  },
  {
    id: 'ts-backwards',
    level: 'Easy',
    title: 'Print it backwards',
    task: (
      <p>
        Read a word and print it backwards: for <code>hello</code> print <code>olleh</code>. Find the length with a loop first.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int n = 0;', '    scanf("%s", w);', '', '    return 0;', '}'],
    tests: [
      { input: 'hello', expect: 'olleh\n' },
      { input: 'ab', expect: 'ba\n' },
      { input: 'x', expect: 'x\n', hidden: true },
    ],
    hints: ["First: while (w[n] != '\\0') n++;", 'Then: for (int i = n - 1; i >= 0; i--) printf("%c", w[i]);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    int n = 0;', '    scanf("%s", w);', "    while (w[n] != '\\0') {", '        n++;', '    }', '    for (int i = n - 1; i >= 0; i--) {', '        printf("%c", w[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'tracing strings', selfCheck, programs };
