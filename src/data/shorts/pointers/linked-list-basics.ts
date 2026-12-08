import type { Short } from '../types';

const short: Short = {
  slug: 'linked-list-basics',
  title: 'Linked list',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Follow the {arrows}. What prints?',
      code: ['// head → 7 → 3 → 9 → NULL', 'printf("%d", head->next->data);'],
      options: ['7', '3', '9'],
      answer: 1,
      say: 'head points to 7, then 3, then 9. What prints?',
      cap: [[4.6, 'One arrow from 7 is 3']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Parcels with the {next address}',
      pic: 'package',
      pic2: 'pin',
      cards: [
        ['Parcel', 'data'],
        ['Next drop address', 'next pointer'],
        ['First slip', 'head'],
        ['Back to office', 'NULL'],
      ],
      say: 'Each parcel holds the next drop address. Know the first, and you reach them all.',
      cap: [[6.5, 'Only head is needed']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'A node: {data} + {next}',
      code: ['struct node {', '  int data;', '  struct node *next;', '};', 'struct node *head = createNode(7);', 'head->next = createNode(3);', 'head->next->next = createNode(9);'],
      steps: [
        { at: 0.3, ln: 2 },
        { at: 1.6, ln: 3 },
        { at: 4.9, ln: 5, list: { v: ['7'], ptr: { head: 0 } } },
        { at: 5.6, ln: 6, list: { v: ['7', '3'], ptr: { head: 0 } } },
        { at: 6.3, ln: 7, list: { v: ['7', '3', '9'], ptr: { head: 0 } } },
        { at: 7.6, list: { v: ['7', '3', '9'], ptr: { head: 0 }, hl: [2] } },
      ],
      say: "Each node holds data and next, the next node's address. Link 7, 3, 9. The last next is NULL.",
      cap: [[9, 'Last next = NULL']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Walk the list with {p}',
      code: ['struct node *p = head;', 'while (p != NULL) {', '  printf("%d ", p->data);', '  p = p->next;', '}'],
      steps: [
        { at: 0.3, list: { v: ['7', '3', '9'], ptr: { head: 0 } } },
        { at: 1.2, ln: 1, list: { v: ['7', '3', '9'], ptr: { head: 0, p: 0 } } },
        { at: 3.3, ln: 2 },
        { at: 3.8, ln: 3, out: '7' },
        { at: 5.2, ln: 4, list: { v: ['7', '3', '9'], ptr: { head: 0, p: 1 } } },
        { at: 7.4, ln: 3, out: '7 3' },
        { at: 7.9, ln: 4, list: { v: ['7', '3', '9'], ptr: { head: 0, p: 2 } } },
        { at: 8.4, ln: 3, out: '7 3 9' },
        { at: 8.9, ln: 4, list: { v: ['7', '3', '9'], ptr: { head: 0 } } },
        { at: 9.4, ln: 2, check: ['p != NULL', false] },
      ],
      say: 'To walk, copy head into p. Print p arrow data, then p equals p arrow next. When p is NULL, stop.',
      cap: [[10.5, 'head never moves']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Same walk, {count} them',
      code: ['int count = 0;', 'struct node *p = head;', 'while (p != NULL) {', '  count++;', '  p = p->next;', '}', 'printf("%d", count);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'count', t: 'int', v: '0' }], list: { v: ['7', '3', '9'] } },
        { at: 0.8, ln: 2, list: { v: ['7', '3', '9'], ptr: { p: 0 } } },
        { at: 2.8, ln: 4, vars: [{ n: 'count', t: 'int', v: '1', s: 'hot' }] },
        { at: 3.1, ln: 5, list: { v: ['7', '3', '9'], ptr: { p: 1 } } },
        { at: 3.4, ln: 4, vars: [{ n: 'count', t: 'int', v: '2', s: 'hot' }] },
        { at: 3.7, ln: 5, list: { v: ['7', '3', '9'], ptr: { p: 2 } } },
        { at: 4, ln: 4, vars: [{ n: 'count', t: 'int', v: '3', s: 'hot' }] },
        { at: 4.3, ln: 5, list: { v: ['7', '3', '9'] } },
        { at: 5.2, ln: 7, out: '3' },
      ],
      say: 'The same walk can count. One, two, three, then NULL. count is 3.',
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`head`', 'address of the first node'],
        ['`p->next`', 'go to the next node'],
        ['`NULL`', 'the end of the list'],
      ],
      say: 'head is the start, next links nodes, NULL is the end.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['struct node *p = head;', 'while (p->next != NULL) {', '  printf("%d ", p->data);', '  p = p->next;', '}'],
      bad: 2,
      options: ['while (p != NULL) {', 'while (head != NULL) {'],
      answer: 0,
      why: 'p->next != NULL stops ON the last node before printing it (and crashes on an empty list). Test p != NULL.',
      say: 'Bug hunt! This walk never prints the last node, 9. Tap the fix.',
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

struct node *createNode(int x) {
    struct node *n = malloc(sizeof(struct node));
    n->data = x;
    n->next = NULL;
    return n;
}

int main() {
    struct node *head = createNode(7);
    head->next = createNode(3);
    head->next->next = createNode(9);

    struct node *p = head;
    int count = 0;
    while (p != NULL) {
        printf("%d -> ", p->data);
        count++;
        p = p->next;
    }
    printf("NULL\\ncount = %d\\n", count);
    return 0;
}`,
  },
  more: [
    {
      code: ['struct node *p = head;', 'while (p != NULL) {', '  printf("%d ", p->data);', '  head = head->next;', '}'],
      bad: 4,
      options: ['  p = p->next;', '  p = head;'],
      answer: 0,
      why: 'Move the walker p, never head. Moving head loses the start of the list, and p never moves.',
    },
    {
      code: ['struct node {', '  int data;', '  struct node next;', '};'],
      bad: 3,
      options: ['  struct node *next;', '  int next;'],
      answer: 0,
      why: 'next holds the address of the next node, so it must be a pointer: struct node *next.',
    },
  ],
};
export default short;
