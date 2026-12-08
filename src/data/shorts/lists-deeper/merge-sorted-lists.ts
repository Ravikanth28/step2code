import type { ArrBox, Short } from '../types';

/** what is left of the two input lists (only their fronts matter) */
const AB = (a: string[], b: string[], hl = false): ArrBox[] => [
  { name: a.length ? 'a' : 'a (empty)', v: a, hl: hl && a.length ? [0] : undefined, noIdx: true },
  { name: b.length ? 'b' : 'b (empty)', v: b, hl: hl && b.length ? [0] : undefined, noIdx: true },
];

const short: Short = {
  slug: 'merge-sorted-lists',
  title: 'Merge two sorted lists',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Merged list: what comes after {3}?',
      code: ['// a: 3 → 8 → NULL', '// b: 5 → 6 → NULL'],
      options: ['8', '5', '6'],
      answer: 1,
      say: 'Two sorted lists. In the merged list, what comes after 3?',
      cap: [[4.6, 'Compare the two fronts']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Merge two sorted {piles}',
      pic: 'files',
      cards: [
        ['Pile A, sorted', 'list a'],
        ['Pile B, sorted', 'list b'],
        ['Take smaller top sheet', 'link smaller front'],
        ['One pile is empty', 'glue the other on'],
      ],
      say: 'Two answer-sheet piles, both sorted by roll number. Always take the smaller top sheet.',
      cap: [[6.5, 'Only the tops matter']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'A {dummy} to hang on to',
      code: ['struct node dummy;', 'struct node *tail = &dummy;', 'dummy.next = NULL;'],
      steps: [
        { at: 0.3, ln: 1, list: { v: ['–'] }, arr: AB(['3', '8'], ['5', '6']) },
        { at: 2, ln: 2, list: { v: ['–'], ptr: { tail: 0 } } },
        { at: 4, ln: 3 },
        { at: 6.6, list: { v: ['–'], ptr: { tail: 0 }, hl: [0] } },
      ],
      say: 'A dummy helper starts the answer, so the first link works like every other. tail marks the last node.',
      cap: [[5, 'dummy is not in the answer']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Link the {smaller} front',
      code: ['while (a != NULL && b != NULL) {', '  if (a->data <= b->data) {', '    tail->next = a; a = a->next;', '  } else {', '    tail->next = b; b = b->next;', '  }', '  tail = tail->next;', '}'],
      steps: [
        { at: 0.3, ln: 1, list: { v: ['–'], ptr: { tail: 0 } }, arr: AB(['3', '8'], ['5', '6'], true) },
        { at: 1, ln: 2 },
        { at: 3.4, ln: 3, list: { v: ['–', '3'], ptr: { tail: 0 }, hl: [1] }, arr: AB(['8'], ['5', '6'], true) },
        { at: 4.8, ln: 7, list: { v: ['–', '3'], ptr: { tail: 1 } } },
        { at: 6, ln: 5, list: { v: ['–', '3', '5'], ptr: { tail: 1 }, hl: [2] }, arr: AB(['8'], ['6'], true) },
        { at: 6.5, ln: 7, list: { v: ['–', '3', '5'], ptr: { tail: 2 } } },
        { at: 7, ln: 5, list: { v: ['–', '3', '5', '6'], ptr: { tail: 2 }, hl: [3] }, arr: AB(['8'], [], true) },
        { at: 7.5, ln: 7, list: { v: ['–', '3', '5', '6'], ptr: { tail: 3 } } },
        { at: 8.6, list: { v: ['–', '3', '5', '6'], ptr: { tail: 3 }, ok: [1, 2, 3] } },
        { at: 10.4, ln: 1 },
      ],
      say: 'Compare the two fronts. 3 is smaller, so tail links 3. Then 5, then 6. Each time, tail moves to the new last node.',
      cap: [[11.4, 'No new nodes, just links']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Glue on the {rest}',
      code: ['tail->next = (a != NULL) ? a : b;', 'return dummy.next;'],
      steps: [
        { at: 0.3, list: { v: ['–', '3', '5', '6'], ptr: { tail: 3 } }, arr: AB(['8'], []) },
        { at: 1.4, ln: 1 },
        { at: 3, list: { v: ['–', '3', '5', '6', '8'], ptr: { tail: 3 }, hl: [4] }, arr: null },
        { at: 5, ln: 2, list: { v: ['3', '5', '6', '8'], ptr: { head: 0 }, ok: [0, 1, 2, 3] } },
      ],
      say: 'b is empty, so glue on what is left of a. Return dummy dot next.',
      cap: [[6.6, 'Sorted: 3 5 6 8']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Merge in {one walk}',
      lines: [
        ['`<=`', 'link the smaller front'],
        ['`tail = tail->next`', 'tail moves each round'],
        ['`dummy.next`', 'the real first node'],
      ],
      say: 'Link the smaller front, move tail, glue the rest.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['while (a != NULL && b != NULL) {', '  if (a->data >= b->data) {', '    tail->next = a; a = a->next;', '  } else {', '    tail->next = b; b = b->next;', '  }', '  tail = tail->next;', '}'],
      bad: 2,
      options: ['  if (a->data <= b->data) {', '  if (a->data == b->data) {'],
      answer: 0,
      why: 'Each round must link the smaller front. With >= the bigger front goes first, so the answer is not sorted.',
      say: 'Bug hunt! The merged list is not sorted. Tap the right fix.',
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

struct node *merge(struct node *a, struct node *b) {
    struct node dummy;
    struct node *tail = &dummy;
    dummy.next = NULL;
    while (a != NULL && b != NULL) {
        if (a->data <= b->data) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
        }
        tail = tail->next;
    }
    tail->next = (a != NULL) ? a : b;
    return dummy.next;
}

int main() {
    struct node *a = NULL;
    struct node *b = NULL;
    a = push(a, 15);
    a = push(a, 8);
    a = push(a, 3);
    b = push(b, 20);
    b = push(b, 6);
    b = push(b, 5);
    struct node *m = merge(a, b);
    for (struct node *p = m; p != NULL; p = p->next)
        printf("%d -> ", p->data);
    printf("NULL\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['struct node dummy;', 'struct node *tail = &dummy;', '// ...merge loop...', 'return &dummy;'],
      bad: 4,
      options: ['return dummy.next;', 'return tail;'],
      answer: 0,
      why: 'dummy is only a helper with garbage data, and it lives on the stack. The real first node is dummy.next.',
    },
    {
      code: ['// ...merge loop...', 'tail->next = NULL;', 'return dummy.next;'],
      bad: 2,
      options: ['tail->next = (a != NULL) ? a : b;', 'tail->next = a;'],
      answer: 0,
      why: 'The loop stops when one list is empty. The other may still have nodes, so glue them on.',
    },
  ],
};
export default short;
