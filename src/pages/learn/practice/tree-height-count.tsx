import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { bstMain, prelude } from '@/pages/learn/lessons/trees/treeC';

// Practice for the lesson "Height, count, leaves, sum": written self-check questions and programs.
const P = prelude({ insert: true });
const HEIGHT = ['int height(struct node *r) {', '    if (r == NULL) return 0;', '    int hl = height(r->left);', '    int hr = height(r->right);', '    if (hl > hr) return hl + 1;', '    return hr + 1;', '}'];
const COUNT = ['int count(struct node *r) {', '    if (r == NULL) return 0;', '    return 1 + count(r->left) + count(r->right);', '}'];
const LEAVES = ['int leaves(struct node *r) {', '    if (r == NULL) return 0;', '    if (r->left == NULL && r->right == NULL) return 1;', '    return leaves(r->left) + leaves(r->right);', '}'];
const SUM = ['int sum(struct node *r) {', '    if (r == NULL) return 0;', '    return r->data + sum(r->left) + sum(r->right);', '}'];
const READ_BST = ['    struct node *root = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        root = insert(root, x);', '    }'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print? (height counts levels; an empty tree has height 0)',
    code: [...P, ...HEIGHT, '', ...bstMain([50, 30, 70, 20, 40, 10], ['printf("%d", height(root));'])],
    check: { type: 'exact', answers: ['4'] },
    answer: <p><code>4</code>: the longest path is 50 → 30 → 20 → 10, which is 4 levels.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: [...P, ...LEAVES, '', ...bstMain([50, 30, 70, 20, 40, 60], ['printf("%d", leaves(root));'])],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>: 20, 40 and 60 have no children. 70 has a child (60), so it is not a leaf.</p>,
  },
  {
    kind: 'Explain',
    q: 'count(), sum() and height() all follow the same recursive pattern. Describe it.',
    check: {
      type: 'points',
      points: [
        { label: 'Base case: an empty tree (NULL) returns 0', any: [/null[\s\S]{0,40}(return|gives|is)\s*(a )?0|empty[\s\S]{0,40}0|base case/i] },
        { label: 'Ask the left and right subtrees (two recursive calls), then combine their answers with the node', any: [/(left|both)[\s\S]{0,40}(right|subtrees?)[\s\S]{0,80}(combine|add|plus|\+|max|bigger|together|join)|(combine|add)[\s\S]{0,60}(left|right|subtree)/i] },
      ],
    },
    answer: <p><b>Base case</b>: an empty tree (NULL) returns <b>0</b>. Otherwise ask the <b>left</b> and <b>right</b> subtrees the same question, then <b>combine</b> their answers with the current node: count adds 1, sum adds the value, height takes the bigger one plus 1.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Write the last line of <code>count(r)</code>: the number of nodes when r is not NULL.</>,
    check: {
      type: 'points',
      points: [{ label: 'return 1 + count(r->left) + count(r->right);', any: [/return\s+(1\s*\+\s*count\s*\(\s*r\s*->\s*(left|right)\s*\)\s*\+\s*count\s*\(\s*r\s*->\s*(left|right)\s*\)|count\s*\(\s*r\s*->\s*(left|right)\s*\)\s*\+\s*count\s*\(\s*r\s*->\s*(left|right)\s*\)\s*\+\s*1)/] }],
    },
    answer: <p><code>return 1 + count(r-&gt;left) + count(r-&gt;right);</code> 1 for this node, plus everything on each side.</p>,
  },
  {
    kind: 'Trace',
    q: <>What does <code>height(NULL)</code> return in our code, and so what is the height of a tree with only a root?</>,
    check: { type: 'exact', answers: ['0 1', '0 and 1', '0, 1', '0 then 1'] },
    answer: <p><b>0</b> and <b>1</b>. NULL is an empty tree (height 0); a single root is 1 + the bigger of 0 and 0 = 1.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'th-count',
    level: 'Easy',
    mem: true,
    title: 'Count the nodes',
    task: <p>Finish <code>count(r)</code> so it returns how many nodes the tree has. main prints <code>Nodes: n</code>.</p>,
    starter: [...P, 'int count(struct node *r) {', '', '    return 0;', '}', '', 'int main() {', ...READ_BST, '    printf("Nodes: %d\\n", count(root));', '    return 0;', '}'],
    tests: [
      { input: '5  50 30 70 20 40', expect: 'Nodes: 5\n' },
      { input: '0', expect: 'Nodes: 0\n' },
      { input: '8  8 3 10 1 6 14 4 7', expect: 'Nodes: 8\n', hidden: true },
    ],
    hints: ['if (r == NULL) return 0;', 'return 1 + count(r->left) + count(r->right);'],
    solution: [...P, ...COUNT, '', 'int main() {', ...READ_BST, '    printf("Nodes: %d\\n", count(root));', '    return 0;', '}'],
  },
  {
    id: 'th-sum-leaves',
    level: 'Medium',
    mem: true,
    title: 'Sum and leaves',
    task: <p>Finish <code>sum(r)</code> (total of all values) and <code>leaves(r)</code> (nodes with no children). main prints <code>Sum: s</code> and <code>Leaves: k</code>.</p>,
    starter: [...P, 'int sum(struct node *r) {', '', '    return 0;', '}', '', 'int leaves(struct node *r) {', '', '    return 0;', '}', '', 'int main() {', ...READ_BST, '    printf("Sum: %d\\n", sum(root));', '    printf("Leaves: %d\\n", leaves(root));', '    return 0;', '}'],
    tests: [
      { input: '5  50 30 70 20 40', expect: 'Sum: 210\nLeaves: 3\n' },
      { input: '1  7', expect: 'Sum: 7\nLeaves: 1\n' },
      { input: '4  1 2 3 4', expect: 'Sum: 10\nLeaves: 1\n', hidden: true },
    ],
    hints: ['sum: return r->data + sum(r->left) + sum(r->right);', 'leaves: if both children are NULL return 1; otherwise return leaves(left) + leaves(right).'],
    solution: [...P, ...SUM, '', ...LEAVES, '', 'int main() {', ...READ_BST, '    printf("Sum: %d\\n", sum(root));', '    printf("Leaves: %d\\n", leaves(root));', '    return 0;', '}'],
  },
  {
    id: 'th-height',
    level: 'Hard',
    mem: true,
    title: 'Height of the tree',
    task: <p>Finish <code>height(r)</code>: the number of levels on the longest path (an empty tree is 0). Try sorted input too: what happens to the height?</p>,
    starter: [...P, 'int height(struct node *r) {', '', '    return 0;', '}', '', 'int main() {', ...READ_BST, '    printf("Height: %d\\n", height(root));', '    return 0;', '}'],
    tests: [
      { input: '7  50 30 70 20 40 60 80', expect: 'Height: 3\n' },
      { input: '5  1 2 3 4 5', expect: 'Height: 5\n' },
      { input: '0', expect: 'Height: 0\n', hidden: true },
      { input: '6  50 30 70 20 10 5', expect: 'Height: 5\n', hidden: true },
    ],
    hints: ['if (r == NULL) return 0; then int hl = height(r->left); int hr = height(r->right);', 'Return 1 + the bigger of hl and hr.'],
    solution: [...P, ...HEIGHT, '', 'int main() {', ...READ_BST, '    printf("Height: %d\\n", height(root));', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'tree height, count and sum', selfCheck, programs };
