import type { Short } from '../types';

const L5 = ['10', '20', '30', '40', '50'];
const P5 = ['1', '2', '3', '2', '1'];

const short: Short = {
  slug: 'linked-list-interview',
  title: 'Top 3 linked list problems',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Remove the {2nd from the end}, in one pass?',
      options: ['Impossible', 'Count, then walk', 'Two pointers'],
      answer: 2,
      say: 'Remove the second node from the end in one single walk. How?',
      cap: [[4.6, 'A gap of 2. Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A college {treasure hunt}',
      pic: 'map',
      cards: [
        ['Each clue → the next', 'node and next'],
        ['2nd clue from the end', 'nth from end'],
        ['The middle clue', 'middle node'],
        ['MALAYALAM', 'palindrome'],
      ],
      say: 'Each clue leads only forward. Puzzles: nth from the end, the middle, a palindrome.',
      cap: [[6.4, 'No walking backwards']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Problem 1: {nth from end}',
      code: [
        'fast = head; slow = head;',
        'for (i = 0; i < n; i++)',
        '    fast = fast->next;',
        'while (fast->next != NULL) {',
        '    fast = fast->next;',
        '    slow = slow->next;',
        '}',
        'slow->next = slow->next->next;',
      ],
      steps: [
        { at: 0.2, ln: 1, list: { v: L5, ptr: { slow: 0, fast: 0 }, hl: [0] } },
        { at: 0.9, ln: 3, list: { v: L5, ptr: { slow: 0, fast: 1 }, hl: [1] } },
        { at: 1.5, list: { v: L5, ptr: { slow: 0, fast: 2 }, hl: [2] } },
        { at: 2.4, ln: 4 },
        { at: 3.2, ln: 5, list: { v: L5, ptr: { slow: 1, fast: 3 }, hl: [1, 3] } },
        { at: 4.4, ln: 6, list: { v: L5, ptr: { slow: 2, fast: 4 }, hl: [2, 4] } },
        { at: 5.6, ln: 4, check: ['fast->next != NULL', false] },
        { at: 8.2, check: null, list: { v: L5, ptr: { slow: 2, fast: 4 }, hl: [3] } },
        { at: 11.2, ln: 8, list: { v: ['10', '20', '30', '50'], ptr: { slow: 2 }, ok: [0, 1, 2, 3] } },
      ],
      say: 'Send fast 2 ahead, then move both until fast is the last node. The gap stays 2, so slow stops just before 40. Skip it.',
      cap: [[6.6, 'The gap of 2 never changes']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Problem 2: the {middle}',
      code: ['slow = head; fast = head;', 'while (fast && fast->next) {', '    slow = slow->next;', '    fast = fast->next->next;', '}', 'printf("%d", slow->data);'],
      steps: [
        { at: 0.2, ln: 1, list: { v: P5, ptr: { slow: 0, fast: 0 }, hl: [0] }, out: '' },
        { at: 1.2, ln: 4, list: { v: P5, ptr: { slow: 1, fast: 2 }, hl: [1, 2] } },
        { at: 2.6, ln: 4, list: { v: P5, ptr: { slow: 2, fast: 4 }, hl: [2, 4] } },
        { at: 4.2, ln: 2, check: ['fast && fast->next', false] },
        { at: 6, ln: 6, check: null, list: { v: P5, ptr: { slow: 2 }, hl: [2] }, out: '3' },
      ],
      say: 'Slow takes 1 step, fast takes 2. When fast reaches the end, slow is in the middle.',
      cap: [[6.8, 'Half the speed = halfway']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Problem 3: {palindrome}',
      code: [
        'second = reverse(slow->next);',
        'p1 = head; p2 = second;',
        'while (p2 != NULL) {',
        '    if (p1->data != p2->data)',
        '        return 0;',
        '    p1 = p1->next; p2 = p2->next;',
        '}',
        'return 1;',
      ],
      steps: [
        { at: 0.2, ln: 1, list: { v: P5, ptr: { slow: 2 }, hl: [3, 4] } },
        {
          at: 1.6,
          ln: 2,
          list: null,
          arr: [
            { name: 'head', v: ['1', '2', '3'], ptr: { p1: 0 } },
            { name: 'second (reversed)', v: ['1', '2'], ptr: { p2: 0 } },
          ],
        },
        {
          at: 3,
          ln: 4,
          arr: [
            { name: 'head', v: ['1', '2', '3'], ptr: { p1: 0 }, hl: [0] },
            { name: 'second (reversed)', v: ['1', '2'], ptr: { p2: 0 }, hl: [0] },
          ],
          check: ['1 != 1', false],
        },
        {
          at: 4.4,
          ln: 6,
          arr: [
            { name: 'head', v: ['1', '2', '3'], ptr: { p1: 1 }, hl: [1], ok: [0] },
            { name: 'second (reversed)', v: ['1', '2'], ptr: { p2: 1 }, hl: [1], ok: [0] },
          ],
          check: null,
        },
        { at: 4.9, ln: 4, check: ['2 != 2', false] },
        {
          at: 6.3,
          ln: 8,
          check: null,
          arr: [
            { name: 'head', v: ['1', '2', '3'], ok: [0, 1] },
            { name: 'second (reversed)', v: ['1', '2'], ok: [0, 1] },
          ],
        },
      ],
      say: 'Reverse the second half, then compare pairs: 1 with 1, 2 with 2. All match, return 1.',
      cap: [[7, 'Same both ways!']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Two {pointers} win',
      lines: [
        ['nth from end', 'fast n ahead, move both'],
        ['middle', 'slow 1 step, fast 2'],
        ['palindrome', 'middle, reverse, compare'],
      ],
      say: 'A gap of n, slow and fast, reverse and compare.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['for (i = 0; i < n; i++)', '    fast = fast->next;', 'while (fast != NULL) {', '    fast = fast->next;', '    slow = slow->next;', '}', 'slow->next = slow->next->next;'],
      bad: 3,
      options: ['while (fast->next != NULL) {', 'while (slow != NULL) {'],
      answer: 0,
      why: 'To unlink a node we need the node BEFORE it. Stop when fast is the last node, so slow stops just before the target.',
      say: 'Bug hunt! This removes the node one place too far. Tap the fix.',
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

// adds x at the FRONT and returns the new head
struct node *push(struct node *head, int x) {
    struct node *n = malloc(sizeof(struct node));
    n->data = x;
    n->next = head;
    return n;
}

void printList(struct node *head) {
    for (struct node *p = head; p != NULL; p = p->next)
        printf("%d -> ", p->data);
    printf("NULL\\n");
}

// slow 1 step, fast 2 steps
int middle(struct node *head) {
    struct node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow->data;
}

// fast goes n ahead, then both move
struct node *removeNth(struct node *head, int n) {
    struct node *fast = head, *slow = head;
    for (int i = 0; i < n; i++) fast = fast->next;
    if (fast == NULL) {          // n = length: remove the first node
        struct node *t = head->next;
        free(head);
        return t;
    }
    while (fast->next != NULL) {
        fast = fast->next;
        slow = slow->next;
    }
    struct node *gone = slow->next;
    slow->next = gone->next;
    free(gone);
    return head;
}

int main() {
    struct node *head = NULL;
    head = push(head, 50);
    head = push(head, 40);
    head = push(head, 30);
    head = push(head, 20);
    head = push(head, 10);
    printList(head);
    printf("middle = %d\\n", middle(head));
    head = removeNth(head, 2);
    printList(head);
    return 0;
}`,
  },
  more: [
    {
      code: ['while (fast && fast->next) {', '    slow = slow->next;', '    fast = fast->next;', '}'],
      bad: 3,
      options: ['    fast = fast->next->next;', '    slow = slow->next->next;'],
      answer: 0,
      why: 'fast must take 2 steps for every 1 step of slow. Then slow is halfway when fast reaches the end.',
    },
    {
      code: ['second = slow->next;', 'p1 = head; p2 = second;', 'while (p2 != NULL) {', '    if (p1->data != p2->data) return 0;', '    p1 = p1->next; p2 = p2->next;', '}'],
      bad: 1,
      options: ['second = reverse(slow->next);', 'second = head;'],
      answer: 0,
      why: 'A list cannot walk backwards. Reverse the second half first, so p2 walks in from the end.',
    },
  ],
};
export default short;
