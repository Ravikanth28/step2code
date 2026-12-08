import type { Short } from '../types';

const A0 = ['1', '2', '3'];
const A1 = ['4', '5', '6'];
const COL0: [number, number][] = [
  [0, 0],
  [1, 0],
  [2, 0],
];

const short: Short = {
  slug: 'matrix-programs',
  title: 'Top 3 matrix programs',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Transpose a {2 × 3} matrix. New shape?',
      options: ['2 × 3', '3 × 2', '3 × 3'],
      answer: 1,
      say: 'We transpose a 2 by 3 matrix. What is its new shape?',
      cap: [[4.6, 'Rows become columns']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Three {matrix} classics',
      pic: 'table',
      pic2: 'calculator',
      cards: [
        ['Internal + external', 'add: same box'],
        ['Students ↔ subjects', 'transpose: T[j][i]'],
        ['Bill = qty × price', 'multiply: row × col'],
      ],
      say: 'Add two mark sheets, turn a table sideways, or total a bill. Three matrix classics.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Add: {same box} in both',
      code: [
        'int A[2][2] = {{1, 2}, {3, 4}};',
        'int B[2][2] = {{10, 20}, {30, 40}};',
        'int C[2][2];',
        'for (int i = 0; i < 2; i++)',
        '  for (int j = 0; j < 2; j++) {',
        '    C[i][j] = A[i][j] + B[i][j];',
        '    printf("%d ", C[i][j]);',
        '  }',
      ],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 0.6, ln: 2 },
        { at: 0.9, ln: 3, grid: { name: 'C', v: [['?', '?'], ['?', '?']] } },
        { at: 1.5, ln: 6, grid: { name: 'C', v: [['?', '?'], ['?', '?']], hl: [[0, 0]] } },
        { at: 4.1, ln: 7, grid: { name: 'C', v: [['11', '?'], ['?', '?']], hl: [[0, 0]] }, out: '11' },
        { at: 4.8, grid: { name: 'C', v: [['11', '22'], ['?', '?']], hl: [[0, 1]], ok: [[0, 0]] }, out: '11 22' },
        { at: 5.4, grid: { name: 'C', v: [['11', '22'], ['33', '?']], hl: [[1, 0]], ok: [[0, 0], [0, 1]] }, out: '11 22 33' },
        { at: 6.0, grid: { name: 'C', v: [['11', '22'], ['33', '44']], hl: [[1, 1]], ok: [[0, 0], [0, 1], [1, 0]] }, out: '11 22 33 44' },
        { at: 6.6, ln: 8, grid: { name: 'C', v: [['11', '22'], ['33', '44']], ok: [[0, 0], [0, 1], [1, 0], [1, 1]] } },
      ],
      say: 'Each box of C is A plus B at the same spot. 1 plus 10 gives 11.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Transpose: {T[j][i] = A[i][j]}',
      code: [
        'int A[2][3] = {{1, 2, 3}, {4, 5, 6}};',
        'int T[3][2];',
        'for (int i = 0; i < 2; i++)',
        '  for (int j = 0; j < 3; j++)',
        '    T[j][i] = A[i][j];',
        'for (int i = 0; i < 3; i++)',
        '  printf("%d %d\\n", T[i][0], T[i][1]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'A row 0', v: A0 }, { name: 'A row 1', v: A1 }] },
        { at: 0.9, ln: 2, arr: [{ name: 'A row 0', v: A0 }], grid: { name: 'T', v: [['?', '?'], ['?', '?'], ['?', '?']] } },
        { at: 2.9, ln: 5, arr: [{ name: 'A row 0', v: A0, hl: [0] }], grid: { name: 'T', v: [['1', '?'], ['?', '?'], ['?', '?']], hl: [[0, 0]] } },
        { at: 3.5, arr: [{ name: 'A row 0', v: A0, hl: [1] }], grid: { name: 'T', v: [['1', '?'], ['2', '?'], ['?', '?']], hl: [[1, 0]] } },
        { at: 4.1, arr: [{ name: 'A row 0', v: A0, hl: [2] }], grid: { name: 'T', v: [['1', '?'], ['2', '?'], ['3', '?']], hl: [[2, 0]] } },
        { at: 4.8, arr: [{ name: 'A row 0', v: A0, ok: [0, 1, 2] }], grid: { name: 'T', v: [['1', '?'], ['2', '?'], ['3', '?']], ok: COL0 } },
        { at: 5.6, arr: [{ name: 'A row 1', v: A1, hl: [0] }], grid: { name: 'T', v: [['1', '4'], ['2', '?'], ['3', '?']], hl: [[0, 1]], ok: COL0 } },
        { at: 6.2, arr: [{ name: 'A row 1', v: A1, hl: [1] }], grid: { name: 'T', v: [['1', '4'], ['2', '5'], ['3', '?']], hl: [[1, 1]], ok: COL0 } },
        { at: 6.8, arr: [{ name: 'A row 1', v: A1, hl: [2] }], grid: { name: 'T', v: [['1', '4'], ['2', '5'], ['3', '6']], hl: [[2, 1]], ok: COL0 } },
        {
          at: 7.4,
          arr: [],
          grid: { name: 'T', v: [['1', '4'], ['2', '5'], ['3', '6']], ok: [...COL0, [0, 1], [1, 1], [2, 1]] },
        },
        { at: 8.2, ln: 7 },
        { at: 8.8, out: '1 4\n2 5\n3 6' },
      ],
      say: 'Transpose swaps the indexes. Row 0 of A becomes column 0 of T, row 1 becomes column 1. So 2 by 3 turns into 3 by 2.',
      cap: [[9.4, '2 × 3 becomes 3 × 2']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Multiply: {row × column}',
      code: ['int A[2][2] = {{1, 2}, {3, 4}};', 'int B[2][2] = {{5, 6}, {7, 8}};', 'int c = 0;', 'for (int k = 0; k < 2; k++)', '  c += A[0][k] * B[k][0];', 'printf("%d", c);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'A row 0', v: ['1', '2'] }] },
        { at: 0.8, ln: 2, arr: [{ name: 'A row 0', v: ['1', '2'] }, { name: 'B column 0', v: ['5', '7'] }] },
        { at: 1.4, ln: 3, vars: [{ n: 'c', t: 'int', v: '0' }] },
        { at: 2.2, ln: 4, vars: [{ n: 'k', t: 'int', v: '0' }, { n: 'c', t: 'int', v: '0' }] },
        {
          at: 4.5,
          ln: 5,
          arr: [{ name: 'A row 0', v: ['1', '2'], hl: [0] }, { name: 'B column 0', v: ['5', '7'], hl: [0] }],
          vars: [{ n: 'k', t: 'int', v: '0' }, { n: 'c', t: 'int', v: '5', s: 'hot' }],
        },
        {
          at: 6.0,
          arr: [{ name: 'A row 0', v: ['1', '2'], hl: [1] }, { name: 'B column 0', v: ['5', '7'], hl: [1] }],
          vars: [{ n: 'k', t: 'int', v: '1' }, { n: 'c', t: 'int', v: '19', s: 'hot' }],
        },
        { at: 7.2, ln: 6, out: '19' },
      ],
      say: 'One box of C is row times column, added up. 1 times 5, plus 2 times 7, is 19.',
      cap: [[8.0, 'That is C[0][0]']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Top 3 {matrix programs}',
      lines: [
        ['Add', 'same box: `A + B`'],
        ['Transpose', '`T[j][i] = A[i][j]`'],
        ['Multiply', '3 loops: row × column'],
      ],
      say: 'Add same boxes, transpose swaps i and j, and multiply uses three loops.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int A[2][3] = {{1, 2, 3}, {4, 5, 6}};', 'int T[3][2];', 'for (int i = 0; i < 2; i++)', '  for (int j = 0; j < 3; j++)', '    T[i][j] = A[i][j];'],
      bad: 5,
      options: ['    T[j][i] = A[i][j];', '    T[i][i] = A[j][j];'],
      answer: 0,
      why: 'Transpose swaps the indexes, so A[i][j] lands in T[j][i]. T[i][j] just copies, and T has no column 2.',
      say: 'Bug hunt! This should transpose A, but it only copies. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int main() {
    int A[2][2] = {{1, 2}, {3, 4}};
    int B[2][2] = {{5, 6}, {7, 8}};
    int S[2][2], T[2][2], P[2][2] = {0};
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            S[i][j] = A[i][j] + B[i][j];
            T[j][i] = A[i][j];
            for (int k = 0; k < 2; k++) {
                P[i][j] += A[i][k] * B[k][j];
            }
        }
    }
    printf("A + B        A transposed   A x B\\n");
    for (int i = 0; i < 2; i++) {
        printf("%3d %3d      %3d %3d        %3d %3d\\n", S[i][0], S[i][1], T[i][0], T[i][1], P[i][0], P[i][1]);
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['int C[2][2];', 'for (i = 0; i < 2; i++)', '  for (j = 0; j < 2; j++)', '    for (k = 0; k < 2; k++)', '      C[i][j] += A[i][k] * B[k][j];'],
      bad: 1,
      options: ['int C[2][2] = {0};', 'int C[2][2] = {1};'],
      answer: 0,
      why: '+= adds to what is already in the box, so every C[i][j] must start at 0, not garbage.',
    },
    {
      code: ['int d = 0;', 'for (i = 0; i < 3; i++)', '  d += m[0][i];'],
      bad: 3,
      options: ['  d += m[i][i];', '  d += m[i][0];'],
      answer: 0,
      why: 'The main diagonal is where the row equals the column: m[0][0], m[1][1], m[2][2].',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int A[2][2] = {{1, 2}, {3, 4}};',
      '    int B[2][2] = {{5, 5}, {5, 5}};',
      '    int C[2][2];',
      '    for (int i = 0; i < 2; i++) {',
      '        for (int j = 0; j < 2; j++) {',
      '            C[i][j] = A[i][j] + B[i][j];',
      '        }',
      '    }',
      '    printf("%d %d\\n%d %d\\n", C[0][0], C[0][1], C[1][0], C[1][1]);',
      '    return 0;',
      '}',
    ],
    loopLine: 7,
    watch: ['i', 'j', 'C'],
    task: 'Fill i, j, C and T/F at every inner-loop check.',
  },
};
export default short;
