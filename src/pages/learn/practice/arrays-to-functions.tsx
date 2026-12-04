import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Arrays and strings as parameters": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int sum(int a[], int n) {', '    int s = 0;', '    for (int i = 0; i < n; i++)', '        s += a[i];', '    return s;', '}', '', 'int main() {', '    int m[3] = {4, 5, 6};', '    printf("%d %d", sum(m, 3), sum(m, 2));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['15 9'] },
    answer: <p><code>15 9</code>. The function adds the first n boxes: all three, then only 4 + 5.</p>,
  },
  {
    kind: 'Explain',
    q: <>Why do we pass the size <code>n</code> along with the array?</>,
    check: {
      type: 'points',
      points: [{ label: 'The function cannot find out how many boxes the array has (only its address arrives)', any: [/(can.?t|cannot|doesn.?t|does not|no way to) (know|find|tell|get)|size (is )?(lost|unknown)|address|pointer|sizeof|how many|length/i] }],
    },
    answer: <p>Only the array's <b>address</b> reaches the function, so it <b>cannot know how many boxes</b> there are (sizeof does not help inside). n tells it where to stop.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'void dbl(int a[], int n) {', '    for (int i = 0; i < n; i++)', '        a[i] = a[i] * 2;', '}', '', 'int main() {', '    int m[3] = {1, 2, 3};', '    dbl(m, 3);', '    for (int i = 0; i < 3; i++)', '        printf("%d ", m[i]);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['2 4 6'] },
    answer: <p><code>2 4 6</code>. The function works on main's own boxes, so the change stays.</p>,
  },
  {
    kind: 'Trace',
    q: 'A string as a parameter. What does this print?',
    code: ['#include <stdio.h>', '', 'int countChar(char s[], char c) {', '    int k = 0;', "    for (int i = 0; s[i] != '\\0'; i++)", '        if (s[i] == c)', '            k++;', '    return k;', '}', '', 'int main() {', '    char w[] = "banana";', "    printf(\"%d\", countChar(w, 'a'));", '    return 0;', '}'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. For a string you do not need n: the loop stops at '\0'.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This max function is wrong for {-5, -2, -9}. Why, and how do you fix it?',
    code: ['int maxOf(int a[], int n) {', '    int m = 0;', '    for (int i = 0; i < n; i++)', '        if (a[i] > m)', '            m = a[i];', '    return m;', '}'],
    check: {
      type: 'points',
      points: [{ label: 'Start m at a[0] (the first value), not 0: no negative value beats 0', any: [/a\[0\]|first (value|element|box|number)|negative|smaller than 0|less than 0|below 0/i] }],
    },
    answer: <p>With m = 0, no <b>negative</b> value is ever bigger, so it returns 0. Start with <code>m = a[0]</code>, the first value.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'af-average',
    level: 'Easy',
    title: 'average(a, n)',
    task: (
      <p>
        Finish <code>float average(int a[], int n)</code>. main reads n numbers and prints the average with 2 decimals: <code>Average: 2.50</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'float average(int a[], int n) {', '    return 0;', '}', '', 'int main() {', '    int n, a[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    printf("Average: %.2f\\n", average(a, n));', '    return 0;', '}'],
    tests: [
      { input: '4 1 2 3 4', expect: 'Average: 2.50\n' },
      { input: '1 7', expect: 'Average: 7.00\n' },
      { input: '3 -1 0 2', expect: 'Average: 0.33\n', hidden: true },
    ],
    hints: ['Add all boxes into an int sum.', 'return (float)sum / n;'],
    solution: ['#include <stdio.h>', '', 'float average(int a[], int n) {', '    int sum = 0;', '    for (int i = 0; i < n; i++) {', '        sum += a[i];', '    }', '    return (float)sum / n;', '}', '', 'int main() {', '    int n, a[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    printf("Average: %.2f\\n", average(a, n));', '    return 0;', '}'],
  },
  {
    id: 'af-max-index',
    level: 'Medium',
    title: 'Where is the largest?',
    task: (
      <p>
        Write <code>int maxIndex(int a[], int n)</code> that returns the index of the largest value (the first one on a tie). main prints <code>Largest: 9 at position 3</code> (position from 1).
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write maxIndex here', '', 'int main() {', '    int n, a[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '4 4 1 9 2', expect: 'Largest: 9 at position 3\n' },
      { input: '3 5 5 1', expect: 'Largest: 5 at position 1\n' },
      { input: '3 -7 -3 -9', expect: 'Largest: -3 at position 2\n', hidden: true },
    ],
    hints: ['Start with best = 0 (the index of the first box). Change it when a[i] > a[best].', 'int k = maxIndex(a, n); printf("Largest: %d at position %d\\n", a[k], k + 1);'],
    solution: ['#include <stdio.h>', '', 'int maxIndex(int a[], int n) {', '    int best = 0;', '    for (int i = 1; i < n; i++) {', '        if (a[i] > a[best]) {', '            best = i;', '        }', '    }', '    return best;', '}', '', 'int main() {', '    int n, a[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int k = maxIndex(a, n);', '    printf("Largest: %d at position %d\\n", a[k], k + 1);', '    return 0;', '}'],
  },
  {
    id: 'af-count-vowels',
    level: 'Medium',
    title: 'countVowels(s)',
    task: (
      <p>
        Write <code>int countVowels(char s[])</code> (small and capital vowels count). main reads a word and prints <code>Vowels: 3</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <ctype.h>', '', '// write countVowels here', '', 'int main() {', '    char w[50];', '    scanf("%s", w);', '', '    return 0;', '}'],
    tests: [
      { input: 'Education', expect: 'Vowels: 5\n' },
      { input: 'rhythm', expect: 'Vowels: 0\n' },
      { input: 'AEIOUaeiou', expect: 'Vowels: 10\n', hidden: true },
    ],
    hints: ["Loop to '\\0'; char c = tolower(s[i]);", "if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') count++;"],
    solution: ['#include <stdio.h>', '#include <ctype.h>', '', 'int countVowels(char s[]) {', '    int count = 0;', "    for (int i = 0; s[i] != '\\0'; i++) {", '        char c = tolower(s[i]);', "        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {", '            count++;', '        }', '    }', '    return count;', '}', '', 'int main() {', '    char w[50];', '    scanf("%s", w);', '    printf("Vowels: %d\\n", countVowels(w));', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'arrays and strings as parameters', selfCheck, programs };
