import type { Short } from '../types';

const Q = ['5', '8', '2', '', ''];

const short: Short = {
  slug: 'queue',
  title: 'Queue',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Enqueue 5, 8, 2. {Dequeue} once. Out comes?',
      options: ['5', '2', '8'],
      answer: 0,
      say: 'Enqueue 5, 8 and 2. Dequeue once. Who comes out?',
      cap: [[4.6, 'First in, first out']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The {ticket counter} line',
      pic: 'ticket',
      cards: [
        ['Join at the back', 'enqueue at rear'],
        ['Served at the window', 'dequeue at front'],
        ['Earliest is served', 'FIFO'],
      ],
      say: 'Railway ticket counter. New people join at the back, and the window serves the front.',
      cap: [[6.5, 'Two ends: front and rear']],
    },
    {
      kind: 'watch',
      d: 12,
      head: '{enqueue}: join at the rear',
      code: ['int q[5], front = 0, rear = -1;', 'rear++; q[rear] = 5;', 'rear++; q[rear] = 8;', 'rear++; q[rear] = 2;', 'printf("front %d rear %d", front, rear);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'q', v: ['', '', '', '', ''], ptr: { front: 0 } }], vars: [{ n: 'rear', t: 'int', v: '-1' }] },
        { at: 4.2, ln: 2, vars: null, arr: [{ name: 'q', v: ['5', '', '', '', ''], ptr: { front: 0, rear: 0 }, hl: [0] }] },
        { at: 7.8, ln: 3, arr: [{ name: 'q', v: ['5', '8', '', '', ''], ptr: { front: 0, rear: 1 }, hl: [1] }] },
        { at: 8.4, ln: 4, arr: [{ name: 'q', v: Q, ptr: { front: 0, rear: 2 }, hl: [2] }] },
        { at: 9.6, ln: 5, out: 'front 0 rear 2' },
      ],
      say: 'front starts at 0, rear at minus 1. Each enqueue moves rear forward and stores the value there: 5, 8, 2.',
      cap: [[10.4, 'New ones join at rear']],
    },
    {
      kind: 'watch',
      d: 11,
      head: '{dequeue}: serve the front',
      code: ['int q[5] = {5, 8, 2};', 'int front = 0, rear = 2;', 'int x = q[front];', 'front++;', 'printf("out %d, next %d", x, q[front]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'q', v: Q }] },
        { at: 1.0, ln: 2, arr: [{ name: 'q', v: Q, ptr: { front: 0, rear: 2 } }] },
        { at: 1.8, ln: 3, arr: [{ name: 'q', v: Q, ptr: { front: 0, rear: 2 }, hl: [0] }], vars: [{ n: 'x', t: 'int', v: '5', s: 'hot' }] },
        { at: 4.4, ln: 4, arr: [{ name: 'q', v: Q, ptr: { front: 1, rear: 2 }, hl: [1] }] },
        { at: 6.4, ln: 5, out: 'out 5, next 8' },
      ],
      say: 'Dequeue takes q of front, the oldest value, 5. Then front moves forward, so 8 is next in line.',
      cap: [[8.4, 'Oldest leaves first']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'The {wasted} boxes problem',
      code: ['int q[5] = {5, 8, 2, 7, 4};', 'int front = 2, rear = 4;', 'if (rear == 4)', '  printf("Full!");'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'q', v: ['5', '8', '2', '7', '4'] }] },
        { at: 0.9, ln: 2, arr: [{ name: 'q', v: ['5', '8', '2', '7', '4'], ptr: { front: 2, rear: 4 } }] },
        { at: 2.6, ln: 3, arr: [{ name: 'q', v: ['5', '8', '2', '7', '4'], ptr: { front: 2, rear: 4 }, hl: [4] }] },
        { at: 4.2, ln: 4, out: 'Full!' },
        { at: 5.2, arr: [{ name: 'q', v: ['5', '8', '2', '7', '4'], ptr: { front: 2, rear: 4 }, bad: [0, 1] }] },
      ],
      say: 'Front has moved right. Rear hits the last box and says full, yet boxes 0 and 1 are free.',
      cap: [[7.2, 'Fix: circular queue']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`q[++rear] = x`', 'join at the rear'],
        ['`q[front++]`', 'serve the front'],
        ['FIFO', 'first in, first out'],
        ['`front > rear`', 'queue is empty'],
      ],
      say: 'Join at rear, leave at front: first in, first out.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int dequeue() {', '  if (front > rear) return -1;', '  int x = q[rear];', '  front++;', '  return x;', '}'],
      bad: 3,
      options: ['  int x = q[front];', '  int x = q[rear - 1];'],
      answer: 0,
      why: 'A queue serves the oldest item, which waits at front. Taking q[rear] serves the newest one, like a stack.',
      say: 'Bug hunt! This queue serves the newest person first. Find the wrong line.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int q[5];
int front = 0, rear = -1;

void enqueue(int x) {
    if (rear == 4) {
        printf("Queue full, %d not added\\n", x);
        return;
    }
    rear++;
    q[rear] = x;
}

int dequeue() {
    if (front > rear) {
        printf("Queue empty\\n");
        return -1;
    }
    int x = q[front];
    front++;
    return x;
}

int main() {
    enqueue(5);
    enqueue(8);
    enqueue(2);
    printf("served %d\\n", dequeue());
    printf("served %d\\n", dequeue());
    enqueue(7);
    enqueue(4);
    enqueue(9);
    printf("front %d, rear %d\\n", front, rear);
    return 0;
}`,
  },
  more: [
    {
      code: ['int q[5], front = 0, rear = -1;', 'void enqueue(int x) {', '  if (rear == 4) return;', '  q[rear++] = x;', '}'],
      bad: 4,
      options: ['  q[++rear] = x;', '  q[rear--] = x;'],
      answer: 0,
      why: 'rear starts at -1. ++rear moves to box 0 first, then stores x. rear++ would write q[-1].',
    },
    {
      code: ['int dequeue() {', '  if (front == rear) return -1;', '  return q[front++];', '}'],
      bad: 2,
      options: ['  if (front > rear) return -1;', '  if (front < rear) return -1;'],
      answer: 0,
      why: 'When front == rear, one item is still waiting. The queue is empty only when front has passed rear.',
    },
  ],
};
export default short;
