import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

/** Puts the student's lines inside main(), unless they wrote the whole program. */
const inMain = (code: string) => (/\bmain\s*\(/.test(code) ? code : ['#include <stdio.h>', 'int main() {', code, '    return 0;', '}'].join('\n'));

// Practice for the lesson "Printing with printf": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['printf("Good");', 'printf("Morning");'],
    check: { type: 'exact', answers: ['GoodMorning'] },
    answer: <p><code>GoodMorning</code>. printf prints exactly what you write. There is no space and no \n, so the cursor stays right after "Good".</p>,
  },
  {
    kind: 'Explain',
    q: 'What do \\n and \\t do inside printf?',
    check: {
      type: 'points',
      points: [
        { label: '\\n moves to a new line', any: [/\\n[\s\S]{0,40}(new ?line|next line|line break|enter)/i, /(new ?line|next line)[\s\S]{0,30}\\n/i] },
        { label: '\\t adds a tab space', any: [/\\t[\s\S]{0,40}(tab|space|gap)/i, /tab[\s\S]{0,30}\\t/i] },
      ],
    },
    answer: <p><code>\n</code> moves the cursor to a <b>new line</b>. <code>\t</code> moves it to the next <b>tab</b> stop (a wide space, used to line up columns).</p>,
  },
  {
    kind: 'Trace',
    q: 'printf("[%5d]", 42); prints 42 in a box 5 characters wide. How many spaces come before 42?',
    check: { type: 'exact', answers: ['3', 'three', '3 spaces'] },
    answer: <p><b>3</b>: the output is <code>[   42]</code>. 42 takes 2 places, so 3 spaces fill the width of 5 (numbers go to the right).</p>,
  },
  {
    kind: 'Write a line',
    q: 'Write one printf that prints exactly:  He said "Hi"',
    check: { type: 'code', wrap: inMain, tests: [{ input: '', expect: 'He said "Hi"' }] },
    answer: <p>A double quote inside the text needs a backslash before it: <code>\"</code>.</p>,
    answerCode: ['printf("He said \\"Hi\\"\\n");'],
  },
  {
    kind: 'Write a line',
    q: 'Write one printf that prints the price 49.5 as  Rs 49.50  (2 decimal places). Use the value directly or a float.',
    check: { type: 'code', wrap: inMain, tests: [{ input: '', expect: 'Rs 49.50' }] },
    answer: <p><code>%.2f</code> shows exactly 2 digits after the point.</p>,
    answerCode: ['printf("Rs %.2f\\n", 49.5);'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'pf-escapes',
    level: 'Easy',
    title: 'Escape sequences',
    task: (
      <>
        <p>
          Print these 2 lines exactly. Between the label and the value there is one <b>tab</b> (\t).
        </p>
        <pre>{'Path:\tC:\\Users\nSays:\t"Hello"'}</pre>
      </>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    // \\t for a tab, \\\\ for one backslash, \\" for a quote', '', '    return 0;', '}'],
    tests: [{ input: '', expect: 'Path:\tC:\\Users\nSays:\t"Hello"\n' }],
    hints: ['To print one \\ you write \\\\ inside the quotes.', 'printf("Says:\\t\\"Hello\\"\\n");'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    printf("Path:\\tC:\\\\Users\\n");', '    printf("Says:\\t\\"Hello\\"\\n");', '    return 0;', '}'],
  },
  {
    id: 'pf-total-price',
    level: 'Easy',
    title: 'Total price',
    task: (
      <p>
        Read the price of one item (it can have paise) and how many you buy. Print <code>Total: Rs 37.50</code> with 2 decimal places.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    float price;', '    int qty;', '    scanf("%f %d", &price, &qty);', '', '    // print the total', '', '    return 0;', '}'],
    tests: [
      { input: '12.5 3', expect: 'Total: Rs 37.50\n' },
      { input: '10 4', expect: 'Total: Rs 40.00\n' },
      { input: '0.25 8', expect: 'Total: Rs 2.00\n', hidden: true },
    ],
    hints: ['The total is price * qty.', 'printf("Total: Rs %.2f\\n", price * qty);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    float price;', '    int qty;', '    scanf("%f %d", &price, &qty);', '    printf("Total: Rs %.2f\\n", price * qty);', '    return 0;', '}'],
  },
  {
    id: 'pf-canteen-bill',
    level: 'Hard',
    title: 'Neat canteen bill',
    task: (
      <>
        <p>
          Tea costs ₹10 and a samosa ₹15. Read how many teas and samosas. Print a bill whose columns line up, using widths: the item name with <code>%-8s</code>, the quantity with <code>%3d</code> and the cost with <code>%6d</code>. The Total line uses <code>%-11s%6d</code>.
        </p>
        <p className="text-sm muted">For 2 teas and 3 samosas:</p>
        <pre>{'Tea       2    20\nSamosa    3    45\nTotal          65'}</pre>
      </>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int tea, samosa;', '    scanf("%d %d", &tea, &samosa);', '', '    // 3 printf lines with widths', '', '    return 0;', '}'],
    tests: [
      { input: '2 3', expect: 'Tea       2    20\nSamosa    3    45\nTotal          65\n' },
      { input: '10 1', expect: 'Tea      10   100\nSamosa    1    15\nTotal         115\n' },
      { input: '0 0', expect: 'Tea       0     0\nSamosa    0     0\nTotal           0\n', hidden: true },
    ],
    hints: ['%-8s prints the text and fills spaces on the right up to 8 characters.', 'printf("%-8s%3d%6d\\n", "Tea", tea, tea * 10);', 'Total: printf("%-11s%6d\\n", "Total", tea * 10 + samosa * 15);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int tea, samosa;', '    scanf("%d %d", &tea, &samosa);', '    printf("%-8s%3d%6d\\n", "Tea", tea, tea * 10);', '    printf("%-8s%3d%6d\\n", "Samosa", samosa, samosa * 15);', '    printf("%-11s%6d\\n", "Total", tea * 10 + samosa * 15);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'printf', selfCheck, programs };
