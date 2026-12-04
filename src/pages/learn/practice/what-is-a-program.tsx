import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "What is a program?": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'In your own words: what is a program?',
    check: {
      type: 'points',
      points: [
        { label: 'It is a set (list) of instructions or steps', any: [/instruction|step|command|order/i] },
        { label: 'The instructions are for a computer', any: [/computer|machine|pc|laptop|system|cpu/i] },
      ],
    },
    answer: <p>A program is a set of step-by-step <b>instructions</b> that tells a <b>computer</b> what to do.</p>,
  },
  {
    kind: 'Explain',
    q: 'What is the difference between an algorithm and a program?',
    check: {
      type: 'points',
      points: [
        { label: 'An algorithm is the steps in plain words (English, any language)', any: [/algorithm[\s\S]{0,80}(english|plain|simple|normal|human|own words|any language|tamil|steps)/i, /(english|plain|simple words|human language)[\s\S]{0,60}algorithm/i] },
        { label: 'A program is those steps in a programming language like C', any: [/program[\s\S]{0,80}(programming language|\bc\b|code|computer language|language the computer)/i, /(\bc\b|code|programming language)[\s\S]{0,60}program/i] },
      ],
    },
    answer: (
      <p>
        An <b>algorithm</b> is the solution written as plain steps in English (or any language). A <b>program</b> is the same algorithm written in a <b>programming language</b> such as C, so the computer can run it.
      </p>
    ),
  },
  {
    kind: 'Explain',
    q: 'A computer does billions of steps every second. So why do we say it is "fast, but not smart"?',
    check: {
      type: 'points',
      points: [
        { label: 'It does exactly what you say, nothing more', any: [/exact|only what|just what|what (we|you) (say|tell|write|give)|follows?|obeys?|literally/i] },
        { label: 'It cannot guess or think what you meant', any: [/(can ?not|can't|cannot|doesn't|does not|never|won't|no)\s*(guess|think|understand|know|decide)/i, /no (brain|sense|intelligence|common sense)/i, /not (think|guess)/i] },
      ],
    },
    answer: <p>It does <b>exactly</b> what you tell it, in exactly that order, and it <b>never guesses</b> what you meant. A missing or wrong step gives a wrong result.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'A student wrote these steps to make chai. Every step is correct, but the chai is bad. What is wrong?',
    code: ['1. Pour the tea into a cup', '2. Boil water', '3. Add tea powder and sugar', '4. Add milk and boil'],
    check: {
      type: 'points',
      points: [
        { label: 'The order of the steps is wrong', any: [/order|sequence|wrong place|first|before|after|swap|last|arrange/i] },
        { label: 'Pouring into the cup must be the last step', any: [/(pour|cup)[\s\S]{0,60}(last|end|final|after|4|four)/i, /(last|end|final|finally)[\s\S]{0,40}(pour|cup)/i, /(step\s*1|first step)[\s\S]{0,60}(last|end|wrong|should be)/i] },
      ],
    },
    answer: <p>The <b>order</b> is wrong. Step 1 (pour into the cup) must be the <b>last</b> step. Wrong order means wrong output, even when every single step is correct.</p>,
  },
  {
    kind: 'Write a program',
    q: 'Write the algorithm (plain steps, one per line) to find the bigger of two numbers.',
    check: {
      type: 'points',
      points: [
        { label: 'Read (take) the two numbers', any: [/(read|take|get|input|enter|accept)[\s\S]{0,40}(number|a\b|b\b|two|2|values?)/i] },
        { label: 'Compare them', any: [/compare|check|greater|bigger|larger|more than|>|if\b/i] },
        { label: 'Show (print) the bigger one', any: [/(print|show|display|output|write|tell)/i] },
      ],
    },
    answer: (
      <ol>
        <li>Read the first number a.</li>
        <li>Read the second number b.</li>
        <li>If a is greater than b, the bigger one is a; otherwise it is b.</li>
        <li>Show the bigger number.</li>
      </ol>
    ),
  },
];

const programs: TopicProgram[] = [
  {
    id: 'wip-chai-steps',
    level: 'Easy',
    title: 'Print the chai steps in order',
    task: (
      <p>
        The starter prints one step. Add printf lines so the program prints these 4 steps, one per line, in this order: <code>Boil water</code>, <code>Add tea powder</code>, <code>Add milk</code>, <code>Pour into cup</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    printf("Boil water\\n");', '    // add the next 3 steps here, one printf each', '', '    return 0;', '}'],
    tests: [{ input: '', expect: 'Boil water\nAdd tea powder\nAdd milk\nPour into cup\n' }],
    hints: ['Copy the first printf line three times and change the text.', 'Keep \\n at the end of each text so the next step starts on a new line.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    printf("Boil water\\n");', '    printf("Add tea powder\\n");', '    printf("Add milk\\n");', '    printf("Pour into cup\\n");', '    return 0;', '}'],
  },
  {
    id: 'wip-algorithm-to-code',
    level: 'Easy',
    title: 'From algorithm to program',
    task: (
      <p>
        Algorithm: read two numbers, add them, show the sum. The reading is done for you. Add the line that adds them, and print the sum in this form: <code>Sum = 12</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b, sum;', '    scanf("%d", &a);', '    scanf("%d", &b);', '    // step 3: add them', '', '    // step 4: show the sum', '', '    return 0;', '}'],
    tests: [
      { input: '5 7', expect: 'Sum = 12\n' },
      { input: '10 20', expect: 'Sum = 30\n' },
      { input: '0 0', expect: 'Sum = 0\n', hidden: true },
    ],
    hints: ['Step 3 is one line: sum = a + b;', 'Step 4: printf("Sum = %d\\n", sum);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b, sum;', '    scanf("%d", &a);', '    scanf("%d", &b);', '    sum = a + b;', '    printf("Sum = %d\\n", sum);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'your first instructions', selfCheck, programs };
