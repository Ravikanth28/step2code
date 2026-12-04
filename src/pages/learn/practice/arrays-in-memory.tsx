import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Arrays in memory": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'How are the boxes of an array placed in memory?',
    check: {
      type: 'points',
      points: [{ label: 'Next to each other, one after another (contiguous), with no gaps', any: [/next to|side by side|one after (the )?another|continuous|contiguous|together|in a row|sequence|consecutive|adjacent|no gap/i] }],
    },
    answer: <p>The boxes sit <b>next to each other</b> in memory, one after another with no gaps (contiguous). That is why C can jump straight to any index.</p>,
  },
  {
    kind: 'Trace',
    q: 'An int takes 4 bytes. How many bytes does int a[10]; use?',
    check: { type: 'exact', answers: ['40', '40 bytes'] },
    answer: <p><b>40</b>: 10 boxes × 4 bytes.</p>,
  },
  {
    kind: 'Trace',
    q: 'int a[5] starts at address 1000, and an int takes 4 bytes. What is the address of a[3]?',
    check: { type: 'exact', answers: ['1012'] },
    answer: <p><b>1012</b>: start + index × size = 1000 + 3 × 4.</p>,
  },
  {
    kind: 'Trace',
    q: 'A double takes 8 bytes. How many bytes does double d[5]; use?',
    check: { type: 'exact', answers: ['40', '40 bytes'] },
    answer: <p><b>40</b>: 5 boxes × 8 bytes. The type decides the size of each box.</p>,
  },
  {
    kind: 'Write a line',
    q: 'int a[] = {3, 1, 4, 1, 5, 9}; is declared. Write one printf that prints how many elements it has, using sizeof.',
    check: {
      type: 'code',
      wrap: (line) => ['#include <stdio.h>', 'int main() {', '    int a[] = {3, 1, 4, 1, 5, 9};', `    ${line.trim()}`, '    return 0;', '}'].join('\n'),
      numbers: true,
      tests: [{ input: '', expect: '6' }],
    },
    answer: <p>Total bytes divided by the bytes of one box:</p>,
    answerCode: ['printf("%d\\n", (int)(sizeof(a) / sizeof(a[0])));'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'mem-address-table',
    level: 'Easy',
    title: 'Address table',
    task: (
      <p>
        Read the start address of an int array and the number of boxes n. Print the address of every box (4 bytes each), like <code>a[0] at 1000</code>, one per line.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int base, n;', '    scanf("%d %d", &base, &n);', '', '    return 0;', '}'],
    tests: [
      { input: '1000 3', expect: 'a[0] at 1000\na[1] at 1004\na[2] at 1008\n' },
      { input: '2048 2', expect: 'a[0] at 2048\na[1] at 2052\n' },
      { input: '500 1', expect: 'a[0] at 500\n', hidden: true },
    ],
    hints: ['Address of a[i] = base + i * 4.', 'printf("a[%d] at %d\\n", i, base + i * 4);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int base, n;', '    scanf("%d %d", &base, &n);', '    for (int i = 0; i < n; i++) {', '        printf("a[%d] at %d\\n", i, base + i * 4);', '    }', '    return 0;', '}'],
  },
  {
    id: 'mem-bytes-needed',
    level: 'Easy',
    title: 'Bytes needed',
    task: (
      <p>
        Read n. Using <code>sizeof</code>, print how many bytes an array of n ints, n doubles and n chars would need, on 3 lines: <code>int: 40 bytes</code>, <code>double: 80 bytes</code>, <code>char: 10 bytes</code> (for n = 10).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '10', expect: 'int: 40 bytes\ndouble: 80 bytes\nchar: 10 bytes\n' },
      { input: '3', expect: 'int: 12 bytes\ndouble: 24 bytes\nchar: 3 bytes\n' },
    ],
    hints: ['sizeof(int) is the size of one int.', 'printf("int: %d bytes\\n", n * (int)sizeof(int));'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printf("int: %d bytes\\n", n * (int)sizeof(int));', '    printf("double: %d bytes\\n", n * (int)sizeof(double));', '    printf("char: %d bytes\\n", n * (int)sizeof(char));', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'arrays in memory', selfCheck, programs };
