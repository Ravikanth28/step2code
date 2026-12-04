import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "switch-case": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'There is no break after case 2. What does this print?',
    code: ['int d = 2;', 'switch (d) {', '    case 1:', '        printf("one ");', '    case 2:', '        printf("two ");', '    case 3:', '        printf("three ");', '        break;', '    default:', '        printf("other");', '}'],
    check: { type: 'exact', answers: ['two three'] },
    answer: <p><code>two three</code>. It jumps to case 2, and with no break it <b>falls through</b> into case 3, until the break stops it.</p>,
  },
  {
    kind: 'Explain',
    q: 'What does break do inside a switch, and what happens if you forget it?',
    check: {
      type: 'points',
      points: [
        { label: 'break leaves (exits) the switch', any: [/(exit|leave|stop|come out|jump out|out of|end)/i] },
        { label: 'Without it, the next cases also run (fall-through)', any: [/fall|next case|below|following|other cases|all the cases|continues?|keeps? (going|running)/i] },
      ],
    },
    answer: <p><b>break</b> exits the switch. Without it, C <b>falls through</b>: it keeps running the next cases' code too, until a break or the end.</p>,
  },
  {
    kind: 'Write a line',
    q: 'Allowed after case? Answer yes or no for each, in order:   case 5:     case x > 5:     case \'A\':     case 2.5:',
    check: { type: 'exact', answers: ['yes no yes no'] },
    answer: <p><b>yes, no, yes, no</b>. A case label must be a fixed whole number or a character. A condition (x &gt; 5) or a decimal (2.5) is not allowed.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int age = 16;', 'int fee = age < 18 ? 50 : 100;', 'printf("%d", fee);'],
    check: { type: 'exact', answers: ['50'] },
    answer: <p><code>50</code>. 16 &lt; 18 is true, so ?: picks the value before the colon.</p>,
  },
  {
    kind: 'Write a line',
    q: 'age and fee are ints, and age is already read. Write one line using ?: that stores 50 in fee if age is under 18, else 100.',
    check: {
      type: 'code',
      wrap: (line) => ['#include <stdio.h>', 'int main() {', '    int age, fee;', '    scanf("%d", &age);', `    ${line.trim()}`, '    printf("%d", fee);', '    return 0;', '}'].join('\n'),
      tests: [
        { input: '12', expect: '50' },
        { input: '18', expect: '100' },
        { input: '30', expect: '100' },
      ],
    },
    answer: <p>condition ? value if true : value if false</p>,
    answerCode: ['fee = age < 18 ? 50 : 100;'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'sw-vowel',
    level: 'Easy',
    title: 'Vowel or consonant',
    task: (
      <p>
        Read one small letter. Use a switch with several cases sharing one block: print <code>Vowel</code> for a, e, i, o, u and <code>Consonant</code> for any other letter.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char c;', '    scanf(" %c", &c);', '', '    switch (c) {', '        // cases here', '    }', '    return 0;', '}'],
    tests: [
      { input: 'e', expect: 'Vowel\n' },
      { input: 'k', expect: 'Consonant\n' },
      { input: 'u', expect: 'Vowel\n' },
      { input: 'a', expect: 'Vowel\n', hidden: true },
      { input: 'z', expect: 'Consonant\n', hidden: true },
    ],
    hints: ["Stack the cases: case 'a': case 'e': case 'i': case 'o': case 'u': then one printf and break;", 'default: handles every other letter.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char c;', '    scanf(" %c", &c);', '    switch (c) {', "        case 'a':", "        case 'e':", "        case 'i':", "        case 'o':", "        case 'u':", '            printf("Vowel\\n");', '            break;', '        default:', '            printf("Consonant\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'sw-day-name',
    level: 'Easy',
    title: 'Day of the week',
    task: (
      <p>
        Read a number from 1 to 7 and print the day: 1 is <code>Monday</code> … 7 is <code>Sunday</code>. For any other number print <code>Invalid day</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int d;', '    scanf("%d", &d);', '', '    return 0;', '}'],
    tests: [
      { input: '1', expect: 'Monday\n' },
      { input: '5', expect: 'Friday\n' },
      { input: '7', expect: 'Sunday\n' },
      { input: '9', expect: 'Invalid day\n', hidden: true },
      { input: '3', expect: 'Wednesday\n', hidden: true },
    ],
    hints: ['switch (d) { case 1: printf("Monday\\n"); break; ... }', 'Do not forget break after each day, and default: at the end.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int d;', '    scanf("%d", &d);', '    switch (d) {', '        case 1: printf("Monday\\n"); break;', '        case 2: printf("Tuesday\\n"); break;', '        case 3: printf("Wednesday\\n"); break;', '        case 4: printf("Thursday\\n"); break;', '        case 5: printf("Friday\\n"); break;', '        case 6: printf("Saturday\\n"); break;', '        case 7: printf("Sunday\\n"); break;', '        default: printf("Invalid day\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'sw-calculator',
    level: 'Medium',
    title: 'Calculator with switch',
    task: (
      <p>
        Read a number, an operator (+ - * /) and another number, like <code>8 / 2</code>. Print the answer as a whole number. For / with 0 as the second number print <code>Cannot divide by zero</code>, and for any other operator print <code>Unknown operator</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b;', '    char op;', '    scanf("%d %c %d", &a, &op, &b);', '', '    return 0;', '}'],
    tests: [
      { input: '8 + 2', expect: '10\n' },
      { input: '8 / 2', expect: '4\n' },
      { input: '7 * 6', expect: '42\n' },
      { input: '5 / 0', expect: 'Cannot divide by zero\n' },
      { input: '3 - 9', expect: '-6\n', hidden: true },
      { input: '2 % 2', expect: 'Unknown operator\n', hidden: true },
    ],
    hints: ["switch (op) with case '+': case '-': case '*': case '/':", "Inside case '/', use an if to check b == 0 before dividing."],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b;', '    char op;', '    scanf("%d %c %d", &a, &op, &b);', '    switch (op) {', "        case '+':", '            printf("%d\\n", a + b);', '            break;', "        case '-':", '            printf("%d\\n", a - b);', '            break;', "        case '*':", '            printf("%d\\n", a * b);', '            break;', "        case '/':", '            if (b == 0) {', '                printf("Cannot divide by zero\\n");', '            } else {', '                printf("%d\\n", a / b);', '            }', '            break;', '        default:', '            printf("Unknown operator\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'switch-case', selfCheck, programs };
