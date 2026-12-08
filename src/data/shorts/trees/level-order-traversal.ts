import type { Short } from '../types';

// the tree on screen: 50 (30 (20, 40), 70 (-, 80)), level order (null = no node)
const T = ['50', '30', '70', '20', '40', null, '80'];
// the queue array q, 7 slots
const Q = (...v: string[]): string[] => [...v, ...Array<string>(7 - v.length).fill('')];

const short: Short = {
  slug: 'level-order-traversal',
  title: 'Level order (BFS)',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Print a tree {level by level}. Use a?',
      options: ['stack', 'queue'],
      answer: 1,
      say: 'Printing level by level. Stack or queue?',
      cap: [[4.6, 'A queue: first in, first out']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The office {call list}',
      pic: 'phone',
      pic2: 'clipboard-list',
      cards: [
        ['Call the top name', 'take the front'],
        ['Juniors go at the end', 'children to the back'],
        ['Nobody left', 'queue empty, done'],
      ],
      say: 'Call the top name on the list, and write their juniors at the end.',
      cap: [[6.8, 'Seniors first, level by level']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'A queue of {node pointers}',
      code: ['struct node *q[100];', 'int front = 0, rear = 0;'],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T }, arr: [{ name: 'q', v: Q() }] },
        { at: 4.0, ln: 2, arr: [{ name: 'q', v: Q(), ptr: { front: 0 } }] },
        { at: 6.2, arr: [{ name: 'q', v: Q(), ptr: { front: 0, rear: 0 } }] },
      ],
      say: 'The queue is an array of node pointers. front is the next out, rear the next free box.',
      cap: [[7.6, 'Empty when front == rear']],
    },
    {
      kind: 'watch',
      d: 15,
      head: '{Front} out, children {in}',
      code: [
        'q[rear++] = root;',
        'while (front < rear) {',
        '  struct node *c = q[front++];',
        '  printf("%d ", c->data);',
        '  if (c->left) q[rear++] = c->left;',
        '  if (c->right) q[rear++] = c->right;',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T }, arr: [{ name: 'q', v: Q('50'), ptr: { front: 0, rear: 1 }, hl: [0] }] },
        { at: 1.9, ln: 3, tree: { v: T, cur: 0 }, arr: [{ name: 'q', v: Q('50'), ptr: { front: 1, rear: 1 }, ok: [0] }] },
        { at: 3.6, ln: 4, out: '50' },
        { at: 4.9, ln: 5, arr: [{ name: 'q', v: Q('50', '30'), ptr: { front: 1, rear: 2 }, ok: [0], hl: [1] }] },
        { at: 5.6, ln: 6, arr: [{ name: 'q', v: Q('50', '30', '70'), ptr: { front: 1, rear: 3 }, ok: [0], hl: [1, 2] }] },
        { at: 7.2, ln: 3, tree: { v: T, cur: 1 }, arr: [{ name: 'q', v: Q('50', '30', '70'), ptr: { front: 2, rear: 3 }, ok: [0, 1] }] },
        { at: 7.6, ln: 4, out: '50 30' },
        { at: 8.5, ln: 5, arr: [{ name: 'q', v: Q('50', '30', '70', '20'), ptr: { front: 2, rear: 4 }, ok: [0, 1], hl: [3] }] },
        { at: 9.0, ln: 6, arr: [{ name: 'q', v: Q('50', '30', '70', '20', '40'), ptr: { front: 2, rear: 5 }, ok: [0, 1], hl: [3, 4] }] },
        { at: 10.0, ln: 3, tree: { v: T, cur: 2 }, arr: [{ name: 'q', v: Q('50', '30', '70', '20', '40'), ptr: { front: 3, rear: 5 }, ok: [0, 1, 2] }] },
        { at: 10.4, ln: 4, out: '50 30 70' },
        { at: 11.3, ln: 6, arr: [{ name: 'q', v: Q('50', '30', '70', '20', '40', '80'), ptr: { front: 3, rear: 6 }, ok: [0, 1, 2], hl: [5] }] },
        {
          at: 12.3,
          ln: 4,
          tree: { v: T, cur: 3 },
          arr: [{ name: 'q', v: Q('50', '30', '70', '20', '40', '80'), ptr: { front: 4, rear: 6 }, ok: [0, 1, 2, 3] }],
          out: '50 30 70 20',
        },
        {
          at: 12.8,
          tree: { v: T, cur: 4 },
          arr: [{ name: 'q', v: Q('50', '30', '70', '20', '40', '80'), ptr: { front: 5, rear: 6 }, ok: [0, 1, 2, 3, 4] }],
          out: '50 30 70 20 40',
        },
        {
          at: 13.3,
          tree: { v: T, cur: 6 },
          arr: [{ name: 'q', v: Q('50', '30', '70', '20', '40', '80'), ptr: { front: 6, rear: 6 }, ok: [0, 1, 2, 3, 4, 5] }],
          out: '50 30 70 20 40 80',
        },
      ],
      say: 'Root goes in. Take 50 out and print it, its children join the back. Take 30, add 20, 40. Take 70, add 80. The rest print.',
      cap: [[13.8, 'Level by level!']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Stop when {front == rear}',
      code: ['while (front < rear) {', '    // take one, add its children', '}'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'front', t: 'int', v: '5' }, { n: 'rear', t: 'int', v: '6' }], check: ['5 < 6', true] },
        { at: 1.8, vars: [{ n: 'front', t: 'int', v: '6', s: 'hot' }, { n: 'rear', t: 'int', v: '6' }], check: ['6 < 6', false] },
        { at: 3.4, ln: 3 },
      ],
      say: 'When front catches up with rear, the queue is empty, and every node is printed.',
      cap: [[4.6, 'Queue empty: all printed']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['queue', 'first in, first out'],
        ['`c = q[front++]`', 'take the front'],
        ['`q[rear++] = child`', 'add at the back'],
        ['`if (c->left)`', 'only if not NULL'],
      ],
      say: 'Take from the front, add children at the back, never NULL.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'q[rear++] = root;',
        'while (front <= rear) {',
        '  struct node *c = q[front++];',
        '  printf("%d ", c->data);',
        '  if (c->left) q[rear++] = c->left;',
        '  if (c->right) q[rear++] = c->right;',
        '}',
      ],
      bad: 2,
      options: ['while (front < rear) {', 'while (front > rear) {'],
      answer: 0,
      why: 'When front equals rear the queue is empty. With <= the loop takes one more slot that holds no node, and c->data crashes.',
      say: 'Bug hunt! This loop runs one time too many. Find the wrong line.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Great! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *left;
    struct node *right;
};

struct node *newNode(int x) {
    struct node *n = malloc(sizeof(struct node));
    n->data = x;
    n->left = NULL;
    n->right = NULL;
    return n;
}

void levelOrder(struct node *root) {
    struct node *q[100];
    int front = 0, rear = 0;
    if (root == NULL) return;
    q[rear++] = root;
    while (front < rear) {
        struct node *c = q[front++];
        printf("%d ", c->data);
        if (c->left != NULL) q[rear++] = c->left;
        if (c->right != NULL) q[rear++] = c->right;
    }
}

int main() {
    struct node *root = newNode(50);
    root->left = newNode(30);
    root->right = newNode(70);
    root->left->left = newNode(20);
    root->left->right = newNode(40);
    root->right->right = newNode(80);
    levelOrder(root);
    printf("\\n");
    return 0;
}`,
  },
  more: [
    {
      code: [
        'while (front < rear) {',
        '  struct node *c = q[--rear];',
        '  printf("%d ", c->data);',
        '  if (c->left) q[rear++] = c->left;',
        '  if (c->right) q[rear++] = c->right;',
        '}',
      ],
      bad: 2,
      options: ['  struct node *c = q[front++];', '  struct node *c = q[rear];'],
      answer: 0,
      why: 'Taking from the back turns the queue into a stack, so it dives deep. Level order takes from the front.',
    },
    {
      code: ['struct node *c = q[front++];', 'printf("%d ", c->data);', 'q[rear++] = c->left;', 'if (c->right) q[rear++] = c->right;'],
      bad: 3,
      options: ['if (c->left) q[rear++] = c->left;', 'q[rear++] = c->right;'],
      answer: 0,
      why: 'A missing child is NULL. NULL goes into the queue, and c->data crashes when it comes out.',
    },
  ],
};
export default short;
