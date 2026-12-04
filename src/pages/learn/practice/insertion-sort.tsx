import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Insertion sort": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Only the first two passes (i = 1 and i = 2). What does this print?',
    code: ['int a[5] = {5, 2, 4, 6, 1};', 'for (int i = 1; i < 3; i++) {', '    int key = a[i];', '    int j = i - 1;', '    while (j >= 0 && a[j] > key) {', '        a[j + 1] = a[j];', '        j--;', '    }', '    a[j + 1] = key;', '}', 'for (int i = 0; i < 5; i++)', '    printf("%d ", a[i]);'],
    check: { type: 'exact', answers: ['2 4 5 6 1'] },
    answer: <p><code>2 4 5 6 1</code>. Pass 1 inserts 2 before 5; pass 2 inserts 4 between 2 and 5. The rest is not touched yet.</p>,
  },
  {
    kind: 'Explain',
    q: 'Insertion sort "shifts" instead of swapping. What does that mean?',
    check: {
      type: 'points',
      points: [
        { label: 'Bigger values in the sorted part move one place right', any: [/(move|shift|slide|copy)[\s\S]{0,40}(right|up|one place|next|forward)/i, /(bigger|larger|greater)[\s\S]{0,40}(move|shift|slide)/i] },
        { label: 'Then the key is put into the gap', any: [/gap|hole|empty|space|its place|correct (place|position)|key[\s\S]{0,30}(put|placed|insert|goes|drop)|insert/i] },
      ],
    },
    answer: <p>The key is kept aside. Every <b>bigger</b> value in the sorted part <b>moves one place right</b>, opening a <b>gap</b>, and the key drops into that gap. One copy per move instead of a 3-step swap.</p>,
  },
  {
    kind: 'Explain',
    q: 'When is insertion sort very fast, and why?',
    check: {
      type: 'points',
      points: [{ label: 'When the array is (nearly) sorted: each key needs few or no shifts, so it is about O(n)', any: [/sorted|almost|nearly|few (shifts|moves)|o\(n\)|linear|small/i] }],
    },
    answer: <p>When the array is <b>already or nearly sorted</b>. Each key is already near its place, so the while loop stops at once: about <b>O(n)</b>.</p>,
  },
  {
    kind: 'Trace',
    q: 'Counting shifts. What does this print?',
    code: ['int a[3] = {3, 2, 1};', 'int shifts = 0;', 'for (int i = 1; i < 3; i++) {', '    int key = a[i];', '    int j = i - 1;', '    while (j >= 0 && a[j] > key) {', '        a[j + 1] = a[j];', '        j--;', '        shifts++;', '    }', '    a[j + 1] = key;', '}', 'printf("%d", shifts);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. Inserting 2 shifts 3 (1 shift); inserting 1 shifts 3 and 2 (2 shifts). Reverse order is the worst case.</p>,
  },
  {
    kind: 'Find the bug',
    q: <>Why is <code>while (a[j] &gt; key &amp;&amp; j &gt;= 0)</code> dangerous, when <code>while (j &gt;= 0 &amp;&amp; a[j] &gt; key)</code> is safe?</>,
    check: {
      type: 'points',
      points: [{ label: 'When j becomes -1 it reads a[-1] (out of bounds) before checking j >= 0; && stops early only if j >= 0 comes first', any: [/a\[-1\]|-1|out of (bounds|range)|outside|before (the array|checking)|order|first|short.?circuit|invalid index/i] }],
    },
    answer: <p>When j becomes −1, it reads <b>a[−1]</b> (out of bounds) before checking j. With <code>j &gt;= 0</code> <b>first</b>, && stops early and a[−1] is never read.</p>,
  },
];

const READ = ['    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }'];
const PRINT = ['    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");'];
const SORT = ['    for (int i = 1; i < n; i++) {', '        int key = a[i];', '        int j = i - 1;', '        while (j >= 0 && a[j] > key) {', '            a[j + 1] = a[j];', '            j--;', '        }', '        a[j + 1] = key;', '    }'];

const programs: TopicProgram[] = [
  {
    id: 'is-sort',
    level: 'Medium',
    title: 'Insertion sort',
    task: (
      <p>
        Read n numbers and sort them smallest first with insertion sort (shift, do not swap). Printing is done for you.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', '    // insertion sort here', '', ...PRINT, '    return 0;', '}'],
    tests: [
      { input: '5 5 2 4 6 1', expect: '1 2 4 5 6 \n' },
      { input: '4 1 2 3 4', expect: '1 2 3 4 \n' },
      { input: '5 0 -3 7 -3 2', expect: '-3 -3 0 2 7 \n', hidden: true },
    ],
    hints: ['For i from 1: key = a[i]; j = i - 1;', 'while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }  then a[j + 1] = key;'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, ...SORT, ...PRINT, '    return 0;', '}'],
  },
  {
    id: 'is-insert-one',
    level: 'Easy',
    title: 'Insert into a sorted list',
    task: (
      <p>
        Read n numbers that are already sorted, then one new value. Put the new value in its place by shifting bigger values right (one insertion-sort step), and print all n + 1 values.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int key;', '    scanf("%d", &key);', '', '    return 0;', '}'],
    tests: [
      { input: '4 10 20 30 40 25', expect: '10 20 25 30 40 \n' },
      { input: '3 5 6 7 1', expect: '1 5 6 7 \n' },
      { input: '2 1 2 9', expect: '1 2 9 \n', hidden: true },
    ],
    hints: ['j = n - 1; while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }', 'a[j + 1] = key; n++; then print.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int key;', '    scanf("%d", &key);', '    int j = n - 1;', '    while (j >= 0 && a[j] > key) {', '        a[j + 1] = a[j];', '        j--;', '    }', '    a[j + 1] = key;', '    n++;', ...PRINT, '    return 0;', '}'],
  },
  {
    id: 'is-count-shifts',
    level: 'Medium',
    title: 'How unsorted is it?',
    task: (
      <p>
        Sort with insertion sort and count every shift. Print the sorted array, then <code>Shifts: 3</code>. A sorted array gives 0.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int shifts = 0;', '', '    return 0;', '}'],
    tests: [
      { input: '3 3 2 1', expect: '1 2 3 \nShifts: 3\n' },
      { input: '4 1 2 3 4', expect: '1 2 3 4 \nShifts: 0\n' },
      { input: '5 5 2 4 6 1', expect: '1 2 4 5 6 \nShifts: 6\n', hidden: true },
    ],
    hints: ['Put shifts++ inside the while loop, next to a[j + 1] = a[j];'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int shifts = 0;', '    for (int i = 1; i < n; i++) {', '        int key = a[i];', '        int j = i - 1;', '        while (j >= 0 && a[j] > key) {', '            a[j + 1] = a[j];', '            j--;', '            shifts++;', '        }', '        a[j + 1] = key;', '    }', ...PRINT, '    printf("Shifts: %d\\n", shifts);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'insertion sort', selfCheck, programs };
