import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "What is an array?": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'In your own words: what is an array?',
    check: {
      type: 'points',
      points: [
        { label: 'Many values of the same type under one name', any: [/many|multiple|several|list|group|collection|more than one|set of/i] },
        { label: 'Each box is reached by its index (position) number', any: [/index|position|number|\[|subscript|box/i] },
      ],
    },
    answer: <p>An array stores <b>many values of the same type under one name</b>, in a row of boxes. Each box is reached by its <b>index</b>: marks[0], marks[1] …</p>,
  },
  {
    kind: 'Write a line',
    q: 'For int marks[5]; write the first index and the last index.',
    check: { type: 'exact', answers: ['0 4', '0 and 4', 'first 0 last 4'] },
    answer: <p><b>0 and 4</b>. Counting starts at 0, so 5 boxes are marks[0] to marks[4].</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a[4] = {10, 20, 30, 40};', 'printf("%d", a[2]);'],
    check: { type: 'exact', answers: ['30'] },
    answer: <p><code>30</code>. a[0] is 10, a[1] is 20, a[2] is 30.</p>,
  },
  {
    kind: 'Trace',
    q: 'Each box is a normal variable. What does this print?',
    code: ['int a[3] = {5, 6, 7};', 'a[1] = a[0] + a[2];', 'printf("%d %d %d", a[0], a[1], a[2]);'],
    check: { type: 'exact', answers: ['5 12 7'] },
    answer: <p><code>5 12 7</code>. Only a[1] changes: 5 + 7 = 12.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'What is wrong here?',
    code: ['int a[5];', 'a[5] = 10;'],
    check: {
      type: 'points',
      points: [{ label: 'a[5] does not exist: the last box is a[4] (out of bounds)', any: [/out of (bounds|range)|a\[4\]|last (index|box) is 4|only (up )?to 4|0 to 4|doesn'?t exist|does not exist|no a\[5\]|beyond|outside/i] }],
    },
    answer: <p>The boxes are a[0] to <b>a[4]</b>. a[5] is <b>out of bounds</b>: it writes into memory that is not part of the array.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'arr-marks-total',
    level: 'Easy',
    title: 'Marks of 5 students',
    task: (
      <p>
        Read 5 marks into an array <code>marks[5]</code> using a loop. Then print them on one line, <code>Marks: 45 67 80 52 90 </code>, and the total on the next: <code>Total: 334</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int marks[5], total = 0;', '', '    return 0;', '}'],
    tests: [
      { input: '45 67 80 52 90', expect: 'Marks: 45 67 80 52 90 \nTotal: 334\n' },
      { input: '1 2 3 4 5', expect: 'Marks: 1 2 3 4 5 \nTotal: 15\n' },
      { input: '0 0 0 0 100', expect: 'Marks: 0 0 0 0 100 \nTotal: 100\n', hidden: true },
    ],
    hints: ['for (int i = 0; i < 5; i++) scanf("%d", &marks[i]);', 'Print "Marks: " once, then each mark with "%d " in a second loop, adding to total.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int marks[5], total = 0;', '    for (int i = 0; i < 5; i++) {', '        scanf("%d", &marks[i]);', '    }', '    printf("Marks: ");', '    for (int i = 0; i < 5; i++) {', '        printf("%d ", marks[i]);', '        total += marks[i];', '    }', '    printf("\\nTotal: %d\\n", total);', '    return 0;', '}'],
  },
  {
    id: 'arr-third-last',
    level: 'Easy',
    title: 'The third and the last',
    task: (
      <p>
        Read 5 numbers into an array. Print the third one and the last one, like <code>Third: 80, Last: 90</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a[5];', '', '    return 0;', '}'],
    tests: [
      { input: '45 67 80 52 90', expect: 'Third: 80, Last: 90\n' },
      { input: '1 2 3 4 5', expect: 'Third: 3, Last: 5\n' },
    ],
    hints: ['The third box is a[2] (counting starts at 0).', 'The last of 5 boxes is a[4].'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a[5];', '    for (int i = 0; i < 5; i++) {', '        scanf("%d", &a[i]);', '    }', '    printf("Third: %d, Last: %d\\n", a[2], a[4]);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'arrays', selfCheck, programs };
