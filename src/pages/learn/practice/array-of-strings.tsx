import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Array of strings": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: <>What does <code>char names[5][20];</code> hold?</>,
    check: {
      type: 'points',
      points: [
        { label: '5 names (strings)', any: [/\b5\b|five/i] },
        { label: 'each up to 20 chars, so 19 letters + \\0', any: [/\b(19|20)\b|nineteen|twenty/i] },
      ],
    },
    answer: <p><b>5 names</b>, each in a row of <b>20 chars</b>: up to 19 letters plus the '\0'.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['char n[3][10] = {"bob", "amy", "cal"};', 'printf("%s %c", n[1], n[2][0]);'],
    check: { type: 'exact', answers: ['amy c'] },
    answer: <p><code>amy c</code>. n[1] is the whole second name; n[2][0] is the first letter of the third name.</p>,
  },
  {
    kind: 'Explain',
    q: 'When sorting names, how do you swap names[i] and names[j]?',
    check: {
      type: 'points',
      points: [{ label: 'Use strcpy with a temp array (= does not work for arrays)', any: [/strcpy/i] }],
    },
    answer: <p>With <b>strcpy</b> and a temp array: <code>strcpy(t, a); strcpy(a, b); strcpy(b, t);</code>. You cannot use = on arrays.</p>,
  },
  {
    kind: 'Trace',
    q: 'Bubble sort on names. What does this print?',
    code: ['char n[3][10] = {"tom", "ann", "max"};', 'char t[10];', 'for (int i = 0; i < 2; i++)', '    for (int j = 0; j < 2 - i; j++)', '        if (strcmp(n[j], n[j + 1]) > 0) {', '            strcpy(t, n[j]);', '            strcpy(n[j], n[j + 1]);', '            strcpy(n[j + 1], t);', '        }', 'for (int i = 0; i < 3; i++)', '    printf("%s ", n[i]);'],
    check: { type: 'exact', answers: ['ann max tom'] },
    answer: <p><code>ann max tom</code>. strcmp &gt; 0 means the first name comes later in the dictionary, so they swap.</p>,
  },
  {
    kind: 'Trace',
    q: 'Find a student. What does this print?',
    code: ['char n[4][10] = {"ravi", "anu", "joe", "anu"};', 'int at = -1;', 'for (int i = 0; i < 4; i++)', '    if (strcmp(n[i], "anu") == 0) {', '        at = i;', '        break;', '    }', 'printf("%d", at);'],
    check: { type: 'exact', answers: ['1'] },
    answer: <p><code>1</code>. The first "anu" is in row 1; break stops the search there.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'as-reverse-names',
    level: 'Easy',
    title: 'Call the register backwards',
    task: (
      <p>
        Read n, then n names (one word each). Print the names in reverse order, one per line.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    char names[20][30];', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3 Ravi Anu Joe', expect: 'Joe\nAnu\nRavi\n' },
      { input: '1 Solo', expect: 'Solo\n' },
      { input: '4 a b c d', expect: 'd\nc\nb\na\n', hidden: true },
    ],
    hints: ['Read: for i: scanf("%s", names[i]);', 'Print: for (i = n - 1; i >= 0; i--) printf("%s\\n", names[i]);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    char names[20][30];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%s", names[i]);', '    }', '    for (int i = n - 1; i >= 0; i--) {', '        printf("%s\\n", names[i]);', '    }', '    return 0;', '}'],
  },
  {
    id: 'as-sort-names',
    level: 'Hard',
    title: 'Sort names A to Z',
    task: (
      <p>
        Read n, then n names (small letters, one word each). Sort them in dictionary order and print one per line.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    int n;', '    char names[20][30], t[30];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%s", names[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '4 ravi anu meena joe', expect: 'anu\njoe\nmeena\nravi\n' },
      { input: '3 cart car cat', expect: 'car\ncart\ncat\n' },
      { input: '2 zed abe', expect: 'abe\nzed\n', hidden: true },
    ],
    hints: ['Bubble sort, but compare with strcmp(names[j], names[j + 1]) > 0.', 'Swap with strcpy and the temp t.'],
    solution: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    int n;', '    char names[20][30], t[30];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%s", names[i]);', '    }', '    for (int i = 0; i < n - 1; i++) {', '        for (int j = 0; j < n - 1 - i; j++) {', '            if (strcmp(names[j], names[j + 1]) > 0) {', '                strcpy(t, names[j]);', '                strcpy(names[j], names[j + 1]);', '                strcpy(names[j + 1], t);', '            }', '        }', '    }', '    for (int i = 0; i < n; i++) {', '        printf("%s\\n", names[i]);', '    }', '    return 0;', '}'],
  },
  {
    id: 'as-find-student',
    level: 'Medium',
    title: 'Find a student',
    task: (
      <p>
        Read n, then n names, then one more name to look for. Print <code>Found at 2</code> (position from 1, the first match) or <code>Not found</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    int n, at = -1;', '    char names[20][30], key[30];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%s", names[i]);', '    }', '    scanf("%s", key);', '', '    return 0;', '}'],
    tests: [
      { input: '3 Ravi Anu Joe Anu', expect: 'Found at 2\n' },
      { input: '3 Ravi Anu Joe Sam', expect: 'Not found\n' },
      { input: '2 anu Anu Anu', expect: 'Found at 2\n', hidden: true },
    ],
    hints: ['if (strcmp(names[i], key) == 0) { at = i; break; }', 'Print at + 1, or Not found if at is still -1.'],
    solution: ['#include <stdio.h>', '#include <string.h>', '', 'int main() {', '    int n, at = -1;', '    char names[20][30], key[30];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%s", names[i]);', '    }', '    scanf("%s", key);', '    for (int i = 0; i < n; i++) {', '        if (strcmp(names[i], key) == 0) {', '            at = i;', '            break;', '        }', '    }', '    if (at == -1) {', '        printf("Not found\\n");', '    } else {', '        printf("Found at %d\\n", at + 1);', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'arrays of strings', selfCheck, programs };
