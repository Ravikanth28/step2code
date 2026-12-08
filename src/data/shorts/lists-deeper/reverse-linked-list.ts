import type { ArrBox, Short } from '../types';

/** the part not reversed yet (it starts at cur) */
const REST = (v: string[], ptr?: Record<string, number>): ArrBox[] => [{ name: 'rest of the list', v, ptr, noIdx: true }];

const short: Short = {
  slug: 'reverse-linked-list',
  title: 'Reverse a linked list',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'To reverse a list, what {moves}?',
      code: ['// head → 10 → 20 → 30 → 40 → NULL'],
      options: ['The nodes', 'The arrows'],
      answer: 1,
      say: 'To reverse a linked list, do the nodes move, or the arrows?',
      cap: [[4.6, 'Nodes stay, arrows turn']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Flip the {one-way} boards',
      pic: 'signpost',
      cards: [
        ['Shops on the lane', 'nodes (stay put)'],
        ['One-way arrow board', 'next pointer'],
        ['Flip each board', 'cur->next = prev'],
        ['Last shop is now first', 'return prev'],
      ],
      say: 'Flip every one-way board. Shops stay put, but traffic now runs the other way.',
      cap: [[6.5, 'Only the arrows change']],
    },
    {
      kind: 'memory',
      d: 10,
      head: 'Same nodes, {new arrows}',
      rows: [
        { label: 'node 10', cells: 2, vals: ['10', ''], note: 'next: 20 → NULL' },
        { label: 'node 20', cells: 2, vals: ['20', ''], note: 'next: 30 → 10' },
        { label: 'node 30', cells: 2, vals: ['30', ''], note: 'next: 40 → 20' },
        { label: 'node 40', cells: 2, vals: ['40', ''], note: 'next: NULL → 30' },
      ],
      foot: 'Each node: data stays, one arrow turns',
      say: 'Each node keeps its place and data. Only its next arrow turns, to the node before.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Save, {turn}, step, step',
      code: ['struct node *prev = NULL;', 'struct node *cur = head;', 'while (cur != NULL) {', '  struct node *next = cur->next;', '  cur->next = prev;', '  prev = cur;', '  cur = next;', '}'],
      steps: [
        { at: 0.3, ln: 1, list: { v: [] }, arr: REST(['10', '20', '30', '40']) },
        { at: 1.8, ln: 2, arr: REST(['10', '20', '30', '40'], { cur: 0 }) },
        { at: 3.6, ln: 3 },
        { at: 4.4, ln: 4, arr: REST(['10', '20', '30', '40'], { cur: 0, next: 1 }) },
        { at: 5.6, ln: 5, list: { v: ['10'], ptr: { cur: 0 } }, arr: REST(['20', '30', '40'], { next: 0 }) },
        { at: 7.9, ln: 6, list: { v: ['10'], ptr: { prev: 0, cur: 0 } } },
        { at: 8.8, ln: 7, list: { v: ['10'], ptr: { prev: 0 } }, arr: REST(['20', '30', '40'], { cur: 0 }) },
        { at: 10, ln: 5, list: { v: ['20', '10'], ptr: { prev: 0 } }, arr: REST(['30', '40'], { cur: 0 }) },
        { at: 10.9, list: { v: ['30', '20', '10'], ptr: { prev: 0 } }, arr: REST(['40'], { cur: 0 }) },
        { at: 11.8, ln: 3, list: { v: ['40', '30', '20', '10'], ptr: { prev: 0 }, ok: [0, 1, 2, 3] }, arr: null },
      ],
      say: "prev starts at NULL, cur at head. Each round: save next, turn cur's arrow back to prev, then prev and cur step forward.",
      cap: [[9.6, 'Save next before turning']],
    },
    {
      kind: 'watch',
      d: 10,
      head: '{prev} is the new head',
      code: ['head = reverse(head);', 'for (p = head; p != NULL; p = p->next)', '  printf("%d ", p->data);'],
      steps: [
        { at: 0.3, list: { v: ['40', '30', '20', '10'], ptr: { prev: 0 } } },
        { at: 3, list: { v: ['40', '30', '20', '10'], ptr: { prev: 0 }, hl: [0] } },
        { at: 5.6, ln: 1, list: { v: ['40', '30', '20', '10'], ptr: { head: 0 } } },
        { at: 6.4, ln: 3, out: '40', list: { v: ['40', '30', '20', '10'], ptr: { head: 0, p: 0 } } },
        { at: 6.9, out: '40 30', list: { v: ['40', '30', '20', '10'], ptr: { head: 0, p: 1 } } },
        { at: 7.4, out: '40 30 20', list: { v: ['40', '30', '20', '10'], ptr: { head: 0, p: 2 } } },
        { at: 7.9, out: '40 30 20 10', list: { v: ['40', '30', '20', '10'], ptr: { head: 0, p: 3 } } },
      ],
      say: 'cur hit NULL, so prev is on 40, the new first node. Return prev and print.',
      cap: [[8.5, 'head = reverse(head);']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Save, turn, {step}',
      lines: [
        ['`next = cur->next`', 'save the rest'],
        ['`cur->next = prev`', 'turn the arrow'],
        ['`prev = cur;`', 'then `cur = next;`'],
        ['`return prev`', 'the new head'],
      ],
      say: 'Save next, turn the arrow, step both, return prev.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['while (cur != NULL) {', '  struct node *next = cur->next;', '  cur->next = prev;', '  prev = cur;', '  cur = next;', '}', 'return head;'],
      bad: 7,
      options: ['return prev;', 'return cur;'],
      answer: 0,
      why: 'head is the old first node, which is now the last. prev is on the new first node.',
      say: 'Bug hunt! After reverse, the list prints only one number. Tap the fix.',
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

struct node *push(struct node *head, int x) {
    struct node *n = malloc(sizeof(struct node));
    n->data = x;
    n->next = head;
    return n;
}

struct node *reverse(struct node *head) {
    struct node *prev = NULL;
    struct node *cur = head;
    while (cur != NULL) {
        struct node *next = cur->next;
        cur->next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}

void show(struct node *head) {
    for (struct node *p = head; p != NULL; p = p->next)
        printf("%d -> ", p->data);
    printf("NULL\\n");
}

int main() {
    struct node *head = NULL;
    head = push(head, 40);
    head = push(head, 30);
    head = push(head, 20);
    head = push(head, 10);
    show(head);
    head = reverse(head);
    show(head);
    return 0;
}`,
  },
  more: [
    {
      code: ['while (cur != NULL) {', '  struct node *next = cur->next;', '  cur->next = next;', '  prev = cur;', '  cur = next;', '}'],
      bad: 3,
      options: ['  cur->next = prev;', '  prev->next = cur;'],
      answer: 0,
      why: 'To turn the arrow round, cur must point back to prev. cur->next = next changes nothing.',
    },
    {
      code: ['struct node *prev = head;', 'struct node *cur = head;'],
      bad: 1,
      options: ['struct node *prev = NULL;', 'struct node *prev = cur;'],
      answer: 0,
      why: 'The old first node becomes the last, so its next must become NULL. That is why prev starts at NULL.',
    },
  ],
};
export default short;
