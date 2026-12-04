import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Increment and decrement": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'When x++ and ++x are used inside an expression, what is the difference?',
    check: {
      type: 'points',
      points: [
        { label: 'x++ uses the old value, then adds 1', any: [/x\+\+[\s\S]{0,60}(old|current|first use|uses? (the )?(value|x) (first|then|before)|then (add|increase|increment)|after)/i, /post[\s\S]{0,60}(old|then|after|later)/i] },
        { label: '++x adds 1 first, then uses the new value', any: [/\+\+x[\s\S]{0,60}(first|before|new|then use|immediately)/i, /pre[\s\S]{0,60}(first|before|new)/i] },
      ],
    },
    answer: <p><code>x++</code> (postfix) <b>uses the old value</b>, then adds 1. <code>++x</code> (prefix) <b>adds 1 first</b>, then uses the new value. On a line by themselves, both just add 1.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int x = 5;', 'int y = x++;', 'printf("%d %d", x, y);'],
    check: { type: 'exact', answers: ['6 5'] },
    answer: <p><code>6 5</code>. y gets the old value 5, then x becomes 6.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int x = 5;', 'int y = ++x;', 'printf("%d %d", x, y);'],
    check: { type: 'exact', answers: ['6 6'] },
    answer: <p><code>6 6</code>. x becomes 6 first, and y gets that new value.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int t = 2;', 'int u = t++ * 3;', 'printf("%d %d", t, u);'],
    check: { type: 'exact', answers: ['3 6'] },
    answer: <p><code>3 6</code>. t++ gives the old value 2 to the multiply (2 × 3 = 6), then t becomes 3.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'Why should you never write a line like this?',
    code: ['x = x++ + ++x;'],
    check: {
      type: 'points',
      points: [
        { label: 'It changes the same variable more than once in one statement', any: [/twice|two times|more than once|multiple times|same variable|again|both/i] },
        { label: 'so the result is undefined (different compilers give different answers)', any: [/undefined|unpredict|not (sure|fixed|defined)|different (compiler|answer|result|output)|depends|random|unknown/i] },
      ],
    },
    answer: <p>It changes x <b>more than once</b> in one statement. The C rules do not say in which order, so the result is <b>undefined</b>: different compilers print different answers.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'id-like-counter',
    level: 'Easy',
    title: 'Like counter',
    task: (
      <p>
        Read the number of likes on a post. Then 3 friends like it and 1 friend removes the like. Use <code>++</code> and <code>--</code> on separate lines, then print <code>Likes: </code> and the count.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int likes;', '    scanf("%d", &likes);', '', '    // 3 likes, 1 unlike', '', '    return 0;', '}'],
    tests: [
      { input: '10', expect: 'Likes: 12\n' },
      { input: '0', expect: 'Likes: 2\n' },
      { input: '99', expect: 'Likes: 101\n', hidden: true },
    ],
    hints: ['likes++; three times, then likes--; once.', 'printf("Likes: %d\\n", likes);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int likes;', '    scanf("%d", &likes);', '    likes++;', '    likes++;', '    likes++;', '    likes--;', '    printf("Likes: %d\\n", likes);', '    return 0;', '}'],
  },
  {
    id: 'id-token-counter',
    level: 'Medium',
    title: 'Token counter',
    task: (
      <p>
        A clinic gives tokens in order. Read the first token number t. Serve three people, printing <code>Serving 5</code>, <code>Serving 6</code>, <code>Serving 7</code> (for t = 5) by using <code>t++</code> inside printf. Then print <code>Next token: 8</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int t;', '    scanf("%d", &t);', '', '    return 0;', '}'],
    tests: [
      { input: '5', expect: 'Serving 5\nServing 6\nServing 7\nNext token: 8\n' },
      { input: '1', expect: 'Serving 1\nServing 2\nServing 3\nNext token: 4\n' },
      { input: '99', expect: 'Serving 99\nServing 100\nServing 101\nNext token: 102\n', hidden: true },
    ],
    hints: ['printf("Serving %d\\n", t++); prints t, then adds 1.', 'Write that line 3 times, then print t once more as the next token.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int t;', '    scanf("%d", &t);', '    printf("Serving %d\\n", t++);', '    printf("Serving %d\\n", t++);', '    printf("Serving %d\\n", t++);', '    printf("Next token: %d\\n", t);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: '++ and --', selfCheck, programs };
