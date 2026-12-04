import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Character frequency and removing": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char s[] = "banana";', 'int count[26] = {0};', "for (int i = 0; s[i] != '\\0'; i++)", "    count[s[i] - 'a']++;", "printf(\"%d %d %d\", count[0], count[1], count['n' - 'a']);"],
    check: { type: 'exact', answers: ['3 1 2'] },
    answer: <p><code>3 1 2</code>. a is box 0 (3 times), b is box 1 (once), n is box 13 (twice).</p>,
  },
  {
    kind: 'Explain',
    q: <>In <code>count[s[i] - 'a']++</code>, why take away <code>'a'</code>?</>,
    check: {
      type: 'points',
      points: [{ label: "It turns the letter into a box number from 0 to 25 ('a' → 0, 'z' → 25)", any: [/0|zero|index|box|position|25|range/i] }],
    },
    answer: <p>It turns a letter into a <b>box number from 0 to 25</b>: 'a' − 'a' = 0, 'b' − 'a' = 1, … 'z' − 'a' = 25.</p>,
  },
  {
    kind: 'Trace',
    q: 'Remove spaces. What does this print?',
    code: ['char s[] = "a b  c";', 'int j = 0;', "for (int i = 0; s[i] != '\\0'; i++)", "    if (s[i] != ' ') {", '        s[j] = s[i];', '        j++;', '    }', "s[j] = '\\0';", 'printf("%s %d", s, j);'],
    check: { type: 'exact', answers: ['abc 3'] },
    answer: <p><code>abc 3</code>. j is where the next kept letter goes; spaces are skipped, then '\0' closes the shorter string.</p>,
  },
  {
    kind: 'Explain',
    q: 'When removing characters in place, why do you need a second index j, apart from i?',
    check: {
      type: 'points',
      points: [{ label: 'i reads every character, j is where the next kept one is written (it only moves when you keep one)', any: [/write|writ|kept|keep|next (free|place|position|box)|new (position|place|index)|only (moves|increase)|skip/i] }],
    },
    answer: <p><b>i</b> reads every character, <b>j</b> marks where the next <b>kept</b> character is written. j moves only when you keep one, so the kept letters slide left with no gaps.</p>,
  },
  {
    kind: 'Trace',
    q: 'Most common letter. What does this print?',
    code: ['char s[] = "hello";', 'int count[26] = {0};', "for (int i = 0; s[i] != '\\0'; i++)", "    count[s[i] - 'a']++;", 'int best = 0;', 'for (int k = 1; k < 26; k++)', '    if (count[k] > count[best])', '        best = k;', "printf(\"%c %d\", 'a' + best, count[best]);"],
    check: { type: 'exact', answers: ['l 2'] },
    answer: <p><code>l 2</code>. 'l' is the only letter that appears twice.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'cf-letter-tally',
    level: 'Medium',
    title: 'Letter tally',
    task: (
      <p>
        Read a word of small letters. For every letter that appears, from a to z, print a line like <code>a: 3</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    int count[26] = {0};', '    scanf("%s", s);', '', '    return 0;', '}'],
    tests: [
      { input: 'banana', expect: 'a: 3\nb: 1\nn: 2\n' },
      { input: 'zzz', expect: 'z: 3\n' },
      { input: 'hello', expect: 'e: 1\nh: 1\nl: 2\no: 1\n', hidden: true },
    ],
    hints: ["count[s[i] - 'a']++;", "for k from 0 to 25: if (count[k] > 0) printf(\"%c: %d\\n\", 'a' + k, count[k]);"],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    int count[26] = {0};', '    scanf("%s", s);', "    for (int i = 0; s[i] != '\\0'; i++) {", "        count[s[i] - 'a']++;", '    }', '    for (int k = 0; k < 26; k++) {', '        if (count[k] > 0) {', "            printf(\"%c: %d\\n\", 'a' + k, count[k]);", '        }', '    }', '    return 0;', '}'],
  },
  {
    id: 'cf-most-common',
    level: 'Medium',
    title: 'Most common letter',
    task: (
      <p>
        Read a line of small letters and spaces. Print the letter that appears most and how often: <code>Most common: a (3)</code>. On a tie, pick the one first in the alphabet. Skip the spaces.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    int count[26] = {0};', '    scanf(" %[^\\n]", s);', '', '    return 0;', '}'],
    tests: [
      { input: 'banana split', expect: 'Most common: a (3)\n' },
      { input: 'hello world', expect: 'Most common: l (3)\n' },
      { input: 'ab ba', expect: 'Most common: a (2)\n', hidden: true },
    ],
    hints: ["Count only when s[i] != ' '.", 'best starts at 0; change it only when count[k] > count[best] (so ties keep the earlier letter).'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    int count[26] = {0};', '    scanf(" %[^\\n]", s);', "    for (int i = 0; s[i] != '\\0'; i++) {", "        if (s[i] != ' ') {", "            count[s[i] - 'a']++;", '        }', '    }', '    int best = 0;', '    for (int k = 1; k < 26; k++) {', '        if (count[k] > count[best]) {', '            best = k;', '        }', '    }', "    printf(\"Most common: %c (%d)\\n\", 'a' + best, count[best]);", '    return 0;', '}'],
  },
  {
    id: 'cf-remove-repeats',
    level: 'Hard',
    title: 'Remove repeated letters',
    task: (
      <p>
        Read a word of small letters. Keep only the first time each letter appears, in place, and print the result: <code>programming</code> → <code>progamin</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    int seen[26] = {0};', '    int j = 0;', '    scanf("%s", s);', '', '    return 0;', '}'],
    tests: [
      { input: 'programming', expect: 'progamin\n' },
      { input: 'banana', expect: 'ban\n' },
      { input: 'abc', expect: 'abc\n', hidden: true },
      { input: 'zzzz', expect: 'z\n', hidden: true },
    ],
    hints: ["If seen[s[i] - 'a'] is 0: mark it 1 and keep the letter (s[j] = s[i]; j++).", "Close with s[j] = '\\0';"],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    int seen[26] = {0};', '    int j = 0;', '    scanf("%s", s);', "    for (int i = 0; s[i] != '\\0'; i++) {", "        int k = s[i] - 'a';", '        if (!seen[k]) {', '            seen[k] = 1;', '            s[j] = s[i];', '            j++;', '        }', '    }', "    s[j] = '\\0';", '    printf("%s\\n", s);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'character frequency', selfCheck, programs };
