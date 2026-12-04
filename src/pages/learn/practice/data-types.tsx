import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

/** "int, float, char" in the same order as the question also counts */
const IN_ORDER = /\bint\b[\s\S]*\b(float|double)\b[\s\S]*\bchar\b/i;

// Practice for the lesson "Data types": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'Pick the best data type for each: a student\'s age, the price of a samosa (₹12.50), and a grade like A.',
    check: {
      type: 'points',
      points: [
        { label: 'age: int', any: [IN_ORDER, /age[\s\S]{0,25}\bint\b/i, /\bint\b[\s\S]{0,25}age/i] },
        { label: 'price: float (or double)', any: [IN_ORDER, /price[\s\S]{0,25}\b(float|double)\b/i, /\b(float|double)\b[\s\S]{0,25}price/i] },
        { label: 'grade: char', any: [IN_ORDER, /grade[\s\S]{0,25}\bchar\b/i, /\bchar\b[\s\S]{0,25}grade/i] },
      ],
    },
    answer: <p>Age: <b>int</b> (a whole number). Price: <b>float</b> or <b>double</b> (it has a decimal point). Grade: <b>char</b> (one character).</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int x = 7.9;', 'printf("%d", x);'],
    check: { type: 'exact', answers: ['7'] },
    answer: <p><code>7</code>. An int box holds only whole numbers, so the <b>.9 is cut off</b> (not rounded).</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ["char c = 'A';", 'printf("%d", c);'],
    check: { type: 'exact', answers: ['65'] },
    answer: <p><code>65</code>. Every character is stored as a number (its ASCII code). %d shows that number; %c would show the letter A.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ["char c = 'a' + 2;", 'printf("%c", c);'],
    check: { type: 'exact', answers: ['c'] },
    answer: <p><code>c</code>. 'a' is 97, so 'a' + 2 is 99, which is the code of the letter <b>c</b>.</p>,
  },
  {
    kind: 'Explain',
    q: 'float and double both store decimals. What is the difference?',
    check: {
      type: 'points',
      points: [
        { label: 'double is more precise (more digits)', any: [/(double|it)[\s\S]{0,60}(more|higher|better|extra|bigger|greater)[\s\S]{0,20}(precis|accura|digit|decimal)/i, /(precis|accura|digit)[\s\S]{0,60}(double|more|15|16)/i] },
        { label: 'double takes more memory (8 bytes vs 4)', any: [/8\s*bytes?|eight bytes?|(more|double|twice|bigger)\s*(memory|space|size|bytes)/i, /4\s*bytes?[\s\S]{0,40}8/i] },
      ],
    },
    answer: <p>A <b>double</b> is more <b>precise</b> (about 15 digits, float about 6–7) and uses more memory: <b>8 bytes</b> instead of 4.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'dt-pick-the-types',
    level: 'Easy',
    title: 'Give each value the right box',
    task: (
      <p>
        The program reads an age, a CGPA and a grade, and prints them. Only the declarations are missing: declare <code>age</code>, <code>cgpa</code> and <code>grade</code> with the right data types.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    // declare age, cgpa and grade here', '', '    scanf("%d %f %c", &age, &cgpa, &grade);', '    printf("Age: %d\\n", age);', '    printf("CGPA: %.1f\\n", cgpa);', '    printf("Grade: %c\\n", grade);', '    return 0;', '}'],
    tests: [
      { input: '19 8.5 A', expect: 'Age: 19\nCGPA: 8.5\nGrade: A\n' },
      { input: '18 9.2 O', expect: 'Age: 18\nCGPA: 9.2\nGrade: O\n' },
    ],
    hints: ['%d needs an int, %f needs a float, %c needs a char.', 'Three lines: int age;  float cgpa;  char grade;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int age;', '    float cgpa;', '    char grade;', '    scanf("%d %f %c", &age, &cgpa, &grade);', '    printf("Age: %d\\n", age);', '    printf("CGPA: %.1f\\n", cgpa);', '    printf("Grade: %c\\n", grade);', '    return 0;', '}'],
  },
  {
    id: 'dt-ascii-code',
    level: 'Easy',
    title: 'Letter to number',
    task: (
      <p>
        Read one character. Print its ASCII code, then the next character, like this for <code>A</code>: <code>Code: 65</code> and <code>Next: B</code> on two lines.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char ch;', '    scanf(" %c", &ch);', '', '    // print the code, then the next character', '', '    return 0;', '}'],
    tests: [
      { input: 'A', expect: 'Code: 65\nNext: B\n' },
      { input: 'a', expect: 'Code: 97\nNext: b\n' },
      { input: '5', expect: 'Code: 53\nNext: 6\n', hidden: true },
    ],
    hints: ['The same char prints as a number with %d and as a letter with %c.', 'The next character is ch + 1, printed with %c.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char ch;', '    scanf(" %c", &ch);', '    printf("Code: %d\\n", ch);', '    printf("Next: %c\\n", ch + 1);', '    return 0;', '}'],
  },
  {
    id: 'dt-whole-part',
    level: 'Medium',
    title: 'Keep only the rupees',
    task: (
      <p>
        Read a price with paise, like <code>49.75</code>. Store it in an <code>int</code> variable to drop the paise, and print <code>Rupees: 49</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    float price;', '    scanf("%f", &price);', '', '    // put price into an int variable and print it', '', '    return 0;', '}'],
    tests: [
      { input: '49.75', expect: 'Rupees: 49\n' },
      { input: '120.5', expect: 'Rupees: 120\n' },
      { input: '7.99', expect: 'Rupees: 7\n', hidden: true },
    ],
    hints: ['int rupees = price;  copies only the whole part.', 'printf("Rupees: %d\\n", rupees);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    float price;', '    scanf("%f", &price);', '    int rupees = price;', '    printf("Rupees: %d\\n", rupees);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'data types', selfCheck, programs };
