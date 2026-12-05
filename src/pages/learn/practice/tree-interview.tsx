import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { bstMain, prelude } from '@/pages/learn/lessons/trees/treeC';

// Practice for the lesson "Tree interview questions": written self-check questions and programs.
const P = prelude({ insert: true, inorder: true });
const MIRROR = ['void mirror(struct node *r) {', '    if (r == NULL) return;', '    struct node *t = r->left;', '    r->left = r->right;', '    r->right = t;', '    mirror(r->left);', '    mirror(r->right);', '}'];
const LCA = ['struct node *lca(struct node *r, int a, int b) {', '    while (r != NULL) {', '        if (a < r->data && b < r->data) r = r->left;', '        else if (a > r->data && b > r->data) r = r->right;', '        else return r;', '    }', '    return NULL;', '}'];
const HEIGHT = ['int height(struct node *r) {', '    if (r == NULL) return 0;', '    int hl = height(r->left);', '    int hr = height(r->right);', '    if (hl > hr) return hl + 1;', '    return hr + 1;', '}'];
const BALANCED = ['int balanced(struct node *r) {', '    if (r == NULL) return 1;', '    int d = height(r->left) - height(r->right);', '    if (d > 1 || d < -1) return 0;', '    return balanced(r->left) && balanced(r->right);', '}'];
const READ_BST = ['    struct node *root = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        root = insert(root, x);', '    }'];
const BAL_MAIN = ['int main() {', ...READ_BST, '    if (balanced(root)) {', '        printf("Balanced\\n");', '    } else {', '        printf("Not balanced\\n");', '    }', '    return 0;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'We mirror the tree, then print it with inorder. What is printed?',
    code: [...P, ...MIRROR, '', ...bstMain([50, 30, 70, 20, 40], ['mirror(root);', 'inorder(root);'])],
    check: { type: 'exact', answers: ['70 50 40 30 20'] },
    answer: <p><code>70 50 40 30 20</code>. Mirroring swaps left and right at every node, so inorder now gives the values from big to small.</p>,
  },
  {
    kind: 'Trace',
    q: 'In the BST of 50 30 70 20 40 60 80, what is the lowest common ancestor (LCA) of 20 and 40?',
    check: { type: 'exact', answers: ['30'] },
    answer: <p><b>30</b>. 20 is on 30's left and 40 on its right: 30 is where their paths split.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same tree: what is the LCA of 20 and 60?',
    check: { type: 'exact', answers: ['50'] },
    answer: <p><b>50</b>. 20 is in the left half and 60 in the right half, so they split right at the root.</p>,
  },
  {
    kind: 'Explain',
    q: 'What does "height-balanced" mean for a binary tree?',
    check: {
      type: 'points',
      points: [
        { label: 'For EVERY node, the heights of its left and right subtrees differ by at most 1', any: [/(differ|difference)[\s\S]{0,40}(at most|not more than|no more than|<=|less than or equal to|max(imum)?( of)?)\s*(1|one)|(at most|not more than|no more than)\s*(1|one)[\s\S]{0,40}(differ|difference)|differ by (only )?(0 or 1|1|one)/i] },
        { label: 'It is checked at every node, not just the root', any: [/every node|each node|all nodes|every subtree|each subtree|all subtrees/i] },
      ],
    },
    answer: <p>At <b>every node</b>, the heights of the left and right subtrees <b>differ by at most 1</b>. Checking only the root is not enough: a deeper node can still lean too much.</p>,
  },
  {
    kind: 'Explain',
    q: 'How do we find the LCA of a and b in a BST without visiting the whole tree?',
    check: {
      type: 'points',
      points: [
        { label: 'If both are smaller than the node, go left; if both are bigger, go right', any: [/both[\s\S]{0,40}(smaller|less)[\s\S]{0,40}left|both[\s\S]{0,40}(bigger|greater|larger)[\s\S]{0,40}right/i] },
        { label: 'Otherwise (they split, or one equals the node) the current node is the LCA', any: [/(otherwise|else|split|different sides|one (on each|each) side|between|equal)[\s\S]{0,60}(lca|answer|ancestor|this node|current node|stop)/i] },
      ],
    },
    answer: <p>Start at the root. If <b>both</b> values are <b>smaller</b> than the node, go <b>left</b>; if both are <b>bigger</b>, go <b>right</b>. <b>Otherwise</b> they split here (or one of them is this node), so the current node is the <b>LCA</b>. That takes O(h) steps.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ti-mirror',
    level: 'Easy',
    mem: true,
    title: 'Mirror the tree',
    task: <p>Finish <code>mirror(r)</code>: swap the left and right child of every node. main prints the tree with inorder before and after.</p>,
    starter: [...P, 'void mirror(struct node *r) {', '', '}', '', 'int main() {', ...READ_BST, '    inorder(root);', '    printf("\\n");', '    mirror(root);', '    inorder(root);', '    return 0;', '}'],
    tests: [
      { input: '5  50 30 70 20 40', expect: '20 30 40 50 70 \n70 50 40 30 20 ' },
      { input: '1  5', expect: '5 \n5 ' },
      { input: '6  8 3 10 1 6 14', expect: '1 3 6 8 10 14 \n14 10 8 6 3 1 ', hidden: true },
    ],
    hints: ['Swap with a temp pointer: t = r->left; r->left = r->right; r->right = t;', 'Then call mirror on both children. Do not forget: if (r == NULL) return;'],
    solution: [...P, ...MIRROR, '', 'int main() {', ...READ_BST, '    inorder(root);', '    printf("\\n");', '    mirror(root);', '    inorder(root);', '    return 0;', '}'],
  },
  {
    id: 'ti-lca',
    level: 'Medium',
    mem: true,
    title: 'Lowest common ancestor',
    task: <p>After the tree, read a and b (both are in the tree). Finish <code>lca(r, a, b)</code> using the BST rule, and print <code>LCA: v</code>.</p>,
    starter: [...P, 'struct node *lca(struct node *r, int a, int b) {', '', '    return r;', '}', '', 'int main() {', ...READ_BST, '    int a, b;', '    scanf("%d %d", &a, &b);', '    printf("LCA: %d\\n", lca(root, a, b)->data);', '    return 0;', '}'],
    tests: [
      { input: '7  50 30 70 20 40 60 80  20 40', expect: 'LCA: 30\n' },
      { input: '7  50 30 70 20 40 60 80  60 80', expect: 'LCA: 70\n' },
      { input: '7  50 30 70 20 40 60 80  30 40', expect: 'LCA: 30\n' },
      { input: '6  8 3 10 1 6 14  1 14', expect: 'LCA: 8\n', hidden: true },
    ],
    hints: ['Loop while r != NULL.', 'Both smaller: r = r->left. Both bigger: r = r->right. Else return r.'],
    solution: [...P, ...LCA, '', 'int main() {', ...READ_BST, '    int a, b;', '    scanf("%d %d", &a, &b);', '    printf("LCA: %d\\n", lca(root, a, b)->data);', '    return 0;', '}'],
  },
  {
    id: 'ti-balanced',
    level: 'Hard',
    mem: true,
    title: 'Is it balanced?',
    task: <p><code>height(r)</code> is written. Finish <code>balanced(r)</code>: return 1 if at every node the two subtree heights differ by at most 1, else 0.</p>,
    starter: [...P, ...HEIGHT, '', 'int balanced(struct node *r) {', '', '    return 0;', '}', '', ...BAL_MAIN],
    tests: [
      { input: '7  50 30 70 20 40 60 80', expect: 'Balanced\n' },
      { input: '3  10 20 30', expect: 'Not balanced\n' },
      { input: '5  50 30 70 20 10', expect: 'Not balanced\n' },
      { input: '0', expect: 'Balanced\n', hidden: true },
      { input: '6  50 30 70 20 40 60', expect: 'Balanced\n', hidden: true },
      { input: '6  50 30 70 20 40 10', expect: 'Not balanced\n', hidden: true },
    ],
    hints: ['An empty tree is balanced: if (r == NULL) return 1;', 'd = height(left) - height(right); if d > 1 or d < -1 return 0; else return balanced(left) && balanced(right);'],
    solution: [...P, ...HEIGHT, '', ...BALANCED, '', ...BAL_MAIN],
  },
];

export const practice: LessonPracticeData = { topic: 'tree interview questions', selfCheck, programs };
