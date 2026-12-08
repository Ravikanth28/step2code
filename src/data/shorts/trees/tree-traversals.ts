import type { Short } from '../types';

// the tree on screen: 50 (30 (20, 40), 70), level order. It is a BST, so inorder comes out sorted.
const T = ['50', '30', '70', '20', '40'];
const ALL = [0, 1, 2, 3, 4];

const short: Short = {
  slug: 'tree-traversals',
  title: 'Pre, in and postorder',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Print a node {before} its children. Called?',
      options: ['preorder', 'inorder', 'postorder'],
      answer: 0,
      say: 'Print a node before its children. Which order is that?',
      cap: [[4.6, 'Pre means before']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Folders: {copy} and {delete}',
      pic: 'folder-open',
      cards: [
        ['Copy: folder first', 'preorder'],
        ['Delete: insides first', 'postorder'],
        ['Sorted BST print', 'inorder'],
      ],
      say: 'To copy a folder, make the folder first. To delete it, empty its insides first.',
    },
    {
      kind: 'watch',
      d: 13,
      head: '{Pre}order: node first',
      code: [
        'void preorder(struct node *r) {',
        '    if (r == NULL) return;',
        '    printf("%d ", r->data);',
        '    preorder(r->left);',
        '    preorder(r->right);',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T, cur: 0 }, stack: { title: 'call stack', v: ['preorder(50)'], hl: 0 } },
        { at: 2.8, ln: 3, tree: { v: T, cur: 0, ok: [0] }, out: '50' },
        { at: 4.0, ln: 4 },
        {
          at: 5.3,
          ln: 3,
          tree: { v: T, cur: 1, ok: [0, 1] },
          stack: { title: 'call stack', v: ['preorder(50)', 'preorder(30)'], hl: 1 },
          out: '50 30',
        },
        {
          at: 6.2,
          tree: { v: T, cur: 3, ok: [0, 1, 3] },
          stack: { title: 'call stack', v: ['preorder(50)', 'preorder(30)', 'preorder(20)'], hl: 2 },
          out: '50 30 20',
        },
        { at: 7.2, ln: 5, tree: { v: T, cur: 1, ok: [0, 1, 3] }, stack: { title: 'call stack', v: ['preorder(50)', 'preorder(30)'], hl: 1 } },
        {
          at: 8.1,
          ln: 3,
          tree: { v: T, cur: 4, ok: [0, 1, 3, 4] },
          stack: { title: 'call stack', v: ['preorder(50)', 'preorder(30)', 'preorder(40)'], hl: 2 },
          out: '50 30 20 40',
        },
        { at: 9.1, ln: 5, tree: { v: T, cur: 0, ok: [0, 1, 3, 4] }, stack: { title: 'call stack', v: ['preorder(50)'], hl: 0 } },
        {
          at: 10.8,
          ln: 3,
          tree: { v: T, cur: 2, ok: ALL },
          stack: { title: 'call stack', v: ['preorder(50)', 'preorder(70)'], hl: 1 },
          out: '50 30 20 40 70',
        },
      ],
      say: 'Preorder prints the node first. 50 prints, then its left side, 30 and 20. Back up, 40. Then the right side, 70.',
      cap: [[11.6, 'Node, left, right']],
    },
    {
      kind: 'watch',
      d: 11,
      head: '{In}order: node in the middle',
      code: [
        'void inorder(struct node *r) {',
        '    if (r == NULL) return;',
        '    inorder(r->left);',
        '    printf("%d ", r->data);',
        '    inorder(r->right);',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T, cur: 0 } },
        { at: 1.6, ln: 3, tree: { v: T, cur: 1 } },
        { at: 2.8, tree: { v: T, cur: 3 } },
        { at: 4.4, ln: 4, tree: { v: T, cur: 3, ok: [3] }, out: '20' },
        { at: 4.9, tree: { v: T, cur: 1, ok: [3, 1] }, out: '20 30' },
        { at: 5.3, tree: { v: T, cur: 4, ok: [3, 1, 4] }, out: '20 30 40' },
        { at: 5.8, tree: { v: T, cur: 0, ok: [3, 1, 4, 0] }, out: '20 30 40 50' },
        { at: 6.2, tree: { v: T, cur: 2, ok: ALL }, out: '20 30 40 50 70' },
        { at: 7.0, ln: null, tree: { v: T, ok: ALL } },
      ],
      say: 'Inorder prints the node between its left and right. 20, 30, 40, 50, 70, sorted, because this is a search tree.',
      cap: [[8.5, 'Inorder of a BST: sorted']],
    },
    {
      kind: 'watch',
      d: 9,
      head: '{Post}order: node last',
      code: [
        'void postorder(struct node *r) {',
        '    if (r == NULL) return;',
        '    postorder(r->left);',
        '    postorder(r->right);',
        '    printf("%d ", r->data);',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T } },
        { at: 1.2, ln: 3 },
        { at: 2.2, ln: 4 },
        { at: 3.1, ln: 5, tree: { v: T, cur: 3, ok: [3] }, out: '20' },
        { at: 3.6, tree: { v: T, cur: 4, ok: [3, 4] }, out: '20 40' },
        { at: 4.0, tree: { v: T, cur: 1, ok: [3, 4, 1] }, out: '20 40 30' },
        { at: 4.5, tree: { v: T, cur: 2, ok: [3, 4, 1, 2] }, out: '20 40 30 70' },
        { at: 6.2, tree: { v: T, cur: 0, ok: ALL }, out: '20 40 30 70 50' },
      ],
      say: 'Postorder prints last, after both children. 20, 40, 30, 70, and the root 50 at the end.',
      cap: [[7.4, 'Left, right, node']],
    },
    {
      kind: 'rule',
      d: 6,
      head: '{When} do we print?',
      lines: [
        ['pre', 'node, left, right'],
        ['in', 'left, node, right'],
        ['post', 'left, right, node'],
      ],
      say: 'Pre means before, in means between, post means after.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'void inorder(struct node *r) {',
        '    if (r != NULL) return;',
        '    inorder(r->left);',
        '    printf("%d ", r->data);',
        '    inorder(r->right);',
        '}',
      ],
      bad: 2,
      options: ['    if (r == NULL) return;', '    if (r->data == 0) return;'],
      answer: 0,
      why: 'Stop only at an empty subtree, r == NULL. With != the function returns at the root and prints nothing.',
      say: 'Bug hunt! This inorder prints nothing at all. Find the wrong line.',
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

void preorder(struct node *r) {
    if (r == NULL) return;
    printf("%d ", r->data);
    preorder(r->left);
    preorder(r->right);
}

void inorder(struct node *r) {
    if (r == NULL) return;
    inorder(r->left);
    printf("%d ", r->data);
    inorder(r->right);
}

void postorder(struct node *r) {
    if (r == NULL) return;
    postorder(r->left);
    postorder(r->right);
    printf("%d ", r->data);
}

int main() {
    struct node *root = newNode(50);
    root->left = newNode(30);
    root->right = newNode(70);
    root->left->left = newNode(20);
    root->left->right = newNode(40);
    printf("pre:  ");
    preorder(root);
    printf("\\nin:   ");
    inorder(root);
    printf("\\npost: ");
    postorder(root);
    printf("\\n");
    return 0;
}`,
  },
  more: [
    {
      code: [
        'void preorder(struct node *r) {',
        '    if (r->left == NULL) return;',
        '    printf("%d ", r->data);',
        '    preorder(r->left);',
        '    preorder(r->right);',
        '}',
      ],
      bad: 2,
      options: ['    if (r == NULL) return;', '    if (r->right == NULL) return;'],
      answer: 0,
      why: 'The stop test is an empty tree, r == NULL. Testing r->left skips every leaf, and crashes when r itself is NULL.',
    },
    {
      code: [
        'void postorder(struct node *r) {',
        '    if (r == NULL) return;',
        '    postorder(r->left);',
        '    preorder(r->right);',
        '    printf("%d ", r->data);',
        '}',
      ],
      bad: 4,
      options: ['    postorder(r->right);', '    postorder(r->left);'],
      answer: 0,
      why: 'Every subtree must be visited the same way. Calling preorder on the right side mixes two orders.',
    },
  ],
};
export default short;
