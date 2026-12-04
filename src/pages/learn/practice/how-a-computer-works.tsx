import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "How a computer runs your code": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'Name the 4 parts that run every program.',
    check: {
      type: 'points',
      points: [
        { label: 'Input', any: [/input|keyboard|mouse/i] },
        { label: 'CPU (processor)', any: [/cpu|processor|alu|control unit|brain/i] },
        { label: 'Memory (RAM)', any: [/ram|memory/i] },
        { label: 'Output', any: [/output|screen|monitor|display|printer/i] },
      ],
    },
    answer: <p><b>Input</b> (keyboard), <b>CPU</b> (the processor), <b>Memory</b> (RAM) and <b>Output</b> (screen).</p>,
  },
  {
    kind: 'Explain',
    q: 'When the line sum = a + b; runs: which part of the CPU does the adding, and where are a, b and sum kept?',
    check: {
      type: 'points',
      points: [
        { label: 'The ALU does the adding', any: [/\balu\b|arithmetic logic unit|arithmetic unit/i] },
        { label: 'a, b and sum are kept in RAM (memory)', any: [/\bram\b|memory/i] },
      ],
    },
    answer: <p>The <b>ALU</b> (Arithmetic Logic Unit) does the adding. The variables a, b and sum live in <b>RAM</b> (memory) while the program runs.</p>,
  },
  {
    kind: 'Explain',
    q: 'What does the compiler do?',
    check: {
      type: 'points',
      points: [
        { label: 'It translates (converts) your C code', any: [/translat|convert|change|turn|compil|transform/i] },
        { label: 'into machine code (0s and 1s) the CPU understands', any: [/machine|0s? and 1s?|binary|zeros? and ones?|0 and 1|0\/1|exe|executable|object code|low.level/i] },
      ],
    },
    answer: <p>It <b>translates</b> your C code into <b>machine code</b> (0s and 1s) that the CPU can run. If it finds a mistake, it stops and shows an error instead.</p>,
  },
  {
    kind: 'Trace',
    q: 'Write the number 6 in binary using 4 bits. (The bits are worth 8, 4, 2, 1.)',
    check: { type: 'exact', answers: ['0110', '110'] },
    answer: (
      <p>
        <code>0110</code>: 6 = 4 + 2, so the 4-bit and the 2-bit are on (1), the 8-bit and the 1-bit are off (0).
      </p>
    ),
  },
  {
    kind: 'Explain',
    q: 'You close a program and its variables are gone. But a file you saved is still there next day. Why?',
    check: {
      type: 'points',
      points: [
        { label: 'Variables are in RAM, which is temporary (cleared)', any: [/(ram|memory)[\s\S]{0,80}(temporar|clear|erase|lost|gone|volatile|wiped|deleted|short)/i, /(temporar|volatile)[\s\S]{0,40}(ram|memory)/i] },
        { label: 'Files are on the SSD / hard disk, which is permanent', any: [/(ssd|hard ?disk|hdd|storage|disk|rom)[\s\S]{0,80}(permanent|stays|kept|saved|forever|non.?volatile|long)/i, /(permanent|non.?volatile)[\s\S]{0,40}(ssd|hard ?disk|hdd|storage|disk)/i] },
      ],
    },
    answer: <p>Variables live in <b>RAM</b>, which is fast but <b>temporary</b>: it is cleared when the program ends. Saved files are on the <b>SSD or hard disk</b>, which is <b>permanent</b> storage.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'hcw-input-process-output',
    level: 'Easy',
    title: 'Input, process, output',
    task: (
      <p>
        Read two whole numbers (input), multiply them (process) and print <code>Product = </code> followed by the answer (output).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b, product;', '    scanf("%d %d", &a, &b);   // input', '', '    // process: multiply', '', '    // output: print the product', '', '    return 0;', '}'],
    tests: [
      { input: '3 4', expect: 'Product = 12\n' },
      { input: '7 6', expect: 'Product = 42\n' },
      { input: '5 0', expect: 'Product = 0\n', hidden: true },
    ],
    hints: ['In C the multiply sign is *: product = a * b;', 'printf("Product = %d\\n", product);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b, product;', '    scanf("%d %d", &a, &b);', '    product = a * b;', '    printf("Product = %d\\n", product);', '    return 0;', '}'],
  },
  {
    id: 'hcw-double-and-square',
    level: 'Easy',
    title: 'Double and square',
    task: (
      <p>
        Read a number <code>n</code>. Print two lines: <code>Double = </code> (n + n) and <code>Square = </code> (n × n).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    // print the double, then the square', '', '    return 0;', '}'],
    tests: [
      { input: '5', expect: 'Double = 10\nSquare = 25\n' },
      { input: '3', expect: 'Double = 6\nSquare = 9\n' },
      { input: '-4', expect: 'Double = -8\nSquare = 16\n', hidden: true },
    ],
    hints: ['You can do the maths inside printf: printf("Double = %d\\n", n + n);', 'Square is n * n.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    printf("Double = %d\\n", n + n);', '    printf("Square = %d\\n", n * n);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'input, process, output', selfCheck, programs };
