import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Interview problems": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: "Kadane's algorithm. What does this print?",
    code: ['int a[9] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};', 'int cur = a[0], best = a[0];', 'for (int i = 1; i < 9; i++) {', '    if (cur + a[i] > a[i])', '        cur = cur + a[i];', '    else', '        cur = a[i];', '    if (cur > best)', '        best = cur;', '}', 'printf("%d", best);'],
    check: { type: 'exact', answers: ['6'] },
    answer: <p><code>6</code>, from the part 4, −1, 2, 1.</p>,
  },
  {
    kind: 'Trace',
    q: 'Finding the missing number from 1 to 5. What does this print?',
    code: ['int a[4] = {1, 2, 4, 5};', 'int n = 5;', 'int total = n * (n + 1) / 2;', 'for (int i = 0; i < 4; i++)', '    total = total - a[i];', 'printf("%d", total);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. 1 + 2 + … + 5 = 15; the given numbers add to 12; 15 − 12 = 3.</p>,
  },
  {
    kind: 'Trace',
    q: 'Rotate right by 2 with three reversals. What does this print?',
    code: ['#include <stdio.h>', '', 'void rev(int a[], int l, int r) {', '    while (l < r) {', '        int t = a[l];', '        a[l] = a[r];', '        a[r] = t;', '        l++;', '        r--;', '    }', '}', '', 'int main() {', '    int a[5] = {1, 2, 3, 4, 5};', '    rev(a, 0, 4);', '    rev(a, 0, 1);', '    rev(a, 2, 4);', '    for (int i = 0; i < 5; i++)', '        printf("%d ", a[i]);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['4 5 1 2 3'] },
    answer: <p><code>4 5 1 2 3</code>. Reverse all (5 4 3 2 1), reverse the first 2 (4 5 …), reverse the rest (… 1 2 3).</p>,
  },
  {
    kind: 'Trace',
    q: 'Majority vote. What does this print?',
    code: ['int a[7] = {2, 2, 1, 1, 2, 2, 3};', 'int cand = a[0], cnt = 1;', 'for (int i = 1; i < 7; i++) {', '    if (cnt == 0) {', '        cand = a[i];', '        cnt = 1;', '    } else if (a[i] == cand)', '        cnt++;', '    else', '        cnt--;', '}', 'printf("%d", cand);'],
    check: { type: 'exact', answers: ['2'] },
    answer: <p><code>2</code>. It appears 4 times out of 7, so it survives all the cancelling.</p>,
  },
  {
    kind: 'Explain',
    q: "What is the key idea of Kadane's algorithm at each step?",
    check: {
      type: 'points',
      points: [{ label: 'Either extend the current run or start fresh at this value (drop a negative running sum), keeping the best seen', any: [/start (again|fresh|new|over)|restart|new (run|subarray|sum)|(drop|reset|throw)[\s\S]{0,40}(negative|sum|run)|negative[\s\S]{0,40}(drop|reset|start|throw|discard)|extend|continue/i] }],
    },
    answer: <p>At each value, either <b>extend</b> the current run or <b>start fresh</b> from this value, whichever is bigger. A negative running sum only drags things down, so drop it. Keep the best total seen: O(n).</p>,
  },
];

const READ = ['    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }'];

const programs: TopicProgram[] = [
  {
    id: 'ip-kadane',
    level: 'Medium',
    title: 'Best run of days',
    task: (
      <p>
        Read n daily profits (some negative). Print the biggest total of any run of days in a row (at least one day), using Kadane's algorithm.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', '    return 0;', '}'],
    tests: [
      { input: '9 -2 1 -3 4 -1 2 1 -5 4', expect: '6\n' },
      { input: '4 1 2 3 4', expect: '10\n' },
      { input: '3 -5 -2 -9', expect: '-2\n', hidden: true },
      { input: '1 7', expect: '7\n', hidden: true },
    ],
    hints: ['cur = best = a[0].', 'For i from 1: cur = bigger of (cur + a[i]) and a[i]; best = bigger of best and cur.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int cur = a[0], best = a[0];', '    for (int i = 1; i < n; i++) {', '        if (cur + a[i] > a[i]) {', '            cur = cur + a[i];', '        } else {', '            cur = a[i];', '        }', '        if (cur > best) {', '            best = cur;', '        }', '    }', '    printf("%d\\n", best);', '    return 0;', '}'],
  },
  {
    id: 'ip-missing',
    level: 'Easy',
    title: 'The missing roll number',
    task: (
      <p>
        Roll numbers run from 1 to n, but one student is absent. Read n, then the n − 1 roll numbers present (any order). Print the missing one.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, x;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 4 5', expect: '3\n' },
      { input: '4 4 3 2', expect: '1\n' },
      { input: '6 3 1 2 5 4', expect: '6\n', hidden: true },
      { input: '1', expect: '1\n', hidden: true },
    ],
    hints: ['The full total is n * (n + 1) / 2.', 'Subtract each number you read; what is left is missing.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, x;', '    scanf("%d", &n);', '    int total = n * (n + 1) / 2;', '    for (int i = 0; i < n - 1; i++) {', '        scanf("%d", &x);', '        total = total - x;', '    }', '    printf("%d\\n", total);', '    return 0;', '}'],
  },
  {
    id: 'ip-rotate',
    level: 'Hard',
    title: 'Rotate right by k',
    task: (
      <p>
        Read n numbers, then k. Rotate the array right by k places (k may be bigger than n) and print it. Try the three-reversals trick.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int k;', '    scanf("%d", &k);', '', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 4 5 2', expect: '4 5 1 2 3 \n' },
      { input: '4 1 2 3 4 0', expect: '1 2 3 4 \n' },
      { input: '3 7 8 9 4', expect: '9 7 8 \n', hidden: true },
      { input: '1 5 3', expect: '5 \n', hidden: true },
    ],
    hints: ['First k = k % n.', 'Reverse all, then reverse the first k, then reverse the rest.'],
    solution: ['#include <stdio.h>', '', 'void rev(int a[], int l, int r) {', '    while (l < r) {', '        int t = a[l];', '        a[l] = a[r];', '        a[r] = t;', '        l++;', '        r--;', '    }', '}', '', 'int main() {', ...READ, '    int k;', '    scanf("%d", &k);', '    k = k % n;', '    rev(a, 0, n - 1);', '    rev(a, 0, k - 1);', '    rev(a, k, n - 1);', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'interview problems', selfCheck, programs };
