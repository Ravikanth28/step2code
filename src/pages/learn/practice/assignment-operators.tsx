import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Assignment operators": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int s = 10;', 's += 5;', 's *= 2;', 'printf("%d", s);'],
    check: { type: 'exact', answers: ['30'] },
    answer: <p><code>30</code>. s += 5 makes it 15, then s *= 2 makes it 30.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int x = 17;', 'x %= 5;', 'printf("%d", x);'],
    check: { type: 'exact', answers: ['2'] },
    answer: <p><code>2</code>. x %= 5 means x = x % 5, and 17 % 5 is 2.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['float f = 7;', 'int i = 7.8;', 'printf("%.1f %d", f, i);'],
    check: { type: 'exact', answers: ['7.0 7'] },
    answer: <p><code>7.0 7</code>. The box decides the type: 7 in a float becomes 7.0, and 7.8 in an int loses the .8.</p>,
  },
  {
    kind: 'Explain',
    q: 'What happens in  a = b = 5;  ? Which variable gets its value first?',
    check: {
      type: 'points',
      points: [
        { label: 'b gets 5 first (right to left)', any: [/b[\s\S]{0,30}(first|5 first)|first[\s\S]{0,30}\bb\b|right to left|right.?side first/i] },
        { label: 'then a gets the same value, so both are 5', any: [/both[\s\S]{0,20}5|a[\s\S]{0,40}(then|also|too|same|gets|becomes|=)[\s\S]{0,20}5|then[\s\S]{0,30}\ba\b/i] },
      ],
    },
    answer: <p>Assignment works <b>right to left</b>: <b>b gets 5 first</b>, then the value of b is stored in a. So <b>both are 5</b>.</p>,
  },
  {
    kind: 'Write a line',
    q: 'int score = 100; is already there. Write one line, using a compound operator, that adds 50 to score.',
    check: {
      type: 'code',
      wrap: (line) => ['#include <stdio.h>', 'int main() {', '    int score = 100;', `    ${line.trim()}`, '    printf("%d", score);', '    return 0;', '}'].join('\n'),
      tests: [{ input: '', expect: '150' }],
    },
    answer: <p>+= adds to what is already in the box (same as score = score + 50):</p>,
    answerCode: ['score += 50;'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'as-game-score',
    level: 'Easy',
    title: 'Game score',
    task: (
      <p>
        Read the starting score. Then, with compound operators on the same variable: add a bonus of 10, double it, and take away a penalty of 5. Print <code>Score: </code> and the result.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int s;', '    scanf("%d", &s);', '', '    // += 10, then *= 2, then -= 5', '', '    return 0;', '}'],
    tests: [
      { input: '0', expect: 'Score: 15\n' },
      { input: '5', expect: 'Score: 25\n' },
      { input: '100', expect: 'Score: 215\n', hidden: true },
    ],
    hints: ['s += 10;  then  s *= 2;  then  s -= 5;', 'printf("Score: %d\\n", s);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int s;', '    scanf("%d", &s);', '    s += 10;', '    s *= 2;', '    s -= 5;', '    printf("Score: %d\\n", s);', '    return 0;', '}'],
  },
  {
    id: 'as-seconds-hms',
    level: 'Medium',
    title: 'Seconds to h m s',
    task: (
      <p>
        Read a number of seconds. Print it as hours, minutes and seconds, like <code>1h 2m 5s</code> for 3725. Use <code>%=</code> to keep only what is left after taking out the hours, then the minutes.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int s, h, m;', '    scanf("%d", &s);', '', '    return 0;', '}'],
    tests: [
      { input: '3725', expect: '1h 2m 5s\n' },
      { input: '59', expect: '0h 0m 59s\n' },
      { input: '7200', expect: '2h 0m 0s\n', hidden: true },
    ],
    hints: ['One hour is 3600 seconds: h = s / 3600;  then  s %= 3600;', 'Then m = s / 60;  and  s %= 60;', 'printf("%dh %dm %ds\\n", h, m, s);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int s, h, m;', '    scanf("%d", &s);', '    h = s / 3600;', '    s %= 3600;', '    m = s / 60;', '    s %= 60;', '    printf("%dh %dm %ds\\n", h, m, s);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'assignment operators', selfCheck, programs };
