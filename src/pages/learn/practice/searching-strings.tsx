import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Searching in strings": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "banana";', 'int at = -1;', "for (int i = 0; s[i] != '\\0'; i++)", "    if (s[i] == 'n') {", '        at = i;', '        break;', '    }', 'printf("%d", at);'],
    check: { type: 'exact', answers: ['2'] },
    answer: <p><code>2</code>. The first 'n' is in box 2; break stops the search.</p>,
  },
  {
    kind: 'Trace',
    q: 'No break this time. What does this print?',
    code: ['char s[] = "banana";', 'int at = -1;', "for (int i = 0; s[i] != '\\0'; i++)", "    if (s[i] == 'a')", '        at = i;', 'printf("%d", at);'],
    check: { type: 'exact', answers: ['5'] },
    answer: <p><code>5</code>. Without break, at keeps being overwritten, so it ends on the <b>last</b> 'a'.</p>,
  },
  {
    kind: 'Trace',
    q: 'Slide the word "an" along "banana". What does this print?',
    code: ['char s[] = "banana";', 'char w[] = "an";', 'int n = 6, m = 2;', 'for (int i = 0; i <= n - m; i++) {', '    int ok = 1;', '    for (int j = 0; j < m; j++)', '        if (s[i + j] != w[j])', '            ok = 0;', '    if (ok)', '        printf("%d ", i);', '}'],
    check: { type: 'exact', answers: ['1 3'] },
    answer: <p><code>1 3</code>. "an" starts at box 1 (b<b>an</b>ana) and box 3 (ban<b>an</b>a).</p>,
  },
  {
    kind: 'Explain',
    q: <>When sliding a word of length m along a text of length n, why does i only go up to <code>n - m</code>?</>,
    check: {
      type: 'points',
      points: [{ label: 'After that the word would run past the end of the text (not enough letters left)', any: [/past|beyond|outside|end|not enough|no (room|space)|fit|overflow|out of (range|bound)|left/i] }],
    },
    answer: <p>From any later start, the word would run <b>past the end</b> of the text: there are not enough letters left for it to fit.</p>,
  },
  {
    kind: 'Explain',
    q: <>How do you check that the word <code>w</code> matches the text <code>s</code> starting at box i?</>,
    check: {
      type: 'points',
      points: [{ label: 'Compare every letter: s[i + j] with w[j] for j = 0 … m − 1; all must be equal', any: [/s\[i\s*\+\s*j\]|each (letter|char)|every (letter|char)|all (the )?(letters|chars)|one by one|letter by letter|strncmp/i] }],
    },
    answer: <p>Compare <b>letter by letter</b>: s[i + j] with w[j] for every j from 0 to m − 1. If all are equal, the word is there.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ss-find-char',
    level: 'Easy',
    title: 'Find a character',
    task: (
      <p>
        Read a word and a character. Print the position (from 1) of the first match, like <code>Found at 3</code>, or <code>Not found</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[50], c;', '    int at = -1;', '    scanf("%s %c", s, &c);', '', '    return 0;', '}'],
    tests: [
      { input: 'banana n', expect: 'Found at 3\n' },
      { input: 'hello z', expect: 'Not found\n' },
      { input: 'abc a', expect: 'Found at 1\n', hidden: true },
    ],
    hints: ["Loop to '\\0'; when s[i] == c, set at = i and break.", 'Print at + 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[50], c;', '    int at = -1;', '    scanf("%s %c", s, &c);', "    for (int i = 0; s[i] != '\\0'; i++) {", '        if (s[i] == c) {', '            at = i;', '            break;', '        }', '    }', '    if (at == -1) {', '        printf("Not found\\n");', '    } else {', '        printf("Found at %d\\n", at + 1);', '    }', '    return 0;', '}'],
  },
  {
    id: 'ss-word-count',
    level: 'Medium',
    title: 'Every place a word appears',
    task: (
      <p>
        Read a text (one word, no spaces) and a word to find. Print every starting position (from 1) where the word appears, then the count: for <code>banana an</code> print <code>2 4 </code> then <code>Count: 2</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char s[100], w[50];', '    int count = 0;', '    scanf("%s %s", s, w);', '', '    return 0;', '}'],
    tests: [
      { input: 'banana an', expect: '2 4 \nCount: 2\n' },
      { input: 'hello xyz', expect: '\nCount: 0\n' },
      { input: 'aaaa aa', expect: '1 2 3 \nCount: 3\n', hidden: true },
    ],
    hints: ['n = strlen(s), m = strlen(w). For i from 0 to n - m, compare s[i + j] with w[j].', 'On a match print i + 1 and count++.'],
    solution: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char s[100], w[50];', '    int count = 0;', '    scanf("%s %s", s, w);', '    int n = strlen(s), m = strlen(w);', '    for (int i = 0; i <= n - m; i++) {', '        int ok = 1;', '        for (int j = 0; j < m; j++) {', '            if (s[i + j] != w[j]) {', '                ok = 0;', '            }', '        }', '        if (ok) {', '            printf("%d ", i + 1);', '            count++;', '        }', '    }', '    printf("\\nCount: %d\\n", count);', '    return 0;', '}'],
  },
  {
    id: 'ss-replace-word',
    level: 'Hard',
    title: 'Search and replace',
    task: (
      <p>
        Read a line of text, then on the next line two words of the <b>same length</b>: <code>old new</code>. Replace every place <code>old</code> appears with <code>new</code> and print the line.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char s[100], from[30], to[30];', '    scanf(" %[^\\n]", s);', '    scanf("%s %s", from, to);', '', '    printf("%s\\n", s);', '    return 0;', '}'],
    tests: [
      { input: 'I like cats and cats like me\ncats dogs', expect: 'I like dogs and dogs like me\n' },
      { input: 'red bed\ned at', expect: 'rat bat\n' },
      { input: 'no match here\nxyz abc', expect: 'no match here\n', hidden: true },
    ],
    hints: ['Slide from along s as in the word finder.', 'On a match, copy to into s: s[i + j] = to[j] for every j.'],
    solution: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char s[100], from[30], to[30];', '    scanf(" %[^\\n]", s);', '    scanf("%s %s", from, to);', '    int n = strlen(s), m = strlen(from);', '    for (int i = 0; i <= n - m; i++) {', '        int ok = 1;', '        for (int j = 0; j < m; j++) {', '            if (s[i + j] != from[j]) {', '                ok = 0;', '            }', '        }', '        if (ok) {', '            for (int j = 0; j < m; j++) {', '                s[i + j] = to[j];', '            }', '        }', '    }', '    printf("%s\\n", s);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'searching in strings', selfCheck, programs };
