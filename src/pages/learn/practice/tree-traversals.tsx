import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { bstMain, prelude } from '@/pages/learn/lessons/trees/treeC';

// Practice for the lesson "Preorder, inorder, postorder": written self-check questions and programs.
const P = prelude({ insert: true, inorder: true });
const PRE = ['void preorder(struct node *r) {', '    if (r == NULL) return;', '    printf("%d ", r->data);', '    preorder(r->left);', '    preorder(r->right);', '}'];
const POST = ['void postorder(struct node *r) {', '    if (r == NULL) return;', '    postorder(r->left);', '    postorder(r->right);', '    printf("%d ", r->data);', '}'];
const READ_BST = ['    struct node *root = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        root = insert(root, x);', '    }'];
const MAIN = (call: string, extra: string[] = []) => ['int main() {', ...READ_BST, ...extra, `    ${call}`, '    return 0;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'The BST is built from 50 30 70 20 40 60 80. What does preorder print?',
    code: [...P, ...PRE, '', ...bstMain([50, 30, 70, 20, 40, 60, 80], ['preorder(root);'])],
    check: { type: 'exact', answers: ['50 30 20 40 70 60 80'] },
    answer: <p><code>50 30 20 40 70 60 80</code>. Preorder prints the node <b>first</b>, then the whole left side, then the right side.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same tree. What does postorder print?',
    code: [...P, ...POST, '', ...bstMain([50, 30, 70, 20, 40, 60, 80], ['postorder(root);'])],
    check: { type: 'exact', answers: ['20 40 30 60 80 70 50'] },
    answer: <p><code>20 40 30 60 80 70 50</code>. Postorder prints a node only <b>after</b> both its children, so the root comes last.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why does inorder print the values of a BST in sorted order?',
    check: {
      type: 'points',
      points: [
        { label: 'It visits the left subtree first, and everything on the left is smaller', any: [/left[\s\S]{0,60}(smaller|less|lower)|(smaller|less|lower)[\s\S]{0,40}left/i] },
        { label: 'Then the node, then the right subtree, which is bigger', any: [/right[\s\S]{0,60}(bigger|greater|larger|higher|more)|(bigger|greater|larger|higher)[\s\S]{0,40}right/i] },
      ],
    },
    answer: <p>Inorder visits the <b>left subtree first</b>, and in a BST everything on the left is <b>smaller</b>. Then it prints the node, then the <b>right subtree</b>, where everything is <b>bigger</b>. Small, middle, big at every node gives sorted order.</p>,
  },
  {
    kind: 'Trace',
    q: <>In <code>preorder()</code>, does the <code>printf</code> come before, between or after the two recursive calls?</>,
    check: { type: 'exact', answers: ['before', 'before the calls', 'before both calls', 'before the two calls', 'first'] },
    answer: <p><b>Before</b>. Pre = before: print, then go left, then go right. Inorder prints between the calls, postorder after them.</p>,
  },
  {
    kind: 'Trace',
    q: 'A BST built from 4 2 6 1 3 5 7 is printed as 1 3 2 5 7 6 4. Which traversal printed it?',
    check: { type: 'exact', answers: ['postorder', 'post order', 'post-order'] },
    answer: <p><b>Postorder</b>. The root 4 comes <b>last</b>, and each parent (2, 6) comes after its two children.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'tt-preorder',
    level: 'Easy',
    mem: true,
    title: 'Write preorder()',
    task: <p>A BST is built from the input. Finish <code>preorder(r)</code>: print the node, then its left subtree, then its right subtree.</p>,
    starter: [...P, 'void preorder(struct node *r) {', '', '}', '', ...MAIN('preorder(root);')],
    tests: [
      { input: '5  50 30 70 20 40', expect: '50 30 20 40 70 ' },
      { input: '3  1 2 3', expect: '1 2 3 ' },
      { input: '6  8 3 10 1 6 14', expect: '8 3 1 6 10 14 ', hidden: true },
    ],
    hints: ['Start with the base case: if (r == NULL) return;', 'printf("%d ", r->data); then preorder(r->left); then preorder(r->right);'],
    solution: [...P, ...PRE, '', ...MAIN('preorder(root);')],
  },
  {
    id: 'tt-postorder',
    level: 'Medium',
    mem: true,
    title: 'Write postorder()',
    task: <p>Finish <code>postorder(r)</code>: left subtree, right subtree, then the node itself.</p>,
    starter: [...P, 'void postorder(struct node *r) {', '', '}', '', ...MAIN('postorder(root);')],
    tests: [
      { input: '5  50 30 70 20 40', expect: '20 40 30 70 50 ' },
      { input: '3  3 2 1', expect: '1 2 3 ' },
      { input: '6  8 3 10 1 6 14', expect: '1 6 3 14 10 8 ', hidden: true },
    ],
    hints: ['Same shape as preorder, only the printf moves.', 'postorder(r->left); postorder(r->right); printf("%d ", r->data);'],
    solution: [...P, ...POST, '', ...MAIN('postorder(root);')],
  },
  {
    id: 'tt-range',
    level: 'Hard',
    mem: true,
    title: 'Values in a range, sorted',
    task: (
      <p>
        After the tree, read <code>lo</code> and <code>hi</code>. Finish <code>printRange(r, lo, hi)</code> so it prints, in sorted order, only the values with lo ≤ value ≤ hi. (Use the inorder idea.)
      </p>
    ),
    starter: [...P, 'void printRange(struct node *r, int lo, int hi) {', '', '}', '', ...MAIN('printRange(root, lo, hi);', ['    int lo, hi;', '    scanf("%d %d", &lo, &hi);'])],
    tests: [
      { input: '7  50 30 70 20 40 60 80  35 65', expect: '40 50 60 ' },
      { input: '3  5 1 9  1 9', expect: '1 5 9 ' },
      { input: '4  10 20 30 40  41 50', expect: '' },
      { input: '6  8 3 10 1 6 14  3 10', expect: '3 6 8 10 ', hidden: true },
    ],
    hints: ['Inorder: printRange(left), then the node, then printRange(right).', 'Only print the node when lo <= r->data && r->data <= hi.'],
    solution: [...P, 'void printRange(struct node *r, int lo, int hi) {', '    if (r == NULL) return;', '    printRange(r->left, lo, hi);', '    if (r->data >= lo && r->data <= hi) {', '        printf("%d ", r->data);', '    }', '    printRange(r->right, lo, hi);', '}', '', ...MAIN('printRange(root, lo, hi);', ['    int lo, hi;', '    scanf("%d %d", &lo, &hi);'])],
  },
];

export const practice: LessonPracticeData = { topic: 'tree traversals', selfCheck, programs };
