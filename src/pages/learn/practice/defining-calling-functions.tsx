import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Defining and calling functions": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'void line() {', '    printf("--");', '}', '', 'int main() {', '    line();', '    printf("Hi");', '    line();', '    return 0;', '}'],
    check: { type: 'exact', answers: ['--Hi--'] },
    answer: <p><code>--Hi--</code>. Each call to line() jumps in, prints "--", and comes back.</p>,
  },
  {
    kind: 'Trace',
    q: 'A function that calls a function. What does this print?',
    code: ['#include <stdio.h>', '', 'void a() {', '    printf("A");', '}', '', 'void b() {', '    a();', '    printf("B");', '}', '', 'int main() {', '    b();', '    a();', '    return 0;', '}'],
    check: { type: 'exact', answers: ['ABA'], matchCase: true },
    answer: <p><code>ABA</code>. b() first calls a() (prints A), then prints B. Then main calls a() again.</p>,
  },
  {
    kind: 'Trace',
    q: 'A call inside a loop. What does this print?',
    code: ['#include <stdio.h>', '', 'void star() {', '    printf("*");', '}', '', 'int main() {', '    for (int i = 0; i < 3; i++)', '        star();', '    return 0;', '}'],
    check: { type: 'exact', answers: ['***'] },
    answer: <p><code>***</code>. star() is called once per round.</p>,
  },
  {
    kind: 'Explain',
    q: 'When main reaches the line greet(); what happens, step by step?',
    check: {
      type: 'points',
      points: [
        { label: 'The program jumps into greet and runs its body', any: [/jump|go(es)? (in)?to|enter|runs? (the )?(body|code|function|lines|statements)|execut|control (goes|moves|passes)/i] },
        { label: 'Then it comes back to main, to the line after the call', any: [/back|return|after the call|next line|continue|resume/i] },
      ],
    },
    answer: <p>The program <b>jumps into</b> greet and runs its body from top to bottom. At its end it <b>comes back</b> to main and continues with the line after the call.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This prints nothing. What is wrong?',
    code: ['void greet() {', '    printf("Hello!");', '}', '', 'int main() {', '    greet;', '    return 0;', '}'],
    check: {
      type: 'points',
      points: [{ label: 'The call needs brackets: greet();', any: [/\(\)|bracket|paren|greet\(/i] }],
    },
    answer: <p>A call needs <b>brackets</b>: <code>greet();</code>. Writing just <code>greet;</code> only names the function, it does not call it.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'dc-banner',
    level: 'Easy',
    title: 'A banner with line()',
    task: (
      <p>
        Finish the void function <code>line()</code> so it prints <code>==========</code> (10 = signs) and a new line. main already calls it above and below the title.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'void line() {', '', '}', '', 'int main() {', '    line();', '    printf("REPORT CARD\\n");', '    line();', '    return 0;', '}'],
    tests: [{ input: '', expect: '==========\nREPORT CARD\n==========\n' }],
    hints: ['printf("==========\\n");'],
    solution: ['#include <stdio.h>', '', 'void line() {', '    printf("==========\\n");', '}', '', 'int main() {', '    line();', '    printf("REPORT CARD\\n");', '    line();', '    return 0;', '}'],
  },
  {
    id: 'dc-greet-n',
    level: 'Easy',
    title: 'Greet n times',
    task: (
      <p>
        Write a void function <code>greet()</code> that prints <code>Welcome!</code>. In main, read n and call greet() n times.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write greet() here', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3', expect: 'Welcome!\nWelcome!\nWelcome!\n' },
      { input: '1', expect: 'Welcome!\n' },
      { input: '0', expect: '', hidden: true },
    ],
    hints: ['void greet() { printf("Welcome!\\n"); }', 'for (int i = 0; i < n; i++) greet();'],
    solution: ['#include <stdio.h>', '', 'void greet() {', '    printf("Welcome!\\n");', '}', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        greet();', '    }', '    return 0;', '}'],
  },
  {
    id: 'dc-menu',
    level: 'Medium',
    title: 'Show a menu',
    task: (
      <p>
        Write <code>void showMenu()</code> that prints the three lines <code>1. Add</code>, <code>2. Subtract</code>, <code>3. Exit</code>. main calls it, reads a choice, and prints <code>You chose 2</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write showMenu() here', '', 'int main() {', '    int c;', '', '    return 0;', '}'],
    tests: [
      { input: '2', expect: '1. Add\n2. Subtract\n3. Exit\nYou chose 2\n' },
      { input: '3', expect: '1. Add\n2. Subtract\n3. Exit\nYou chose 3\n' },
    ],
    hints: ['Three printf lines inside showMenu().', 'main: showMenu(); scanf("%d", &c); printf("You chose %d\\n", c);'],
    solution: ['#include <stdio.h>', '', 'void showMenu() {', '    printf("1. Add\\n");', '    printf("2. Subtract\\n");', '    printf("3. Exit\\n");', '}', '', 'int main() {', '    int c;', '    showMenu();', '    scanf("%d", &c);', '    printf("You chose %d\\n", c);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'defining and calling functions', selfCheck, programs };
