import type { Short } from '../types';

const short: Short = {
  slug: 'doubly-linked-list',
  title: 'Doubly linked list',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'p is on 30. What is `p->prev->data`?',
      code: ['// 10 ⇄ 20 ⇄ 30', 'printf("%d", p->prev->data);'],
      options: ['20', '30', 'error'],
      answer: 0,
      say: 'p is on 30. What is p arrow prev arrow data?',
      cap: [[4.6, 'One step back: 20']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Photos with {next} and {back}',
      pic: 'smartphone',
      cards: [
        ['Each photo', 'a node'],
        ['Next button', 'p->next'],
        ['Back button', 'p->prev'],
        ['First photo: no back', 'prev is NULL'],
      ],
      say: 'A gallery has next and back. Each photo links both ways, a doubly linked list.',
      cap: [[6.5, 'Walk both ways']],
    },
    {
      kind: 'memory',
      d: 10,
      head: 'Two links per {node}',
      rows: [
        { label: 'prev', cells: 8, note: 'node before' },
        { label: 'data', cells: 4, note: 'the value' },
        { label: 'next', cells: 8, note: 'node after' },
      ],
      foot: 'struct dnode: prev + data + next',
      say: 'A doubly node has three parts: prev, the address before, then data, then next, the address after.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Walk {backwards}',
      code: ['struct dnode *p = tail;', 'while (p != NULL) {', '  printf("%d ", p->data);', '  p = p->prev;', '}'],
      steps: [
        { at: 0.3, list: { v: ['10', '20', '30'], ptr: { head: 0, tail: 2 } } },
        { at: 0.8, ln: 1, list: { v: ['10', '20', '30'], ptr: { head: 0, tail: 2, p: 2 } } },
        { at: 2.9, ln: 3, out: '30' },
        { at: 4.6, ln: 4, list: { v: ['10', '20', '30'], ptr: { head: 0, tail: 2, p: 1 } } },
        { at: 7, ln: 3, out: '30 20' },
        { at: 7.5, ln: 4, list: { v: ['10', '20', '30'], ptr: { head: 0, tail: 2, p: 0 } } },
        { at: 8, ln: 3, out: '30 20 10' },
        { at: 8.5, ln: 4, list: { v: ['10', '20', '30'], ptr: { head: 0, tail: 2 } } },
        { at: 9, ln: 2, check: ['p != NULL', false] },
      ],
      say: 'Start p at the last node. Print it, then p equals p arrow prev. 30, 20, 10, then NULL.',
      cap: [[10.5, 'prev walks backwards']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Insert = {4} pointer changes',
      code: ['struct dnode *n = newNode(25);', 'n->prev = cur;', 'n->next = cur->next;', 'cur->next->prev = n;', 'cur->next = n;'],
      steps: [
        { at: 0.2, ln: 1, list: { v: ['10', '20', '30'], ptr: { cur: 1 } } },
        { at: 2, ln: 2, vars: [{ n: 'n->prev', v: '→20', s: 'hot' }] },
        {
          at: 3,
          ln: 3,
          vars: [
            { n: 'n->prev', v: '→20' },
            { n: 'n->next', v: '→30', s: 'hot' },
          ],
        },
        {
          at: 4.3,
          ln: 4,
          vars: [
            { n: 'n->prev', v: '→20' },
            { n: 'n->next', v: '→30' },
            { n: '30 prev', v: '→25', s: 'hot' },
          ],
        },
        {
          at: 5.6,
          ln: 5,
          vars: [
            { n: 'n->prev', v: '→20' },
            { n: 'n->next', v: '→30' },
            { n: '30 prev', v: '→25' },
            { n: '20 next', v: '→25', s: 'hot' },
          ],
        },
        { at: 6.4, list: { v: ['10', '20', '25', '30'], ptr: { cur: 1 }, ok: [2] } },
      ],
      say: "Insert 25 after 20: set its prev and next, then fix 30's prev and 20's next.",
      cap: [[8, '4 changes, not 2']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`p->next`', 'one step forward'],
        ['`p->prev`', 'one step back'],
        ['insert', '4 pointer changes'],
      ],
      say: 'next goes forward, prev goes back. Insert changes four pointers.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['n->prev = cur;', 'n->next = cur->next;', 'cur->next = n;', 'cur->next->prev = n;'],
      bad: 4,
      options: ['n->next->prev = n;', 'cur->prev = n;'],
      answer: 0,
      why: 'cur->next is already n here, so this sets n->prev to n. n->next is 30, and its prev must become n.',
      say: 'Bug hunt! After this insert, 30 still points back to 20. Tap the fix.',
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

struct dnode {
    struct dnode *prev;
    int data;
    struct dnode *next;
};

struct dnode *newNode(int x) {
    struct dnode *n = malloc(sizeof(struct dnode));
    n->prev = NULL;
    n->data = x;
    n->next = NULL;
    return n;
}

int main() {
    struct dnode *a = newNode(10);
    struct dnode *b = newNode(20);
    struct dnode *c = newNode(30);
    a->next = b;
    b->prev = a;
    b->next = c;
    c->prev = b;

    // insert 25 after cur (20)
    struct dnode *cur = b;
    struct dnode *n = newNode(25);
    n->prev = cur;
    n->next = cur->next;
    cur->next->prev = n;
    cur->next = n;

    printf("forward:  ");
    for (struct dnode *p = a; p != NULL; p = p->next)
        printf("%d ", p->data);
    printf("\\nbackward: ");
    for (struct dnode *p = c; p != NULL; p = p->prev)
        printf("%d ", p->data);
    printf("\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['struct dnode *p = tail;', 'while (p != NULL) {', '  printf("%d ", p->data);', '  p = p->next;', '}'],
      bad: 4,
      options: ['  p = p->prev;', '  p = tail->prev;'],
      answer: 0,
      why: 'From the last node, next is NULL. To walk backwards, follow prev.',
    },
    {
      code: ['struct dnode {', '  struct dnode prev;', '  int data;', '  struct dnode *next;', '};'],
      bad: 2,
      options: ['  struct dnode *prev;', '  int *prev;'],
      answer: 0,
      why: 'prev holds the address of the node before, so it must be a pointer to struct dnode.',
    },
  ],
};
export default short;
