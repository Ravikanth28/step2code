import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Binary search": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Binary search for 23, printing each mid. What does this print?',
    code: ['int a[7] = {2, 5, 8, 12, 16, 23, 38};', 'int lo = 0, hi = 6, key = 23;', 'while (lo <= hi) {', '    int mid = (lo + hi) / 2;', '    printf("%d ", mid);', '    if (a[mid] == key)', '        break;', '    if (a[mid] < key)', '        lo = mid + 1;', '    else', '        hi = mid - 1;', '}'],
    check: { type: 'exact', answers: ['3 5'] },
    answer: <p><code>3 5</code>. mid 3 holds 12 &lt; 23, so lo = 4. Then mid 5 holds 23: found.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why must the array be sorted for binary search?',
    check: {
      type: 'points',
      points: [{ label: 'Only in sorted order can one comparison tell which half the key must be in, so the other half is thrown away', any: [/half|side|left|right|discard|throw|ignore|skip|eliminat|direction|bigger|smaller|order/i] }],
    },
    answer: <p>Because the values are in <b>order</b>, one comparison with a[mid] tells you which <b>half</b> the key must be in, so the other half can be thrown away. In an unsorted array it could be anywhere.</p>,
  },
  {
    kind: 'Write a line',
    q: 'At most how many comparisons does binary search need for 1000 sorted values?',
    check: { type: 'exact', answers: ['10', '10 comparisons', '10 steps'] },
    answer: <p><b>10</b>: 1000 → 500 → 250 → … → 1 takes about log₂ 1000 ≈ 10 halvings (2¹⁰ = 1024).</p>,
  },
  {
    kind: 'Find the bug',
    q: 'With this loop, searching {5} for 5 says "not found". Why?',
    code: ['while (lo < hi) {', '    int mid = (lo + hi) / 2;', '    …', '}'],
    check: {
      type: 'points',
      points: [{ label: 'It must be lo <= hi: when lo == hi there is still one box left to check', any: [/<=|less than or equal|lo\s*==\s*hi|equal|one (box|element|value) left|last (box|element)/i] }],
    },
    answer: <p>It should be <code>while (lo &lt;= hi)</code>. When lo == hi one box is still left to check, but <code>lo &lt; hi</code> stops before looking at it.</p>,
  },
  {
    kind: 'Explain',
    q: <>Why do careful programmers write <code>mid = lo + (hi - lo) / 2</code> instead of <code>(lo + hi) / 2</code>?</>,
    check: {
      type: 'points',
      points: [{ label: 'lo + hi can overflow (become too big for an int) on huge arrays', any: [/overflow|too (big|large)|exceed|limit|max|wrap/i] }],
    },
    answer: <p>For huge arrays <code>lo + hi</code> can be too big for an int (<b>overflow</b>). <code>hi - lo</code> never is.</p>,
  },
];

const READ = ['    int n, a[100], key;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &key);'];

const programs: TopicProgram[] = [
  {
    id: 'bns-iterative',
    level: 'Medium',
    title: 'Binary search',
    task: (
      <p>
        Read n sorted numbers and a key. Use binary search to print <code>Found at index 5</code> or <code>Not found</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int lo = 0, hi = n - 1, at = -1;', '', '    return 0;', '}'],
    tests: [
      { input: '7 2 5 8 12 16 23 38 23', expect: 'Found at index 5\n' },
      { input: '7 2 5 8 12 16 23 38 7', expect: 'Not found\n' },
      { input: '1 5 5', expect: 'Found at index 0\n', hidden: true },
      { input: '4 1 3 5 7 1', expect: 'Found at index 0\n', hidden: true },
    ],
    hints: ['while (lo <= hi) { mid = lo + (hi - lo) / 2; … }', 'a[mid] < key → lo = mid + 1; a[mid] > key → hi = mid - 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int lo = 0, hi = n - 1, at = -1;', '    while (lo <= hi) {', '        int mid = lo + (hi - lo) / 2;', '        if (a[mid] == key) {', '            at = mid;', '            break;', '        } else if (a[mid] < key) {', '            lo = mid + 1;', '        } else {', '            hi = mid - 1;', '        }', '    }', '    if (at == -1) {', '        printf("Not found\\n");', '    } else {', '        printf("Found at index %d\\n", at);', '    }', '    return 0;', '}'],
  },
  {
    id: 'bns-steps',
    level: 'Medium',
    title: 'Count the steps',
    task: (
      <p>
        Binary search again, counting how many values of mid were checked. Print <code>Found in 2 steps</code> or <code>Not found in 3 steps</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int lo = 0, hi = n - 1, steps = 0, found = 0;', '', '    return 0;', '}'],
    tests: [
      { input: '7 2 5 8 12 16 23 38 23', expect: 'Found in 2 steps\n' },
      { input: '7 2 5 8 12 16 23 38 7', expect: 'Not found in 3 steps\n' },
      { input: '7 2 5 8 12 16 23 38 12', expect: 'Found in 1 steps\n', hidden: true },
    ],
    hints: ['steps++ each time you work out a mid.', 'Use mid = (lo + hi) / 2 so the counts match.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int lo = 0, hi = n - 1, steps = 0, found = 0;', '    while (lo <= hi) {', '        int mid = (lo + hi) / 2;', '        steps++;', '        if (a[mid] == key) {', '            found = 1;', '            break;', '        } else if (a[mid] < key) {', '            lo = mid + 1;', '        } else {', '            hi = mid - 1;', '        }', '    }', '    if (found) {', '        printf("Found in %d steps\\n", steps);', '    } else {', '        printf("Not found in %d steps\\n", steps);', '    }', '    return 0;', '}'],
  },
  {
    id: 'bns-first-occurrence',
    level: 'Hard',
    title: 'First occurrence',
    task: (
      <p>
        The sorted array may repeat values. Use binary search to print the index of the <b>first</b> box holding the key, or <code>-1</code>. Do not stop at the first match: keep looking to the left.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int lo = 0, hi = n - 1, ans = -1;', '', '    return 0;', '}'],
    tests: [
      { input: '7 1 2 2 2 3 4 5 2', expect: '1\n' },
      { input: '5 1 1 1 1 1 1', expect: '0\n' },
      { input: '4 1 3 5 7 4', expect: '-1\n' },
      { input: '6 1 2 3 4 4 4 4', expect: '3\n', hidden: true },
    ],
    hints: ['On a match: ans = mid; then hi = mid - 1 to look further left.', 'Otherwise move lo or hi as usual.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int lo = 0, hi = n - 1, ans = -1;', '    while (lo <= hi) {', '        int mid = lo + (hi - lo) / 2;', '        if (a[mid] == key) {', '            ans = mid;', '            hi = mid - 1;', '        } else if (a[mid] < key) {', '            lo = mid + 1;', '        } else {', '            hi = mid - 1;', '        }', '    }', '    printf("%d\\n", ans);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'binary search', selfCheck, programs };
