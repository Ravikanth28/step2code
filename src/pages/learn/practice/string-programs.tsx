import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Reverse, palindrome, change case": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Reverse in place. What does this print?',
    code: ['char s[] = "abcd";', 'int n = 4;', 'for (int i = 0, j = n - 1; i < j; i++, j--) {', '    char t = s[i];', '    s[i] = s[j];', '    s[j] = t;', '}', 'printf("%s", s);'],
    check: { type: 'exact', answers: ['dcba'] },
    answer: <p><code>dcba</code>. First a and d swap, then b and c. Then i and j meet, so the loop stops.</p>,
  },
  {
    kind: 'Trace',
    q: 'Palindrome check. What does this print?',
    code: ['char s[] = "abca";', 'int n = 4, p = 1;', 'for (int i = 0; i < n / 2; i++)', '    if (s[i] != s[n - 1 - i])', '        p = 0;', 'printf("%d", p);'],
    check: { type: 'exact', answers: ['0'] },
    answer: <p><code>0</code>. s[0] and s[3] are both 'a', but s[1] 'b' and s[2] 'c' differ, so p becomes 0.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'For "abca" this prints "Palindrome Not palindrome". What is wrong, and how do you fix it?',
    code: ['for (int i = 0; i < n / 2; i++) {', '    if (s[i] == s[n - 1 - i])', '        printf("Palindrome ");', '    else', '        printf("Not palindrome ");', '}'],
    check: {
      type: 'points',
      points: [{ label: 'It decides on every pair. Use a flag and print once, after the loop', any: [/flag|after the loop|outside|once|end of the loop|every (pair|time|step)|each (pair|time|step)|inside the loop/i] }],
    },
    answer: <p>It prints a verdict for <b>every pair</b>. One matching pair does not prove anything. Use a <b>flag</b> (p = 1, set p = 0 on a mismatch) and print once, <b>after the loop</b>.</p>,
  },
  {
    kind: 'Trace',
    q: 'Toggle the case. What does this print?',
    code: ['char s[] = "HeLLo";', "for (int i = 0; s[i] != '\\0'; i++) {", "    if (s[i] >= 'a' && s[i] <= 'z')", '        s[i] = s[i] - 32;', "    else if (s[i] >= 'A' && s[i] <= 'Z')", '        s[i] = s[i] + 32;', '}', 'printf("%s", s);'],
    check: { type: 'exact', answers: ['hEllO'], matchCase: true },
    answer: <p><code>hEllO</code>. Every capital becomes small and every small becomes capital.</p>,
  },
  {
    kind: 'Trace',
    q: 'Title case. What does this print?',
    code: ['char s[] = "hi there";', "for (int i = 0; s[i] != '\\0'; i++)", "    if ((i == 0 || s[i - 1] == ' ') && s[i] >= 'a' && s[i] <= 'z')", '        s[i] = s[i] - 32;', 'printf("%s", s);'],
    check: { type: 'exact', answers: ['Hi There'], matchCase: true },
    answer: <p><code>Hi There</code>. Only the first letter, and each letter right after a space, becomes capital.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'sp-palindrome',
    level: 'Medium',
    title: 'Palindrome check',
    task: (
      <p>
        Read a word (small letters). Print <code>Palindrome</code> if it reads the same backwards, else <code>Not palindrome</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char s[50];', '    int p = 1;', '    scanf("%s", s);', '', '    return 0;', '}'],
    tests: [
      { input: 'level', expect: 'Palindrome\n' },
      { input: 'abca', expect: 'Not palindrome\n' },
      { input: 'noon', expect: 'Palindrome\n' },
      { input: 'a', expect: 'Palindrome\n', hidden: true },
      { input: 'ab', expect: 'Not palindrome\n', hidden: true },
    ],
    hints: ['int n = strlen(s); compare s[i] with s[n - 1 - i] for i < n / 2.', 'Set p = 0 on a mismatch; print once after the loop.'],
    solution: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char s[50];', '    int p = 1;', '    scanf("%s", s);', '    int n = strlen(s);', '    for (int i = 0; i < n / 2; i++) {', '        if (s[i] != s[n - 1 - i]) {', '            p = 0;', '        }', '    }', '    if (p) {', '        printf("Palindrome\\n");', '    } else {', '        printf("Not palindrome\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'sp-reverse-in-place',
    level: 'Medium',
    title: 'Reverse in place',
    task: (
      <p>
        Read a word and reverse it <b>inside the same array</b> by swapping letters from both ends, then print it with %s.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char s[50];', '    scanf("%s", s);', '', '    printf("%s\\n", s);', '    return 0;', '}'],
    tests: [
      { input: 'hello', expect: 'olleh\n' },
      { input: 'abcd', expect: 'dcba\n' },
      { input: 'Z', expect: 'Z\n', hidden: true },
    ],
    hints: ['i = 0, j = strlen(s) - 1; while (i < j) swap s[i] and s[j], then i++, j--.'],
    solution: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char s[50];', '    scanf("%s", s);', '    int i = 0, j = strlen(s) - 1;', '    while (i < j) {', '        char t = s[i];', '        s[i] = s[j];', '        s[j] = t;', '        i++;', '        j--;', '    }', '    printf("%s\\n", s);', '    return 0;', '}'],
  },
  {
    id: 'sp-title-case',
    level: 'Hard',
    title: 'Title Case a line',
    task: (
      <p>
        Read a line of text. Make the first letter of every word capital and every other letter small, then print it. For <code>hELLO wORLD</code> print <code>Hello World</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    scanf(" %[^\\n]", s);', '', '    printf("%s\\n", s);', '    return 0;', '}'],
    tests: [
      { input: 'hELLO wORLD', expect: 'Hello World\n' },
      { input: 'i love c', expect: 'I Love C\n' },
      { input: 'STEP2CODE rocks', expect: 'Step2code Rocks\n', hidden: true },
    ],
    hints: ["Start of a word: i == 0 or s[i - 1] == ' '.", 'At a start, make a small letter capital (− 32); elsewhere make a capital small (+ 32).'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    scanf(" %[^\\n]", s);', "    for (int i = 0; s[i] != '\\0'; i++) {", "        int start = (i == 0 || s[i - 1] == ' ');", "        if (start && s[i] >= 'a' && s[i] <= 'z') {", '            s[i] = s[i] - 32;', "        } else if (!start && s[i] >= 'A' && s[i] <= 'Z') {", '            s[i] = s[i] + 32;', '        }', '    }', '    printf("%s\\n", s);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'string programs', selfCheck, programs };
