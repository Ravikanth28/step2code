import type { Short } from '../types';

const WALK = ['struct node *slow = head, *fast = head;', 'while (fast != NULL &&', '       fast->next != NULL) {', '  slow = slow->next;', '  fast = fast->next->next;', '}', 'printf("%d", slow->data);'];
const FIVE = ['11', '22', '33', '44', '55'];
const FOUR = ['11', '22', '33', '44'];

const short: Short = {
  slug: 'fast-slow-pointers',
  title: 'Fast and slow pointers',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'fast reaches the end. Where is {slow}?',
      code: ['// 11 → 22 → 33 → 44 → 55 → NULL', '// slow: 1 step, fast: 2 steps'],
      options: ['22', '33', '44'],
      answer: 1,
      say: 'slow steps one, fast steps two. When fast ends, where is slow?',
      cap: [[4.6, 'Exactly halfway']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Two walkers in the {park}',
      pic: 'footprints',
      pic2: 'repeat',
      cards: [
        ['Uncle: 1 step', 'slow = slow->next'],
        ['Jogger: 2 steps', 'fast->next->next'],
        ['Straight road ends', 'fast hits NULL'],
        ['Round track: they meet', 'slow == fast: loop'],
      ],
      say: 'Uncle walks one step, the jogger two. On a round track, the jogger catches up.',
      cap: [[6.5, 'Two speeds, one pass']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'fast ends, slow is the {middle}',
      code: WALK,
      steps: [
        { at: 0.3, ln: 1, list: { v: FIVE, ptr: { slow: 0, fast: 0 } } },
        { at: 2.3, ln: 2 },
        { at: 3.4, ln: 4, list: { v: FIVE, ptr: { slow: 1, fast: 0 } } },
        { at: 4.8, ln: 5, list: { v: FIVE, ptr: { slow: 1, fast: 2 } } },
        { at: 6, ln: 2 },
        { at: 6.4, ln: 4, list: { v: FIVE, ptr: { slow: 2, fast: 2 } } },
        { at: 6.8, ln: 5, list: { v: FIVE, ptr: { slow: 2, fast: 4 } } },
        { at: 7.6, ln: 3 },
        { at: 9.6, ln: 7, list: { v: FIVE, ptr: { slow: 2, fast: 4 }, ok: [2] }, out: '33' },
      ],
      say: 'Both start at head. Each round, slow moves one, fast moves two. When fast hits the end, slow is the middle, 33.',
      cap: [[10.2, 'One pass, no counting']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Even count? Test {fast} first',
      code: WALK,
      steps: [
        { at: 0.3, ln: 1, list: { v: FOUR, ptr: { slow: 0, fast: 0 } } },
        { at: 1, ln: 4, list: { v: FOUR, ptr: { slow: 1, fast: 0 } } },
        { at: 1.5, ln: 5, list: { v: FOUR, ptr: { slow: 1, fast: 2 } } },
        { at: 2, ln: 4, list: { v: FOUR, ptr: { slow: 2, fast: 2 } } },
        { at: 2.5, ln: 5, list: { v: FOUR, ptr: { slow: 2 } } },
        { at: 3.2, ln: 2, check: ['fast != NULL', false] },
        { at: 6.6, ln: 7, list: { v: FOUR, ptr: { slow: 2 }, ok: [2] }, check: null, out: '33' },
      ],
      say: 'With four nodes, fast becomes NULL. The fast not equal NULL test stops the loop.',
      cap: [[7.6, 'Even: the second middle']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'A {loop}? They will meet',
      code: ['struct node *slow = head, *fast = head;', 'while (fast != NULL &&', '       fast->next != NULL) {', '  slow = slow->next;', '  fast = fast->next->next;', '  if (slow == fast) return 1;', '}', 'return 0;'],
      steps: [
        { at: 0.3, ln: 1, list: { v: FOUR, circular: true, ptr: { slow: 0, fast: 0 } } },
        { at: 2.4, ln: 5, list: { v: FOUR, circular: true, ptr: { slow: 1, fast: 2 } } },
        { at: 3.6, list: { v: FOUR, circular: true, ptr: { slow: 2, fast: 0 } } },
        { at: 4.8, list: { v: FOUR, circular: true, ptr: { slow: 3, fast: 2 } } },
        { at: 6, list: { v: FOUR, circular: true, ptr: { slow: 0, fast: 0 } } },
        { at: 6.6, ln: 6, list: { v: FOUR, circular: true, ptr: { slow: 0, fast: 0 }, hl: [0] }, check: ['slow == fast', true] },
      ],
      say: 'If 44 links back to 11, fast keeps going round, catches slow, and they meet: a loop!',
      cap: [[8.6, 'Met: return 1']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Two speeds, {one pass}',
      lines: [
        ['`slow = slow->next`', '1 step'],
        ['`fast->next->next`', '2 steps'],
        ['`slow == fast`', 'there is a loop'],
      ],
      say: 'Middle when fast ends, a loop when they meet.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['struct node *slow = head, *fast = head;', 'while (fast != NULL &&', '       fast->next != NULL) {', '  slow = slow->next;', '  fast = fast->next;', '  if (slow == fast) return 1;', '}', 'return 0;'],
      bad: 5,
      options: ['  fast = fast->next->next;', '  fast = head->next;'],
      answer: 0,
      why: 'With one step each, slow and fast move together, so slow == fast at once, loop or not. fast must take two steps.',
      say: 'Bug hunt! This finds a loop even in a normal list. Tap the fix.',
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

struct node *middle(struct node *head) {
    struct node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

int hasLoop(struct node *head) {
    struct node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return 1;
    }
    return 0;
}

int main() {
    struct node *head = NULL;
    head = push(head, 55);
    head = push(head, 44);
    head = push(head, 33);
    head = push(head, 22);
    head = push(head, 11);
    printf("middle = %d\\n", middle(head)->data);
    printf("loop? %d\\n", hasLoop(head));

    // make a loop: the last node points back to the first
    struct node *last = head;
    while (last->next != NULL) last = last->next;
    last->next = head;
    printf("loop now? %d\\n", hasLoop(head));
    return 0;
}`,
  },
  more: [
    {
      code: ['while (fast != NULL ||', '       fast->next != NULL) {', '  slow = slow->next;', '  fast = fast->next->next;', '}'],
      bad: 1,
      options: ['while (fast != NULL &&', 'while (slow != NULL ||'],
      answer: 0,
      why: 'With ||, a NULL fast still goes on to test fast->next, which crashes. Both must be true, so use &&.',
    },
    {
      code: ['while (fast != NULL &&', '       fast->next != NULL) {', '  slow = slow->next;', '  fast = fast->next->next;', '}', 'return fast;'],
      bad: 6,
      options: ['return slow;', 'return head;'],
      answer: 0,
      why: 'fast is at the end. slow went half as far, so slow is the middle.',
    },
  ],
};
export default short;
