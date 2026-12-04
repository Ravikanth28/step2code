import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Declaring and initialising strings": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: <>After <code>char s[10];</code>, why does <code>s = "text";</code> give an error, and what do you write instead?</>,
    check: {
      type: 'points',
      points: [
        { label: 'An array cannot be assigned with = after it is declared', any: [/array|cannot (be )?assign|can't (be )?assign|not assign|only (at|when|while) (declar|initiali)|address|constant|fixed/i] },
        { label: 'Use strcpy(s, "text")', any: [/strcpy/i] },
      ],
    },
    answer: <p>An <b>array</b> cannot be assigned with = after it is declared (s is a fixed place in memory). Copy the letters in instead: <code>strcpy(s, "text");</code></p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ["char s[] = {'H', 'i', '\\0'};", 'printf("%s %d", s, (int)sizeof(s));'],
    check: { type: 'exact', answers: ['Hi 3'], matchCase: true },
    answer: <p><code>Hi 3</code>. Three boxes: 'H', 'i' and the '\0' you wrote yourself.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[6] = "Hi";', 'printf("%d %d", s[2], s[5]);'],
    check: { type: 'exact', answers: ['0 0'] },
    answer: <p><code>0 0</code>. The spare boxes after "Hi" are filled with 0, which is '\0'.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'What is wrong here?',
    code: ['char s[5] = "Hello";'],
    check: {
      type: 'points',
      points: [{ label: 'No room for the \\0: "Hello" needs 6 boxes', any: [/\\0|null|6|six|no (room|space)|not enough|one more|too small/i] }],
    },
    answer: <p>"Hello" needs <b>6</b> boxes: 5 letters plus '\0'. With only 5 there is <b>no room for '\0'</b>, so it is not a proper string. Use <code>char s[6]</code> or <code>char s[]</code>.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[6];', 'for (int i = 0; i < 5; i++)', "    s[i] = 'a' + i;", "s[5] = '\\0';", 'printf("%s", s);'],
    check: { type: 'exact', answers: ['abcde'] },
    answer: <p><code>abcde</code>. 'a' + 0 is 'a', 'a' + 1 is 'b', and so on. Then '\0' closes the string.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ds-first-letters',
    level: 'Easy',
    title: 'Build the alphabet',
    task: (
      <p>
        Read n (1 to 26). Fill a char array with the first n small letters using a loop, put <code>'\0'</code> after them, and print it with %s.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[27];', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5', expect: 'abcde\n' },
      { input: '1', expect: 'a\n' },
      { input: '26', expect: 'abcdefghijklmnopqrstuvwxyz\n', hidden: true },
    ],
    hints: ["s[i] = 'a' + i;", "Do not forget s[n] = '\\0';"],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[27];', '    int n;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', "        s[i] = 'a' + i;", '    }', "    s[n] = '\\0';", '    printf("%s\\n", s);', '    return 0;', '}'],
  },
  {
    id: 'ds-copy-loop',
    level: 'Medium',
    title: 'Copy without strcpy',
    task: (
      <p>
        Read a word into <code>a</code>. Copy it letter by letter into <code>b</code> with a loop (do not forget the '\0'), then print <code>Copy: word</code> using b.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char a[50], b[50];', '    int i = 0;', '    scanf("%s", a);', '', '    return 0;', '}'],
    tests: [
      { input: 'hello', expect: 'Copy: hello\n' },
      { input: 'C', expect: 'Copy: C\n' },
      { input: 'Step2Code', expect: 'Copy: Step2Code\n', hidden: true },
    ],
    hints: ["while (a[i] != '\\0') { b[i] = a[i]; i++; }", "After the loop: b[i] = '\\0';"],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char a[50], b[50];', '    int i = 0;', '    scanf("%s", a);', "    while (a[i] != '\\0') {", '        b[i] = a[i];', '        i++;', '    }', "    b[i] = '\\0';", '    printf("Copy: %s\\n", b);', '    return 0;', '}'],
  },
  {
    id: 'ds-initials',
    level: 'Medium',
    title: 'Make the initials',
    task: (
      <p>
        Read a first name and a last name. Build a new string <code>ini</code> holding the initials with dots, like <code>R.K.</code>, and print it.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char first[30], last[30], ini[5];', '    scanf("%s %s", first, last);', '', '    return 0;', '}'],
    tests: [
      { input: 'Ravi Kumar', expect: 'R.K.\n' },
      { input: 'anu priya', expect: 'a.p.\n' },
      { input: 'Zoya Ali', expect: 'Z.A.\n', hidden: true },
    ],
    hints: ["ini[0] = first[0]; ini[1] = '.';", "ini[2] = last[0]; ini[3] = '.'; ini[4] = '\\0';"],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char first[30], last[30], ini[5];', '    scanf("%s %s", first, last);', '    ini[0] = first[0];', "    ini[1] = '.';", '    ini[2] = last[0];', "    ini[3] = '.';", "    ini[4] = '\\0';", '    printf("%s\\n", ini);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'creating strings', selfCheck, programs };
