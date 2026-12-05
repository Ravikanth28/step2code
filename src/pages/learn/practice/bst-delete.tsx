import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { bstMain, prelude } from '@/pages/learn/lessons/trees/treeC';

// Practice for the lesson "BST: delete": written self-check questions and programs.
const P = prelude({ insert: true, inorder: true });
const MIN = ['struct node *minNode(struct node *r) {', '    while (r->left != NULL) r = r->left;', '    return r;', '}'];
const TWO_KIDS = ['        struct node *m = minNode(root->right);', '        root->data = m->data;', '        root->right = deleteNode(root->right, m->data);'];
const DEL_TOP = ['struct node *deleteNode(struct node *root, int x) {', '    if (root == NULL) return NULL;', '    if (x < root->data) root->left = deleteNode(root->left, x);', '    else if (x > root->data) root->right = deleteNode(root->right, x);', '    else {'];
const ZERO_ONE = ['        if (root->left == NULL) {', '            struct node *t = root->right;', '            free(root);', '            return t;', '        }', '        if (root->right == NULL) {', '            struct node *t = root->left;', '            free(root);', '            return t;', '        }'];
const DEL_END = ['    }', '    return root;', '}'];
const DELETE = [...DEL_TOP, ...ZERO_ONE, ...TWO_KIDS, ...DEL_END];
const READ_BST = ['    struct node *root = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        root = insert(root, x);', '    }'];
const DEL_MAIN = ['int main() {', ...READ_BST, '    int d;', '    scanf("%d", &d);', '    root = deleteNode(root, d);', '    inorder(root);', '    return 0;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'We delete the leaf 20. What does inorder print after it?',
    code: [...P, ...MIN, '', ...DELETE, '', ...bstMain([50, 30, 70, 20, 40], ['root = deleteNode(root, 20);', 'inorder(root);'])],
    check: { type: 'exact', answers: ['30 40 50 70'] },
    answer: <p><code>30 40 50 70</code>. A leaf is the easy case: its parent's pointer just becomes NULL.</p>,
  },
  {
    kind: 'Trace',
    q: 'In the BST of 50 30 70 20 40, we delete 30 (it has two children). Using the inorder successor, which value takes 30\'s place?',
    check: { type: 'exact', answers: ['40'] },
    answer: <p><b>40</b>. The inorder successor is the smallest value in 30's right subtree. That subtree is just 40.</p>,
  },
  {
    kind: 'Explain',
    q: 'Explain the three cases of deleting a node from a BST.',
    check: {
      type: 'points',
      points: [
        { label: 'Leaf (no children): just remove it, the parent points to NULL', any: [/(leaf|no child|zero child|0 child)[\s\S]{0,80}(remove|delete|free|null|just)/i] },
        { label: 'One child: the child takes its place (parent links to the child)', any: [/one child[\s\S]{0,80}(replace|take|place|link|connect|move up|point|return)|(replace|link)[\s\S]{0,30}(its|the) (only )?child/i] },
        { label: 'Two children: copy the inorder successor (smallest on the right), then delete that one', any: [/(two|2|both) child[\s\S]{0,120}(successor|smallest|minimum|min|predecessor|biggest on the left|largest)/i] },
      ],
    },
    answer: <p><b>Leaf</b> (no children): just remove it and free it; the parent's pointer becomes NULL. <b>One child</b>: the child takes its place, so the parent links straight to the child. <b>Two children</b>: copy the <b>inorder successor</b> (the smallest value in the right subtree) into the node, then delete that successor from the right subtree.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Write the loop line inside <code>minNode(r)</code> that walks down to the smallest value.</>,
    check: { type: 'points', points: [{ label: 'while (r->left != NULL) r = r->left;', any: [/while\s*\(\s*(\w+)\s*->\s*left\s*(!=\s*(NULL|0)\s*)?\)\s*\{?\s*\1\s*=\s*\1\s*->\s*left/] }] },
    answer: <p><code>while (r-&gt;left != NULL) r = r-&gt;left;</code> The smallest value is the leftmost node.</p>,
  },
  {
    kind: 'Trace',
    q: 'We delete the root 50. What is the new root\'s value?',
    code: [...P, ...MIN, '', ...DELETE, '', ...bstMain([50, 30, 70, 60, 80], ['root = deleteNode(root, 50);', 'printf("%d", root->data);'])],
    check: { type: 'exact', answers: ['60'] },
    answer: <p><code>60</code>. 50 has two children, so it takes the smallest value on its right: 60. Then the old 60 node is deleted.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'bd-min-node',
    level: 'Easy',
    mem: true,
    title: 'Write minNode()',
    task: <p>Finish <code>minNode(r)</code>: return the node with the smallest value in the tree that starts at r. main prints the smallest of the whole tree and the smallest of the root's right subtree (the inorder successor of the root).</p>,
    starter: [...P, 'struct node *minNode(struct node *r) {', '', '    return r;', '}', '', 'int main() {', ...READ_BST, '    printf("Min: %d\\n", minNode(root)->data);', '    printf("Successor of root: %d\\n", minNode(root->right)->data);', '    return 0;', '}'],
    tests: [
      { input: '7  50 30 70 20 40 60 80', expect: 'Min: 20\nSuccessor of root: 60\n' },
      { input: '3  5 1 9', expect: 'Min: 1\nSuccessor of root: 9\n' },
      { input: '6  8 3 10 1 9 14', expect: 'Min: 1\nSuccessor of root: 9\n', hidden: true },
    ],
    hints: ['Keep going left while there is a left child.', 'while (r->left != NULL) r = r->left; return r;'],
    solution: [...P, ...MIN, '', 'int main() {', ...READ_BST, '    printf("Min: %d\\n", minNode(root)->data);', '    printf("Successor of root: %d\\n", minNode(root->right)->data);', '    return 0;', '}'],
  },
  {
    id: 'bd-zero-one-child',
    level: 'Medium',
    mem: true,
    title: 'The 0 and 1 child cases',
    task: (
      <p>
        <code>deleteNode()</code> already finds the node and handles two children. Add the missing part at the top of the <code>else</code>: if the left child is NULL return the right child (after freeing the node), and if the right child is NULL return the left child.
      </p>
    ),
    starter: [...P, ...MIN, '', ...DEL_TOP, '        // leaf and one-child cases here', '', ...TWO_KIDS, ...DEL_END, '', ...DEL_MAIN],
    tests: [
      { input: '5  50 30 70 20 40  20', expect: '30 40 50 70 ' },
      { input: '4  50 30 20 70  30', expect: '20 50 70 ' },
      { input: '5  50 30 70 20 40  99', expect: '20 30 40 50 70 ' },
      { input: '3  10 20 30  10', expect: '20 30 ', hidden: true },
    ],
    hints: ['if (root->left == NULL) { struct node *t = root->right; free(root); return t; }', 'A leaf has both children NULL, so the first check returns NULL for it: no extra case needed.'],
    solution: [...P, ...MIN, '', ...DELETE, '', ...DEL_MAIN],
  },
  {
    id: 'bd-delete-full',
    level: 'Hard',
    mem: true,
    title: 'Write deleteNode()',
    task: <p>Write the whole <code>deleteNode(root, x)</code>: find x, then handle all three cases (use minNode for two children). If x is not in the tree, nothing changes.</p>,
    starter: [...P, ...MIN, '', 'struct node *deleteNode(struct node *root, int x) {', '', '    return root;', '}', '', ...DEL_MAIN],
    tests: [
      { input: '7  50 30 70 20 40 60 80  50', expect: '20 30 40 60 70 80 ' },
      { input: '5  50 30 70 20 40  30', expect: '20 40 50 70 ' },
      { input: '1  5  5', expect: '' },
      { input: '7  50 30 70 20 40 60 80  70', expect: '20 30 40 50 60 80 ', hidden: true },
      { input: '3  2 1 3  4', expect: '1 2 3 ', hidden: true },
    ],
    hints: ['Find: if x < root->data go left, if x > root->data go right (and store the result back in root->left / root->right).', 'Found: 0 or 1 child returns the other child; 2 children copy minNode(root->right)->data, then delete that value from the right.'],
    solution: [...P, ...MIN, '', ...DELETE, '', ...DEL_MAIN],
  },
];

export const practice: LessonPracticeData = { topic: 'deleting from a BST', selfCheck, programs };
