import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Pointers and arrays": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a[5] = {10, 20, 30, 40, 50};', 'int *p = a;', 'printf("%d %d %d", *p, *(p + 3), p[1]);'],
    check: { type: 'exact', answers: ['10 40 20'] },
    answer: <p><code>10 40 20</code>. p points at a[0]; <code>p + 3</code> is three boxes on; <code>p[1]</code> means <code>*(p + 1)</code>.</p>,
  },
  {
    kind: 'Trace',
    q: 'Moving the pointer. What does this print?',
    code: ['int a[5] = {10, 20, 30, 40, 50};', 'int *p = a;', 'p = p + 2;', 'printf("%d ", *p);', 'p++;', 'printf("%d", *p);'],
    check: { type: 'exact', answers: ['30 40'] },
    answer: <p><code>30 40</code>. p moves two boxes to a[2], then one more to a[3].</p>,
  },
  {
    kind: 'Explain',
    q: <>Why are <code>a[i]</code> and <code>*(a + i)</code> the same thing?</>,
    check: {
      type: 'points',
      points: [
        { label: 'The array name is the address of the first box', any: [/(name|a)[\s\S]{0,40}(address|pointer)[\s\S]{0,40}(first|a\[0\]|start|0)|address of (the )?(first|a\[0\])|first (box|element)'?s? address/i] },
        { label: '+ i moves i boxes (elements) forward, then * reads that box', any: [/(move|jump|skip|go(es)?|step)[\s\S]{0,30}(i |boxes|elements|places|forward|ahead)|i (boxes|elements|places)|\bi\b[\s\S]{0,20}(further|forward|ahead|along)/i] },
      ],
    },
    answer: <p>The array name <code>a</code> is the <b>address of the first box</b>. <code>a + i</code> <b>moves i boxes</b> along (the size of each box is counted for you), and <code>*</code> reads that box. That is exactly what <code>a[i]</code> means.</p>,
  },
  {
    kind: 'Trace',
    q: 'Walking a string with a pointer. What does this print?',
    code: ['char s[10] = "code";', 'char *q = s;', 'int n = 0;', "while (*q != '\\0') {", '    n++;', '    q++;', '}', 'printf("%d", n);'],
    check: { type: 'exact', answers: ['4'] },
    answer: <p><code>4</code>. q moves along c, o, d, e and stops at the '\0'.</p>,
  },
  {
    kind: 'Explain',
    q: 'When you pass an array to a function, the function can change the caller\'s array. Why?',
    check: {
      type: 'points',
      points: [{ label: 'Only the address of the first box is passed, not a copy, so the function works on the same boxes', any: [/address|pointer|not (a )?cop|no cop|same (array|boxes|memory|elements)|original/i] }],
    },
    answer: <p>Only the <b>address</b> of the first box is passed, never a copy of the array. So the function works on the <b>same boxes</b> as the caller.</p>,
  },
];

const READ = ['    int n, a[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }'];

const programs: TopicProgram[] = [
  {
    id: 'pa-sum',
    level: 'Easy',
    mem: true,
    title: 'Sum with a walking pointer',
    task: (
      <p>
        Finish <code>sum(int *p, int n)</code>: add up n values starting at p, moving the pointer along (use <code>*p</code> and <code>p++</code>, not a[i]).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int sum(int *p, int n) {', '    int s = 0;', '', '    return s;', '}', '', 'int main() {', ...READ, '    printf("Sum: %d\\n", sum(a, n));', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 4 5', expect: 'Sum: 15\n' },
      { input: '3 -4 10 -1', expect: 'Sum: 5\n' },
      { input: '1 9', expect: 'Sum: 9\n', hidden: true },
    ],
    hints: ['for (int i = 0; i < n; i++) { s = s + *p; p++; }'],
    solution: ['#include <stdio.h>', '', 'int sum(int *p, int n) {', '    int s = 0;', '    for (int i = 0; i < n; i++) {', '        s = s + *p;', '        p++;', '    }', '    return s;', '}', '', 'int main() {', ...READ, '    printf("Sum: %d\\n", sum(a, n));', '    return 0;', '}'],
  },
  {
    id: 'pa-reverse',
    level: 'Medium',
    mem: true,
    title: 'Reverse with two pointers',
    task: (
      <p>
        Reverse the array in place using two pointers: <code>int *l = a;</code> and <code>int *r = a + n - 1;</code>. Swap <code>*l</code> and <code>*r</code> and move them towards each other while <code>l &lt; r</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 4 5', expect: '5 4 3 2 1 \n' },
      { input: '4 7 8 9 10', expect: '10 9 8 7 \n' },
      { input: '1 3', expect: '3 \n', hidden: true },
    ],
    hints: ['int *l = a; int *r = a + n - 1;', 'while (l < r) { int t = *l; *l = *r; *r = t; l++; r--; }'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int *l = a;', '    int *r = a + n - 1;', '    while (l < r) {', '        int t = *l;', '        *l = *r;', '        *r = t;', '        l++;', '        r--;', '    }', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'pa-vowels',
    level: 'Medium',
    mem: true,
    title: 'Count vowels with a char pointer',
    task: (
      <p>
        Read a word (small letters). Walk it with <code>char *p = w;</code> until <code>*p == '\0'</code> and count the vowels a, e, i, o, u. Print <code>Vowels: 2</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    scanf("%s", w);', '    int count = 0;', '', '    printf("Vowels: %d\\n", count);', '    return 0;', '}'],
    tests: [
      { input: 'pointer', expect: 'Vowels: 3\n' },
      { input: 'rhythm', expect: 'Vowels: 0\n' },
      { input: 'aeiou', expect: 'Vowels: 5\n', hidden: true },
    ],
    hints: ["char *p = w; while (*p != '\\0') { … p++; }", "Check: *p == 'a' || *p == 'e' || …"],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char w[50];', '    scanf("%s", w);', '    int count = 0;', '    char *p = w;', "    while (*p != '\\0') {", "        if (*p == 'a' || *p == 'e' || *p == 'i' || *p == 'o' || *p == 'u') {", '            count++;', '        }', '        p++;', '    }', '    printf("Vowels: %d\\n", count);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'pointers and arrays', selfCheck, programs };
