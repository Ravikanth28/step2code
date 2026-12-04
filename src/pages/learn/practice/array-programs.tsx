import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Array programs": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Two-pointer reverse. What does this print?',
    code: ['int a[5] = {1, 2, 3, 4, 5};', 'int i = 0, j = 4, t;', 'while (i < j) {', '    t = a[i];', '    a[i] = a[j];', '    a[j] = t;', '    i++;', '    j--;', '}', 'for (int k = 0; k < 5; k++)', '    printf("%d ", a[k]);'],
    check: { type: 'exact', answers: ['5 4 3 2 1'] },
    answer: <p><code>5 4 3 2 1</code>. Swap the two ends, move both pointers in, stop when they meet.</p>,
  },
  {
    kind: 'Explain',
    q: 'When reversing in place with a for loop, why do we swap only n / 2 times and not n times?',
    check: {
      type: 'points',
      points: [{ label: 'After the middle, swapping again would undo it (back to the original order)', any: [/twice|again|back|original|undo|same as before|reverse(s)? (it )?again|half|middle/i] }],
    },
    answer: <p>Each swap fixes two boxes. After the <b>middle</b>, swapping would put the pairs <b>back</b>, so the array returns to the original order.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a[5] = {3, 8, 6, 1, 4};', 'int even = 0, odd = 0;', 'for (int i = 0; i < 5; i++) {', '    if (a[i] % 2 == 0)', '        even++;', '    else', '        odd++;', '}', 'printf("%d %d", even, odd);'],
    check: { type: 'exact', answers: ['3 2'] },
    answer: <p><code>3 2</code>. Even: 8, 6, 4. Odd: 3, 1.</p>,
  },
  {
    kind: 'Trace',
    q: 'Second largest. What does this print?',
    code: ['int a[4] = {10, 40, 30, 20};', 'int first = a[0], second = -1;', 'for (int i = 1; i < 4; i++) {', '    if (a[i] > first) {', '        second = first;', '        first = a[i];', '    } else if (a[i] > second && a[i] != first) {', '        second = a[i];', '    }', '}', 'printf("%d", second);'],
    check: { type: 'exact', answers: ['30'] },
    answer: <p><code>30</code>. When 40 arrives, the old first (10) moves down to second; then 30 beats 10 and becomes second.</p>,
  },
  {
    kind: 'Trace',
    q: 'Copy reversed. What does this print?',
    code: ['int a[3] = {1, 2, 3}, b[3];', 'for (int i = 0; i < 3; i++)', '    b[i] = a[3 - 1 - i];', 'printf("%d %d %d", b[0], b[1], b[2]);'],
    check: { type: 'exact', answers: ['3 2 1'] },
    answer: <p><code>3 2 1</code>. b[0] gets a[2], b[1] gets a[1], b[2] gets a[0].</p>,
  },
];

const READ = ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    // your code here', '', '    return 0;', '}'];

const programs: TopicProgram[] = [
  {
    id: 'ap-reverse-in-place',
    level: 'Easy',
    title: 'Reverse in place',
    task: (
      <p>
        The array is read for you. Reverse it <b>inside the same array</b> (no second array), then print it on one line.
      </p>
    ),
    starter: READ,
    tests: [
      { input: '5 1 2 3 4 5', expect: '5 4 3 2 1 \n' },
      { input: '4 10 20 30 40', expect: '40 30 20 10 \n' },
      { input: '1 7', expect: '7 \n', hidden: true },
    ],
    hints: ['for (int i = 0; i < n / 2; i++) swap a[i] and a[n - 1 - i].', 'Swap with a temp: t = a[i]; a[i] = a[n-1-i]; a[n-1-i] = t;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    for (int i = 0; i < n / 2; i++) {', '        int t = a[i];', '        a[i] = a[n - 1 - i];', '        a[n - 1 - i] = t;', '    }', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'ap-even-odd-count',
    level: 'Easy',
    title: 'Count even and odd',
    task: (
      <p>
        The array is read for you. Print <code>Even: 3, Odd: 2</code>.
      </p>
    ),
    starter: READ,
    tests: [
      { input: '5 3 8 6 1 4', expect: 'Even: 3, Odd: 2\n' },
      { input: '3 1 3 5', expect: 'Even: 0, Odd: 3\n' },
      { input: '4 0 -2 -3 10', expect: 'Even: 3, Odd: 1\n', hidden: true },
    ],
    hints: ['if (a[i] % 2 == 0) even++; else odd++;', 'Careful: -3 % 2 is -1 in C, so check == 0, not == 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int even = 0, odd = 0;', '    for (int i = 0; i < n; i++) {', '        if (a[i] % 2 == 0) {', '            even++;', '        } else {', '            odd++;', '        }', '    }', '    printf("Even: %d, Odd: %d\\n", even, odd);', '    return 0;', '}'],
  },
  {
    id: 'ap-second-largest',
    level: 'Hard',
    title: 'Second largest',
    task: (
      <p>
        The array is read for you. Print the second largest <b>different</b> value: <code>Second largest: 30</code>. If all values are the same, print <code>No second largest</code>.
      </p>
    ),
    starter: READ,
    tests: [
      { input: '4 10 40 30 20', expect: 'Second largest: 30\n' },
      { input: '4 50 50 40 50', expect: 'Second largest: 40\n' },
      { input: '3 7 7 7', expect: 'No second largest\n' },
      { input: '2 -5 -9', expect: 'Second largest: -9\n', hidden: true },
      { input: '5 1 2 3 4 5', expect: 'Second largest: 4\n', hidden: true },
    ],
    hints: ['First find the largest with one loop.', 'Second loop: the biggest value that is NOT equal to the largest. Use a flag to know if one was found.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int max = a[0];', '    for (int i = 1; i < n; i++) {', '        if (a[i] > max) {', '            max = a[i];', '        }', '    }', '    int second = 0, found = 0;', '    for (int i = 0; i < n; i++) {', '        if (a[i] != max && (!found || a[i] > second)) {', '            second = a[i];', '            found = 1;', '        }', '    }', '    if (found) {', '        printf("Second largest: %d\\n", second);', '    } else {', '        printf("No second largest\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'array programs', selfCheck, programs };
