import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Insert and delete": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Insert 99 at index 1. What does this print?',
    code: ['int a[10] = {10, 20, 30};', 'int n = 3, pos = 1;', 'for (int i = n; i > pos; i--)', '    a[i] = a[i - 1];', 'a[pos] = 99;', 'n++;', 'for (int i = 0; i < n; i++)', '    printf("%d ", a[i]);'],
    check: { type: 'exact', answers: ['10 99 20 30'] },
    answer: <p><code>10 99 20 30</code>. 30 and 20 slide one place right, making room at index 1.</p>,
  },
  {
    kind: 'Trace',
    q: 'Delete the box at index 1. What does this print?',
    code: ['int a[10] = {10, 20, 30, 40};', 'int n = 4, pos = 1;', 'for (int i = pos; i < n - 1; i++)', '    a[i] = a[i + 1];', 'n--;', 'for (int i = 0; i < n; i++)', '    printf("%d ", a[i]);'],
    check: { type: 'exact', answers: ['10 30 40'] },
    answer: <p><code>10 30 40</code>. Everything after index 1 slides one place left over the deleted box, and n becomes 3.</p>,
  },
  {
    kind: 'Explain',
    q: 'For insert, why must the shifting loop start from the END and go backwards?',
    check: {
      type: 'points',
      points: [{ label: 'Going forwards would overwrite the next value before it is moved (values are lost / copied)', any: [/overwrit|lost|lose|copy|copied|same value|replace|destroy|erase|before (it is|they are) moved|repeat/i] }],
    },
    answer: <p>If you shift from the front, a[pos] is copied over a[pos + 1] <b>before</b> that value is moved, so it is <b>overwritten</b> and lost: every box becomes the same value. From the end, each value moves into a box that is already free.</p>,
  },
  {
    kind: 'Explain',
    q: 'After deleting one element, what must you do with n, and why?',
    check: {
      type: 'points',
      points: [{ label: 'Decrease n by 1 (n--), so the last old box is no longer printed', any: [/n\s*--|--\s*n|n\s*-\s*1|n\s*-=\s*1|decrease|reduce|one less|minus one|subtract/i] }],
    },
    answer: <p><b>n--</b>: the array now has one value fewer. Otherwise the loop still prints the last box, which is now a leftover copy.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This tries to make room at pos for an insert, but for {1, 2, 3} and pos 0 it makes {1, 1, 1, 1}. Fix the loop.',
    code: ['for (int i = pos; i < n; i++)', '    a[i + 1] = a[i];'],
    check: {
      type: 'points',
      points: [{ label: 'Loop from the end backwards: for (i = n; i > pos; i--) a[i] = a[i - 1];', any: [/i\s*--|backward|from the end|reverse|i\s*=\s*n\b|start (at|from) (the )?(end|last|n)/i] }],
    },
    answer: <p>Go <b>backwards</b> from the end: <code>for (int i = n; i &gt; pos; i--) a[i] = a[i - 1];</code></p>,
  },
];

const READ_N = ['#include <stdio.h>', '', 'int main() {', '    int n, a[101], pos, value;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }'];
const PRINT = ['    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'];

const programs: TopicProgram[] = [
  {
    id: 'id-insert-at',
    level: 'Medium',
    title: 'Insert a value at a position',
    task: (
      <p>
        The array is read for you, then a position (from 1) and a value. Insert the value so it becomes that position, and print the new array. For 10 20 30, position 2, value 99: <code>10 99 20 30 </code>.
      </p>
    ),
    starter: [...READ_N, '    scanf("%d %d", &pos, &value);', '', '    // shift right from the end, put value in, n++', '', ...PRINT],
    tests: [
      { input: '3 10 20 30 2 99', expect: '10 99 20 30 \n' },
      { input: '3 10 20 30 1 5', expect: '5 10 20 30 \n' },
      { input: '3 10 20 30 4 40', expect: '10 20 30 40 \n' },
      { input: '1 8 1 7', expect: '7 8 \n', hidden: true },
    ],
    hints: ['Position p (from 1) is index p - 1.', 'for (int i = n; i > pos - 1; i--) a[i] = a[i - 1];', 'Then a[pos - 1] = value; n++;'],
    solution: [...READ_N, '    scanf("%d %d", &pos, &value);', '    for (int i = n; i > pos - 1; i--) {', '        a[i] = a[i - 1];', '    }', '    a[pos - 1] = value;', '    n++;', ...PRINT],
  },
  {
    id: 'id-delete-at',
    level: 'Medium',
    title: 'Delete the box at a position',
    task: (
      <p>
        The array is read for you, then a position (from 1). Delete that element and print the rest. For 10 20 30 40 and position 2: <code>10 30 40 </code>.
      </p>
    ),
    starter: [...READ_N, '    scanf("%d", &pos);', '', '    // shift left over the deleted box, n--', '', ...PRINT],
    tests: [
      { input: '4 10 20 30 40 2', expect: '10 30 40 \n' },
      { input: '4 10 20 30 40 4', expect: '10 20 30 \n' },
      { input: '3 5 6 7 1', expect: '6 7 \n', hidden: true },
    ],
    hints: ['for (int i = pos - 1; i < n - 1; i++) a[i] = a[i + 1];', 'Then n--;'],
    solution: [...READ_N, '    scanf("%d", &pos);', '    for (int i = pos - 1; i < n - 1; i++) {', '        a[i] = a[i + 1];', '    }', '    n--;', ...PRINT],
  },
  {
    id: 'id-delete-value',
    level: 'Hard',
    title: 'Delete by value',
    task: (
      <p>
        The array is read for you, then a value. Delete the <b>first</b> box with that value and print the array, or print <code>Not found</code> if it is not there.
      </p>
    ),
    starter: [...READ_N, '    scanf("%d", &value);', '', '    return 0;', '}'],
    tests: [
      { input: '5 4 9 7 1 7 7', expect: '4 9 1 7 \n' },
      { input: '3 1 2 3 8', expect: 'Not found\n' },
      { input: '2 6 6 6', expect: '6 \n', hidden: true },
    ],
    hints: ['First search: pos = index of the first match, or -1.', 'If found, shift left from pos and n--, then print. Else print Not found.'],
    solution: [...READ_N, '    scanf("%d", &value);', '    pos = -1;', '    for (int i = 0; i < n; i++) {', '        if (a[i] == value) {', '            pos = i;', '            break;', '        }', '    }', '    if (pos == -1) {', '        printf("Not found\\n");', '        return 0;', '    }', '    for (int i = pos; i < n - 1; i++) {', '        a[i] = a[i + 1];', '    }', '    n--;', ...PRINT],
  },
];

export const practice: LessonPracticeData = { topic: 'insert and delete', selfCheck, programs };
