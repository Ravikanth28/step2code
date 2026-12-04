import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Pass by value": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'void swap(int a, int b) {', '    int t = a;', '    a = b;', '    b = t;', '}', '', 'int main() {', '    int x = 1, y = 2;', '    swap(x, y);', '    printf("%d %d", x, y);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 2'] },
    answer: <p><code>1 2</code>. swap only changed its own copies a and b. x and y in main never changed.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why does swap(x, y) above not swap x and y?',
    check: {
      type: 'points',
      points: [{ label: 'The function gets copies of the values; changing the copies does not change the originals', any: [/cop(y|ies)|pass(ed)? by value|own (box|variable)|separate|duplicate/i] }],
    },
    answer: <p>C passes <b>copies</b> of the values (pass by value). a and b are new boxes; swapping them leaves x and y unchanged.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int addTen(int n) {', '    n += 10;', '    return n;', '}', '', 'int main() {', '    int x = 5;', '    addTen(x);', '    printf("%d ", x);', '    x = addTen(x);', '    printf("%d", x);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['5 15'] },
    answer: <p><code>5 15</code>. The first call's answer is thrown away. <code>x = addTen(x)</code> stores the returned value, so the change is kept.</p>,
  },
  {
    kind: 'Trace',
    q: 'An array this time. What does this print?',
    code: ['#include <stdio.h>', '', 'void zero(int a[]) {', '    a[0] = 0;', '}', '', 'int main() {', '    int a[2] = {7, 8};', '    zero(a);', '    printf("%d %d", a[0], a[1]);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['0 8'] },
    answer: <p><code>0 8</code>. The array is not copied, so the function changes main's array.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why can a function change an array passed to it, but not an int?',
    check: {
      type: 'points',
      points: [{ label: 'For an array only its address is passed, not a copy of the boxes, so the function works on the same boxes', any: [/address|same (boxes|array|memory)|not copied|original|location|pointer|reference/i] }],
    },
    answer: <p>For an array, C passes its <b>address</b>, not a copy of all its boxes. So the function works on the <b>same boxes</b> as main. An int is copied.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'pv-keep-change',
    level: 'Easy',
    title: 'Keep the change',
    task: (
      <p>
        Finish <code>int doubleIt(int n)</code>. In main, make x really change by storing the returned value, then print <code>Before: 4 After: 8</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int doubleIt(int n) {', '    return 0;', '}', '', 'int main() {', '    int x, before;', '    scanf("%d", &x);', '    before = x;', '    // change x using doubleIt', '', '    printf("Before: %d After: %d\\n", before, x);', '    return 0;', '}'],
    tests: [
      { input: '4', expect: 'Before: 4 After: 8\n' },
      { input: '0', expect: 'Before: 0 After: 0\n' },
      { input: '-7', expect: 'Before: -7 After: -14\n', hidden: true },
    ],
    hints: ['doubleIt: return n * 2;', 'In main: x = doubleIt(x);'],
    solution: ['#include <stdio.h>', '', 'int doubleIt(int n) {', '    return n * 2;', '}', '', 'int main() {', '    int x, before;', '    scanf("%d", &x);', '    before = x;', '    x = doubleIt(x);', '    printf("Before: %d After: %d\\n", before, x);', '    return 0;', '}'],
  },
  {
    id: 'pv-add-bonus',
    level: 'Medium',
    title: 'Bonus marks for everyone',
    task: (
      <p>
        Write <code>void addBonus(int m[], int n, int bonus)</code> that adds the bonus to every mark, but never above 100. main reads n marks and the bonus, calls it, and prints the marks.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write addBonus here', '', 'int main() {', '    int n, bonus, m[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &m[i]);', '    }', '    scanf("%d", &bonus);', '', '    for (int i = 0; i < n; i++) {', '        printf("%d ", m[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
    tests: [
      { input: '3 50 97 70 5', expect: '55 100 75 \n' },
      { input: '2 10 20 0', expect: '10 20 \n' },
      { input: '1 100 3', expect: '100 \n', hidden: true },
    ],
    hints: ['Inside: m[i] += bonus; if (m[i] > 100) m[i] = 100;', 'Call addBonus(m, n, bonus); in main, before the printing loop.'],
    solution: ['#include <stdio.h>', '', 'void addBonus(int m[], int n, int bonus) {', '    for (int i = 0; i < n; i++) {', '        m[i] += bonus;', '        if (m[i] > 100) {', '            m[i] = 100;', '        }', '    }', '}', '', 'int main() {', '    int n, bonus, m[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &m[i]);', '    }', '    scanf("%d", &bonus);', '    addBonus(m, n, bonus);', '    for (int i = 0; i < n; i++) {', '        printf("%d ", m[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'pv-fix-negatives',
    level: 'Medium',
    title: 'Fix the negatives',
    task: (
      <p>
        Write <code>int fixNegatives(int a[], int n)</code> that changes every negative value to 0 and <b>returns</b> how many it changed. main prints the array, then <code>Changed: 2</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write fixNegatives here', '', 'int main() {', '    int n, a[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '5 3 -1 4 -9 0', expect: '3 0 4 0 0 \nChanged: 2\n' },
      { input: '2 1 2', expect: '1 2 \nChanged: 0\n' },
      { input: '3 -1 -2 -3', expect: '0 0 0 \nChanged: 3\n', hidden: true },
    ],
    hints: ['int c = fixNegatives(a, n); — the array changes, and c holds the count.', 'Print the array, then printf("\\nChanged: %d\\n", c);'],
    solution: ['#include <stdio.h>', '', 'int fixNegatives(int a[], int n) {', '    int c = 0;', '    for (int i = 0; i < n; i++) {', '        if (a[i] < 0) {', '            a[i] = 0;', '            c++;', '        }', '    }', '    return c;', '}', '', 'int main() {', '    int n, a[50];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int c = fixNegatives(a, n);', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\nChanged: %d\\n", c);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'pass by value', selfCheck, programs };
