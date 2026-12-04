import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Format specifiers": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Write a line',
    q: 'Write the format specifier for each, in this order: int, float, char, text (string).',
    check: { type: 'exact', answers: ['%d %f %c %s', '%i %f %c %s'] },
    answer: <p><code>%d</code> for int, <code>%f</code> for float, <code>%c</code> for char, <code>%s</code> for text.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['printf("%d%%", 75);'],
    check: { type: 'exact', answers: ['75%'] },
    answer: <p><code>75%</code>. <code>%d</code> prints 75, and <code>%%</code> prints one % sign.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['float price = 12.5;', 'printf("Rs %.2f", price);'],
    check: { type: 'exact', answers: ['Rs 12.50'] },
    answer: <p><code>Rs 12.50</code>. <code>%.2f</code> always shows exactly 2 digits after the decimal point.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This reads a wrong value into d. What should change?',
    code: ['double d;', 'scanf("%f", &d);'],
    check: {
      type: 'points',
      points: [{ label: 'scanf needs %lf for a double', any: [/%lf|\blf\b|long float/i] }],
    },
    answer: <p>For a <b>double</b>, scanf needs <code>%lf</code>: <code>scanf("%lf", &d);</code> (printf is fine with %f for both.)</p>,
  },
  {
    kind: 'Write a line',
    q: (
      <p>
        The variables are <code>char name[] = "Ravi";</code> <code>int age = 18;</code> <code>float cgpa = 8.6;</code>. Write one printf that prints exactly: <code>Ravi is 18 years old, CGPA 8.6</code>
      </p>
    ),
    check: {
      type: 'code',
      wrap: (line) => ['#include <stdio.h>', 'int main() {', '    char name[] = "Ravi";', '    int age = 18;', '    float cgpa = 8.6;', `    ${line.trim()}`, '    return 0;', '}'].join('\n'),
      tests: [{ input: '', expect: 'Ravi is 18 years old, CGPA 8.6' }],
    },
    answer: <p>The specifiers match the values in order: %s for name, %d for age, %.1f for cgpa.</p>,
    answerCode: ['printf("%s is %d years old, CGPA %.1f\\n", name, age, cgpa);'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'fs-student-card',
    level: 'Easy',
    title: 'Student ID card',
    task: (
      <p>
        Read a name, an age and a CGPA. Print them on 3 lines: <code>Name: Ravi</code>, <code>Age: 18</code>, <code>CGPA: 8.60</code> (always 2 decimal places).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char name[30];', '    int age;', '    float cgpa;', '    scanf("%s %d %f", name, &age, &cgpa);', '', '    // print the 3 lines', '', '    return 0;', '}'],
    tests: [
      { input: 'Ravi 18 8.6', expect: 'Name: Ravi\nAge: 18\nCGPA: 8.60\n' },
      { input: 'Meena 19 9.25', expect: 'Name: Meena\nAge: 19\nCGPA: 9.25\n' },
      { input: 'Arun 17 7', expect: 'Name: Arun\nAge: 17\nCGPA: 7.00\n', hidden: true },
    ],
    hints: ['%s for the name, %d for the age, %.2f for the CGPA.', 'printf("CGPA: %.2f\\n", cgpa);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char name[30];', '    int age;', '    float cgpa;', '    scanf("%s %d %f", name, &age, &cgpa);', '    printf("Name: %s\\n", name);', '    printf("Age: %d\\n", age);', '    printf("CGPA: %.2f\\n", cgpa);', '    return 0;', '}'],
  },
  {
    id: 'fs-percentage',
    level: 'Medium',
    title: 'Marks to percentage',
    task: (
      <p>
        Read the marks you got and the total marks. Print the percentage with 2 decimal places and a % sign, like <code>Percentage: 85.50%</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int got, total;', '    scanf("%d %d", &got, &total);', '', '    // work out the percentage as a float, then print it', '', '    return 0;', '}'],
    tests: [
      { input: '171 200', expect: 'Percentage: 85.50%\n' },
      { input: '45 60', expect: 'Percentage: 75.00%\n' },
      { input: '1 3', expect: 'Percentage: 33.33%\n', hidden: true },
    ],
    hints: ['Make it a float first, or the division drops the decimals: float p = got * 100.0 / total;', 'To print a % sign, write %% in the format: printf("Percentage: %.2f%%\\n", p);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int got, total;', '    scanf("%d %d", &got, &total);', '    float p = got * 100.0 / total;', '    printf("Percentage: %.2f%%\\n", p);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'format specifiers', selfCheck, programs };
