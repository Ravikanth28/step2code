import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Searching an array": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'How does linear search find a value in an array?',
    check: {
      type: 'points',
      points: [
        { label: 'It checks the boxes one by one from the start', any: [/one by one|each (element|box|value|number)|every (element|box|value)|from the (start|beginning|first)|in order|sequential|one after/i] },
        { label: 'It stops when it finds the value, or says not found at the end', any: [/stop|break|found|until|end|not found|last/i] },
      ],
    },
    answer: <p>It checks the boxes <b>one by one from the start</b>, comparing each with the key. It stops when it <b>finds</b> it; if it reaches the end, the value is <b>not found</b>.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a[5] = {4, 9, 7, 1, 7};', 'int pos = -1;', 'for (int i = 0; i < 5; i++) {', '    if (a[i] == 7) {', '        pos = i;', '        break;', '    }', '}', 'printf("%d", pos);'],
    check: { type: 'exact', answers: ['2'] },
    answer: <p><code>2</code>. The first 7 is at index 2, and break stops the search there.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same search, but without break. What does it print now?',
    code: ['int a[5] = {4, 9, 7, 1, 7};', 'int pos = -1;', 'for (int i = 0; i < 5; i++) {', '    if (a[i] == 7) {', '        pos = i;', '    }', '}', 'printf("%d", pos);'],
    check: { type: 'exact', answers: ['4'] },
    answer: <p><code>4</code>. Without break, pos is overwritten by every match, so it ends with the <b>last</b> one.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a[5] = {8, 1, 8, 8, 3};', 'int c = 0;', 'for (int i = 0; i < 5; i++)', '    if (a[i] == 8)', '        c++;', 'printf("%d", c);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. Counting every match: indexes 0, 2 and 3.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'Searching for 9 in {4, 9, 7} prints "Not found" twice and "Found" once. What is wrong?',
    code: ['for (int i = 0; i < 3; i++) {', '    if (a[i] == key)', '        printf("Found\\n");', '    else', '        printf("Not found\\n");', '}'],
    check: {
      type: 'points',
      points: [{ label: '"Not found" must be decided after the loop (use a found flag), not for each box', any: [/after (the )?loop|outside (the )?loop|flag|found\s*=|variable|at the end|once|end of (the )?loop/i] }],
    },
    answer: <p>One box that doesn't match does not mean "not found". Use a <b>flag</b> (found = 1 when it matches), and print "Not found" only <b>after the loop</b> if the flag is still 0.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'srch-find-number',
    level: 'Easy',
    title: 'Find a number',
    task: (
      <p>
        Read n, then n numbers, then the key to search for. Print <code>Found at position 3</code> (counting from 1, first match) or <code>Not found</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], key, pos = -1;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &key);', '', '    return 0;', '}'],
    tests: [
      { input: '5 4 9 7 1 7 7', expect: 'Found at position 3\n' },
      { input: '3 1 2 3 8', expect: 'Not found\n' },
      { input: '2 5 6 5', expect: 'Found at position 1\n', hidden: true },
    ],
    hints: ['When a[i] == key: pos = i; break;', 'After the loop: if (pos == -1) "Not found", else print pos + 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], key, pos = -1;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &key);', '    for (int i = 0; i < n; i++) {', '        if (a[i] == key) {', '            pos = i;', '            break;', '        }', '    }', '    if (pos == -1) {', '        printf("Not found\\n");', '    } else {', '        printf("Found at position %d\\n", pos + 1);', '    }', '    return 0;', '}'],
  },
  {
    id: 'srch-all-matches',
    level: 'Medium',
    title: 'List every match',
    task: (
      <p>
        Read n, n numbers and a key. Print all the positions (from 1) where the key appears: <code>Found at: 1 3 4 </code>, or <code>Not found</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], key, count = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &key);', '', '    return 0;', '}'],
    tests: [
      { input: '5 8 1 8 8 3 8', expect: 'Found at: 1 3 4 \n' },
      { input: '3 1 2 3 9', expect: 'Not found\n' },
      { input: '4 6 0 0 6 6', expect: 'Found at: 1 4 \n', hidden: true },
    ],
    hints: ['First count the matches. If count is 0, print Not found.', 'Otherwise print "Found at: " and loop again, printing i + 1 for each match.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100], key, count = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &key);', '    for (int i = 0; i < n; i++) {', '        if (a[i] == key) {', '            count++;', '        }', '    }', '    if (count == 0) {', '        printf("Not found\\n");', '    } else {', '        printf("Found at: ");', '        for (int i = 0; i < n; i++) {', '            if (a[i] == key) {', '                printf("%d ", i + 1);', '            }', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'searching', selfCheck, programs };
