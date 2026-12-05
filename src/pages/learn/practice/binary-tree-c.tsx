import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { NODE, prelude } from '@/pages/learn/lessons/trees/treeC';

// Practice for the lesson "A binary tree in C": written self-check questions and programs.
const HEAD = ['#include <stdio.h>', '#include <stdlib.h>', '', ...NODE, ''];
const READ7 = ['    struct node *nodes[7];', '    for (int i = 0; i < 7; i++) {', '        int v;', '        scanf("%d", &v);', '        nodes[i] = newNode(v);', '    }'];
const LINK7 = ['    for (int i = 0; i < 3; i++) {', '        nodes[i]->left = nodes[2 * i + 1];', '        nodes[i]->right = nodes[2 * i + 2];', '    }'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Write a line',
    q: <>Inside <code>newNode(x)</code>, write the line that says the new node has no left child yet.</>,
    check: { type: 'points', points: [{ label: 'n->left = NULL;', any: [/\w+\s*->\s*left\s*=\s*(NULL|0)\s*;?/] }] },
    answer: <p><code>n-&gt;left = NULL;</code> NULL means "nothing here yet". The right side gets the same line.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: [...prelude(), 'int main() {', '    struct node *root = newNode(10);', '    root->left = newNode(5);', '    root->right = newNode(15);', '    root->left->right = newNode(7);', '    printf("%d %d", root->left->right->data, root->data + root->right->data);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['7 25'] },
    answer: <p><code>7 25</code>. root-&gt;left is 5, and 5's right is 7. 10 + 15 = 25.</p>,
  },
  {
    kind: 'Explain',
    q: <>Why does <code>newNode()</code> use <code>malloc</code> instead of making a normal <code>struct node n;</code> inside the function?</>,
    check: {
      type: 'points',
      points: [
        { label: 'A local variable disappears when the function returns', any: [/disappear|destroy|gone|lost|vanish|deleted|end of the function|when (the )?function (ends|returns|finishes)|stack/i] },
        { label: 'malloc memory stays (on the heap) until free()', any: [/stay|remain|heap|until (we )?free|lives? on|persist|keep|still there/i] },
      ],
    },
    answer: <p>A local <code>struct node n;</code> <b>disappears when the function returns</b>, so the pointer would point at garbage. Memory from <code>malloc</code> lives on the <b>heap</b> and <b>stays until free()</b>, so the tree can keep using it.</p>,
  },
  {
    kind: 'Trace',
    q: 'A binary tree has 4 nodes. Each node has a left and a right pointer, 8 pointers in all. How many of them are NULL?',
    check: { type: 'exact', answers: ['5', 'five'] },
    answer: <p><b>5</b>. 4 nodes need only 3 links to join them (every node except the root has one parent), so 8 − 3 = 5 pointers are NULL. In general, n nodes have n + 1 NULL pointers.</p>,
  },
  {
    kind: 'Write a line',
    q: <>You have two nodes <code>a</code> and <code>b</code>. Write the line that makes b the right child of a.</>,
    check: { type: 'points', points: [{ label: 'a->right = b;', any: [/(^|[^\w>])a\s*->\s*right\s*=\s*b\b/] }] },
    answer: <p><code>a-&gt;right = b;</code> The pointer lives in the parent, so we write to <code>a</code>.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'bt-new-node',
    level: 'Easy',
    mem: true,
    title: 'Write newNode()',
    task: (
      <p>
        Finish <code>newNode(x)</code>: get memory with malloc, store x, set both children to NULL and return the node. main builds a root with two children from the input and prints them.
      </p>
    ),
    starter: [...HEAD, 'struct node *newNode(int x) {', '', '    return NULL;', '}', '', 'int main() {', '    int a, b, c;', '    scanf("%d %d %d", &a, &b, &c);', '    struct node *root = newNode(a);', '    root->left = newNode(b);', '    root->right = newNode(c);', '    printf("%d %d %d\\n", root->left->data, root->data, root->right->data);', '    return 0;', '}'],
    tests: [
      { input: '2 1 3', expect: '1 2 3\n' },
      { input: '50 30 70', expect: '30 50 70\n', hidden: true },
    ],
    hints: ['struct node *n = malloc(sizeof(struct node));', 'n->data = x; n->left = NULL; n->right = NULL; return n;'],
    solution: [...prelude(), 'int main() {', '    int a, b, c;', '    scanf("%d %d %d", &a, &b, &c);', '    struct node *root = newNode(a);', '    root->left = newNode(b);', '    root->right = newNode(c);', '    printf("%d %d %d\\n", root->left->data, root->data, root->right->data);', '    return 0;', '}'],
  },
  {
    id: 'bt-array-links',
    level: 'Medium',
    mem: true,
    title: 'Seven nodes from an array',
    task: (
      <p>
        Seven values are read into <code>nodes[0]</code> to <code>nodes[6]</code>, level by level. Link them: the children of <code>nodes[i]</code> are <code>nodes[2*i+1]</code> (left) and <code>nodes[2*i+2]</code> (right), for i = 0, 1, 2. main then prints two nodes.
      </p>
    ),
    starter: [...prelude(), 'int main() {', ...READ7, '    // link the nodes here', '', '    struct node *root = nodes[0];', '    printf("%d %d\\n", root->left->right->data, root->right->left->data);', '    return 0;', '}'],
    tests: [
      { input: '1 2 3 4 5 6 7', expect: '5 6\n' },
      { input: '50 30 70 20 40 60 80', expect: '40 60\n', hidden: true },
    ],
    hints: ['Use a loop: for (int i = 0; i < 3; i++)', 'nodes[i]->left = nodes[2 * i + 1]; nodes[i]->right = nodes[2 * i + 2];'],
    solution: [...prelude(), 'int main() {', ...READ7, ...LINK7, '    struct node *root = nodes[0];', '    printf("%d %d\\n", root->left->right->data, root->right->left->data);', '    return 0;', '}'],
  },
  {
    id: 'bt-follow-path',
    level: 'Hard',
    mem: true,
    title: 'Follow a path',
    task: (
      <p>
        The same 7-node tree is built. Then read k moves, each <code>0</code> (go left) or <code>1</code> (go right), starting at the root. Print the value where you end, or <code>No node</code> if a move falls off the tree.
      </p>
    ),
    starter: [...prelude(), 'int main() {', ...READ7, ...LINK7, '    struct node *p = nodes[0];', '    int k, m;', '    scanf("%d", &k);', '    // read the k moves and walk here', '', '    return 0;', '}'],
    tests: [
      { input: '1 2 3 4 5 6 7  2  0 1', expect: '5\n' },
      { input: '1 2 3 4 5 6 7  0', expect: '1\n' },
      { input: '1 2 3 4 5 6 7  3  1 1 0', expect: 'No node\n' },
      { input: '10 20 30 40 50 60 70  2  1 0', expect: '60\n', hidden: true },
    ],
    hints: ['For each move: if m == 0 then p = p->left, else p = p->right.', 'Stop as soon as p becomes NULL (but still read the other moves, or just print and return).'],
    solution: [...prelude(), 'int main() {', ...READ7, ...LINK7, '    struct node *p = nodes[0];', '    int k, m;', '    scanf("%d", &k);', '    for (int i = 0; i < k; i++) {', '        scanf("%d", &m);', '        if (p != NULL) {', '            if (m == 0) {', '                p = p->left;', '            } else {', '                p = p->right;', '            }', '        }', '    }', '    if (p == NULL) {', '        printf("No node\\n");', '    } else {', '        printf("%d\\n", p->data);', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'binary trees in C', selfCheck, programs };
