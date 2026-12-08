import type { Short } from '../types';

const short: Short = {
  slug: 'linked-list-insert',
  title: 'Linked list: insert',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Insert {n} after prev. Which line first?',
      options: ['n->next = prev->next;', 'prev->next = n;'],
      answer: 0,
      say: 'Adding a node in the middle. Which line must come first?',
      cap: [[4.6, 'Hold the rest first']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A new {bus stop} on the route',
      pic: 'bus',
      pic2: 'signpost',
      cards: [
        ['New stop', 'new node n'],
        ['Its board: next stop', 'n->next = prev->next'],
        ['Old board: new stop', 'prev->next = n'],
      ],
      say: 'Each board names the next stop. Paint the new board first, then the old one.',
      cap: [[6.5, 'Order matters']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'At the {front}: head moves',
      code: ['struct node *n = newNode(5);', 'n->next = head;', 'head = n;'],
      steps: [
        { at: 0.2, list: { v: ['10', '20', '40'], ptr: { head: 0 } } },
        { at: 0.5, ln: 1, vars: [{ n: 'n', t: 'new node', v: '5', s: 'hot' }] },
        { at: 2.5, ln: 2, vars: null, list: { v: ['5', '10', '20', '40'], ptr: { n: 0, head: 1 }, hl: [0] } },
        { at: 5.2, ln: 3, list: { v: ['5', '10', '20', '40'], ptr: { head: 0 }, ok: [0] } },
      ],
      say: 'At the front: the new node points to the old head, then head moves to the new node.',
      cap: [[7.8, 'head changes here']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'In the middle: {link first}',
      code: ['struct node *n = newNode(30);', 'n->next = prev->next;', 'prev->next = n;'],
      steps: [
        { at: 0.2, list: { v: ['10', '20', '40'], ptr: { prev: 1 } } },
        {
          at: 1,
          ln: 1,
          vars: [
            { n: 'n->next', v: 'NULL' },
            { n: 'prev->next', v: '→40' },
          ],
        },
        { at: 3.3, ln: 2 },
        {
          at: 5,
          vars: [
            { n: 'n->next', v: '→40', s: 'hot' },
            { n: 'prev->next', v: '→40' },
          ],
        },
        { at: 6.5, ln: 3 },
        {
          at: 8.8,
          vars: [
            { n: 'n->next', v: '→40' },
            { n: 'prev->next', v: '→30', s: 'hot' },
          ],
          list: { v: ['10', '20', '30', '40'], ptr: { prev: 1 }, ok: [2] },
        },
      ],
      say: 'In the middle: make node 30. First point it at the rest, 40. Only then does prev, 20, point to 30. No shifting!',
      cap: [[10.5, 'Only 2 arrows changed']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'At the {end}: walk first',
      code: ['struct node *t = head;', 'while (t->next != NULL)', '  t = t->next;', 't->next = n;'],
      steps: [
        { at: 0.2, ln: 1, list: { v: ['10', '20', '30', '40'], ptr: { t: 0 } } },
        { at: 1.4, ln: 3, list: { v: ['10', '20', '30', '40'], ptr: { t: 1 } } },
        { at: 2.2, list: { v: ['10', '20', '30', '40'], ptr: { t: 2 } } },
        { at: 3, list: { v: ['10', '20', '30', '40'], ptr: { t: 3 } } },
        { at: 3.6, ln: 2 },
        { at: 4.4, ln: 4, list: { v: ['10', '20', '30', '40', '50'], ptr: { t: 3 }, ok: [4] } },
      ],
      say: 'At the end: walk t to the last node, then hang n after it.',
      cap: [[5.8, 'Stop ON the last node']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Link the {rest} first',
      lines: [
        ['`n->next`', 'first: hold the rest'],
        ['`prev->next`', 'then: point to n'],
        ['`head`', 'moves only at the front'],
      ],
      say: 'Link to the rest first, then hook it in.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['struct node *n = newNode(30);', 'n->next = prev;', 'prev->next = n;'],
      bad: 2,
      options: ['n->next = prev->next;', 'n->next = NULL;'],
      answer: 0,
      why: 'n must point at the rest of the list (prev->next), not back at prev. Here 20 and 30 point at each other and 40 is lost.',
      say: 'Bug hunt! After this insert, the walk goes round forever. Tap the fix.',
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

struct node *newNode(int x) {
    struct node *n = malloc(sizeof(struct node));
    n->data = x;
    n->next = NULL;
    return n;
}

struct node *insertFront(struct node *head, int x) {
    struct node *n = newNode(x);
    n->next = head;
    return n;
}

void insertAfter(struct node *prev, int x) {
    struct node *n = newNode(x);
    n->next = prev->next;
    prev->next = n;
}

struct node *insertEnd(struct node *head, int x) {
    struct node *n = newNode(x);
    if (head == NULL) return n;
    struct node *t = head;
    while (t->next != NULL) t = t->next;
    t->next = n;
    return head;
}

int main() {
    struct node *head = NULL;
    head = insertEnd(head, 10);
    head = insertEnd(head, 20);
    head = insertEnd(head, 40);
    insertAfter(head->next, 30);
    head = insertFront(head, 5);
    for (struct node *p = head; p != NULL; p = p->next)
        printf("%d -> ", p->data);
    printf("NULL\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['struct node *n = newNode(5);', 'n->next = head;', 'head = n->next;'],
      bad: 3,
      options: ['head = n;', 'n = head;'],
      answer: 0,
      why: 'head must move to the new node. head = n->next leaves head where it was, so 5 never joins the list.',
    },
    {
      code: ['struct node *t = head;', 'while (t != NULL)', '  t = t->next;', 't->next = n;'],
      bad: 2,
      options: ['while (t->next != NULL)', 'while (t->next == NULL)'],
      answer: 0,
      why: 'Stop ON the last node. With t != NULL, t walks off the end and t->next crashes.',
    },
  ],
};
export default short;
