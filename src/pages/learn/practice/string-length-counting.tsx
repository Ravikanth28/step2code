import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Length and counting": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "a1b22";', 'int d = 0;', "for (int i = 0; s[i] != '\\0'; i++)", "    if (s[i] >= '0' && s[i] <= '9')", '        d++;', 'printf("%d", d);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. The digits are 1, 2 and 2.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "Hello World";', 'int v = 0;', "for (int i = 0; s[i] != '\\0'; i++) {", '    char c = tolower(s[i]);', "    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u')", '        v++;', '}', 'printf("%d", v);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>: e, o, o. tolower makes capital vowels count too.</p>,
  },
  {
    kind: 'Explain',
    q: 'Counting consonants, a student counts "every character that is not a vowel". Why is that wrong?',
    check: {
      type: 'points',
      points: [{ label: 'Spaces, digits and symbols are not vowels either: a consonant must also be a letter', any: [/space|digit|number|symbol|punctuation|special|letter|alphabet|isalpha/i] }],
    },
    answer: <p>Spaces, digits and symbols are not vowels, but they are not consonants either. A consonant must be a <b>letter</b> and not a vowel.</p>,
  },
  {
    kind: 'Explain',
    q: 'Counting words as "spaces + 1" goes wrong for "hi  there" (two spaces). What is a better rule?',
    check: {
      type: 'points',
      points: [{ label: 'Count where a word starts: a non-space whose previous char is a space (or the first char)', any: [/start|begin|first (letter|char)|previous|before (it|that)|after a space|non.?space|in.?word|flag|not a space/i] }],
    },
    answer: <p>Count where a word <b>starts</b>: a character that is not a space, and is either the first character or comes right after a space. Extra spaces then do not add words.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "  hi  you ";', 'int w = 0;', "for (int i = 0; s[i] != '\\0'; i++)", "    if (s[i] != ' ' && (i == 0 || s[i - 1] == ' '))", '        w++;', 'printf("%d", w);'],
    check: { type: 'exact', answers: ['2'] },
    answer: <p><code>2</code>. Only 'h' and 'y' start a word; the extra spaces are ignored.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'lc-count-types',
    level: 'Medium',
    title: 'Vowels, consonants, digits, spaces',
    task: (
      <p>
        Read a line of text. Print four lines: <code>Vowels: 3</code>, <code>Consonants: 7</code>, <code>Digits: 2</code>, <code>Spaces: 2</code>. Capital letters count too.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <ctype.h>', '', 'int main() {', '    char s[100];', '    int v = 0, c = 0, d = 0, sp = 0;', '    scanf(" %[^\\n]", s);', '', '    return 0;', '}'],
    tests: [
      { input: 'Hello World 42', expect: 'Vowels: 3\nConsonants: 7\nDigits: 2\nSpaces: 2\n' },
      { input: 'AEIOU', expect: 'Vowels: 5\nConsonants: 0\nDigits: 0\nSpaces: 0\n' },
      { input: 'C is #1 !', expect: 'Vowels: 1\nConsonants: 2\nDigits: 1\nSpaces: 3\n', hidden: true },
    ],
    hints: ['Use ch = tolower(s[i]) for the vowel test.', 'Else if isalpha(s[i]) it is a consonant; else if isdigit → digit; else if s[i] == \' \' → space.'],
    solution: ['#include <stdio.h>', '#include <ctype.h>', '', 'int main() {', '    char s[100];', '    int v = 0, c = 0, d = 0, sp = 0;', '    scanf(" %[^\\n]", s);', "    for (int i = 0; s[i] != '\\0'; i++) {", '        char ch = tolower(s[i]);', "        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {", '            v++;', '        } else if (isalpha(ch)) {', '            c++;', '        } else if (isdigit(ch)) {', '            d++;', "        } else if (ch == ' ') {", '            sp++;', '        }', '    }', '    printf("Vowels: %d\\n", v);', '    printf("Consonants: %d\\n", c);', '    printf("Digits: %d\\n", d);', '    printf("Spaces: %d\\n", sp);', '    return 0;', '}'],
  },
  {
    id: 'lc-word-count',
    level: 'Medium',
    title: 'Count the words',
    task: (
      <p>
        Read a line of text and print <code>Words: 3</code>. There may be extra spaces between words.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    int w = 0;', '    scanf(" %[^\\n]", s);', '', '    return 0;', '}'],
    tests: [
      { input: 'I love C', expect: 'Words: 3\n' },
      { input: 'hello   world', expect: 'Words: 2\n' },
      { input: 'one', expect: 'Words: 1\n', hidden: true },
      { input: 'a  b   c d', expect: 'Words: 4\n', hidden: true },
    ],
    hints: ["A word starts where s[i] != ' ' and (i == 0 or s[i - 1] == ' ')."],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    int w = 0;', '    scanf(" %[^\\n]", s);', "    for (int i = 0; s[i] != '\\0'; i++) {", "        if (s[i] != ' ' && (i == 0 || s[i - 1] == ' ')) {", '            w++;', '        }', '    }', '    printf("Words: %d\\n", w);', '    return 0;', '}'],
  },
  {
    id: 'lc-password',
    level: 'Hard',
    title: 'Password strength',
    task: (
      <p>
        Read a password (one word). It is <code>Strong</code> if it has at least 8 characters, a capital letter, a small letter and a digit. Otherwise print <code>Weak</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <ctype.h>', '', 'int main() {', '    char p[50];', '    int len = 0, up = 0, low = 0, dig = 0;', '    scanf("%s", p);', '', '    return 0;', '}'],
    tests: [
      { input: 'Secret123', expect: 'Strong\n' },
      { input: 'secret123', expect: 'Weak\n' },
      { input: 'Ab1', expect: 'Weak\n' },
      { input: 'ABCDEFG1', expect: 'Weak\n', hidden: true },
      { input: 'aB3aB3aB', expect: 'Strong\n', hidden: true },
    ],
    hints: ['One loop: len++, and set up / low / dig to 1 when you see that kind.', 'Strong if len >= 8 && up && low && dig.'],
    solution: ['#include <stdio.h>', '#include <ctype.h>', '', 'int main() {', '    char p[50];', '    int len = 0, up = 0, low = 0, dig = 0;', '    scanf("%s", p);', "    for (int i = 0; p[i] != '\\0'; i++) {", '        len++;', '        if (isupper(p[i])) up = 1;', '        if (islower(p[i])) low = 1;', '        if (isdigit(p[i])) dig = 1;', '    }', '    if (len >= 8 && up && low && dig) {', '        printf("Strong\\n");', '    } else {', '        printf("Weak\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'counting in strings', selfCheck, programs };
