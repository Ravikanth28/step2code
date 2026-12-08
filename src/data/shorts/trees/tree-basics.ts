import type { Short } from '../types';

// the tree used on screen: 50 (30 (20, 40), 70 (60, 80)), level order
const T = ['50', '30', '70', '20', '40', '60', '80'];

const short: Short = {
  slug: 'tree-basics',
  title: 'What is a tree?',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'A tree in code: where is its {root}?',
      options: ['At the top', 'At the bottom'],
      answer: 0,
      say: "Where is a tree's root in code, top or bottom?",
      cap: [[4.6, 'Upside down! Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A {family tree}, upside down',
      pic: 'tree',
      pic2: 'users',
      cards: [
        ['Thatha at the top', 'root'],
        ['His two sons', 'children'],
        ['Grandkids, no kids yet', 'leaves'],
      ],
      say: 'Flip a family tree. Thatha is the root, his sons are children, grandkids are leaves.',
      cap: [[6.6, 'Root on top, leaves below']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Tree {words}',
      code: ['struct node {', '    int data;', '    struct node *left;', '    struct node *right;', '};'],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T, cur: 0 } },
        { at: 4.0, ln: 3, tree: { v: T, hl: [1, 2] } },
        { at: 5.0, ln: 4 },
        { at: 7.2, ln: null, tree: { v: T, ok: [3, 4, 5, 6] } },
      ],
      say: '50 has no parent, it is the root. 30 and 70 are its children. 20, 40, 60, 80 have none, they are leaves.',
      cap: [[11, 'Leaf: left, right are NULL']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Follow the {arrows}',
      code: ['printf("%d ", root->data);', 'printf("%d ", root->left->data);', 'printf("%d", root->left->right->data);'],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T, cur: 0 } },
        { at: 1.7, out: '50' },
        { at: 2.8, ln: 2 },
        { at: 3.6, tree: { v: T, cur: 1 } },
        { at: 5.3, out: '50 30' },
        { at: 6.4, ln: 3 },
        { at: 7.2, tree: { v: T, cur: 4 } },
        { at: 9.0, out: '50 30 40' },
      ],
      say: 'root arrow data prints 50. root arrow left steps down to 30. Add arrow right, and we reach 40.',
      cap: [[9.6, 'Read arrows left to right']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Is it a {leaf}?',
      code: ['int isLeaf(struct node *n) {', '    return n->left == NULL', '        && n->right == NULL;', '}'],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T } },
        { at: 1.3, ln: 2 },
        { at: 2.2, ln: 3 },
        { at: 4.0, tree: { v: T, cur: 4 }, check: ['isLeaf(40)', true] },
        { at: 6.2, tree: { v: T, cur: 1 }, check: ['isLeaf(30)', false] },
      ],
      say: 'A leaf has left and right both NULL. 40 is a leaf, but 30 is not.',
      cap: [[7.4, 'Both NULL: use &&']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['root', 'top node, no parent'],
        ['`n->left`  `n->right`', 'the children'],
        ['leaf', 'both children NULL'],
      ],
      say: 'Root on top, arrows lead to children, a leaf has none.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int isLeaf(struct node *n) {', '    return n->left == NULL', '        || n->right == NULL;', '}'],
      bad: 3,
      options: ['        && n->right == NULL;', '        || n->right != NULL;'],
      answer: 0,
      why: 'A leaf needs BOTH children missing. With ||, a node with only one child is called a leaf too.',
      say: 'Bug hunt! One child is not a leaf. Find the wrong line.',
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

int isLeaf(struct node *n) {
    return n->left == NULL && n->right == NULL;
}

int main() {
    struct node *root = newNode(50);
    root->left = newNode(30);
    root->right = newNode(70);
    root->left->left = newNode(20);
    root->left->right = newNode(40);
    printf("root: %d\\n", root->data);
    printf("children of root: %d %d\\n", root->left->data, root->right->data);
    printf("root->left->right: %d\\n", root->left->right->data);
    printf("is 30 a leaf? %d\\n", isLeaf(root->left));
    printf("is 40 a leaf? %d\\n", isLeaf(root->left->right));
    return 0;
}`,
  },
  more: [
    {
      code: ['struct node {', '    int data;', '    struct node left;', '    struct node *right;', '};'],
      bad: 3,
      options: ['    struct node *left;', '    int left;'],
      answer: 0,
      why: 'A node cannot hold a whole node inside itself. It holds the address of its child, so left must be a pointer.',
    },
    {
      code: ['struct node *root = newNode(50);', 'root->left = newNode(30);', 'printf("%d", root->right->data);'],
      bad: 3,
      options: ['printf("%d", root->left->data);', 'printf("%d", root->right);'],
      answer: 0,
      why: 'root has no right child yet: root->right is NULL, and NULL->data crashes. 30 hangs on the left.',
    },
  ],
};
export default short;
