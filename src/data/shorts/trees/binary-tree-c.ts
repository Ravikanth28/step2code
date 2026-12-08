import type { Short } from '../types';

// the tree we build: 1 (2 (4, 5), 3), level order
const T5 = ['1', '2', '3', '4', '5'];

const short: Short = {
  slug: 'binary-tree-c',
  title: 'A binary tree in C',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'A tree of {5 nodes} needs how many `newNode`?',
      options: ['4', '5', '6'],
      answer: 1,
      say: 'Five nodes. How many newNode calls do we need?',
      cap: [[4.6, 'One newNode per node']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A {knockout} bracket',
      pic: 'trophy',
      cards: [
        ['Final', 'root'],
        ['Two semifinals', 'left, right'],
        ['First-round match', 'leaf, NULL below'],
      ],
      say: 'A knockout bracket is a binary tree, the final on top, two semis below it.',
      cap: [[6.6, 'At most 2 children each']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Make a node: `newNode(7)`',
      code: [
        'struct node *newNode(int x) {',
        '    struct node *n;',
        '    n = malloc(sizeof(struct node));',
        '    n->data = x;',
        '    n->left = NULL;',
        '    n->right = NULL;',
        '    return n;',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'x', t: 'int', v: '7' }] },
        { at: 1.5, ln: 3, tree: { v: ['?'] } },
        { at: 2.8, ln: 4, tree: { v: ['7'] } },
        { at: 4.5, ln: 5 },
        { at: 5.5, ln: 6, tree: { v: ['7'], ok: [0] } },
        { at: 7.2, ln: 7, tree: { v: ['7'], cur: 0 } },
      ],
      say: 'newNode gets one box from malloc, puts x in data, sets left and right to NULL, and returns it.',
      cap: [[8.4, 'NULL = no child yet']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Link nodes with {arrows}',
      code: [
        'struct node *root = newNode(1);',
        'root->left = newNode(2);',
        'root->right = newNode(3);',
        'root->left->left = newNode(4);',
        'root->left->right = newNode(5);',
      ],
      steps: [
        { at: 0.3, ln: 1, tree: { v: ['1'], cur: 0 } },
        { at: 2.3, ln: 2 },
        { at: 3.3, tree: { v: ['1', '2'], hl: [1] } },
        { at: 4.5, ln: 3 },
        { at: 5.9, tree: { v: ['1', '2', '3'], hl: [2] } },
        { at: 7.3, ln: 4 },
        { at: 9.0, tree: { v: ['1', '2', '3'], cur: 1 } },
        { at: 10.3, tree: { v: ['1', '2', '3', '4'], hl: [3] } },
        { at: 11.2, ln: 5, tree: { v: T5, hl: [4] } },
        { at: 12.6, ln: null, tree: { v: T5, ok: [2, 3, 4] } },
      ],
      say: 'Root gets node 1. root arrow left gets 2, root arrow right gets 3. Then from root go left, and hang 4 and 5 under 2.',
      cap: [[12.8, '3, 4, 5 are leaves']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Read it like {directions}',
      code: ['printf("%d", root->left->right->data);'],
      steps: [
        { at: 0.3, ln: 1, tree: { v: T5 } },
        { at: 2.5, tree: { v: T5, cur: 0 } },
        { at: 3.6, tree: { v: T5, cur: 1 } },
        { at: 4.5, tree: { v: T5, cur: 4 } },
        { at: 6.2, out: '5' },
      ],
      say: 'Read it like directions. From root, go left, then right, and you reach 5.',
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`newNode(x)`', 'malloc, data, NULL kids'],
        ['`p->left = q;`', 'hang q on the left'],
        ['NULL', 'no child here'],
      ],
      say: 'newNode makes it, arrows link it, NULL means no child.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'struct node *newNode(int x) {',
        '    struct node *n;',
        '    n = malloc(sizeof(struct node));',
        '    n.data = x;',
        '    n->left = NULL;',
        '    n->right = NULL;',
        '    return n;',
        '}',
      ],
      bad: 4,
      options: ['    n->data = x;', '    *n.data = x;'],
      answer: 0,
      why: 'n is a pointer to the node, so reach its fields with the arrow: n->data. The dot is only for a struct variable itself.',
      say: 'Bug hunt! This newNode does not compile. Tap the right fix.',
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

int main() {
    struct node *root = newNode(1);
    root->left = newNode(2);
    root->right = newNode(3);
    root->left->left = newNode(4);
    root->left->right = newNode(5);
    printf("root: %d\\n", root->data);
    printf("left, right: %d %d\\n", root->left->data, root->right->data);
    printf("root->left->right: %d\\n", root->left->right->data);
    printf("3 has no left child: %d\\n", root->right->left == NULL);
    return 0;
}`,
  },
  more: [
    {
      code: ['struct node *r = newNode(10);', 'r->left = newNode(5);', 'r->left = newNode(20);'],
      bad: 3,
      options: ['r->right = newNode(20);', 'r = newNode(20);'],
      answer: 0,
      why: 'r->left holds one address. Writing it again throws away node 5, so 20 must hang on the right.',
    },
    {
      code: ['struct node *root = newNode(1);', 'root->left->left = newNode(4);'],
      bad: 2,
      options: ['root->left = newNode(4);', 'root->left->left = NULL;'],
      answer: 0,
      why: 'root->left is still NULL, so going through it crashes. Hang a node on root->left first.',
    },
  ],
};
export default short;
