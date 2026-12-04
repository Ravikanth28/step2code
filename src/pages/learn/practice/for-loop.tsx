import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "for loop": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'Name the 3 parts inside for ( ; ; ) and say when each one runs.',
    check: {
      type: 'points',
      points: [
        { label: 'The start runs only once, at the beginning', any: [/(start|init|first part|declar)[\s\S]{0,60}(once|one time|1 time|only at the (start|begin))/i, /(once|one time|1 time)[\s\S]{0,40}(start|init|first)/i] },
        { label: 'The condition is checked before every round', any: [/(condition|check|test|second part)[\s\S]{0,60}(before|every|each|always)/i, /(before|every|each)[\s\S]{0,40}(condition|check)/i] },
        { label: 'The update runs after the body, every round', any: [/(update|increment|decrement|i\+\+|third part|change)[\s\S]{0,60}(after|end|every|each|last)/i, /after[\s\S]{0,40}(body|loop)[\s\S]{0,40}(update|increment|i\+\+)/i] },
      ],
    },
    answer: <p>Start runs once at the beginning. Condition is checked before every round. Update runs after the body, every round.</p>,
  },
  {
    kind: 'Trace',
    q: 'Without running it, write exactly what this prints.',
    code: ['for (int i = 1; i <= 4; i++) {', '    printf("%d ", i * 2);', '}'],
    check: { type: 'exact', answers: ['2 4 6 8'] },
    answer: <p><code>2 4 6 8</code>: i is 1, 2, 3, 4, and each time it prints i × 2.</p>,
  },
  {
    kind: 'Trace',
    q: 'How many times does "Hi" get printed? What is i after the loop ends?',
    code: ['int i;', 'for (i = 0; i < 3; i++) {', '    printf("Hi\\n");', '}'],
    check: {
      type: 'points',
      points: [
        { label: '"Hi" is printed 3 times', any: [/\b(3|three)\s*(times|time)\b/i, /^\s*(3|three)\b/i] },
        { label: 'i is 3 after the loop', any: [/\bi\s*(is|=|==|becomes|will be|value is|ends at)\s*(3|three)\b/i, /(3|three)\b[\s\S]*\b(3|three)\b/i] },
      ],
    },
    answer: <p>"Hi" is printed <b>3</b> times (i = 0, 1, 2). After the loop, <b>i is 3</b>: the first value that made i &lt; 3 false.</p>,
  },
  {
    kind: 'Write a line',
    q: 'Write only the for line that counts down from 10 to 1.',
    check: {
      type: 'code',
      // the student's line goes into a small program that prints i each round
      wrap: (line) => {
        const head = line.trim().replace(/[{;]\s*$/, '').trim();
        return ['#include <stdio.h>', 'int main() {', ...(/\bint\s+i\b/.test(head) ? [] : ['    int i;']), `    ${head} {`, '        printf("%d ", i);', '    }', '    return 0;', '}'].join('\n');
      },
      tests: [{ input: '', expect: '10 9 8 7 6 5 4 3 2 1 ' }],
    },
    answer: <p>One correct answer (we run your line and print i each round):</p>,
    answerCode: ['for (int i = 10; i >= 1; i--)'],
  },
  {
    kind: 'Find the bug',
    q: 'This should print 1 to 5 but prints only one number. Why? How do you fix it?',
    code: ['for (int i = 1; i <= 5; i++);', '{', '    printf("%d\\n", i);', '}'],
    check: {
      type: 'points',
      points: [
        { label: 'The bug is the semicolon ; after the for line', any: [/semi\s*-?\s*colon/i, /;/] },
        { label: 'Fix: remove that semicolon', any: [/remove|delete|take (it )?out|erase|drop|no need|should ?n[o']?t|without|extra|unwanted/i] },
      ],
    },
    answer: <p>The <b>semicolon after the for line</b> ends the loop there, so the loop body is empty. Remove that <code>;</code> so the block in {'{ }'} becomes the body.</p>,
  },
  {
    kind: 'Write a program',
    q: 'Write a full C program that reads n and prints the sum 1 + 2 + … + n.',
    check: {
      type: 'code',
      numbers: true,
      tests: [
        { input: '5', expect: '15' },
        { input: '10', expect: '55' },
        { input: '1', expect: '1' },
      ],
    },
    answer: <p>One correct program:</p>,
    answerCode: ['#include <stdio.h>', 'int main() {', '    int n, sum = 0;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        sum = sum + i;', '    }', '    printf("%d\\n", sum);', '    return 0;', '}'],
  },
];

const STARTER = ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    // write your for loop here', '', '    return 0;', '}'];

const programs: TopicProgram[] = [
  {
    id: 'for-print-1-to-n',
    level: 'Easy',
    title: 'Print 1 to n',
    task: (
      <p>
        Read a number <code>n</code>. Print the numbers from 1 to n, <b>each on its own line</b>.
      </p>
    ),
    starter: STARTER,
    tests: [
      { input: '5', expect: '1\n2\n3\n4\n5\n' },
      { input: '3', expect: '1\n2\n3\n' },
      { input: '1', expect: '1\n', hidden: true },
    ],
    hints: ['Start i at 1 and keep going while i <= n.', 'Inside the loop: printf("%d\\n", i);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        printf("%d\\n", i);', '    }', '    return 0;', '}'],
  },
  {
    id: 'for-sum-1-to-n',
    level: 'Medium',
    title: 'Sum of 1 to n',
    task: (
      <p>
        Read <code>n</code> and print <code>Sum = </code> followed by 1 + 2 + … + n.
      </p>
    ),
    starter: STARTER,
    tests: [
      { input: '5', expect: 'Sum = 15\n' },
      { input: '10', expect: 'Sum = 55\n' },
      { input: '1', expect: 'Sum = 1\n', hidden: true },
    ],
    hints: ['Make a variable sum = 0 before the loop.', 'In the loop add i to it: sum = sum + i;', 'Print only once, after the loop ends.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, sum = 0;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        sum = sum + i;', '    }', '    printf("Sum = %d\\n", sum);', '    return 0;', '}'],
  },
  {
    id: 'for-table-of-n',
    level: 'Medium',
    title: 'Multiplication table',
    task: (
      <p>
        Read <code>n</code> and print its table from 1 to 10 in this form: <code>n x 1 = n</code>, one line each.
      </p>
    ),
    starter: STARTER,
    tests: [
      { input: '3', expect: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30\n' },
      { input: '7', expect: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70\n', hidden: true },
    ],
    hints: ['The loop counts i from 1 to 10 (not to n).', 'printf("%d x %d = %d\\n", n, i, n * i);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 1; i <= 10; i++) {', '        printf("%d x %d = %d\\n", n, i, n * i);', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'for loop', selfCheck, programs };
