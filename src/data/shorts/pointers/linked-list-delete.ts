import type { Short } from '../types';

const short: Short = {
  slug: 'linked-list-delete',
  title: 'Linked list: delete',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'To delete {30}, whose arrow changes?',
      code: ['// head → 10 → 20 → 30 → 40 → NULL'],
      options: ["20's arrow", "30's arrow", "40's arrow"],
      answer: 0,
      say: 'To remove 30 from this list, whose arrow must change?',
      cap: [[4.6, 'The node before it']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The class {phone chain}',
      pic: 'phone',
      cards: [
        ['Each parent calls next', 'node → next'],
        ['One parent leaves', 'delete cur'],
        ['One before calls after', 'prev->next = cur->next'],
        ['Delete the number', 'free(cur)'],
      ],
      say: 'Each parent calls the next. If one leaves, the one before calls the one after.',
      cap: [[6.5, 'Skip first, then remove']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Find it with {prev} and {cur}',
      code: ['struct node *prev = head;', 'struct node *cur = head->next;', 'while (cur != NULL && cur->data != x) {', '  prev = cur;', '  cur = cur->next;', '}'],
      steps: [
        { at: 0.3, list: { v: ['10', '20', '30', '40'], ptr: { head: 0 } } },
        { at: 3, ln: 1, list: { v: ['10', '20', '30', '40'], ptr: { head: 0, prev: 0 } } },
        { at: 3.8, ln: 2, list: { v: ['10', '20', '30', '40'], ptr: { head: 0, prev: 0, cur: 1 } } },
        { at: 5, ln: 3 },
        { at: 5.6, ln: 4, list: { v: ['10', '20', '30', '40'], ptr: { head: 0, prev: 1, cur: 1 } } },
        { at: 6.3, ln: 5, list: { v: ['10', '20', '30', '40'], ptr: { head: 0, prev: 1, cur: 2 } } },
        { at: 7.4, ln: 3, list: { v: ['10', '20', '30', '40'], ptr: { head: 0, prev: 1, cur: 2 }, hl: [2] }, check: ['cur->data != x', false] },
      ],
      say: 'Only the node before can skip 30, so we walk two pointers, prev one step behind cur, until cur reaches 30.',
      cap: [[9.5, 'prev stays one behind cur']],
    },
    {
      kind: 'watch',
      d: 10,
      head: '{Skip} it, then free it',
      code: ['prev->next = cur->next;', 'free(cur);'],
      steps: [
        { at: 0.3, ln: 1, list: { v: ['10', '20', '30', '40'], ptr: { prev: 1, cur: 2 }, hl: [2] } },
        { at: 2.4, list: { v: ['10', '20', '40'], ptr: { prev: 1 } }, vars: [{ n: 'cur', v: '→30', s: 'hot' }] },
        { at: 5.8, ln: 2 },
        { at: 6.8, vars: [{ n: 'cur', v: 'freed', s: 'bad' }] },
      ],
      say: 'prev arrow next skips to 40, so 30 is out of the chain. Only then, free cur.',
      cap: [[8.2, 'Unlink first, free last']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Deleting the {first} node',
      code: ['struct node *t = head;', 'head = head->next;', 'free(t);'],
      steps: [
        { at: 0.3, ln: 1, list: { v: ['10', '20', '40'], ptr: { head: 0, t: 0 } } },
        { at: 2.6, ln: 2, list: { v: ['10', '20', '40'], ptr: { t: 0, head: 1 } } },
        { at: 4.4, ln: 3 },
        { at: 5.2, list: { v: ['20', '40'], ptr: { head: 0 } } },
      ],
      say: 'First node? No prev, so head moves on, then free the old node.',
      cap: [[6, 'head changes here']],
    },
    {
      kind: 'rule',
      d: 7,
      head: '{Skip}, then free',
      lines: [
        ['`prev->next = cur->next`', 'skip over cur'],
        ['`free(cur)`', 'only after unlinking'],
        ['`head = head->next`', 'when deleting the first'],
      ],
      say: 'Skip the node, then free it. Deleting the first node moves head.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['struct node *prev = head;', 'struct node *cur = head->next;', 'while (cur->data != x) {', '  prev = cur;', '  cur = cur->next;', '}'],
      bad: 3,
      options: ['while (cur != NULL && cur->data != x) {', 'while (cur->data == x) {'],
      answer: 0,
      why: 'If x is not in the list, cur becomes NULL and cur->data crashes. With &&, cur != NULL is checked first.',
      say: 'Bug hunt! Deleting 99, which is not in the list, crashes. Tap the fix.',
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

struct node *deleteValue(struct node *head, int x) {
    if (head == NULL) return NULL;
    if (head->data == x) {
        struct node *t = head;
        head = head->next;
        free(t);
        return head;
    }
    struct node *prev = head;
    struct node *cur = head->next;
    while (cur != NULL && cur->data != x) {
        prev = cur;
        cur = cur->next;
    }
    if (cur != NULL) {
        prev->next = cur->next;
        free(cur);
    }
    return head;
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
    head = deleteValue(head, 30);
    show(head);
    head = deleteValue(head, 10);
    show(head);
    head = deleteValue(head, 99);
    show(head);
    return 0;
}`,
  },
  more: [
    {
      code: ['prev->next = cur;', 'free(cur);'],
      bad: 1,
      options: ['prev->next = cur->next;', 'prev = cur->next;'],
      answer: 0,
      why: 'prev must skip over cur to the node after it. With prev->next = cur, the freed node stays in the chain.',
    },
    {
      code: ['struct node *t = head;', 'head = t;', 'free(t);'],
      bad: 2,
      options: ['head = head->next;', 'head = NULL;'],
      answer: 0,
      why: 'head must move on to the second node before the first one is freed.',
    },
  ],
};
export default short;
