import type { Short } from '../types';

// mirror: BST 40 (20 (10, 30), 60), level order, then after each swap
const T = ['40', '20', '60', '10', '30'];
const SWAP40 = ['40', '60', '20', null, null, '10', '30'];
const SWAP20 = ['40', '60', '20', null, null, '30', '10'];
// balanced? 40 (20 (10 (5, -), -), 60): left height 3, right height 1
const LOPSIDED = ['40', '20', '60', '10', null, null, null, '5'];
// lowest common ancestor: BST 50 (30 (20, 40), 70 (60, 80))
const B = ['50', '30', '70', '20', '40', '60', '80'];

const short: Short = {
  slug: 'tree-interview',
  title: 'Top 3 tree questions',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'After {mirror}, inorder prints?',
      code: ['// inorder: 10 20 30 40 60', 'mirror(root);', 'inorder(root);'],
      options: ['10 20 30 40 60', '60 40 30 20 10'],
      answer: 1,
      say: 'Mirror this tree. What does inorder print now?',
      cap: [[4.6, 'Backwards! Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: '3 questions, {3 pictures}',
      pic: 'camera',
      cards: [
        ['Selfie flips sides', 'mirror'],
        ['Scale almost level', 'balanced'],
        ["Cousins' grandparent", 'common ancestor'],
      ],
      say: 'Mirror is a selfie flip, balanced is a level scale, common ancestor is the shared grandparent.',
    },
    {
      kind: 'watch',
      d: 13,
      head: '1. {Mirror} the tree',
      code: [
        'void mirror(struct node *r) {',
        '    if (r == NULL) return;',
        '    struct node *t = r->left;',
        '    r->left = r->right;',
        '    r->right = t;',
        '    mirror(r->left);',
        '    mirror(r->right);',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T, cur: 0 } },
        { at: 1.3, ln: 3 },
        { at: 2.0, ln: 4 },
        { at: 2.7, ln: 5 },
        { at: 5.2, ln: 6 },
        { at: 5.9, ln: 7 },
        { at: 7.0, ln: 3, tree: { v: T, cur: 0 } },
        { at: 7.5, ln: 5, tree: { v: SWAP40, cur: 0 } },
        { at: 8.3, ln: 3, tree: { v: SWAP40, cur: 2 } },
        { at: 8.8, ln: 5, tree: { v: SWAP20, cur: 2 } },
        { at: 9.8, ln: null, tree: { v: SWAP20, ok: [0, 1, 2, 5, 6] }, arr: [{ name: 'inorder', v: ['60', '40', '30', '20', '10'], noIdx: true }] },
      ],
      say: 'At each node, swap left and right using a temp t, then mirror both sides. 40 swaps, then 20 swaps. Inorder comes out backwards.',
      cap: [[11.5, 'Left and right swap everywhere']],
    },
    {
      kind: 'watch',
      d: 9,
      head: '2. Is it {balanced}?',
      code: [
        'int balanced(struct node *r) {',
        '    if (r == NULL) return 1;',
        '    int d = height(r->left)',
        '          - height(r->right);',
        '    return d >= -1 && d <= 1',
        '        && balanced(r->left)',
        '        && balanced(r->right);',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: LOPSIDED, cur: 0 } },
        { at: 1.6, ln: 3 },
        { at: 2.4, ln: 4 },
        { at: 3.2, ln: 5 },
        { at: 4.6, ln: 3, tree: { v: LOPSIDED, cur: 0, hl: [1, 3, 7] } },
        { at: 5.6, ln: 4, tree: { v: LOPSIDED, cur: 0, hl: [2] } },
        { at: 6.2, ln: 5, tree: { v: LOPSIDED, hl: [0] }, check: ['3 - 1 <= 1', false] },
      ],
      say: 'Every node needs left and right heights within 1. Here 3 and 1, so no.',
      cap: [[7.4, 'Every node, not just the root']],
    },
    {
      kind: 'watch',
      d: 11,
      head: '3. Lowest common {ancestor}',
      code: [
        '// lca(r, a, b) in a BST',
        'while (r != NULL) {',
        '  if (a < r->data && b < r->data)',
        '    r = r->left;',
        '  else if (a > r->data && b > r->data)',
        '    r = r->right;',
        '  else return r;  // they split',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 2, tree: { v: B, hl: [3, 4] } },
        { at: 3.2, ln: 3, tree: { v: B, cur: 0, hl: [3, 4] }, check: ['20, 40 < 50', true] },
        { at: 5.4, ln: 4, tree: { v: B, cur: 1, hl: [3, 4] }, check: null },
        { at: 6.8, ln: 3, check: ['both < 30', false] },
        { at: 7.6, ln: 5, check: ['both > 30', false] },
        { at: 8.4, ln: 7, check: null, tree: { v: B, ok: [1], hl: [3, 4] } },
      ],
      say: 'Common ancestor of 20 and 40? Both are smaller than 50, go left. At 30 they split, so 30.',
      cap: [[9.3, 'lca(20, 40) = 30']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['mirror', 'swap, then both sides'],
        ['balanced', 'every node: differ ≤ 1'],
        ['LCA', 'go down until a, b split'],
      ],
      say: 'Swap everywhere, check every node, stop where they split.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'void mirror(struct node *r) {',
        '    if (r == NULL) return;',
        '    struct node *t = r->left;',
        '    r->left = r->right;',
        '    r->right = r->left;',
        '    mirror(r->left);',
        '    mirror(r->right);',
        '}',
      ],
      bad: 5,
      options: ['    r->right = t;', '    r->right = r->right;'],
      answer: 0,
      why: 'r->left was already overwritten on the line above. The old left child is saved in t, so use t.',
      say: 'Bug hunt! This swap loses a child. Find the wrong line.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Great! Now code it yourself, or swipe up for the next one.',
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

void inorder(struct node *r) {
    if (r == NULL) return;
    inorder(r->left);
    printf("%d ", r->data);
    inorder(r->right);
}

int height(struct node *r) {
    if (r == NULL) return 0;
    int hl = height(r->left);
    int hr = height(r->right);
    return 1 + (hl > hr ? hl : hr);
}

void mirror(struct node *r) {
    if (r == NULL) return;
    struct node *t = r->left;
    r->left = r->right;
    r->right = t;
    mirror(r->left);
    mirror(r->right);
}

int balanced(struct node *r) {
    if (r == NULL) return 1;
    int d = height(r->left) - height(r->right);
    return d >= -1 && d <= 1 && balanced(r->left) && balanced(r->right);
}

struct node *lca(struct node *r, int a, int b) {
    while (r != NULL) {
        if (a < r->data && b < r->data) r = r->left;
        else if (a > r->data && b > r->data) r = r->right;
        else return r;
    }
    return NULL;
}

int main() {
    struct node *root = NULL;
    root = insert(root, 40);
    root = insert(root, 20);
    root = insert(root, 60);
    root = insert(root, 10);
    root = insert(root, 30);
    printf("inorder:  ");
    inorder(root);
    printf("\\nbalanced: %d\\n", balanced(root));
    printf("lca(10, 30): %d\\n", lca(root, 10, 30)->data);
    mirror(root);
    printf("mirrored: ");
    inorder(root);
    printf("\\n");
    return 0;
}`,
  },
  more: [
    {
      code: [
        'int balanced(struct node *r) {',
        '    if (r == NULL) return 0;',
        '    int d = height(r->left)',
        '          - height(r->right);',
        '    return d >= -1 && d <= 1',
        '        && balanced(r->left)',
        '        && balanced(r->right);',
        '}',
      ],
      bad: 2,
      options: ['    if (r == NULL) return 1;', '    if (r == NULL) return d;'],
      answer: 0,
      why: 'An empty tree is balanced. Returning 0 at NULL makes every tree fail the check.',
    },
    {
      code: [
        'void mirror(struct node *r) {',
        '    if (r == NULL) return;',
        '    struct node *t = r->left;',
        '    r->left = r->right;',
        '    r->right = t;',
        '    mirror(r->left);',
        '    mirror(r->left);',
        '}',
      ],
      bad: 7,
      options: ['    mirror(r->right);', '    mirror(r);'],
      answer: 0,
      why: 'The left side gets flipped twice (back to normal) and the right side never. Call mirror(r->right).',
    },
  ],
};
export default short;
