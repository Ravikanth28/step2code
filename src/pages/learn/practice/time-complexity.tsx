import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Time complexity and Big-O": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Count the steps. What does this print?',
    code: ['int n = 4, count = 0;', 'for (int i = 0; i < n; i++)', '    for (int j = 0; j < n; j++)', '        count++;', 'printf("%d", count);'],
    check: { type: 'exact', answers: ['16'] },
    answer: <p><code>16</code>: n × n = 4 × 4. Two full nested loops are O(n²).</p>,
  },
  {
    kind: 'Trace',
    q: 'Halving. What does this print?',
    code: ['int n = 64, count = 0;', 'while (n > 1) {', '    n = n / 2;', '    count++;', '}', 'printf("%d", count);'],
    check: { type: 'exact', answers: ['6'] },
    answer: <p><code>6</code>: 64 → 32 → 16 → 8 → 4 → 2 → 1. That is log₂ 64, so this loop is O(log n).</p>,
  },
  {
    kind: 'Write a line',
    q: <>What is the Big-O of <code>for (i = 0; i &lt; n; i++) sum += a[i];</code>?</>,
    check: { type: 'exact', answers: ['O(n)', 'n', 'O(N)'] },
    answer: <p><b>O(n)</b>: one step per element.</p>,
  },
  {
    kind: 'Write a line',
    q: <>What is the Big-O of <code>for (i = 0; i &lt; n; i++) for (j = 0; j &lt; i; j++) …</code>?</>,
    check: { type: 'exact', answers: ['O(n^2)', 'O(n²)', 'O(n*n)', 'O(n2)', 'n^2', 'n²'] },
    answer: <p><b>O(n²)</b>. It runs 0 + 1 + … + (n − 1) = n(n − 1)/2 times; Big-O drops the ½ and the smaller part.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why is an O(log n) algorithm so much faster than O(n) for big inputs?',
    check: {
      type: 'points',
      points: [{ label: 'It halves the work each step, so even a million items need only about 20 steps', any: [/half|halv|divide|20|twenty|log|cut/i] }],
    },
    answer: <p>It <b>halves</b> the work at every step. A million items need only about <b>20</b> steps, while O(n) needs a million.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'tc-count-pairs',
    level: 'Easy',
    title: 'How many pairs?',
    task: (
      <p>
        Read n. Count, with two nested loops (j from 0 to i − 1), how many times the inner line runs, and print <code>Steps: 6</code> for n = 4.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, steps = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '4', expect: 'Steps: 6\n' },
      { input: '1', expect: 'Steps: 0\n' },
      { input: '10', expect: 'Steps: 45\n', hidden: true },
    ],
    hints: ['for (int i = 0; i < n; i++) for (int j = 0; j < i; j++) steps++;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, steps = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        for (int j = 0; j < i; j++) {', '            steps++;', '        }', '    }', '    printf("Steps: %d\\n", steps);', '    return 0;', '}'],
  },
  {
    id: 'tc-halvings',
    level: 'Easy',
    title: 'How many halvings?',
    task: (
      <p>
        Read n (1 or more). Count how many times you can divide it by 2 (whole numbers) until it becomes 1, and print <code>Halvings: 6</code> for 64.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, count = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '64', expect: 'Halvings: 6\n' },
      { input: '1', expect: 'Halvings: 0\n' },
      { input: '1000000', expect: 'Halvings: 19\n', hidden: true },
    ],
    hints: ['while (n > 1) { n = n / 2; count++; }'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, count = 0;', '    scanf("%d", &n);', '    while (n > 1) {', '        n = n / 2;', '        count++;', '    }', '    printf("Halvings: %d\\n", count);', '    return 0;', '}'],
  },
  {
    id: 'tc-two-ways',
    level: 'Medium',
    title: 'O(n) and O(1), same answer',
    task: (
      <p>
        Read n. Work out 1 + 2 + … + n twice: with a loop (O(n)) and with the formula n(n + 1)/2 (O(1)). Print <code>Loop: 55 Formula: 55</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, loop = 0, formula;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '10', expect: 'Loop: 55 Formula: 55\n' },
      { input: '1', expect: 'Loop: 1 Formula: 1\n' },
      { input: '1000', expect: 'Loop: 500500 Formula: 500500\n', hidden: true },
    ],
    hints: ['for (int i = 1; i <= n; i++) loop += i;', 'formula = n * (n + 1) / 2;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, loop = 0, formula;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        loop += i;', '    }', '    formula = n * (n + 1) / 2;', '    printf("Loop: %d Formula: %d\\n", loop, formula);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'time complexity', selfCheck, programs };
