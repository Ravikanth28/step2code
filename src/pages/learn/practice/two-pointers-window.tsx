import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Two pointers and sliding window": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Two pointers looking for a pair that adds to 9. What does this print?',
    code: ['int a[5] = {1, 2, 4, 7, 11};', 'int l = 0, r = 4;', 'while (l < r) {', '    int s = a[l] + a[r];', '    if (s == 9)', '        break;', '    if (s < 9)', '        l++;', '    else', '        r--;', '}', 'printf("%d %d", a[l], a[r]);'],
    check: { type: 'exact', answers: ['2 7'] },
    answer: <p><code>2 7</code>. 1+11 = 12 (too big, r--), 1+7 = 8 (too small, l++), 2+7 = 9. Found.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why does the pair-sum trick need the array to be sorted?',
    check: {
      type: 'points',
      points: [{ label: 'Sorted order tells us which way to move: l++ makes the sum bigger, r-- makes it smaller', any: [/(bigger|larger|increase|grow)[\s\S]{0,60}(smaller|decrease|less)|(smaller|decrease|less)[\s\S]{0,60}(bigger|larger|increase)|which (way|pointer|side)|direction/i] }],
    },
    answer: <p>Because sorted order tells us <b>which pointer to move</b>: moving l right makes the sum <b>bigger</b>, moving r left makes it <b>smaller</b>. Without order we could not throw any pair away.</p>,
  },
  {
    kind: 'Trace',
    q: 'Sliding window of size 3. What does this print?',
    code: ['int a[6] = {2, 1, 5, 1, 3, 2};', 'int s = a[0] + a[1] + a[2];', 'int best = s;', 'for (int i = 3; i < 6; i++) {', '    s = s + a[i] - a[i - 3];', '    if (s > best)', '        best = s;', '}', 'printf("%d", best);'],
    check: { type: 'exact', answers: ['9'] },
    answer: <p><code>9</code>. Windows: 8, 7, 9, 6. Best is 5 + 1 + 3 = 9.</p>,
  },
  {
    kind: 'Explain',
    q: 'When the window slides one step right, how is the new sum found without adding all k values again?',
    check: {
      type: 'points',
      points: [
        { label: 'Add the value that comes in on the right', any: [/add[\s\S]{0,40}(new|right|next|enter|in)|\+\s*a\[i\]|(new|entering|incoming)[\s\S]{0,30}add/i] },
        { label: 'Subtract the value that leaves on the left', any: [/(subtract|remove|minus|take away|drop)[\s\S]{0,40}(old|left|leav|out|first)|-\s*a\[i\s*-\s*k\]|(leaving|outgoing|old)[\s\S]{0,30}(subtract|remove|minus)/i] },
      ],
    },
    answer: <p><b>Add</b> the new value coming in on the right and <b>subtract</b> the old value leaving on the left: <code>s = s + a[i] - a[i - k]</code>. One step, not k.</p>,
  },
  {
    kind: 'Write a line',
    q: 'What is the time complexity of the two-pointer pair search on a sorted array of n values?',
    check: { type: 'exact', answers: ['O(n)', 'n', 'O(N)'] },
    answer: <p><b>O(n)</b>. Each step moves one pointer, and they meet after at most n steps. Checking every pair would be O(n²).</p>,
  },
];

const READ = ['    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }'];

const programs: TopicProgram[] = [
  {
    id: 'tp-pair-sum',
    level: 'Medium',
    title: 'Pair with a target sum',
    task: (
      <p>
        Read n sorted numbers, then a target. Use two pointers to find a pair that adds to the target and print it like <code>2 7</code>. If there is none, print <code>No pair</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int target;', '    scanf("%d", &target);', '', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 4 7 11 9', expect: '2 7\n' },
      { input: '4 1 3 5 7 100', expect: 'No pair\n' },
      { input: '6 -4 -1 0 3 5 8 4', expect: '-4 8\n', hidden: true },
      { input: '1 5 10', expect: 'No pair\n', hidden: true },
    ],
    hints: ['l = 0, r = n - 1; while (l < r) look at a[l] + a[r].', 'Equal: print and stop. Too small: l++. Too big: r--. If the loop ends, No pair.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int target;', '    scanf("%d", &target);', '    int l = 0, r = n - 1, found = 0;', '    while (l < r) {', '        int s = a[l] + a[r];', '        if (s == target) {', '            found = 1;', '            break;', '        }', '        if (s < target) {', '            l++;', '        } else {', '            r--;', '        }', '    }', '    if (found) {', '        printf("%d %d\\n", a[l], a[r]);', '    } else {', '        printf("No pair\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'tp-max-window',
    level: 'Medium',
    title: 'Best k days in a row',
    task: (
      <p>
        Read n daily sales, then k. Print the biggest total of any k days in a row, using a sliding window (add the new day, subtract the old one).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int k;', '    scanf("%d", &k);', '', '    return 0;', '}'],
    tests: [
      { input: '6 2 1 5 1 3 2 3', expect: '9\n' },
      { input: '5 4 2 1 7 8 1', expect: '8\n' },
      { input: '4 -1 -2 -3 -4 2', expect: '-3\n', hidden: true },
      { input: '3 5 5 5 3', expect: '15\n', hidden: true },
    ],
    hints: ['First add a[0] … a[k-1] into s; best = s.', 'For i from k: s = s + a[i] - a[i - k]; keep the biggest.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int k;', '    scanf("%d", &k);', '    int s = 0;', '    for (int i = 0; i < k; i++) {', '        s = s + a[i];', '    }', '    int best = s;', '    for (int i = k; i < n; i++) {', '        s = s + a[i] - a[i - k];', '        if (s > best) {', '            best = s;', '        }', '    }', '    printf("%d\\n", best);', '    return 0;', '}'],
  },
  {
    id: 'tp-reverse',
    level: 'Easy',
    title: 'Reverse in place',
    task: (
      <p>
        Read n numbers. Reverse the array in place with two pointers (swap the ends and move inwards), then print it.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 4 5', expect: '5 4 3 2 1 \n' },
      { input: '4 9 8 7 6', expect: '6 7 8 9 \n' },
      { input: '1 42', expect: '42 \n', hidden: true },
    ],
    hints: ['l = 0, r = n - 1; while (l < r) { swap a[l] and a[r]; l++; r--; }'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int l = 0, r = n - 1;', '    while (l < r) {', '        int t = a[l];', '        a[l] = a[r];', '        a[r] = t;', '        l++;', '        r--;', '    }', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'two pointers and sliding window', selfCheck, programs };
