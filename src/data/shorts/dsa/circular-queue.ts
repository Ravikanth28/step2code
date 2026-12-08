import type { Short } from '../types';

const E = ['', '', '', ''];
const rear = (v: string, s?: 'hot') => [{ n: 'rear', t: 'int', v, ...(s ? { s } : {}) }];
const count = (v: string) => ({ n: 'count', t: 'int', v });

const short: Short = {
  slug: 'circular-queue',
  title: 'Circular queue',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Size {4} queue, rear = 3. Next rear?',
      code: ['rear = (rear + 1) % 4;'],
      options: ['4', '0', '3'],
      answer: 1,
      say: 'Four boxes, rear is 3. Where does rear go next?',
      cap: [[4.6, 'Back to box 0']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Like a {railway clock}',
      pic: 'clock',
      pic2: 'rotate',
      cards: [
        ['After 23 comes 0', '(23 + 1) % 24'],
        ['Hours are reused', 'boxes are reused'],
        ['% wraps around', 'rear and front'],
      ],
      say: 'Railway time goes 22, 23, then 0 again. A circular queue wraps the same way.',
      cap: [[6.4, 'No box is wasted']],
    },
    {
      kind: 'watch',
      d: 10,
      head: '`% 4` wraps to box {0}',
      code: ['int rear = 1;', 'rear = (rear + 1) % 4;', 'rear = (rear + 1) % 4;', 'rear = (rear + 1) % 4;', 'printf("rear = %d", rear);'],
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 'q', v: E, ptr: { rear: 1 } }], vars: rear('1') },
        { at: 0.6, ln: 2, arr: [{ name: 'q', v: E, ptr: { rear: 2 } }], vars: rear('2') },
        { at: 1.6, ln: 3, arr: [{ name: 'q', v: E, ptr: { rear: 3 } }], vars: rear('3') },
        { at: 3.0, ln: 4 },
        { at: 4.6, arr: [{ name: 'q', v: E, ptr: { rear: 0 }, hl: [0] }], vars: rear('0', 'hot') },
        { at: 7.0, ln: 5, out: 'rear = 0' },
      ],
      say: 'rear goes 2, then 3. Next, 4 percent 4 is 0, so rear wraps back to box 0.',
      cap: [[8.2, 'After the last box: box 0']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Freed boxes get {reused}',
      code: [
        'int q[4] = {10, 20, 30};',
        'int front = 2, rear = 2, count = 1;',
        'rear = (rear + 1) % 4; q[rear] = 40;',
        'count++;',
        'rear = (rear + 1) % 4; q[rear] = 50;',
        'count++;',
        'printf("rear %d: %d", rear, q[rear]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'q', v: ['10', '20', '30', ''] }] },
        { at: 1.2, ln: 2, arr: [{ name: 'q', v: ['10', '20', '30', ''], ptr: { front: 2, rear: 2 } }], vars: [count('1')] },
        { at: 5.9, ln: 3, arr: [{ name: 'q', v: ['10', '20', '30', '40'], ptr: { front: 2, rear: 3 }, hl: [3] }] },
        { at: 7.0, ln: 4, vars: [count('2')] },
        { at: 8.6, ln: 5, arr: [{ name: 'q', v: ['50', '20', '30', '40'], ptr: { rear: 0, front: 2 }, ok: [0] }] },
        { at: 10.6, ln: 6, vars: [count('3')] },
        { at: 11.6, ln: 7, out: 'rear 0: 50' },
      ],
      say: '10 and 20 were served, so boxes 0 and 1 are free. 40 goes into box 3. For 50, rear wraps to box 0 and reuses it.',
      cap: [[12.4, 'No box wasted']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'front {wraps} too',
      code: ['int q[4] = {50, 20, 30, 40};', 'int front = 3, count = 2;', 'int x = q[front];', 'front = (front + 1) % 4;', 'count--;', 'printf("out %d, front %d", x, front);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'q', v: ['50', '20', '30', '40'], ptr: { rear: 0, front: 3 } }] },
        { at: 1.0, ln: 2, vars: [count('2')] },
        { at: 2.6, ln: 3, arr: [{ name: 'q', v: ['50', '20', '30', '40'], ptr: { rear: 0, front: 3 }, hl: [3] }], vars: [count('2'), { n: 'x', t: 'int', v: '40', s: 'hot' }] },
        { at: 3.8, ln: 4, arr: [{ name: 'q', v: ['50', '20', '30', '40'], ptr: { rear: 0, front: 0 }, hl: [0] }] },
        { at: 4.8, ln: 5, vars: [count('1'), { n: 'x', t: 'int', v: '40' }] },
        { at: 5.6, ln: 6, out: 'out 40, front 0' },
      ],
      say: 'Dequeue works the same way. After serving box 3, front wraps to box 0.',
      cap: [[7, 'count tells full from empty']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`(rear + 1) % 4`', 'rear wraps to 0'],
        ['`(front + 1) % 4`', 'front wraps too'],
        ['`count == 4`', 'full'],
        ['`count == 0`', 'empty'],
      ],
      say: 'Wrap with percent size. Count tells full from empty.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['void enqueue(int x) {', '  if (count == 4) return;', '  rear = rear + 1;', '  q[rear] = x;', '  count++;', '}'],
      bad: 3,
      options: ['  rear = (rear + 1) % 4;', '  rear = (rear - 1) % 4;'],
      answer: 0,
      why: 'Without % 4, rear becomes 4 and writes past the end of q. % 4 wraps it back to box 0.',
      say: 'Bug hunt! After box 3, this queue writes outside the array. Fix it.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int q[4];
int front = 0, rear = -1, count = 0;

void enqueue(int x) {
    if (count == 4) {
        printf("Queue full, %d rejected\\n", x);
        return;
    }
    rear = (rear + 1) % 4;
    q[rear] = x;
    count++;
}

int dequeue() {
    if (count == 0) {
        printf("Queue empty\\n");
        return -1;
    }
    int x = q[front];
    front = (front + 1) % 4;
    count--;
    return x;
}

int main() {
    enqueue(10);
    enqueue(20);
    enqueue(30);
    printf("served %d\\n", dequeue());
    printf("served %d\\n", dequeue());
    enqueue(40);
    enqueue(50);
    enqueue(60);
    enqueue(70);
    printf("front %d, rear %d, count %d\\n", front, rear, count);
    return 0;
}`,
  },
  more: [
    {
      code: ['int q[4];', 'int front = 0, rear = -1, count = 0;', 'void enqueue(int x) {', '  if (count == 3) return;', '  rear = (rear + 1) % 4;', '  q[rear] = x;', '  count++;', '}'],
      bad: 4,
      options: ['  if (count == 4) return;', '  if (count == 0) return;'],
      answer: 0,
      why: 'q has 4 boxes, so it is full only when count is 4. With 3, one box is never used.',
    },
    {
      code: ['int q[4];', 'int x = q[front];', 'front = (front + 1) % 3;', 'count--;'],
      bad: 3,
      options: ['front = (front + 1) % 4;', 'front = front + 1;'],
      answer: 0,
      why: 'Wrap with the array size. % 3 jumps from box 2 back to 0 and never serves box 3.',
    },
  ],
};
export default short;
