import type { Short } from '../types';

const INSERT = ['int h = key % SIZE;', 'struct node *n =', '    malloc(sizeof(struct node));', 'n->key = key;', 'n->next = table[h];', 'table[h] = n;'];
const EMPTY: string[][] = [[], [], [], [], []];
const FULL: string[][] = [['15'], [], ['7', '12'], [], ['9']];

const short: Short = {
  slug: 'hash-table-chaining',
  title: 'Hash table with chaining',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '12 and 7 both hash to {bucket 2}. Then?',
      options: ['7 overwrites 12', 'Both stay, chained', 'Error'],
      answer: 1,
      say: '12 and 7 both land in bucket 2. What happens?',
      cap: [[4.6, 'Both stay. Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The temple {shoe stand}',
      pic: 'footprints',
      cards: [
        ['Token number', 'key'],
        ['Token % 5 → shelf', 'hash(key)'],
        ['Pairs on one shelf', 'a chain'],
        ['Check one shelf only', 'fast search'],
      ],
      say: 'Temple shoe stand: token mod 5 picks your shelf, and many pairs share one shelf.',
      cap: [[6.4, 'Shelf = bucket']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'The hash picks the {bucket}',
      code: ['int keys[] = {12, 7, 15};', 'for (int i = 0; i < 3; i++)', '    printf("%d ", keys[i] % 5);'],
      steps: [
        { at: 0.2, ln: 1, buckets: { v: EMPTY }, out: '' },
        { at: 1, ln: 2 },
        { at: 2.4, ln: 3, vars: [{ n: 'key', v: '12' }, { n: 'key % 5', v: '2', s: 'hot' }], buckets: { v: EMPTY, hl: 2 }, out: '2' },
        { at: 4.5, vars: [{ n: 'key', v: '7' }, { n: 'key % 5', v: '2', s: 'hot' }], buckets: { v: EMPTY, hl: 2 }, out: '2 2' },
        { at: 6.2, vars: [{ n: 'key', v: '15' }, { n: 'key % 5', v: '0', s: 'hot' }], buckets: { v: EMPTY, hl: 0 }, out: '2 2 0' },
      ],
      say: 'Hash: key mod 5. 12 lands in bucket 2, 7 in 2 too, 15 in 0.',
      cap: [[7.4, '12 and 7: a collision']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Join the {front} of the chain',
      code: INSERT,
      steps: [
        { at: 0.2, ln: 1, vars: [{ n: 'key', v: '12' }, { n: 'h', v: '2' }], buckets: { v: EMPTY } },
        { at: 1.4, ln: 2 },
        { at: 2.4, ln: 4 },
        { at: 3.2, ln: 5 },
        { at: 4.6, ln: 6, buckets: { v: [[], [], ['12'], [], []], hl: 2 } },
        { at: 6.6, ln: 1, vars: [{ n: 'key', v: '7' }, { n: 'h', v: '2' }] },
        { at: 7.4, ln: 5, vars: [{ n: 'key', v: '7' }, { n: 'h', v: '2' }, { n: 'n->next', v: '12', s: 'hot' }] },
        { at: 8.8, ln: 6, buckets: { v: [[], [], ['7', '12'], [], []], hl: 2 } },
        { at: 10.4, ln: null, vars: null },
      ],
      say: 'The new node joins the front of its chain. 12 goes into bucket 2, then 7 goes in front of 12. Nothing is lost.',
      cap: [[10.6, 'Collision? Just chain it']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Search {one bucket} only',
      code: ['struct node *p = table[key % SIZE];', 'while (p != NULL) {', '    if (p->key == key) return 1;', '    p = p->next;', '}', 'return 0;'],
      steps: [
        { at: 0.2, ln: 1, buckets: { v: FULL } },
        { at: 1.6, buckets: { v: FULL, hl: 2 } },
        { at: 3.2, ln: 2 },
        { at: 4.6, ln: 3, check: ['7 == 12', false] },
        { at: 5.4, ln: 4, check: null },
        { at: 5.8, ln: 3, check: ['12 == 12', true] },
      ],
      say: 'To find 12, jump to bucket 2 and walk its chain: 7, no, 12, found. Other buckets are never touched.',
      cap: [
        [0.3, 'Table after 12, 7, 15, 9'],
        [7.4, 'Only bucket 2 is checked'],
      ],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`key % SIZE`', 'which bucket'],
        ['`n->next = table[h]`', 'link the old chain'],
        ['`table[h] = n`', 'new node in front'],
        ['search', 'one chain only'],
      ],
      say: 'Hash picks the bucket, link in front, search only that chain.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int h = key % SIZE;', 'struct node *n =', '    malloc(sizeof(struct node));', 'n->key = key;', 'n->next = NULL;', 'table[h] = n;'],
      bad: 5,
      options: ['n->next = table[h];', 'n->next = n;'],
      answer: 0,
      why: 'n must link to the old chain first. With NULL, the keys already in that bucket are lost.',
      say: 'Bug hunt! After a collision, the old keys vanish. Tap the fix.',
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
#define SIZE 5

struct node {
    int key;
    struct node *next;
};
struct node *table[SIZE];          // one chain per bucket

int hash(int key) { return key % SIZE; }

void insert(int key) {
    int h = hash(key);             // which bucket?
    struct node *n = malloc(sizeof(struct node));
    n->key = key;
    n->next = table[h];            // n goes in FRONT of that chain
    table[h] = n;
}

int search(int key) {
    for (struct node *p = table[hash(key)]; p != NULL; p = p->next)
        if (p->key == key) return 1;   // found
    return 0;                          // not in this chain
}

int main() {
    for (int i = 0; i < SIZE; i++) table[i] = NULL;
    insert(12);
    insert(7);
    insert(15);
    insert(9);
    for (int b = 0; b < SIZE; b++) {
        printf("bucket %d:", b);
        for (struct node *p = table[b]; p != NULL; p = p->next)
            printf(" %d", p->key);
        printf("\\n");
    }
    printf("search 12: %d\\n", search(12));
    printf("search 17: %d\\n", search(17));
    return 0;
}`,
  },
  more: [
    {
      code: ['int h = key / SIZE;', 'n->next = table[h];', 'table[h] = n;'],
      bad: 1,
      options: ['int h = key % SIZE;', 'int h = key * SIZE;'],
      answer: 0,
      why: 'key / SIZE can be 5 or more, outside the table. The remainder key % SIZE is always 0 to SIZE - 1.',
    },
    {
      code: ['struct node *p = table[key % SIZE];', 'while (p != NULL) {', '    if (p->key = key) return 1;', '    p = p->next;', '}', 'return 0;'],
      bad: 3,
      options: ['    if (p->key == key) return 1;', '    if (p == key) return 1;'],
      answer: 0,
      why: '= stores key into the node, so the test is true for any non-zero key. Use == to compare.',
    },
  ],
};
export default short;
