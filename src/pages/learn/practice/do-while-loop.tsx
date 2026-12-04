import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "do-while loop": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'What is the main difference between while and do-while?',
    check: {
      type: 'points',
      points: [
        { label: 'do-while checks the condition at the end (after the body)', any: [/(end|after|bottom|last|later)/i] },
        { label: 'so its body runs at least once', any: [/at ?least once|one time|once|1 time|even if (the )?(condition )?(is )?false/i] },
      ],
    },
    answer: <p>do-while checks the condition at the <b>end</b> of each round, so its body runs <b>at least once</b>. while checks first, so its body may not run at all.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int x = 10;', 'do {', '    printf("%d ", x);', '    x++;', '} while (x < 5);'],
    check: { type: 'exact', answers: ['10'] },
    answer: <p><code>10</code>. The body runs once before the check. Then 11 &lt; 5 is false, so it stops.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same idea with while. What does this print? (If nothing, write: nothing)',
    code: ['int x = 10;', 'while (x < 5) {', '    printf("%d ", x);', '    x++;', '}'],
    check: { type: 'exact', answers: ['nothing'] },
    answer: <p><b>Nothing.</b> 10 &lt; 5 is false at the very first check, so the body never runs.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This gives a compile error. What is missing?',
    code: ['do {', '    n = n / 10;', '    count++;', '} while (n != 0)'],
    check: {
      type: 'points',
      points: [{ label: 'The ; after while ( ) at the end', any: [/semi.?colon|;/i] }],
    },
    answer: <p>A do-while must end with a <b>semicolon</b>: <code>{'}'} while (n != 0);</code></p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int n, count = 0;', 'scanf("%d", &n);', 'do {', '    count++;', '    n = n / 10;', '} while (n != 0);', 'printf("%d", count);'],
    input: '4096',
    check: { type: 'exact', answers: ['4'] },
    answer: <p><code>4</code>. n goes 4096 → 409 → 40 → 4 → 0: four rounds, one per digit.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'dw-count-digits',
    level: 'Easy',
    title: 'Count the digits',
    task: (
      <p>
        Read a whole number (0 or more). Print how many digits it has, like <code>Digits: 4</code>. Use do-while, so that 0 counts as 1 digit.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, count = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '4096', expect: 'Digits: 4\n' },
      { input: '7', expect: 'Digits: 1\n' },
      { input: '0', expect: 'Digits: 1\n', hidden: true },
    ],
    hints: ['Each round: count++; and n = n / 10;', 'Repeat while n != 0. With do-while, the first round always happens, so 0 gives 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, count = 0;', '    scanf("%d", &n);', '    do {', '        count++;', '        n = n / 10;', '    } while (n != 0);', '    printf("Digits: %d\\n", count);', '    return 0;', '}'],
  },
  {
    id: 'dw-canteen-menu',
    level: 'Medium',
    title: 'Canteen menu',
    task: (
      <p>
        Keep reading the user's choice: <code>1</code> prints <code>Tea</code>, <code>2</code> prints <code>Coffee</code>, <code>3</code> prints <code>Bye</code> and stops. Any other number prints <code>Try again</code>. Use do-while.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int choice;', '', '    do {', '        scanf("%d", &choice);', '        // print for this choice', '    } while (/* not 3 */);', '', '    return 0;', '}'],
    tests: [
      { input: '1 2 1 3', expect: 'Tea\nCoffee\nTea\nBye\n' },
      { input: '3', expect: 'Bye\n' },
      { input: '5 2 3', expect: 'Try again\nCoffee\nBye\n', hidden: true },
    ],
    hints: ['Inside the loop use if-else or switch for the choice.', 'The loop goes on while (choice != 3);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int choice;', '    do {', '        scanf("%d", &choice);', '        if (choice == 1) {', '            printf("Tea\\n");', '        } else if (choice == 2) {', '            printf("Coffee\\n");', '        } else if (choice == 3) {', '            printf("Bye\\n");', '        } else {', '            printf("Try again\\n");', '        }', '    } while (choice != 3);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'do-while', selfCheck, programs };
