import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "string.h functions": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char a[20] = "cat";', 'char b[20];', 'strcpy(b, a);', 'strcat(b, "fish");', 'printf("%s %d", b, (int)strlen(b));'],
    check: { type: 'exact', answers: ['catfish 7'] },
    answer: <p><code>catfish 7</code>. strcpy copies "cat" into b, strcat sticks "fish" on the end, strlen counts 7 letters.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['printf("%d ", strcmp("abc", "abc") == 0);', 'printf("%d ", strcmp("apple", "banana") < 0);', 'printf("%d", strcmp("b", "a") > 0);'],
    check: { type: 'exact', answers: ['1 1 1'] },
    answer: <p><code>1 1 1</code>. strcmp gives 0 for equal strings, a negative number when the first comes earlier in dictionary order, and a positive one when it comes later.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This password check never works. Why, and what is the fix?',
    code: ['if (pass == "secret")', '    printf("Welcome");'],
    check: {
      type: 'points',
      points: [
        { label: '== compares addresses, not the letters', any: [/address|location|pointer|memory|not (the )?(letters|characters|content|text)|== (does not|doesn.?t|can.?t|cannot)/i] },
        { label: 'Use strcmp(pass, "secret") == 0', any: [/strcmp/i] },
      ],
    },
    answer: <p><code>==</code> compares the <b>addresses</b> of the two arrays, not their letters. Use <code>strcmp(pass, "secret") == 0</code>.</p>,
  },
  {
    kind: 'Explain',
    q: 'What must you check before strcat(a, b)?',
    check: {
      type: 'points',
      points: [{ label: 'a must have room for both texts plus \\0', any: [/room|space|big enough|size|enough|overflow|fit|length/i] }],
    },
    answer: <p>That <b>a has enough room</b> for its own letters, b's letters and the '\0'. Otherwise strcat writes past the end of a (buffer overflow).</p>,
  },
  {
    kind: 'Trace',
    q: 'strcat done by hand. What does this print?',
    code: ['char a[20] = "ab";', 'char b[] = "cd";', 'int i = 0, j = 0;', "while (a[i] != '\\0')", '    i++;', "while (b[j] != '\\0') {", '    a[i] = b[j];', '    i++;', '    j++;', '}', "a[i] = '\\0';", 'printf("%s %d", a, i);'],
    check: { type: 'exact', answers: ['abcd 4'] },
    answer: <p><code>abcd 4</code>. First i walks to the end of a (2), then b's letters are copied there, then '\0' closes it.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'sf-full-name',
    level: 'Easy',
    title: 'Build a full name',
    task: (
      <p>
        Read a first name and a last name. Use strcpy and strcat to build <code>full</code> = first + space + last, then print it and its length: <code>Ravi Kumar (10)</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char first[30], last[30], full[70];', '    scanf("%s %s", first, last);', '', '    return 0;', '}'],
    tests: [
      { input: 'Ravi Kumar', expect: 'Ravi Kumar (10)\n' },
      { input: 'Al Bo', expect: 'Al Bo (5)\n' },
      { input: 'Meenakshi Sundaram', expect: 'Meenakshi Sundaram (18)\n', hidden: true },
    ],
    hints: ['strcpy(full, first); strcat(full, " "); strcat(full, last);', 'printf("%s (%d)\\n", full, (int)strlen(full));'],
    solution: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char first[30], last[30], full[70];', '    scanf("%s %s", first, last);', '    strcpy(full, first);', '    strcat(full, " ");', '    strcat(full, last);', '    printf("%s (%d)\\n", full, (int)strlen(full));', '    return 0;', '}'],
  },
  {
    id: 'sf-password',
    level: 'Easy',
    title: 'Check a password',
    task: (
      <p>
        The correct password is <code>step2code</code>. Read a word and print <code>Access granted</code> or <code>Access denied</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char p[50];', '    scanf("%s", p);', '', '    return 0;', '}'],
    tests: [
      { input: 'step2code', expect: 'Access granted\n' },
      { input: 'Step2code', expect: 'Access denied\n' },
      { input: 'step2cod', expect: 'Access denied\n', hidden: true },
    ],
    hints: ['if (strcmp(p, "step2code") == 0)'],
    solution: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char p[50];', '    scanf("%s", p);', '    if (strcmp(p, "step2code") == 0) {', '        printf("Access granted\\n");', '    } else {', '        printf("Access denied\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'sf-dictionary-order',
    level: 'Medium',
    title: 'Dictionary order',
    task: (
      <p>
        Read two words. Print them in dictionary order on one line, separated by a space. If they are the same, print <code>Same word</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char a[50], b[50];', '    scanf("%s %s", a, b);', '', '    return 0;', '}'],
    tests: [
      { input: 'mango apple', expect: 'apple mango\n' },
      { input: 'cat dog', expect: 'cat dog\n' },
      { input: 'sun sun', expect: 'Same word\n' },
      { input: 'car cart', expect: 'car cart\n', hidden: true },
    ],
    hints: ['int r = strcmp(a, b);', 'r == 0 → Same word; r < 0 → a first; else b first.'],
    solution: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    char a[50], b[50];', '    scanf("%s %s", a, b);', '    int r = strcmp(a, b);', '    if (r == 0) {', '        printf("Same word\\n");', '    } else if (r < 0) {', '        printf("%s %s\\n", a, b);', '    } else {', '        printf("%s %s\\n", b, a);', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'string.h functions', selfCheck, programs };
