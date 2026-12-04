import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Declaring and initialising": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a[5] = {4, 8};', 'printf("%d %d", a[1], a[3]);'],
    check: { type: 'exact', answers: ['8 0'] },
    answer: <p><code>8 0</code>. A short list fills the first boxes (4, 8) and the rest are set to <b>0</b>.</p>,
  },
  {
    kind: 'Trace',
    q: 'How many boxes does int b[] = {2, 4, 6, 8}; have?',
    check: { type: 'exact', answers: ['4', 'four', '4 boxes'] },
    answer: <p><b>4</b>. With empty [ ], C counts the values in the list.</p>,
  },
  {
    kind: 'Explain',
    q: 'What is inside the boxes of  int c[5];  if you give no values?',
    check: {
      type: 'points',
      points: [{ label: 'Garbage: unknown leftover values (not 0)', any: [/garbage|random|unknown|junk|leftover|anything|unpredict|not (zero|0)/i] }],
    },
    answer: <p><b>Garbage</b>: whatever was left in that memory before. Not 0! Give values before you use them.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'Why is this an error?',
    code: ['int a[3] = {1, 2, 3, 4};'],
    check: {
      type: 'points',
      points: [{ label: 'Too many values: 4 values for only 3 boxes', any: [/too many|more values|extra|4 values|four values|only (3|three)|size is 3|excess/i] }],
    },
    answer: <p><b>Too many values</b>: the array has only 3 boxes but the list has 4.</p>,
  },
  {
    kind: 'Write a line',
    q: 'Write one line that declares an int array named zeros with 10 boxes, all set to 0.',
    check: {
      type: 'code',
      wrap: (line) => ['#include <stdio.h>', 'int main() {', `    ${line.trim()}`, '    for (int i = 0; i < 10; i++) printf("%d ", zeros[i]);', '    return 0;', '}'].join('\n'),
      tests: [{ input: '', expect: '0 0 0 0 0 0 0 0 0 0' }],
    },
    answer: <p>Give the first value 0; C fills the rest with 0 too:</p>,
    answerCode: ['int zeros[10] = {0};'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'decl-squares',
    level: 'Easy',
    title: 'Fill with squares',
    task: (
      <p>
        Read n (1 to 20). Fill an array so that box i holds (i + 1) × (i + 1), then print the array on one line: <code>1 4 9 16 25 </code> for 5.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, sq[20];', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5', expect: '1 4 9 16 25 \n' },
      { input: '1', expect: '1 \n' },
      { input: '8', expect: '1 4 9 16 25 36 49 64 \n', hidden: true },
    ],
    hints: ['First loop: sq[i] = (i + 1) * (i + 1);', 'Second loop: print each box with "%d ", then \\n.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, sq[20];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        sq[i] = (i + 1) * (i + 1);', '    }', '    for (int i = 0; i < n; i++) {', '        printf("%d ", sq[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'decl-days-in-month',
    level: 'Easy',
    title: 'Days in a month',
    task: (
      <p>
        Initialise an array with the days of the 12 months (February has 28). Read a month number 1 to 12 and print <code>Days: 31</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int m;', '    // int days[12] = { ... };', '    scanf("%d", &m);', '', '    return 0;', '}'],
    tests: [
      { input: '1', expect: 'Days: 31\n' },
      { input: '2', expect: 'Days: 28\n' },
      { input: '4', expect: 'Days: 30\n' },
      { input: '12', expect: 'Days: 31\n', hidden: true },
      { input: '9', expect: 'Days: 30\n', hidden: true },
    ],
    hints: ['int days[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};', 'Month 1 is box 0, so print days[m - 1].'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int m;', '    int days[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};', '    scanf("%d", &m);', '    printf("Days: %d\\n", days[m - 1]);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'declaring arrays', selfCheck, programs };
