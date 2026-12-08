import type { Short } from '../types';

const short: Short = {
  slug: 'linked-stack-queue',
  title: 'Stack and queue with lists',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'A list stack. What does {pop} give?',
      code: ['push(10); push(20); push(30);', 'printf("%d", pop());'],
      options: ['10', '20', '30'],
      answer: 2,
      say: 'Push 10, 20, 30. Then pop. Which comes out?',
      cap: [[4.6, 'Last in, first out']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'One door or {two}?',
      pic: 'layers',
      pic2: 'ticket',
      cards: [
        ['Chapati pile: top only', 'stack: top = head'],
        ['Add or take on top', 'push / pop at front'],
        ['Ticket counter line', 'queue: front, rear'],
        ['Join back, leave front', 'enqueue / dequeue'],
      ],
      say: 'Chapatis: on and off the top. Ticket queue: in at back, out at front.',
      cap: [[6.5, 'Lists: no fixed size']],
    },
    {
      kind: 'watch',
      d: 12,
      head: '{push} = insert at the front',
      code: ['void push(int x) {', '  struct node *n = newNode(x);', '  n->next = top;', '  top = n;', '}'],
      steps: [
        { at: 0.2, ln: 1, list: { v: ['20', '10'], ptr: { top: 0 } } },
        { at: 1.2, ln: 2, vars: [{ n: 'n', t: 'new node', v: '30', s: 'hot' }] },
        { at: 3.2, ln: 3, vars: null, list: { v: ['30', '20', '10'], ptr: { n: 0, top: 1 }, hl: [0] } },
        { at: 5.6, ln: 4, list: { v: ['30', '20', '10'], ptr: { top: 0 }, hl: [0] } },
        { at: 7.8, list: { v: ['30', '20', '10'], ptr: { top: 0 }, ok: [0] } },
      ],
      say: 'push inserts at the front: the new node points to the old top, then top moves to it. 30 ends on top.',
      cap: [[9.5, 'No loop, no shifting']],
    },
    {
      kind: 'watch',
      d: 11,
      head: '{pop} = delete the first',
      code: ['int pop() {', '  struct node *t = top;', '  int x = t->data;', '  top = top->next;', '  free(t);', '  return x;', '}'],
      steps: [
        { at: 0.3, ln: 2, list: { v: ['30', '20', '10'], ptr: { top: 0, t: 0 } } },
        { at: 2.8, ln: 3, vars: [{ n: 'x', t: 'int', v: '30' }] },
        { at: 4.2, ln: 4, list: { v: ['30', '20', '10'], ptr: { t: 0, top: 1 } } },
        { at: 5.5, ln: 5, list: { v: ['20', '10'], ptr: { top: 0 } } },
        { at: 7.2, ln: 6, vars: [{ n: 'x', t: 'int', v: '30', s: 'good' }] },
      ],
      say: 'pop deletes the first node. Save the data, move top down, free the old node, and return 30.',
      cap: [[9, 'Save data before free']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'A queue: {front} and {rear}',
      code: ['void enqueue(int x) {', '  struct node *n = newNode(x);', '  if (rear == NULL) front = rear = n;', '  else {', '    rear->next = n;', '    rear = n;', '  }', '}'],
      steps: [
        { at: 0.3, list: { v: ['10', '20'], ptr: { front: 0, rear: 1 } } },
        { at: 3.3, ln: 2 },
        { at: 4.2, ln: 3 },
        { at: 4.8, ln: 5, list: { v: ['10', '20', '30'], ptr: { front: 0, rear: 1 }, hl: [2] } },
        { at: 6.6, ln: 6, list: { v: ['10', '20', '30'], ptr: { front: 0, rear: 2 }, hl: [2] } },
      ],
      say: 'A queue keeps front and rear. enqueue hangs the new node after rear, and rear moves to it.',
      cap: [[8, 'In at rear, out at front']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'One door or {two}',
      lines: [
        ['`push` / `pop`', 'at the top (front)'],
        ['`enqueue`', 'after rear'],
        ['`dequeue`', 'from front'],
      ],
      say: 'Stack: top only. Queue: in at rear, out at front.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int pop() {', '  if (top != NULL) return -1;', '  struct node *t = top;', '  int x = t->data;', '  top = top->next;', '  free(t);', '  return x;', '}'],
      bad: 2,
      options: ['  if (top == NULL) return -1;', '  if (top->next == NULL) return -1;'],
      answer: 0,
      why: 'The stack is empty when top == NULL. With != this pop refuses every full stack and crashes on an empty one.',
      say: 'Bug hunt! This pop says empty when it is not. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *next;
};

struct node *top = NULL;
struct node *front = NULL;
struct node *rear = NULL;

struct node *newNode(int x) {
    struct node *n = malloc(sizeof(struct node));
    n->data = x;
    n->next = NULL;
    return n;
}

void push(int x) {
    struct node *n = newNode(x);
    n->next = top;
    top = n;
}

int pop() {
    if (top == NULL) return -1;
    struct node *t = top;
    int x = t->data;
    top = top->next;
    free(t);
    return x;
}

void enqueue(int x) {
    struct node *n = newNode(x);
    if (rear == NULL) {
        front = n;
        rear = n;
    } else {
        rear->next = n;
        rear = n;
    }
}

int dequeue() {
    if (front == NULL) return -1;
    struct node *t = front;
    int x = t->data;
    front = front->next;
    if (front == NULL) rear = NULL;
    free(t);
    return x;
}

int main() {
    push(10);
    push(20);
    push(30);
    printf("pop: %d\\n", pop());
    printf("pop: %d\\n", pop());

    enqueue(10);
    enqueue(20);
    enqueue(30);
    printf("dequeue: %d\\n", dequeue());
    printf("dequeue: %d\\n", dequeue());
    return 0;
}`,
  },
  more: [
    {
      code: ['int dequeue() {', '  struct node *t = front;', '  int x = t->data;', '  front = front->next;', '  if (front == NULL) front = NULL;', '  free(t);', '  return x;', '}'],
      bad: 5,
      options: ['  if (front == NULL) rear = NULL;', '  if (rear == NULL) front = NULL;'],
      answer: 0,
      why: 'When the last node leaves, rear still points to the freed node. Both front and rear must become NULL.',
    },
    {
      code: ['void push(int x) {', '  struct node *n = newNode(x);', '  n->next = NULL;', '  top = n;', '}'],
      bad: 3,
      options: ['  n->next = top;', '  top->next = n;'],
      answer: 0,
      why: 'The new node must point to the old top, or the rest of the stack is lost.',
    },
  ],
};
export default short;
