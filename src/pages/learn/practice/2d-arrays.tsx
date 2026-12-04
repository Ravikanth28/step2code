import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "2D arrays": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'How many boxes does int m[3][4]; have?',
    check: { type: 'exact', answers: ['12', '12 boxes'] },
    answer: <p><b>12</b>: 3 rows × 4 columns.</p>,
  },
  {
    kind: 'Explain',
    q: 'In m[i][j], what do i and j mean?',
    check: {
      type: 'points',
      points: [
        { label: 'i is the row', any: [/\bi\b(?:(?!col)[^,;.]){0,15}\brows?\b|\brows?\b(?:(?!col)[^,;.]){0,15}\bi\b/i] },
        { label: 'j is the column', any: [/\bj\b(?:(?!row)[^,;.]){0,15}\bcol|\bcol(?:umn)?s?\b(?:(?!row)[^,;.]){0,15}\bj\b/i] },
      ],
    },
    answer: <p><b>i is the row</b> and <b>j is the column</b> (both start at 0). m[1][2] is row 1, column 2.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int m[2][3] = {{1, 2, 3}, {4, 5, 6}};', 'printf("%d", m[1][2]);'],
    check: { type: 'exact', answers: ['6'] },
    answer: <p><code>6</code>. Row 1 is {'{'}4, 5, 6{'}'}, and column 2 of it is 6.</p>,
  },
  {
    kind: 'Trace',
    q: 'The column loop is outside. What does this print?',
    code: ['int m[2][3] = {{1, 2, 3}, {4, 5, 6}};', 'for (int j = 0; j < 3; j++)', '    for (int i = 0; i < 2; i++)', '        printf("%d ", m[i][j]);'],
    check: { type: 'exact', answers: ['1 4 2 5 3 6'] },
    answer: <p><code>1 4 2 5 3 6</code>. It goes down each column: column 0 (1, 4), column 1 (2, 5), column 2 (3, 6).</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int m[2][3] = {{1, 2, 3}, {4, 5, 6}};', 'int sum = 0;', 'for (int i = 0; i < 2; i++)', '    for (int j = 0; j < 3; j++)', '        sum += m[i][j];', 'printf("%d", sum);'],
    check: { type: 'exact', answers: ['21'] },
    answer: <p><code>21</code>. Every box is visited once: 1 + 2 + 3 + 4 + 5 + 6.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'td-read-print-table',
    level: 'Easy',
    title: 'Read and print a table',
    task: (
      <p>
        Read the rows r and columns c, then r × c numbers row by row. Print them as a table: each row on its own line, numbers separated by a space.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int r, c, m[10][10];', '    scanf("%d %d", &r, &c);', '', '    return 0;', '}'],
    tests: [
      { input: '2 3 1 2 3 4 5 6', expect: '1 2 3\n4 5 6\n' },
      { input: '3 1 7 8 9', expect: '7\n8\n9\n' },
      { input: '2 2 0 -1 -2 3', expect: '0 -1\n-2 3\n', hidden: true },
    ],
    hints: ['Two nested loops to read: scanf("%d", &m[i][j]);', 'Two nested loops to print; printf("\\n"); after each row.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int r, c, m[10][10];', '    scanf("%d %d", &r, &c);', '    for (int i = 0; i < r; i++) {', '        for (int j = 0; j < c; j++) {', '            scanf("%d", &m[i][j]);', '        }', '    }', '    for (int i = 0; i < r; i++) {', '        for (int j = 0; j < c; j++) {', '            printf("%d ", m[i][j]);', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'td-student-totals',
    level: 'Medium',
    title: 'Marks of 3 students in 4 subjects',
    task: (
      <p>
        Read 12 marks: 3 students, 4 subjects each (student 1 first). Print each student's total, like <code>Student 1: 280</code>, then the best subject total over all students: <code>Best subject: 2</code> (subject number from 1; first one on a tie).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int m[3][4];', '', '    return 0;', '}'],
    tests: [
      { input: '70 80 60 70  90 85 70 60  50 95 80 40', expect: 'Student 1: 280\nStudent 2: 305\nStudent 3: 265\nBest subject: 2\n' },
      { input: '10 10 10 10  10 10 10 10  10 10 10 10', expect: 'Student 1: 40\nStudent 2: 40\nStudent 3: 40\nBest subject: 1\n' },
      { input: '1 2 3 4  1 2 3 4  1 2 3 4', expect: 'Student 1: 10\nStudent 2: 10\nStudent 3: 10\nBest subject: 4\n', hidden: true },
    ],
    hints: ['Row total: add m[i][0] to m[i][3] for each student i.', 'Column total for subject j: add m[0][j] + m[1][j] + m[2][j]; keep the biggest and its j.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int m[3][4];', '    for (int i = 0; i < 3; i++) {', '        for (int j = 0; j < 4; j++) {', '            scanf("%d", &m[i][j]);', '        }', '    }', '    for (int i = 0; i < 3; i++) {', '        int total = 0;', '        for (int j = 0; j < 4; j++) {', '            total += m[i][j];', '        }', '        printf("Student %d: %d\\n", i + 1, total);', '    }', '    int best = 0, bestSum = -1;', '    for (int j = 0; j < 4; j++) {', '        int sum = 0;', '        for (int i = 0; i < 3; i++) {', '            sum += m[i][j];', '        }', '        if (sum > bestSum) {', '            bestSum = sum;', '            best = j;', '        }', '    }', '    printf("Best subject: %d\\n", best + 1);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: '2D arrays', selfCheck, programs };
