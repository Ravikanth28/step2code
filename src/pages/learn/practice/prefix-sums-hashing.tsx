import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Prefix sums and hashing": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Building a prefix-sum array. What does this print?',
    code: ['int a[5] = {3, 1, 4, 1, 5};', 'int p[5];', 'p[0] = a[0];', 'for (int i = 1; i < 5; i++)', '    p[i] = p[i - 1] + a[i];', 'for (int i = 0; i < 5; i++)', '    printf("%d ", p[i]);'],
    check: { type: 'exact', answers: ['3 4 8 9 14'] },
    answer: <p><code>3 4 8 9 14</code>. Each box holds the total of everything up to it.</p>,
  },
  {
    kind: 'Trace',
    q: <>With <code>p = {'{3, 4, 8, 9, 14}'}</code>, the sum of a[2..4] is <code>p[4] - p[1]</code>. What does this print?</>,
    code: ['int p[5] = {3, 4, 8, 9, 14};', 'printf("%d", p[4] - p[1]);'],
    check: { type: 'exact', answers: ['10'] },
    answer: <p><code>10</code>. 4 + 1 + 5 = 10, found with one subtraction.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why can a prefix-sum array answer "sum from l to r" in O(1)?',
    check: {
      type: 'points',
      points: [{ label: 'The totals are already worked out once; each answer is one subtraction p[r] - p[l-1], no loop', any: [/subtract|minus|one (step|operation|calculation)|p\[r\]\s*-\s*p\[l\s*-\s*1\]|already|pre.?comput|no loop|stored|saved/i] }],
    },
    answer: <p>The running totals are <b>worked out once</b> in advance. Then any range is <b>one subtraction</b>, <code>p[r] - p[l - 1]</code>, with no loop.</p>,
  },
  {
    kind: 'Trace',
    q: 'A count array finds the first repeat. What does this print?',
    code: ['int a[5] = {4, 2, 7, 2, 4};', 'int seen[10] = {0};', 'for (int i = 0; i < 5; i++) {', '    if (seen[a[i]] == 1) {', '        printf("%d", a[i]);', '        break;', '    }', '    seen[a[i]] = 1;', '}'],
    check: { type: 'exact', answers: ['2'] },
    answer: <p><code>2</code>. Reading left to right, 2 is the first value we meet a second time (index 3), before 4 comes back at index 4.</p>,
  },
  {
    kind: 'Explain',
    q: 'A count array like seen[1000] is fast. When can you NOT use it directly?',
    check: {
      type: 'points',
      points: [{ label: 'When values are negative or very large (bigger than the array), since a value is used as the index', any: [/negative|large|big|huge|range|bigger than|out of (range|bounds)|index|million/i] }],
    },
    answer: <p>When values are <b>negative</b> or <b>very large</b>: the value itself is the index, so it must fit inside the array. (Real hash tables fix this.)</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ph-range-sums',
    level: 'Medium',
    title: 'Range-sum questions',
    task: (
      <p>
        Read n numbers and build a prefix-sum array. Then read q questions, each <code>l r</code> (0-based, inclusive). Print the sum of a[l..r] for each, using the prefix sums.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], p[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '5 3 1 4 1 5  3  0 4  2 4  1 1', expect: '14\n10\n1\n' },
      { input: '3 10 20 30  2  0 0  0 2', expect: '10\n60\n' },
      { input: '4 -2 5 -1 3  2  1 3  0 1', expect: '7\n3\n', hidden: true },
    ],
    hints: ['p[0] = a[0]; p[i] = p[i - 1] + a[i];', 'Answer: if l == 0 it is p[r], else p[r] - p[l - 1].'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], p[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    p[0] = a[0];', '    for (int i = 1; i < n; i++) {', '        p[i] = p[i - 1] + a[i];', '    }', '    int q, l, r;', '    scanf("%d", &q);', '    for (int i = 0; i < q; i++) {', '        scanf("%d %d", &l, &r);', '        if (l == 0) {', '            printf("%d\\n", p[r]);', '        } else {', '            printf("%d\\n", p[r] - p[l - 1]);', '        }', '    }', '    return 0;', '}'],
  },
  {
    id: 'ph-first-repeat',
    level: 'Easy',
    title: 'First repeat',
    task: (
      <p>
        Read n numbers, each from 0 to 99. Using a seen array, print the first value that appears a second time. If nothing repeats, print <code>None</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    int seen[100] = {0};', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '5 4 2 7 2 4', expect: '2\n' },
      { input: '4 1 2 3 4', expect: 'None\n' },
      { input: '3 0 0 5', expect: '0\n', hidden: true },
      { input: '6 99 5 7 8 9 99', expect: '99\n', hidden: true },
    ],
    hints: ['For each a[i]: if seen[a[i]] is already 1, print it and stop. Else set seen[a[i]] = 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    int seen[100] = {0};', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int found = 0;', '    for (int i = 0; i < n; i++) {', '        if (seen[a[i]] == 1) {', '            printf("%d\\n", a[i]);', '            found = 1;', '            break;', '        }', '        seen[a[i]] = 1;', '    }', '    if (!found) {', '        printf("None\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'prefix sums and hashing', selfCheck, programs };
