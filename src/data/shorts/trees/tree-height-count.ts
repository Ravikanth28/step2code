import type { Short } from '../types';

// the tree on screen: 50 (30 (20, 40 (35, -)), 70 (-, 80)), level order (null = no node)
// height 4, count 7, leaves 20, 35, 80
const T = ['50', '30', '70', '20', '40', null, '80', null, null, '35'];
const ALL = [0, 1, 2, 3, 4, 6, 9];

const short: Short = {
  slug: 'tree-height-count',
  title: 'Height, count and leaves',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'An {empty} tree (NULL). Its height?',
      options: ['0', '1'],
      answer: 0,
      say: 'An empty tree, just NULL. What is its height?',
      cap: [[4.6, 'No levels, so 0']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The hostel {headcount}',
      pic: 'checklist',
      cards: [
        ['Ask the two below', 'call left, right'],
        ['Add their answers', 'a + b'],
        ['Plus one for me', '1 + a + b'],
        ['Nobody there', 'NULL gives 0'],
      ],
      say: 'Hostel headcount. Each leader asks the two below, then adds their answers plus one.',
    },
    {
      kind: 'watch',
      d: 12,
      head: '{count}: ask both sides',
      code: ['int count(struct node *r) {', '    if (r == NULL) return 0;', '    return 1 + count(r->left)', '             + count(r->right);', '}'],
      steps: [
        { at: 0.3, ln: 2, tree: { v: T } },
        { at: 1.4, ln: 3 },
        { at: 2.2, ln: 4 },
        { at: 3.6, tree: { v: T, hl: [1, 3, 4, 9] }, vars: [{ n: 'count(30)', v: '4', s: 'hot' }] },
        {
          at: 4.9,
          tree: { v: T, hl: [2, 6] },
          vars: [
            { n: 'count(30)', v: '4' },
            { n: 'count(70)', v: '2', s: 'hot' },
          ],
        },
        { at: 6.2, ln: 3, tree: { v: T, cur: 0 } },
        {
          at: 8.3,
          tree: { v: T, ok: ALL },
          vars: [
            { n: 'count(30)', v: '4' },
            { n: 'count(70)', v: '2' },
            { n: 'count(50)', v: '7', s: 'good' },
          ],
        },
      ],
      say: 'NULL gives 0, otherwise ask both sides. Left says 4, right says 2, plus 1 for the root, 7.',
      cap: [[9.6, '1 + 4 + 2 = 7']],
    },
    {
      kind: 'watch',
      d: 12,
      head: '{height}: the taller side',
      code: [
        'int height(struct node *r) {',
        '    if (r == NULL) return 0;',
        '    int hl = height(r->left);',
        '    int hr = height(r->right);',
        '    return 1 + (hl > hr ? hl : hr);',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T } },
        { at: 0.9, ln: 3 },
        { at: 1.3, ln: 4 },
        { at: 2.2, ln: 5 },
        { at: 4.5, ln: 3, tree: { v: T, hl: [1, 4, 9] }, vars: [{ n: 'hl', t: 'int', v: '3', s: 'hot' }] },
        {
          at: 6.2,
          ln: 4,
          tree: { v: T, hl: [2, 6] },
          vars: [
            { n: 'hl', t: 'int', v: '3' },
            { n: 'hr', t: 'int', v: '2', s: 'hot' },
          ],
        },
        { at: 7.5, ln: 5, tree: { v: T, cur: 0 } },
        {
          at: 9.6,
          tree: { v: T, ok: [0, 1, 4, 9] },
          vars: [
            { n: 'hl', t: 'int', v: '3', s: 'good' },
            { n: 'hr', t: 'int', v: '2' },
            { n: 'height', v: '4', s: 'good' },
          ],
        },
      ],
      say: 'height asks both sides, but keeps the taller one. Left is 3 levels, right is 2, so 1 plus 3 is 4.',
      cap: [[10.4, '4 levels: height 4']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Count the {leaves}',
      code: [
        'int leaves(struct node *r) {',
        '    if (r == NULL) return 0;',
        '    if (!r->left && !r->right) return 1;',
        '    return leaves(r->left)',
        '         + leaves(r->right);',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 3, tree: { v: T } },
        { at: 1.3, ln: 2 },
        { at: 2.7, ln: 4 },
        { at: 5.3, tree: { v: T, ok: [3] } },
        { at: 5.8, tree: { v: T, ok: [3, 9] } },
        { at: 6.2, tree: { v: T, ok: [3, 9, 6] } },
        { at: 7.0, vars: [{ n: 'leaves', v: '3', s: 'good' }] },
      ],
      say: 'Leaf gives 1, NULL gives 0, the rest add up. Here 20, 35, 80, so 3.',
      cap: [[7.6, 'Leaf: no left, no right']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'One {pattern}',
      lines: [
        ['NULL', 'return 0'],
        ['height', '1 + max(hl, hr)'],
        ['count', '1 + left + right'],
        ['leaves', 'leaf 1, else add'],
      ],
      say: 'Ask both children, then combine. NULL always gives 0.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'int height(struct node *r) {',
        '    if (r == NULL) return 0;',
        '    int hl = height(r->left);',
        '    int hr = height(r->right);',
        '    return 1 + hl + hr;',
        '}',
      ],
      bad: 5,
      options: ['    return 1 + (hl > hr ? hl : hr);', '    return hl + hr;'],
      answer: 0,
      why: 'Height follows only the taller side: 1 + the bigger of hl and hr. Adding both sides gives a number that is too big.',
      say: 'Bug hunt! This height comes out too big. Find the wrong line.',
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
    struct node *left;
    struct node *right;
};

struct node *newNode(int x) {
    struct node *n = malloc(sizeof(struct node));
    n->data = x;
    n->left = NULL;
    n->right = NULL;
    return n;
}

struct node *insert(struct node *root, int x) {
    if (root == NULL) return newNode(x);
    if (x < root->data) root->left = insert(root->left, x);
    else root->right = insert(root->right, x);
    return root;
}

int height(struct node *r) {
    if (r == NULL) return 0;
    int hl = height(r->left);
    int hr = height(r->right);
    return 1 + (hl > hr ? hl : hr);
}

int count(struct node *r) {
    if (r == NULL) return 0;
    return 1 + count(r->left) + count(r->right);
}

int leaves(struct node *r) {
    if (r == NULL) return 0;
    if (r->left == NULL && r->right == NULL) return 1;
    return leaves(r->left) + leaves(r->right);
}

int main() {
    struct node *root = NULL;
    root = insert(root, 50);
    root = insert(root, 30);
    root = insert(root, 70);
    root = insert(root, 20);
    root = insert(root, 40);
    root = insert(root, 80);
    root = insert(root, 35);
    printf("height: %d\\n", height(root));
    printf("count:  %d\\n", count(root));
    printf("leaves: %d\\n", leaves(root));
    return 0;
}`,
  },
  more: [
    {
      code: [
        'int leaves(struct node *r) {',
        '    if (r == NULL) return 1;',
        '    if (!r->left && !r->right) return 1;',
        '    return leaves(r->left)',
        '         + leaves(r->right);',
        '}',
      ],
      bad: 2,
      options: ['    if (r == NULL) return 0;', '    if (r == NULL) return -1;'],
      answer: 0,
      why: 'An empty spot is not a leaf. Returning 1 for NULL also counts every missing child.',
    },
    {
      code: ['int count(struct node *r) {', '    if (r == NULL) return 0;', '    return 1 + count(r->left)', '             + count(r->left);', '}'],
      bad: 4,
      options: ['             + count(r->right);', '             + 1;'],
      answer: 0,
      why: 'Count both subtrees, the left once and the right once. Counting the left twice skips the whole right side.',
    },
  ],
};
export default short;
