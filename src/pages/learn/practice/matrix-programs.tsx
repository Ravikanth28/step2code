import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Matrix programs": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'When can two matrices be added, and how is the answer made?',
    check: {
      type: 'points',
      points: [
        { label: 'They must be the same size (same rows and columns)', any: [/same (size|order|dimension|rows|shape|number of rows)|equal (size|order|dimension)/i] },
        { label: 'Add the boxes in the same position: c[i][j] = a[i][j] + b[i][j]', any: [/same (position|place|cell|box|index)|element.?(by|wise)|each (element|box|cell)|corresponding|a\[i\]\[j\]\s*\+\s*b\[i\]\[j\]/i] },
      ],
    },
    answer: <p>Both must be the <b>same size</b>. Each box of the answer is the sum of the boxes in the <b>same position</b>: c[i][j] = a[i][j] + b[i][j].</p>,
  },
  {
    kind: 'Explain',
    q: 'When can matrix A be multiplied by matrix B?',
    check: {
      type: 'points',
      points: [{ label: 'The number of columns of A must equal the number of rows of B', any: [/col[\s\S]{0,40}(first|a\b|of a)[\s\S]{0,40}(equal|same|=|match)[\s\S]{0,40}row|col[\s\S]{0,60}(equal|same|=|match)[\s\S]{0,30}row/i] }],
    },
    answer: <p>The <b>columns of A must equal the rows of B</b>. A (r × k) times B (k × c) gives an r × c answer.</p>,
  },
  {
    kind: 'Trace',
    q: 'After the transpose, what is t[2][0]?',
    code: ['int m[2][3] = {{1, 2, 3}, {4, 5, 6}};', 'int t[3][2];', 'for (int i = 0; i < 2; i++)', '    for (int j = 0; j < 3; j++)', '        t[j][i] = m[i][j];', 'printf("%d", t[2][0]);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. t[2][0] = m[0][2]: rows become columns.</p>,
  },
  {
    kind: 'Trace',
    q: 'Magic square: what does this print?',
    code: ['int m[3][3] = {{2, 7, 6}, {9, 5, 1}, {4, 3, 8}};', 'int d1 = 0, d2 = 0;', 'for (int i = 0; i < 3; i++) {', '    d1 += m[i][i];', '    d2 += m[i][2 - i];', '}', 'printf("%d %d", d1, d2);'],
    check: { type: 'exact', answers: ['15 15'] },
    answer: <p><code>15 15</code>. Main diagonal 2 + 5 + 8; other diagonal 6 + 5 + 4.</p>,
  },
  {
    kind: 'Trace',
    q: 'Multiply: what is c[0][0]?',
    code: ['int a[2][2] = {{1, 2}, {3, 4}};', 'int b[2][2] = {{5, 6}, {7, 8}};', 'int c = 0;', 'for (int k = 0; k < 2; k++)', '    c += a[0][k] * b[k][0];', 'printf("%d", c);'],
    check: { type: 'exact', answers: ['19'] },
    answer: <p><code>19</code>. Row 0 of a times column 0 of b: 1 × 5 + 2 × 7 = 19.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'mx-add',
    level: 'Medium',
    title: 'Add two matrices',
    task: (
      <p>
        Read r and c, then matrix A (r × c), then matrix B (r × c). Print A + B as a table, numbers separated by a space.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int r, c, a[10][10], b[10][10];', '    scanf("%d %d", &r, &c);', '', '    return 0;', '}'],
    tests: [
      { input: '2 2  1 2 3 4  5 6 7 8', expect: '6 8\n10 12\n' },
      { input: '1 3  1 1 1  2 3 4', expect: '3 4 5\n' },
      { input: '2 1  -1 0  1 0', expect: '0\n0\n', hidden: true },
    ],
    hints: ['Read A with nested loops, then B with nested loops.', 'Print a[i][j] + b[i][j]; new line after each row.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int r, c, a[10][10], b[10][10];', '    scanf("%d %d", &r, &c);', '    for (int i = 0; i < r; i++)', '        for (int j = 0; j < c; j++)', '            scanf("%d", &a[i][j]);', '    for (int i = 0; i < r; i++)', '        for (int j = 0; j < c; j++)', '            scanf("%d", &b[i][j]);', '    for (int i = 0; i < r; i++) {', '        for (int j = 0; j < c; j++) {', '            printf("%d ", a[i][j] + b[i][j]);', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'mx-transpose',
    level: 'Medium',
    title: 'Transpose',
    task: (
      <p>
        Read r and c, then an r × c matrix. Print its transpose (c rows and r columns: rows become columns).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int r, c, m[10][10];', '    scanf("%d %d", &r, &c);', '', '    return 0;', '}'],
    tests: [
      { input: '2 3  1 2 3  4 5 6', expect: '1 4\n2 5\n3 6\n' },
      { input: '1 2  7 8', expect: '7\n8\n' },
      { input: '2 2  1 2 3 4', expect: '1 3\n2 4\n', hidden: true },
    ],
    hints: ['You do not even need a second array: print m[j][i].', 'Outer loop over the columns j (0 to c-1), inner loop over the rows i.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int r, c, m[10][10];', '    scanf("%d %d", &r, &c);', '    for (int i = 0; i < r; i++)', '        for (int j = 0; j < c; j++)', '            scanf("%d", &m[i][j]);', '    for (int j = 0; j < c; j++) {', '        for (int i = 0; i < r; i++) {', '            printf("%d ", m[i][j]);', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'mx-multiply',
    level: 'Hard',
    title: 'Multiply two matrices',
    task: (
      <p>
        Read r, k, c, then matrix A (r × k) and matrix B (k × c). Print A × B (r × c), numbers separated by a space.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int r, k, c, a[10][10], b[10][10];', '    scanf("%d %d %d", &r, &k, &c);', '', '    return 0;', '}'],
    tests: [
      { input: '2 2 2  1 2 3 4  5 6 7 8', expect: '19 22\n43 50\n' },
      { input: '1 3 1  1 2 3  4 5 6', expect: '32\n' },
      { input: '2 1 2  1 2  3 4', expect: '3 4\n6 8\n', hidden: true },
    ],
    hints: ['c[i][j] = sum over x of a[i][x] * b[x][j], for x from 0 to k - 1.', 'Three nested loops: i (rows of A), j (columns of B), x (the shared size k). Reset sum = 0 for each (i, j).'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int r, k, c, a[10][10], b[10][10];', '    scanf("%d %d %d", &r, &k, &c);', '    for (int i = 0; i < r; i++)', '        for (int x = 0; x < k; x++)', '            scanf("%d", &a[i][x]);', '    for (int x = 0; x < k; x++)', '        for (int j = 0; j < c; j++)', '            scanf("%d", &b[x][j]);', '    for (int i = 0; i < r; i++) {', '        for (int j = 0; j < c; j++) {', '            int sum = 0;', '            for (int x = 0; x < k; x++) {', '                sum += a[i][x] * b[x][j];', '            }', '            printf("%d ", sum);', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'matrices', selfCheck, programs };
