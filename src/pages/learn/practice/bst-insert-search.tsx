import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { bstMain, INORDER, NEW_NODE, NODE, prelude } from '@/pages/learn/lessons/trees/treeC';

// Practice for the lesson "BST: insert and search": written self-check questions and programs.
const P = prelude({ insert: true, inorder: true });
const SEARCH = ['int search(struct node *root, int x) {', '    if (root == NULL) return 0;', '    if (x == root->data) return 1;', '    if (x < root->data) return search(root->left, x);', '    return search(root->right, x);', '}'];
const READ_BST = ['    struct node *root = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        root = insert(root, x);', '    }'];
const ASK = ['    int q;', '    scanf("%d", &q);', '    for (int i = 0; i < q; i++) {', '        scanf("%d", &x);', '        if (search(root, x)) {', '            printf("Found\\n");', '        } else {', '            printf("Not found\\n");', '        }', '    }'];
const NO_INSERT = ['#include <stdio.h>', '#include <stdlib.h>', '', ...NODE, '', ...NEW_NODE, '', ...INORDER, ''];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: [...P, ...bstMain([50, 30, 70, 20, 40], ['printf("%d %d", root->left->right->data, root->right->data);'])],
    check: { type: 'exact', answers: ['40 70'] },
    answer: <p><code>40 70</code>. 40 is smaller than 50 (go left to 30) and bigger than 30 (go right), so it is 30's right child.</p>,
  },
  {
    kind: 'Explain',
    q: 'What is the rule that makes a binary tree a binary SEARCH tree?',
    check: {
      type: 'points',
      points: [
        { label: 'Everything in the left subtree is smaller than the node', any: [/left[\s\S]{0,50}(smaller|less|lower)|(smaller|less|lower)[\s\S]{0,40}left/i] },
        { label: 'Everything in the right subtree is bigger', any: [/right[\s\S]{0,50}(bigger|greater|larger|higher|more)|(bigger|greater|larger|higher)[\s\S]{0,40}right/i] },
      ],
    },
    answer: <p>At every node, all values in the <b>left</b> subtree are <b>smaller</b> and all values in the <b>right</b> subtree are <b>bigger</b> (in our insert, equal values go right).</p>,
  },
  {
    kind: 'Trace',
    q: 'Insert 40, 20, 60, 10, 30 into an empty BST, in that order. Which value is the parent of 30?',
    check: { type: 'exact', answers: ['20'] },
    answer: <p><b>20</b>. 30 &lt; 40 goes left to 20; 30 &gt; 20 goes right, and 20's right is empty, so 30 lands there.</p>,
  },
  {
    kind: 'Explain',
    q: 'Searching a BST is often O(log n), but it can be O(n). Why?',
    check: {
      type: 'points',
      points: [
        { label: 'Each step goes left or right, throwing away half the tree when it is bushy (balanced)', any: [/half|log|balanced|bushy|one side|skip|left or right/i] },
        { label: 'If values are inserted in sorted order the tree becomes a straight line, so we check every node', any: [/sorted|in order|increasing|decreasing|straight|line|linked list|chain|one side only|skewed|every node/i] },
      ],
    },
    answer: <p>Each step goes left or right, so a <b>bushy (balanced)</b> tree throws away about <b>half</b> the values per step: O(log n). If the values are inserted in <b>sorted</b> order, every new value goes right and the tree is a <b>straight line</b>, so search checks every node: O(n).</p>,
  },
  {
    kind: 'Write a line',
    q: <>In the recursive <code>search(root, x)</code>, write the line that goes left when x is smaller than the node's value.</>,
    check: {
      type: 'points',
      points: [
        {
          label: 'if (x < root->data) return search(root->left, x);',
          any: [/if\s*\(\s*x\s*<\s*root\s*->\s*data\s*\)\s*\{?\s*return\s+search\s*\(\s*root\s*->\s*left\s*,\s*x\s*\)/, /if\s*\(\s*root\s*->\s*data\s*>\s*x\s*\)\s*\{?\s*return\s+search\s*\(\s*root\s*->\s*left\s*,\s*x\s*\)/],
        },
      ],
    },
    answer: <p><code>if (x &lt; root-&gt;data) return search(root-&gt;left, x);</code> Smaller values can only be on the left.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'bs-search',
    level: 'Easy',
    mem: true,
    title: 'Write search()',
    task: <p>A BST is built from n values. Finish <code>search(root, x)</code>: return 1 if x is in the tree, else 0. main answers q questions with <code>Found</code> or <code>Not found</code>.</p>,
    starter: [...P, 'int search(struct node *root, int x) {', '', '    return 0;', '}', '', 'int main() {', ...READ_BST, ...ASK, '    return 0;', '}'],
    tests: [
      { input: '5  50 30 70 20 40  3  40 45 50', expect: 'Found\nNot found\nFound\n' },
      { input: '0  1  7', expect: 'Not found\n' },
      { input: '6  8 3 10 1 6 14  4  14 1 9 6', expect: 'Found\nFound\nNot found\nFound\n', hidden: true },
    ],
    hints: ['Base cases: NULL means not found (0); equal means found (1).', 'Otherwise go left if x < root->data, else go right.'],
    solution: [...P, ...SEARCH, '', 'int main() {', ...READ_BST, ...ASK, '    return 0;', '}'],
  },
  {
    id: 'bs-min-max',
    level: 'Medium',
    mem: true,
    title: 'Smallest and biggest',
    task: <p>Print the smallest and the biggest value in the BST, as <code>Min: a</code> and <code>Max: b</code>. Do not visit every node: think about where they must be.</p>,
    starter: [...P, 'int main() {', ...READ_BST, '    // find min and max here', '', '    return 0;', '}'],
    tests: [
      { input: '5  50 30 70 20 40', expect: 'Min: 20\nMax: 70\n' },
      { input: '1  9', expect: 'Min: 9\nMax: 9\n' },
      { input: '6  8 3 10 1 6 14', expect: 'Min: 1\nMax: 14\n', hidden: true },
    ],
    hints: ['The smallest value is as far LEFT as you can go from the root.', 'struct node *p = root; while (p->left != NULL) p = p->left; and the same with right for the max.'],
    solution: [...P, 'int main() {', ...READ_BST, '    struct node *p = root;', '    while (p->left != NULL) p = p->left;', '    printf("Min: %d\\n", p->data);', '    p = root;', '    while (p->right != NULL) p = p->right;', '    printf("Max: %d\\n", p->data);', '    return 0;', '}'],
  },
  {
    id: 'bs-insert',
    level: 'Hard',
    mem: true,
    title: 'Write insert()',
    task: (
      <p>
        Write <code>insert(root, x)</code> yourself: if the tree is empty make a new node; otherwise go left for smaller values and right for the rest, and return the root. main prints the tree with inorder, which must come out sorted.
      </p>
    ),
    starter: [...NO_INSERT, 'struct node *insert(struct node *root, int x) {', '', '    return root;', '}', '', 'int main() {', ...READ_BST, '    inorder(root);', '    return 0;', '}'],
    tests: [
      { input: '5  50 30 70 20 40', expect: '20 30 40 50 70 ' },
      { input: '4  4 3 2 1', expect: '1 2 3 4 ' },
      { input: '6  5 5 3 8 3 9', expect: '3 3 5 5 8 9 ', hidden: true },
    ],
    hints: ['if (root == NULL) return newNode(x);', 'if (x < root->data) root->left = insert(root->left, x); else root->right = insert(root->right, x); return root;'],
    solution: [...P, 'int main() {', ...READ_BST, '    inorder(root);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'binary search trees', selfCheck, programs };
