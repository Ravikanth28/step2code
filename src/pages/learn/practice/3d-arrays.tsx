import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "3D arrays": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'How many boxes does int t[2][3][4]; have?',
    check: { type: 'exact', answers: ['24', '24 boxes'] },
    answer: <p><b>24</b>: 2 tables × 3 rows × 4 columns.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int t[2][2][3] = {{{1, 2, 3}, {4, 5, 6}}, {{7, 8, 9}, {10, 11, 12}}};', 'printf("%d %d", t[1][0][2], t[0][1][1]);'],
    check: { type: 'exact', answers: ['9 5'] },
    answer: <p><code>9 5</code>. t[1][0][2] is table 1, row 0, column 2 = 9. t[0][1][1] is table 0, row 1, column 1 = 5.</p>,
  },
  {
    kind: 'Explain',
    q: 'In t[b][r][c], what does each index pick, read left to right?',
    check: {
      type: 'points',
      points: [
        { label: 'The first index picks the table (block / page / layer)', any: [/table|block|page|layer|sheet|class|plane|matrix|2d/i] },
        { label: 'Then the row, then the column', any: [/row[\s\S]{0,40}col/i] },
      ],
    },
    answer: <p>Left to right: first the <b>table</b> (block), then the <b>row</b> in that table, then the <b>column</b> in that row.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int count = 0;', 'for (int b = 0; b < 2; b++)', '    for (int r = 0; r < 3; r++)', '        for (int c = 0; c < 4; c++)', '            count++;', 'printf("%d", count);'],
    check: { type: 'exact', answers: ['24'] },
    answer: <p><code>24</code>. The innermost line runs 2 × 3 × 4 times: once for every box.</p>,
  },
  {
    kind: 'Trace',
    q: 'Only table 1 is added. What does this print?',
    code: ['int t[2][2][3] = {{{1, 2, 3}, {4, 5, 6}}, {{7, 8, 9}, {10, 11, 12}}};', 'int s = 0;', 'for (int r = 0; r < 2; r++)', '    for (int c = 0; c < 3; c++)', '        s += t[1][r][c];', 'printf("%d", s);'],
    check: { type: 'exact', answers: ['57'] },
    answer: <p><code>57</code>. Table 1 is 7 + 8 + 9 + 10 + 11 + 12.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'td3-block-sums',
    level: 'Medium',
    title: 'Total of each table',
    task: (
      <p>
        Read 8 numbers into a 2 × 2 × 2 array (table 0 first, row by row). Print the total of each table: <code>Table 0: 10</code> and <code>Table 1: 26</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int t[2][2][2];', '', '    return 0;', '}'],
    tests: [
      { input: '1 2 3 4 5 6 7 8', expect: 'Table 0: 10\nTable 1: 26\n' },
      { input: '0 0 0 0 1 1 1 1', expect: 'Table 0: 0\nTable 1: 4\n' },
      { input: '-1 2 -3 4 10 20 30 40', expect: 'Table 0: 2\nTable 1: 100\n', hidden: true },
    ],
    hints: ['Three nested loops to read: scanf("%d", &t[b][r][c]);', 'For each b: set sum = 0, add every t[b][r][c], then print.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int t[2][2][2];', '    for (int b = 0; b < 2; b++)', '        for (int r = 0; r < 2; r++)', '            for (int c = 0; c < 2; c++)', '                scanf("%d", &t[b][r][c]);', '    for (int b = 0; b < 2; b++) {', '        int sum = 0;', '        for (int r = 0; r < 2; r++) {', '            for (int c = 0; c < 2; c++) {', '                sum += t[b][r][c];', '            }', '        }', '        printf("Table %d: %d\\n", b, sum);', '    }', '    return 0;', '}'],
  },
  {
    id: 'td3-class-topper',
    level: 'Hard',
    title: 'Topper of each class',
    task: (
      <p>
        2 classes, 3 students each, 2 subjects each: read 12 marks (class 1 first, then student by student). For each class print the student (from 1) with the highest total and that total: <code>Class 1: student 2 (170)</code>. On a tie, pick the first student.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int m[2][3][2];', '', '    return 0;', '}'],
    tests: [
      { input: '80 70  90 80  60 65   50 55  70 75  95 90', expect: 'Class 1: student 2 (170)\nClass 2: student 3 (185)\n' },
      { input: '10 10  10 10  10 10   1 2  3 4  5 6', expect: 'Class 1: student 1 (20)\nClass 2: student 3 (11)\n' },
      { input: '0 0  0 1  1 0   9 9  8 8  9 9', expect: 'Class 1: student 2 (1)\nClass 2: student 1 (18)\n', hidden: true },
    ],
    hints: ['Read with three loops: class k, student s, subject j.', 'For each class: best = -1. For each student, total = m[k][s][0] + m[k][s][1]; if total > best, remember it and s.', 'Print s + 1 and k + 1, because people count from 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int m[2][3][2];', '    for (int k = 0; k < 2; k++)', '        for (int s = 0; s < 3; s++)', '            for (int j = 0; j < 2; j++)', '                scanf("%d", &m[k][s][j]);', '    for (int k = 0; k < 2; k++) {', '        int best = -1, who = 0;', '        for (int s = 0; s < 3; s++) {', '            int total = 0;', '            for (int j = 0; j < 2; j++) {', '                total += m[k][s][j];', '            }', '            if (total > best) {', '                best = total;', '                who = s;', '            }', '        }', '        printf("Class %d: student %d (%d)\\n", k + 1, who + 1, best);', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: '3D arrays', selfCheck, programs };
