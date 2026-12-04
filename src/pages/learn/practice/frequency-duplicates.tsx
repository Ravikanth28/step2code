import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Frequency and duplicates": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'A count array. What does this print?',
    code: ['int a[5] = {1, 3, 1, 2, 1};', 'int cnt[4] = {0};', 'for (int i = 0; i < 5; i++)', '    cnt[a[i]]++;', 'printf("%d %d %d", cnt[1], cnt[2], cnt[3]);'],
    check: { type: 'exact', answers: ['3 1 1'] },
    answer: <p><code>3 1 1</code>. Each value is used as an index into cnt and adds 1 there: 1 appears 3 times, 2 and 3 once each.</p>,
  },
  {
    kind: 'Explain',
    q: 'The count-array method (cnt[a[i]]++) is fast. When can you NOT use it?',
    check: {
      type: 'points',
      points: [{ label: 'When values are too big, negative or decimals: they cannot be used as indexes', any: [/big|large|huge|negative|minus|decimal|float|range|too many|not small|index/i] }],
    },
    answer: <p>Only when the values are <b>small, non-negative whole numbers</b> (they become indexes). For big values (like 50000), negative numbers or decimals, use nested loops instead.</p>,
  },
  {
    kind: 'Trace',
    q: 'How many pairs (i < j) have equal values? What does this print?',
    code: ['int a[4] = {1, 2, 1, 1};', 'int pairs = 0;', 'for (int i = 0; i < 4; i++)', '    for (int j = i + 1; j < 4; j++)', '        if (a[i] == a[j])', '            pairs++;', 'printf("%d", pairs);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. The three 1s (indexes 0, 2, 3) make the pairs (0, 2), (0, 3) and (2, 3).</p>,
  },
  {
    kind: 'Trace',
    q: 'Remove duplicates (keep the first of each). What does this print?',
    code: ['int a[5] = {1, 2, 1, 3, 2};', 'int b[5], m = 0;', 'for (int i = 0; i < 5; i++) {', '    int seen = 0;', '    for (int j = 0; j < m; j++)', '        if (b[j] == a[i])', '            seen = 1;', '    if (!seen) {', '        b[m] = a[i];', '        m++;', '    }', '}', 'for (int i = 0; i < m; i++)', '    printf("%d ", b[i]);'],
    check: { type: 'exact', answers: ['1 2 3'] },
    answer: <p><code>1 2 3</code>. A value is copied to b only if it is not already in b.</p>,
  },
  {
    kind: 'Explain',
    q: 'Counting frequency with nested loops for {4, 2, 4}, a student prints "4 comes 2 times" twice. How do you stop the repeat?',
    check: {
      type: 'points',
      points: [{ label: 'Skip a value that already appeared earlier (check j < i, or mark it as counted / visited)', any: [/already|earlier|before|visited|counted|mark|flag|seen|first time|skip|previous/i] }],
    },
    answer: <p>Before counting a[i], check whether the same value <b>already appeared earlier</b> (at some j &lt; i). If yes, skip it. A "visited" array works too.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'fq-marks-frequency',
    level: 'Medium',
    title: 'Quiz score tally',
    task: (
      <p>
        Read n, then n quiz scores from 0 to 10. For every score that appeared, from 0 up to 10, print a line like <code>7: 2</code> (score: how many).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, s;', '    int cnt[11] = {0};', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5 7 3 7 10 3', expect: '3: 2\n7: 2\n10: 1\n' },
      { input: '3 0 0 0', expect: '0: 3\n' },
      { input: '4 10 9 8 9', expect: '8: 1\n9: 2\n10: 1\n', hidden: true },
    ],
    hints: ['Read each score s and do cnt[s]++;', 'Then for (int v = 0; v <= 10; v++) if (cnt[v] > 0) print it.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, s;', '    int cnt[11] = {0};', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &s);', '        cnt[s]++;', '    }', '    for (int v = 0; v <= 10; v++) {', '        if (cnt[v] > 0) {', '            printf("%d: %d\\n", v, cnt[v]);', '        }', '    }', '    return 0;', '}'],
  },
  {
    id: 'fq-remove-duplicates',
    level: 'Medium',
    title: 'Remove duplicates',
    task: (
      <p>
        Read n, then n numbers. Print each value only once, in the order it first appears: for 1 2 1 3 2 print <code>1 2 3 </code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 1 3 2', expect: '1 2 3 \n' },
      { input: '4 9 9 9 9', expect: '9 \n' },
      { input: '6 5 -1 5 0 -1 7', expect: '5 -1 0 7 \n', hidden: true },
    ],
    hints: ['For each i, look at the earlier boxes j = 0 … i - 1.', 'If none of them equals a[i], it is the first time: print it.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    for (int i = 0; i < n; i++) {', '        int seen = 0;', '        for (int j = 0; j < i; j++) {', '            if (a[j] == a[i]) {', '                seen = 1;', '            }', '        }', '        if (!seen) {', '            printf("%d ", a[i]);', '        }', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'fq-duplicates',
    level: 'Hard',
    title: 'Find the duplicates',
    task: (
      <p>
        Read n, then n numbers. Print every value that appears more than once, each only once, in the order it first appears: <code>Duplicates: 4 2 </code>. If there are none, print <code>No duplicates</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], any = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '6 4 2 4 5 2 4', expect: 'Duplicates: 4 2 \n' },
      { input: '3 1 2 3', expect: 'No duplicates\n' },
      { input: '5 7 7 7 8 8', expect: 'Duplicates: 7 8 \n', hidden: true },
    ],
    hints: ['For each i: skip it if the value appeared earlier (j < i).', 'Otherwise count how many times it appears; if count > 1, print it (print "Duplicates: " before the first one).', 'Use a flag any to know if you printed something.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], any = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    for (int i = 0; i < n; i++) {', '        int earlier = 0, count = 0;', '        for (int j = 0; j < i; j++) {', '            if (a[j] == a[i]) {', '                earlier = 1;', '            }', '        }', '        if (earlier) {', '            continue;', '        }', '        for (int j = 0; j < n; j++) {', '            if (a[j] == a[i]) {', '                count++;', '            }', '        }', '        if (count > 1) {', '            if (!any) {', '                printf("Duplicates: ");', '                any = 1;', '            }', '            printf("%d ", a[i]);', '        }', '    }', '    if (any) {', '        printf("\\n");', '    } else {', '        printf("No duplicates\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'frequency and duplicates', selfCheck, programs };
