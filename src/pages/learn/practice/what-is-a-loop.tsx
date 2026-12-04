import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "What is a loop?": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'Why do we use a loop instead of writing printf 100 times?',
    check: {
      type: 'points',
      points: [
        { label: 'A loop repeats the same code many times', any: [/repeat|again|many times|multiple times|again and again|100 times|n times/i] },
        { label: 'so the program is short, and works for any count (even one the user types)', any: [/short|less code|fewer lines|small|easy|any (number|count|n)|user|change|save time|time/i] },
      ],
    },
    answer: <p>A loop <b>repeats</b> the same lines for us. The program stays <b>short</b>, and it works for any count, even a number the user types while it runs.</p>,
  },
  {
    kind: 'Explain',
    q: 'Every loop has a start, a condition, a body and an update. What does the condition do, and what does the update do?',
    check: {
      type: 'points',
      points: [
        { label: 'The condition is checked to decide if another round runs', any: [/condition[\s\S]{0,60}(check|decide|continue|stop|true|false|whether|another|again|run)/i] },
        { label: 'The update changes the counter (like i++) so the loop can end', any: [/update[\s\S]{0,60}(change|increase|decrease|add|i\+\+|counter|next|move|step)/i] },
      ],
    },
    answer: <p>The <b>condition</b> is checked before each round: true means run again, false means stop. The <b>update</b> changes the counter (like i++), so one day the condition becomes false.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int i = 1;', 'while (i <= 3) {', '    printf("%d ", i);', '    i++;', '}'],
    check: { type: 'exact', answers: ['1 2 3'] },
    answer: <p><code>1 2 3</code>. i is 1, 2, 3; when i becomes 4, 4 &lt;= 3 is false and the loop stops.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This loop never stops. Why?',
    code: ['int i = 1;', 'while (i <= 5) {', '    printf("%d", i);', '}'],
    check: {
      type: 'points',
      points: [{ label: 'i never changes: the update i++ is missing', any: [/i\s*\+\+|\+\+\s*i|i\s*\+=\s*1|i\s*=\s*i\s*\+\s*1|update|increment|never (changes|increases)|not (changing|increas|updat)|missing/i] }],
    },
    answer: <p>The <b>update is missing</b>: i stays 1, so i &lt;= 5 is true forever (an infinite loop). Add <code>i++;</code> inside the loop.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int i = 0;', 'while (i < 5) {', '    i += 2;', '}', 'printf("%d", i);'],
    check: { type: 'exact', answers: ['6'] },
    answer: <p><code>6</code>. i goes 0 → 2 → 4 → 6. 6 &lt; 5 is false, so the loop stops with i = 6.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'wl-hello-n',
    level: 'Easy',
    title: 'Say hello n times',
    task: (
      <p>
        Read a number n. Print <code>Hello</code> n times, each on its own line.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, i = 1;', '    scanf("%d", &n);', '', '    // while (...) { ... }', '', '    return 0;', '}'],
    tests: [
      { input: '3', expect: 'Hello\nHello\nHello\n' },
      { input: '1', expect: 'Hello\n' },
      { input: '0', expect: '', hidden: true },
    ],
    hints: ['Repeat while i <= n.', 'Inside: printf("Hello\\n"); and i++;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, i = 1;', '    scanf("%d", &n);', '    while (i <= n) {', '        printf("Hello\\n");', '        i++;', '    }', '    return 0;', '}'],
  },
  {
    id: 'wl-countdown',
    level: 'Easy',
    title: 'Countdown',
    task: (
      <p>
        Read n. Print the numbers from n down to 1 on one line with a space after each, then <code>Go!</code> on the next line. For 3: <code>3 2 1 </code> then <code>Go!</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3', expect: '3 2 1 \nGo!\n' },
      { input: '5', expect: '5 4 3 2 1 \nGo!\n' },
      { input: '1', expect: '1 \nGo!\n', hidden: true },
    ],
    hints: ['while (n > 0) { printf("%d ", n); n--; }', 'After the loop: printf("\\nGo!\\n");'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    while (n > 0) {', '        printf("%d ", n);', '        n--;', '    }', '    printf("\\nGo!\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'loops', selfCheck, programs };
