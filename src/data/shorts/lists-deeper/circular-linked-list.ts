import type { Short } from '../types';

const ring = (p: number, extra: { hl?: number[]; ok?: number[] } = {}) => ({
  v: ['10', '20', '30'],
  ptr: { head: 0, p },
  hl: extra.hl ?? [p],
  ok: extra.ok,
  circular: true,
});

const short: Short = {
  slug: 'circular-linked-list',
  title: 'Circular linked list',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Does this loop {stop} on a ring list?',
      code: ['p = head;', 'while (p != NULL)', '    p = p->next;'],
      options: ['Yes, after 3', 'Never', 'It crashes'],
      answer: 1,
      say: 'The last node points back to the first. Does this loop stop?',
      cap: [[4.6, 'No NULL in a ring!']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A {ring road} bus',
      pic: 'bus',
      cards: [
        ['Each bus stop', 'a node'],
        ['The next stop', 'p->next'],
        ['After the last stop', 'the first again'],
        ['Back where you began', 'stop walking'],
      ],
      say: 'A ring road bus never ends: after the last stop, the first stop comes again.',
      cap: [[6, 'Last node → first node']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'No {NULL}, no end',
      code: ['struct node *p = head;', 'while (p != NULL) {', '    printf("%d ", p->data);', '    p = p->next;', '}'],
      steps: [
        { at: 0.2, ln: 1, list: ring(0), out: '' },
        { at: 1, ln: 2 },
        { at: 1.6, ln: 3, out: '10' },
        { at: 2.2, ln: 4, list: ring(1) },
        { at: 2.8, ln: 3, out: '10 20' },
        { at: 3.4, ln: 4, list: ring(2) },
        { at: 4, ln: 3, out: '10 20 30' },
        { at: 4.6, ln: 4, list: ring(0) },
        { at: 5.2, ln: 3, out: '10 20 30 10' },
        { at: 5.8, ln: 4, list: ring(1) },
        { at: 6.4, ln: 3, out: '10 20 30 10 20', mark: { ln: 2, s: 'bad' } },
        { at: 7, ln: 4, list: ring(2) },
        { at: 7.6, ln: 3, out: '10 20 30 10 20 30 …' },
      ],
      say: 'The old loop waits for NULL, but a ring has no NULL, so p goes round forever.',
      cap: [[6.6, 'It never ends!']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Stop when {back at head}',
      code: ['struct node *p = head;', 'do {', '    printf("%d ", p->data);', '    p = p->next;', '} while (p != head);'],
      steps: [
        { at: 0.2, ln: 1, list: ring(0), out: '' },
        { at: 2, ln: 2 },
        { at: 3.4, mark: { ln: 5, s: 'good' } },
        { at: 6.9, ln: 3, out: '10' },
        { at: 7.3, ln: 4, list: ring(1) },
        { at: 7.7, ln: 3, out: '10 20' },
        { at: 8, ln: 4, list: ring(2) },
        { at: 8.3, ln: 3, out: '10 20 30' },
        { at: 8.8, ln: 4, list: ring(0) },
        { at: 10, ln: 5, mark: null, check: ['p != head', false] },
        { at: 11.2, list: ring(0, { hl: [], ok: [0, 1, 2] }) },
      ],
      say: 'p starts at head, so print first and check later: do while. It prints 10, 20, 30, then p is back at head and stops.',
      cap: [[11.2, 'Each node once']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Keep a {tail} pointer',
      code: ['n->next = tail->next;', 'tail->next = n;', 'tail = n;'],
      steps: [
        { at: 0.2, list: { v: ['10', '20', '30'], ptr: { tail: 2 }, hl: [2], circular: true } },
        { at: 2.4, list: { v: ['10', '20', '30'], ptr: { tail: 2 }, hl: [0], circular: true } },
        { at: 5.8, ln: 1, vars: [{ n: 'n', t: 'node', v: '40→10', s: 'hot' }] },
        { at: 7, ln: 2, vars: null, list: { v: ['10', '20', '30', '40'], ptr: { tail: 2, n: 3 }, hl: [3], circular: true } },
        { at: 8.2, ln: 3, list: { v: ['10', '20', '30', '40'], ptr: { tail: 3 }, ok: [3], circular: true } },
      ],
      say: 'tail is the last node, so tail arrow next is the first. 40 joins with two links.',
      cap: [[8.8, 'No walking: O(1)']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Ring {rules}',
      lines: [
        ['`tail->next`', 'the first node'],
        ['`do … while (p != head)`', 'walk once round'],
        ['`n->next = n`', 'a one-node ring'],
        ['keep `tail`', 'O(1) insert at the end'],
      ],
      say: 'No NULL in a ring: walk with do while, keep tail for fast inserts.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['// add n after tail', 'n->next = tail;', 'tail->next = n;', 'tail = n;'],
      bad: 2,
      options: ['n->next = tail->next;', 'n->next = NULL;'],
      answer: 0,
      why: 'n must point to the first node, tail->next. Pointing back at tail makes a tiny ring of 30 and 40, and 10 and 20 are lost.',
      say: 'Bug hunt! After this insert, 10 and 20 are lost. Tap the fix.',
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

// tail = the LAST node, so tail->next is the FIRST node
struct node *insertEnd(struct node *tail, int x) {
    struct node *n = malloc(sizeof(struct node));
    n->data = x;
    if (tail == NULL) {          // empty: n points to itself
        n->next = n;
        return n;
    }
    n->next = tail->next;        // n points to the first node
    tail->next = n;              // old last node points to n
    return n;                    // n is the new tail
}

int main() {
    struct node *tail = NULL;
    tail = insertEnd(tail, 10);
    tail = insertEnd(tail, 20);
    tail = insertEnd(tail, 30);
    tail = insertEnd(tail, 40);
    struct node *head = tail->next;
    struct node *p = head;
    int count = 0;
    do {
        printf("%d ", p->data);
        count++;
        p = p->next;
    } while (p != head);
    printf("\\nstops: %d\\n", count);
    printf("after the last comes %d\\n", tail->next->data);
    return 0;
}`,
  },
  more: [
    {
      code: ['struct node *p = head;', 'do {', '    printf("%d ", p->data);', '    p = p->next;', '} while (p != NULL);'],
      bad: 5,
      options: ['} while (p != head);', '} while (p != tail);'],
      answer: 0,
      why: 'A ring has no NULL, so this never stops. Stop when p is back at head.',
    },
    {
      code: ['// insert into an EMPTY ring', 'if (tail == NULL) {', '    n->next = NULL;', '    return n;', '}'],
      bad: 3,
      options: ['    n->next = n;', '    n->next = tail;'],
      answer: 0,
      why: 'A ring with one node points to itself. With NULL it is not a ring any more.',
    },
  ],
};
export default short;
