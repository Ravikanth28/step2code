import type { Short } from '../types';

// BST of 50, 30, 70, 20, 40 (level order), then the same tree after inserting 60
const T5 = ['50', '30', '70', '20', '40'];
const T6 = ['50', '30', '70', '20', '40', '60'];
// sorted inserts 10, 20, 30: every node goes right
const LINE = ['10', null, '20', null, null, null, '30'];

const short: Short = {
  slug: 'bst-insert-search',
  title: 'BST insert and search',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Where does {60} go?',
      code: ['// BST: 50 (30, 70)', 'root = insert(root, 60);'],
      options: ['left of 30', 'left of 70', 'right of 70'],
      answer: 1,
      say: 'In this search tree, where does 60 go?',
      cap: [[4.6, 'Bigger right, smaller left']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Colony {junction boards}',
      pic: 'signpost',
      pic2: 'house',
      cards: [
        ['Board says 50', 'node data'],
        ['Below 50: turn left', 'smaller → left'],
        ['Above 50: turn right', 'bigger → right'],
        ['Road ends', 'NULL: build here'],
      ],
      say: 'At every junction, smaller house numbers turn left, bigger ones turn right.',
      cap: [[6.8, 'Same rule at every node']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Insert {60}',
      code: [
        'struct node *insert(struct node *r,',
        '                    int x) {',
        '    if (r == NULL) return newNode(x);',
        '    if (x < r->data)',
        '        r->left = insert(r->left, x);',
        '    else r->right = insert(r->right, x);',
        '    return r;',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T5, cur: 0 }, stack: { title: 'call stack', v: ['insert(50)'], hl: 0 } },
        { at: 1.6, ln: 4 },
        { at: 2.8, ln: 6 },
        { at: 3.3, ln: 3, tree: { v: T5, cur: 2 }, stack: { title: 'call stack', v: ['insert(50)', 'insert(70)'], hl: 1 } },
        { at: 4.3, ln: 4 },
        { at: 5.6, ln: 5 },
        { at: 6.1, ln: 3, tree: { v: T5 }, stack: { title: 'call stack', v: ['insert(50)', 'insert(70)', 'insert(NULL)'], hl: 2 } },
        { at: 8.3, tree: { v: T6, hl: [5] } },
        { at: 9.3, ln: 5, stack: { title: 'call stack', v: ['insert(50)', 'insert(70)'], hl: 1 } },
        { at: 10.3, ln: 7, stack: { title: 'call stack', v: ['insert(50)'], hl: 0 } },
        { at: 11.3, ln: null, stack: null, tree: { v: T6, ok: [5] } },
      ],
      say: "Insert 60. Bigger than 50, go right. Smaller than 70, go left. NULL here, so newNode 60 hangs as 70's left child.",
      cap: [[12, 'Always: root = insert(root, x)']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Search {40}',
      code: [
        'struct node *p = root;',
        'while (p != NULL) {',
        '    if (x == p->data) return 1;',
        '    if (x < p->data) p = p->left;',
        '    else p = p->right;',
        '}',
        'return 0;',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T6, cur: 0 } },
        { at: 1.5, ln: 2 },
        { at: 2.0, ln: 4, check: ['40 < 50', true] },
        { at: 3.2, tree: { v: T6, cur: 1 } },
        { at: 4.3, ln: 4, check: ['40 < 30', false] },
        { at: 5.5, ln: 5, check: null },
        { at: 5.9, ln: 2, tree: { v: T6, cur: 4 } },
        { at: 7.0, ln: 3, tree: { v: T6, cur: 4, ok: [4] }, check: ['40 == 40', true] },
      ],
      say: 'Search 40. At 50, smaller, go left. At 30, bigger, go right. Found in three steps.',
      cap: [[8.8, 'One path, not every node']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Sorted input makes a {line}',
      code: ['root = insert(root, 10);', 'root = insert(root, 20);', 'root = insert(root, 30);'],
      steps: [
        { at: 0.3, ln: 1, tree: { v: ['10'] } },
        { at: 1.2, ln: 2, tree: { v: ['10', null, '20'] } },
        { at: 1.8, ln: 3, tree: { v: LINE } },
        { at: 4.0, ln: null, tree: { v: LINE, hl: [0, 2, 6] } },
      ],
      say: 'Sorted inserts, 10, 20, 30, all go right. A line, so search is slow.',
      cap: [[6.3, 'A line: search is O(n)']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'The {BST rule}',
      lines: [
        ['left', 'smaller values'],
        ['right', 'bigger values'],
        ['NULL', 'the new node goes here'],
      ],
      say: 'Smaller left, bigger right, and NULL means here.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['struct node *root = NULL;', 'insert(root, 50);', 'printf("%d", root->data);'],
      bad: 2,
      options: ['root = insert(root, 50);', 'insert(&root, 50);'],
      answer: 0,
      why: 'insert returns the root of the tree. If you do not store it, root stays NULL and root->data crashes.',
      say: 'Bug hunt! root is still NULL after the insert. Find the wrong line.',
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

int search(struct node *root, int x) {
    struct node *p = root;
    while (p != NULL) {
        if (x == p->data) return 1;
        if (x < p->data) p = p->left;
        else p = p->right;
    }
    return 0;
}

void inorder(struct node *r) {
    if (r == NULL) return;
    inorder(r->left);
    printf("%d ", r->data);
    inorder(r->right);
}

int main() {
    struct node *root = NULL;
    root = insert(root, 50);
    root = insert(root, 30);
    root = insert(root, 70);
    root = insert(root, 20);
    root = insert(root, 40);
    root = insert(root, 60);
    printf("sorted: ");
    inorder(root);
    printf("\\n70's left child: %d\\n", root->right->left->data);
    printf("search 40: %d\\n", search(root, 40));
    printf("search 65: %d\\n", search(root, 65));
    return 0;
}`,
  },
  more: [
    {
      code: [
        'struct node *insert(struct node *r,',
        '                    int x) {',
        '    if (r == NULL) return NULL;',
        '    if (x < r->data)',
        '        r->left = insert(r->left, x);',
        '    else r->right = insert(r->right, x);',
        '    return r;',
        '}',
      ],
      bad: 3,
      options: ['    if (r == NULL) return newNode(x);', '    if (r == NULL) return r->data;'],
      answer: 0,
      why: 'The empty spot is where the new value belongs. Returning NULL there means nothing is ever added.',
    },
    {
      code: [
        'struct node *p = root;',
        'while (p != NULL) {',
        '    if (x == p->data) return 1;',
        '    if (x < p->data) p = p->left;',
        '    else p = p->right;',
        '}',
        'return 1;',
      ],
      bad: 7,
      options: ['return 0;', 'return p->data;'],
      answer: 0,
      why: 'Falling off the tree (p is NULL) means x is not there, so return 0.',
    },
  ],
};
export default short;
