import type { Short } from '../types';

// BST of 50, 30, 70, 20, 40, 60, 80 (level order), then after each delete
const T = ['50', '30', '70', '20', '40', '60', '80'];
const NO20 = ['50', '30', '70', null, '40', '60', '80'];
const GAP30 = ['50', null, '70', null, '40', '60', '80']; // 30 freed, 40 not linked up yet
const NO30 = ['50', '40', '70', null, null, '60', '80'];
const COPY60 = ['60', '40', '70', null, null, '60', '80'];
const NO50 = ['60', '40', '70', null, null, null, '80'];

const FOUND = ['// found x at root:', 'if (root->left == NULL) {', '    struct node *t = root->right;', '    free(root);', '    return t;', '}'];

const short: Short = {
  slug: 'bst-delete',
  title: 'BST delete',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '50 is deleted. Who {takes its place}?',
      code: ['// BST: 50 (30, 70 (60, 80))', 'root = deleteNode(root, 50);'],
      options: ['60', '70', '80'],
      answer: 0,
      say: 'We delete the root, 50. Which value takes its place?',
      cap: [[4.6, 'The next bigger value']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Someone {quits} the office',
      pic: 'building',
      cards: [
        ['Junior, no team', 'leaf: just remove'],
        ['Lead with one team', 'child moves up'],
        ['Lead with two teams', 'a successor steps in'],
      ],
      say: 'When someone quits, it depends on who is below them, nobody, one team, or two.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Case 1: a {leaf}',
      code: FOUND,
      steps: [
        { at: 0.3, ln: 1, tree: { v: T, cur: 3 } },
        { at: 2.4, ln: 2 },
        { at: 4.5, ln: 3, vars: [{ n: 't', v: 'NULL' }] },
        { at: 5.8, ln: 4, tree: { v: NO20, hl: [1] } },
        { at: 7.0, ln: 5 },
      ],
      say: 'Delete 20, a leaf. Its left is NULL, so we return its right, which is NULL too.',
      cap: [[7.5, "30's left is now NULL"]],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Case 2: {one child}',
      code: FOUND,
      steps: [
        { at: 0.3, ln: 1, tree: { v: NO20, cur: 1 } },
        { at: 1.5, ln: 2 },
        { at: 3.5, ln: 3, vars: [{ n: 't', v: '→ 40' }], tree: { v: NO20, cur: 1, hl: [4] } },
        { at: 6.8, ln: 4, tree: { v: GAP30, hl: [4] } },
        { at: 7.7, ln: 5 },
        { at: 8.1, tree: { v: NO30, hl: [1] } },
      ],
      say: 'Delete 30. Its left is NULL, so t keeps its right child, 40. Free 30, return 40, and it moves up.',
      cap: [[9.8, 'The child takes its place']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Case 3: {two children}',
      code: ['// two children:', 'struct node *s = minNode(root->right);', 'root->data = s->data;', 'root->right =', '    deleteNode(root->right, s->data);'],
      steps: [
        { at: 0.3, ln: 1, tree: { v: NO30, cur: 0 } },
        { at: 2.4, ln: 2, tree: { v: NO30, cur: 2 } },
        { at: 3.6, tree: { v: NO30, cur: 5 } },
        { at: 5.3, vars: [{ n: 's', v: '→ 60' }] },
        { at: 6.4, ln: 3 },
        { at: 7.0, tree: { v: COPY60, hl: [0, 5] } },
        { at: 8.1, ln: 4 },
        { at: 8.5, ln: 5, tree: { v: COPY60, cur: 5 } },
        { at: 9.6, tree: { v: NO50, hl: [0] } },
        { at: 10.4, tree: { v: NO50, ok: [0, 1, 2, 6] } },
      ],
      say: '50 has two children. Find the smallest on its right side, 60. Copy 60 up, then delete the old 60 below.',
      cap: [[10.6, 'BST rule still holds']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Three {cases}',
      lines: [
        ['leaf', 'just remove it'],
        ['one child', 'the child moves up'],
        ['two children', 'copy successor, delete it'],
      ],
      say: 'Leaf goes, child climbs up, successor fills in.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['// two children:', 'struct node *s = minNode(root->left);', 'root->data = s->data;', 'root->right =', '    deleteNode(root->right, s->data);'],
      bad: 2,
      options: ['struct node *s = minNode(root->right);', 'struct node *s = root->left;'],
      answer: 0,
      why: 'Use the smallest value on the RIGHT side. A value from the left would sit above bigger values on its left, breaking the BST rule.',
      say: 'Bug hunt! This delete breaks the BST rule. Find the wrong line.',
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

struct node *minNode(struct node *r) {
    while (r->left != NULL) r = r->left;
    return r;
}

struct node *deleteNode(struct node *root, int x) {
    if (root == NULL) return NULL;
    if (x < root->data) root->left = deleteNode(root->left, x);
    else if (x > root->data) root->right = deleteNode(root->right, x);
    else {
        if (root->left == NULL) {
            struct node *t = root->right;
            free(root);
            return t;
        }
        if (root->right == NULL) {
            struct node *t = root->left;
            free(root);
            return t;
        }
        struct node *s = minNode(root->right);
        root->data = s->data;
        root->right = deleteNode(root->right, s->data);
    }
    return root;
}

int main() {
    struct node *root = NULL;
    root = insert(root, 50);
    root = insert(root, 30);
    root = insert(root, 70);
    root = insert(root, 20);
    root = insert(root, 40);
    root = insert(root, 60);
    root = insert(root, 80);
    printf("start:      ");
    inorder(root);
    root = deleteNode(root, 20);
    printf("\\ndelete 20:  ");
    inorder(root);
    root = deleteNode(root, 30);
    printf("\\ndelete 30:  ");
    inorder(root);
    root = deleteNode(root, 50);
    printf("\\ndelete 50:  ");
    inorder(root);
    printf("\\nnew root: %d\\n", root->data);
    return 0;
}`,
  },
  more: [
    {
      code: ['struct node *minNode(struct node *p) {', '  while (p->right != NULL) p = p->right;', '  return p;', '}'],
      bad: 2,
      options: ['  while (p->left != NULL) p = p->left;', '  while (p != NULL) p = p->left;'],
      answer: 0,
      why: 'The smallest value is the leftmost node, so keep going left. Going right finds the biggest instead.',
    },
    {
      code: ['struct node *root = newNode(50);', 'deleteNode(root, 50);', 'if (root == NULL) printf("empty");'],
      bad: 2,
      options: ['root = deleteNode(root, 50);', 'free(root);'],
      answer: 0,
      why: 'deleteNode frees 50 and returns the new root, NULL. Without root = ..., root still points to the freed node.',
    },
  ],
};
export default short;
