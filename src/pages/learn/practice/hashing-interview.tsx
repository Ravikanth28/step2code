import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Hashing patterns": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Two sum with a "seen" table (seen[v] holds index + 1, 0 means not seen). What does this print?',
    code: ['#include <stdio.h>', '', 'int main() {', '    int a[] = {2, 7, 11, 15};', '    int target = 9;', '    int seen[100] = {0};', '    for (int i = 0; i < 4; i++) {', '        int need = target - a[i];', '        if (need >= 0 && seen[need] > 0) {', '            printf("%d %d", seen[need] - 1, i);', '            break;', '        }', '        seen[a[i]] = i + 1;', '    }', '    return 0;', '}'],
    check: { type: 'exact', answers: ['0 1'] },
    answer: <p><code>0 1</code>. At i = 1 (value 7) it needs 2, which was seen at index 0.</p>,
  },
  {
    kind: 'Trace',
    q: 'First letter that appears only once. What does this print?',
    code: ['#include <stdio.h>', '', 'int main() {', '    char s[] = "aabcb";', '    int count[26] = {0};', "    for (int i = 0; s[i] != '\\0'; i++)", "        count[s[i] - 'a']++;", "    for (int i = 0; s[i] != '\\0'; i++) {", "        if (count[s[i] - 'a'] == 1) {", '            printf("%c", s[i]);', '            break;', '        }', '    }', '    return 0;', '}'],
    check: { type: 'exact', answers: ['c'] },
    answer: <p><code>c</code>. a and b appear twice; the second scan goes in string order and c is the first with count 1.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Write the line that adds one to the count of the lowercase letter <code>c</code> in <code>int count[26]</code>.</>,
    check: {
      type: 'points',
      points: [{ label: "count[c - 'a']++;", any: [/count\s*\[\s*c\s*-\s*'a'\s*\]\s*(\+\+|\+=\s*1)/, /\+\+\s*count\s*\[\s*c\s*-\s*'a'\s*\]/, /count\s*\[\s*c\s*-\s*'a'\s*\]\s*=\s*count\s*\[\s*c\s*-\s*'a'\s*\]\s*\+\s*1/, /count\s*\[\s*c\s*-\s*97\s*\]\s*(\+\+|\+=\s*1)/] }],
    },
    answer: <p><code>count[c - 'a']++;</code>: 'a' becomes box 0, 'b' box 1, … 'z' box 25.</p>,
  },
  {
    kind: 'Explain',
    q: 'How can you check if two words are anagrams (same letters, any order) in O(n)?',
    check: {
      type: 'points',
      points: [
        { label: 'Count the letters (an array of 26 counts)', any: [/count|frequen|26|tally/i] },
        { label: 'Compare: add for one word, subtract for the other (or compare two count arrays); all must match / be zero', any: [/(subtract|minus|decrease|--|-1)|compare|same count|equal|all (zero|0)|match/i] },
      ],
    },
    answer: <p><b>Count</b> the letters with an array of 26. Add 1 for each letter of the first word and <b>subtract</b> 1 for the second (or fill two arrays and compare). They are anagrams if <b>every count ends at 0</b>.</p>,
  },
  {
    kind: 'Explain',
    q: 'Two sum by trying every pair is O(n²). Why is the hashing way O(n), and what does it cost?',
    check: {
      type: 'points',
      points: [
        { label: 'One pass: each number checks "have I seen target - x?" in O(1)', any: [/one (pass|loop)|single (pass|loop)|once|o\(1\) (look ?up|check|find)|look ?up[\s\S]{0,20}(o\(1\)|instant|quick|fast)|seen before/i] },
        { label: 'It costs extra memory (space for time)', any: [/memory|space|extra (array|table)/i] },
      ],
    },
    answer: <p>It makes <b>one pass</b>: each number asks the table "have I seen target − x?", an <b>O(1)</b> lookup. The price is <b>extra memory</b> for the table: space traded for time.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'hi-anagram',
    level: 'Easy',
    title: 'Anagram check',
    task: (
      <p>
        Read two lowercase words. Print <code>Anagram</code> if they use exactly the same letters the same number of times, else <code>Not anagram</code>. Use one count array.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char a[50], b[50];', '    scanf("%s %s", a, b);', '', '    return 0;', '}'],
    tests: [
      { input: 'listen silent', expect: 'Anagram\n' },
      { input: 'cat act', expect: 'Anagram\n' },
      { input: 'abc abd', expect: 'Not anagram\n', hidden: true },
      { input: 'aab ab', expect: 'Not anagram\n', hidden: true },
      { input: 'ab aab', expect: 'Not anagram\n', hidden: true },
    ],
    hints: ["count[a[i] - 'a']++ for the first word, count[b[i] - 'a']-- for the second.", 'Anagram only if all 26 counts are 0.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char a[50], b[50];', '    scanf("%s %s", a, b);', '    int count[26] = {0};', "    for (int i = 0; a[i] != '\\0'; i++)", "        count[a[i] - 'a']++;", "    for (int i = 0; b[i] != '\\0'; i++)", "        count[b[i] - 'a']--;", '    int ok = 1;', '    for (int i = 0; i < 26; i++)', '        if (count[i] != 0)', '            ok = 0;', '    if (ok) {', '        printf("Anagram\\n");', '    } else {', '        printf("Not anagram\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'hi-two-sum',
    level: 'Medium',
    title: 'Two sum in one pass',
    task: (
      <p>
        Read n numbers (each 0 to 99), then a target. Print the indexes <code>i j</code> (i &lt; j) of the first pair you find, scanning left to right, whose sum is the target. Print <code>None</code> if there is none. Use a seen table, not two loops.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, target;', '    int a[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++)', '        scanf("%d", &a[i]);', '    scanf("%d", &target);', '', '    return 0;', '}'],
    tests: [
      { input: '4  2 7 11 15  9', expect: '0 1\n' },
      { input: '3  3 2 4  6', expect: '1 2\n' },
      { input: '2  3 3  6', expect: '0 1\n', hidden: true },
      { input: '3  1 2 3  10', expect: 'None\n', hidden: true },
      { input: '1  5  10', expect: 'None\n', hidden: true },
    ],
    hints: ['int seen[100] = {0}; store seen[a[i]] = i + 1 so that 0 can mean "not seen".', 'Look up need = target - a[i] BEFORE storing a[i]. Check need is between 0 and 99.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, target;', '    int a[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++)', '        scanf("%d", &a[i]);', '    scanf("%d", &target);', '    int seen[100] = {0};', '    for (int i = 0; i < n; i++) {', '        int need = target - a[i];', '        if (need >= 0 && need < 100 && seen[need] > 0) {', '            printf("%d %d\\n", seen[need] - 1, i);', '            return 0;', '        }', '        seen[a[i]] = i + 1;', '    }', '    printf("None\\n");', '    return 0;', '}'],
  },
  {
    id: 'hi-longest-unique',
    level: 'Hard',
    title: 'Longest stretch with no repeated letter',
    task: (
      <p>
        Read a lowercase word. Print the length of the longest part (letters next to each other) with no letter repeated. <code>abcabcbb</code> gives <code>3</code> ("abc"). Use a sliding window and remember where each letter was last seen.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    scanf("%s", s);', '', '    return 0;', '}'],
    tests: [
      { input: 'abcabcbb', expect: '3\n' },
      { input: 'bbbbb', expect: '1\n' },
      { input: 'pwwkew', expect: '3\n', hidden: true },
      { input: 'abcdef', expect: '6\n', hidden: true },
      { input: 'abba', expect: '2\n', hidden: true },
    ],
    hints: ['last[26] starts at -1. The window starts at start = 0.', "For each i: if last[c] >= start, move start to last[c] + 1. Then last[c] = i, and best = max(best, i - start + 1)."],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char s[100];', '    scanf("%s", s);', '    int last[26];', '    for (int i = 0; i < 26; i++)', '        last[i] = -1;', '    int start = 0, best = 0;', "    for (int i = 0; s[i] != '\\0'; i++) {", "        int c = s[i] - 'a';", '        if (last[c] >= start)', '            start = last[c] + 1;', '        last[c] = i;', '        if (i - start + 1 > best)', '            best = i - start + 1;', '    }', '    printf("%d\\n", best);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'hashing patterns', selfCheck, programs };
