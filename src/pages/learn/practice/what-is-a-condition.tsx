import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

/** The student writes only a condition (with or without "if ( )"); we print 1 when it is true. */
const condOn = (decl: string) => (text: string) => {
  const c = text.trim().replace(/^if\s*/, '').replace(/[{;]\s*$/, '').trim();
  return ['#include <stdio.h>', 'int main() {', `    ${decl}`, '    scanf("%d", &' + decl.replace(/^\w+\s+/, '').replace(';', '') + ');', `    if (${c}) printf("1");`, '    else printf("0");', '    return 0;', '}'].join('\n');
};

// Practice for the lesson "What is a condition?": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'In your own words: what is a condition in a program?',
    check: {
      type: 'points',
      points: [
        { label: 'A question (check) whose answer is true or false', any: [/true|false|yes or no|yes\/no|1 or 0|0 or 1/i] },
        { label: 'The answer decides which path (code) runs', any: [/decid|choose|choice|path|which (code|part|line|statement|block)|run|execut|branch|what to do/i] },
      ],
    },
    answer: <p>A condition is a <b>question with a true or false answer</b>, like "is marks &gt;= 35?". The answer <b>decides which path</b> of the program runs.</p>,
  },
  {
    kind: 'Write a line',
    q: 'Is it a condition (true/false question)? Answer yes or no for each, in order:   marks >= 35     printf("Hi")     age == 18',
    check: { type: 'exact', answers: ['yes no yes'] },
    answer: <p><b>yes, no, yes</b>. marks &gt;= 35 and age == 18 give true or false. printf("Hi") is an instruction, not a question.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this ATM program print?',
    code: ['int balance = 500, amount = 800;', 'if (amount <= balance)', '    printf("Take cash");', 'else', '    printf("Low balance");'],
    check: { type: 'exact', answers: ['Low balance'] },
    answer: <p><code>Low balance</code>. 800 &lt;= 500 is false, so the else path runs.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int rain = 1;', 'if (rain)', '    printf("Umbrella");', 'else', '    printf("Sunglasses");'],
    check: { type: 'exact', answers: ['Umbrella'] },
    answer: <p><code>Umbrella</code>. In C any non-zero value counts as true, and rain is 1.</p>,
  },
  {
    kind: 'Write a line',
    q: 'temp is an int. Write only the condition that is true when temp is more than 35.',
    check: { type: 'code', wrap: condOn('int temp;'), tests: [{ input: '36', expect: '1' }, { input: '35', expect: '0' }, { input: '10', expect: '0' }] },
    answer: <p>"More than" is &gt; (35 itself is not more than 35):</p>,
    answerCode: ['temp > 35'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'wc-atm',
    level: 'Easy',
    title: 'ATM decision',
    task: (
      <p>
        Read the account balance and the amount the user wants. If the amount is not more than the balance, print <code>Collect your cash</code>. Otherwise print <code>Not enough balance</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int balance, amount;', '    scanf("%d %d", &balance, &amount);', '', '    // if ... else ...', '', '    return 0;', '}'],
    tests: [
      { input: '5000 2000', expect: 'Collect your cash\n' },
      { input: '500 800', expect: 'Not enough balance\n' },
      { input: '1000 1000', expect: 'Collect your cash\n', hidden: true },
    ],
    hints: ['"Not more than" means <=.', 'if (amount <= balance) { ... } else { ... }'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int balance, amount;', '    scanf("%d %d", &balance, &amount);', '    if (amount <= balance) {', '        printf("Collect your cash\\n");', '    } else {', '        printf("Not enough balance\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'wc-fever',
    level: 'Easy',
    title: 'Fever check',
    task: (
      <p>
        Read a body temperature in °F (it can have decimals). If it is above 99.5 print <code>Fever</code>, otherwise print <code>Normal</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    float t;', '    scanf("%f", &t);', '', '    return 0;', '}'],
    tests: [
      { input: '101.2', expect: 'Fever\n' },
      { input: '98.4', expect: 'Normal\n' },
      { input: '99.5', expect: 'Normal\n', hidden: true },
    ],
    hints: ['"Above 99.5" is t > 99.5, so 99.5 itself is Normal.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    float t;', '    scanf("%f", &t);', '    if (t > 99.5) {', '        printf("Fever\\n");', '    } else {', '        printf("Normal\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'conditions', selfCheck, programs };
