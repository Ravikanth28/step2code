import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Scope and lifetime": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'A global variable. What does this print?',
    code: ['#include <stdio.h>', '', 'int g = 5;', '', 'void inc() {', '    g++;', '}', '', 'int main() {', '    inc();', '    inc();', '    printf("%d", g);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['7'] },
    answer: <p><code>7</code>. g lives outside every function, so both calls change the same g.</p>,
  },
  {
    kind: 'Trace',
    q: 'A static local. What does this print?',
    code: ['#include <stdio.h>', '', 'int counter() {', '    static int c = 0;', '    c++;', '    return c;', '}', '', 'int main() {', '    printf("%d ", counter());', '    printf("%d ", counter());', '    printf("%d", counter());', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 2 3'] },
    answer: <p><code>1 2 3</code>. A static variable is set to 0 only once and remembers its value between calls.</p>,
  },
  {
    kind: 'Trace',
    q: 'The same without static. What does this print?',
    code: ['#include <stdio.h>', '', 'int counter() {', '    int c = 0;', '    c++;', '    return c;', '}', '', 'int main() {', '    printf("%d ", counter());', '    printf("%d ", counter());', '    printf("%d", counter());', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 1 1'] },
    answer: <p><code>1 1 1</code>. A normal local is created fresh (as 0) on every call and destroyed when the call ends.</p>,
  },
  {
    kind: 'Trace',
    q: 'Shadowing. What does this print?',
    code: ['#include <stdio.h>', '', 'int x = 1;', '', 'void show() {', '    printf("%d ", x);', '}', '', 'int main() {', '    int x = 2;', '    show();', '    printf("%d", x);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 2'] },
    answer: <p><code>1 2</code>. show() only sees the global x (1). Inside main, the local x (2) hides the global one.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why do programmers prefer parameters and return values over global variables?',
    check: {
      type: 'points',
      points: [{ label: 'Any function can change a global, so bugs are hard to track; parameters show clearly what goes in and out', any: [/any (function|one|where)|every function|anywhere|hard to (track|find|debug|follow)|bug|accident|unexpected|clear|safe|reuse|independent/i] }],
    },
    answer: <p><b>Any function</b> can change a global, so when it has a wrong value it is <b>hard to find</b> who changed it. Parameters and return values make it clear what goes in and out of each function.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'sl-visit-counter',
    level: 'Easy',
    title: 'Visitor counter',
    task: (
      <p>
        Finish <code>int visit()</code> using a <b>static</b> counter so each call returns 1, 2, 3, … main reads n, calls it n times and prints <code>Visitor 1</code>, <code>Visitor 2</code>, …
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int visit() {', '    return 0;', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        printf("Visitor %d\\n", visit());', '    }', '    return 0;', '}'],
    tests: [
      { input: '3', expect: 'Visitor 1\nVisitor 2\nVisitor 3\n' },
      { input: '1', expect: 'Visitor 1\n' },
      { input: '5', expect: 'Visitor 1\nVisitor 2\nVisitor 3\nVisitor 4\nVisitor 5\n', hidden: true },
    ],
    hints: ['static int count = 0; count++; return count;'],
    solution: ['#include <stdio.h>', '', 'int visit() {', '    static int count = 0;', '    count++;', '    return count;', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        printf("Visitor %d\\n", visit());', '    }', '    return 0;', '}'],
  },
  {
    id: 'sl-running-total',
    level: 'Medium',
    title: 'Running total',
    task: (
      <p>
        Write <code>int addToTotal(int x)</code> that keeps a <b>static</b> total, adds x, and returns the new total. main reads n numbers and prints the total after each one on one line: <code>5 8 10 </code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write addToTotal here', '', 'int main() {', '    int n, x;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3 5 3 2', expect: '5 8 10 \n' },
      { input: '1 7', expect: '7 \n' },
      { input: '4 10 -4 -6 1', expect: '10 6 0 1 \n', hidden: true },
    ],
    hints: ['static int total = 0; total += x; return total;', 'In main: for each x, printf("%d ", addToTotal(x));'],
    solution: ['#include <stdio.h>', '', 'int addToTotal(int x) {', '    static int total = 0;', '    total += x;', '    return total;', '}', '', 'int main() {', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        printf("%d ", addToTotal(x));', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'sl-wallet',
    level: 'Medium',
    title: 'A shared wallet',
    task: (
      <p>
        A global <code>balance</code> starts at 0. Write <code>deposit(amt)</code> and <code>withdraw(amt)</code>. withdraw prints <code>Not enough</code> and changes nothing if amt is more than the balance. Read n operations like <code>d 100</code> or <code>w 30</code>, then print <code>Balance: 70</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int balance = 0;', '', '// write deposit and withdraw here', '', 'int main() {', '    int n, amt;', '    char op;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '2 d 100 w 30', expect: 'Balance: 70\n' },
      { input: '3 d 50 w 80 d 10', expect: 'Not enough\nBalance: 60\n' },
      { input: '1 w 1', expect: 'Not enough\nBalance: 0\n', hidden: true },
    ],
    hints: ['void deposit(int amt) { balance += amt; }', 'Read each op with scanf(" %c %d", &op, &amt); and call the right function.'],
    solution: ['#include <stdio.h>', '', 'int balance = 0;', '', 'void deposit(int amt) {', '    balance += amt;', '}', '', 'void withdraw(int amt) {', '    if (amt > balance) {', '        printf("Not enough\\n");', '        return;', '    }', '    balance -= amt;', '}', '', 'int main() {', '    int n, amt;', '    char op;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf(" %c %d", &op, &amt);', "        if (op == 'd') {", '            deposit(amt);', '        } else {', '            withdraw(amt);', '        }', '    }', '    printf("Balance: %d\\n", balance);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'scope and lifetime', selfCheck, programs };
