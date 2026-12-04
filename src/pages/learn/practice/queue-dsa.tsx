import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Queue": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'A simple queue. What does this print?',
    code: ['int q[10];', 'int front = 0, rear = -1;', 'rear++;', 'q[rear] = 1;', 'rear++;', 'q[rear] = 2;', 'rear++;', 'q[rear] = 3;', 'front++;', 'rear++;', 'q[rear] = 4;', 'for (int i = front; i <= rear; i++)', '    printf("%d ", q[i]);'],
    check: { type: 'exact', answers: ['2 3 4'] },
    answer: <p><code>2 3 4</code>. 1 joined first, so it left first (front++). 4 joined at the back.</p>,
  },
  {
    kind: 'Write a line',
    q: 'What does FIFO stand for?',
    check: { type: 'exact', answers: ['first in first out', 'first in, first out', 'first-in first-out', 'first-in, first-out'] },
    answer: <p><b>First In, First Out</b>: like a line at a ticket counter.</p>,
  },
  {
    kind: 'Write a line',
    q: <>A circular queue has size 5 and <code>rear = 4</code>. What is the next rear, <code>(rear + 1) % 5</code>?</>,
    check: { type: 'exact', answers: ['0'] },
    answer: <p><b>0</b>. (4 + 1) % 5 = 0, so rear wraps round to the start.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why do we use a circular queue instead of a simple array queue?',
    check: {
      type: 'points',
      points: [{ label: 'In a simple queue the boxes freed at the front are wasted; circular wraps round and reuses them', any: [/reuse|wast|wrap|go(es)? (back|round|around)|front (boxes|spaces|places|slots)|empty (boxes|spaces|slots)|free (boxes|spaces|slots)/i] }],
    },
    answer: <p>In a simple queue, rear only moves right, so boxes freed at the front are <b>wasted</b>: it says full while space is free. A circular queue <b>wraps round</b> with % and reuses them.</p>,
  },
  {
    kind: 'Explain',
    q: 'With a count variable, how do you tell a circular queue is full or empty?',
    check: {
      type: 'points',
      points: [
        { label: 'Full when count == size', any: [/full[\s\S]{0,40}(count\s*==\s*(size|max|n|\d)|size|max)|count\s*==\s*(size|max|n|\d)/i] },
        { label: 'Empty when count == 0', any: [/empty[\s\S]{0,40}(0|zero)|count\s*==\s*0/i] },
      ],
    },
    answer: <p><b>Full</b> when <code>count == SIZE</code>; <b>empty</b> when <code>count == 0</code>. Enqueue does count++, dequeue does count--.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'que-simple',
    level: 'Easy',
    title: 'Ticket line',
    task: (
      <p>
        Read n numbers and put each into a queue (enqueue). Then read k and serve k people: dequeue and print each one. Finally print <code>Left: 2</code> (how many are still waiting).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int q[100];', '    int front = 0, rear = -1;', '    int n, k, x;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '4 7 3 9 5 2', expect: '7\n3\nLeft: 2\n' },
      { input: '3 1 2 3 3', expect: '1\n2\n3\nLeft: 0\n' },
      { input: '2 8 6 0', expect: 'Left: 2\n', hidden: true },
    ],
    hints: ['Enqueue: rear++; q[rear] = x;', 'Dequeue: print q[front]; front++;  Waiting = rear - front + 1.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int q[100];', '    int front = 0, rear = -1;', '    int n, k, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        rear++;', '        q[rear] = x;', '    }', '    scanf("%d", &k);', '    for (int i = 0; i < k; i++) {', '        printf("%d\\n", q[front]);', '        front++;', '    }', '    printf("Left: %d\\n", rear - front + 1);', '    return 0;', '}'],
  },
  {
    id: 'que-circular',
    level: 'Hard',
    title: 'A circular queue of size 3',
    task: (
      <p>
        A circular queue holds at most 3 numbers. Read n commands: <code>1 x</code> enqueues x (print <code>Full</code> if full), <code>2</code> dequeues and prints the value (print <code>Empty</code> if empty). Use <code>% 3</code> to wrap round.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int q[3];', 'int front = 0, rear = -1, count = 0;', '', 'int main() {', '    int n, cmd, x;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '6 1 1 1 2 1 3 1 4 2 2', expect: 'Full\n1\n2\n' },
      { input: '7 1 1 1 2 1 3 2 1 4 2 2', expect: '1\n2\n3\n' },
      { input: '3 2 1 5 2', expect: 'Empty\n5\n', hidden: true },
      { input: '8 1 1 1 2 1 3 2 2 1 4 1 5 1 6', expect: '1\n2\nFull\n', hidden: true },
    ],
    hints: ['Enqueue: if (count == 3) Full; else { rear = (rear + 1) % 3; q[rear] = x; count++; }', 'Dequeue: if (count == 0) Empty; else { print q[front]; front = (front + 1) % 3; count--; }'],
    solution: ['#include <stdio.h>', '', 'int q[3];', 'int front = 0, rear = -1, count = 0;', '', 'int main() {', '    int n, cmd, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &cmd);', '        if (cmd == 1) {', '            scanf("%d", &x);', '            if (count == 3) {', '                printf("Full\\n");', '            } else {', '                rear = (rear + 1) % 3;', '                q[rear] = x;', '                count++;', '            }', '        } else {', '            if (count == 0) {', '                printf("Empty\\n");', '            } else {', '                printf("%d\\n", q[front]);', '                front = (front + 1) % 3;', '                count--;', '            }', '        }', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'queues', selfCheck, programs };
