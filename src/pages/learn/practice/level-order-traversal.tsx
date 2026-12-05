import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { bstMain, prelude } from '@/pages/learn/lessons/trees/treeC';

// Practice for the lesson "Level order (BFS)": written self-check questions and programs.
const P = prelude({ insert: true });
const LEVEL = [
  'void levelOrder(struct node *root) {',
  '    if (root == NULL) return;',
  '    struct node *q[100];',
  '    int front = 0, rear = 0;',
  '    q[rear++] = root;',
  '    while (front < rear) {',
  '        struct node *cur = q[front++];',
  '        printf("%d ", cur->data);',
  '        if (cur->left != NULL) q[rear++] = cur->left;',
  '        if (cur->right != NULL) q[rear++] = cur->right;',
  '    }',
  '}',
];
const READ_BST = ['    struct node *root = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        root = insert(root, x);', '    }'];
const MAIN = (call: string) => ['int main() {', ...READ_BST, `    ${call}`, '    return 0;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'The BST is built from 50 30 70 20 40 60 80. What does level order print?',
    code: [...P, ...LEVEL, '', ...bstMain([50, 30, 70, 20, 40, 60, 80], ['levelOrder(root);'])],
    check: { type: 'exact', answers: ['50 30 70 20 40 60 80'] },
    answer: <p><code>50 30 70 20 40 60 80</code>: level 1, then level 2 from left to right, then level 3.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does it print for the BST of 10 5 15 3 8 20?',
    code: [...P, ...LEVEL, '', ...bstMain([10, 5, 15, 3, 8, 20], ['levelOrder(root);'])],
    check: { type: 'exact', answers: ['10 5 15 3 8 20'] },
    answer: <p><code>10 5 15 3 8 20</code>. Here the level order happens to match the insert order, because every value went into the next free spot of its level.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why does level order use a queue, and not a stack or recursion?',
    check: {
      type: 'points',
      points: [
        { label: 'A queue is first in, first out: nodes come out in the order they went in', any: [/fifo|first in,? first out|first (one )?(in|added|come)[\s\S]{0,40}first (out|served|removed)|same order|order (they|it) (went|were|was) (in|added)/i] },
        { label: 'So a whole level is printed before the next level starts (a stack / recursion goes deep first)', any: [/level by level|whole level|one level|each level|next level|deep|depth|down one (side|branch)|lifo/i] },
      ],
    },
    answer: <p>A queue is <b>first in, first out</b>, so nodes come out in the order they were added. Children are added after their whole level, so we print <b>level by level</b>. A stack or recursion would go <b>deep</b> down one branch first.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Write the line that adds <code>cur</code>'s left child to the queue, only if it exists.</>,
    check: { type: 'points', points: [{ label: 'if (cur->left != NULL) q[rear++] = cur->left;', any: [/if\s*\(\s*cur\s*->\s*left\s*(!=\s*(NULL|0)\s*)?\)\s*\{?\s*q\s*\[\s*rear\s*\+\+\s*\]\s*=\s*cur\s*->\s*left/] }] },
    answer: <p><code>if (cur-&gt;left != NULL) q[rear++] = cur-&gt;left;</code> The check keeps NULL out of the queue.</p>,
  },
  {
    kind: 'Trace',
    q: 'For the BST of 8 3 10 1 6 14, what is the 4th value printed by level order?',
    check: { type: 'exact', answers: ['1'] },
    answer: <p><b>1</b>. Level order is 8 | 3 10 | 1 6 14, so the 4th value is 1.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'lo-level-order',
    level: 'Easy',
    mem: true,
    title: 'Write levelOrder()',
    task: <p>Finish <code>levelOrder(root)</code> with an array queue: put the root in, then repeat: take the front node, print it, add its left and right children (if they exist).</p>,
    starter: [...P, 'void levelOrder(struct node *root) {', '    if (root == NULL) return;', '    struct node *q[100];', '    int front = 0, rear = 0;', '', '}', '', ...MAIN('levelOrder(root);')],
    tests: [
      { input: '5  50 30 70 20 40', expect: '50 30 70 20 40 ' },
      { input: '3  1 2 3', expect: '1 2 3 ' },
      { input: '6  8 3 10 1 6 14', expect: '8 3 10 1 6 14 ', hidden: true },
      { input: '0', expect: '', hidden: true },
    ],
    hints: ['q[rear++] = root; then while (front < rear) { struct node *cur = q[front++]; ... }', 'Inside: print cur->data, then add cur->left and cur->right if they are not NULL.'],
    solution: [...P, ...LEVEL, '', ...MAIN('levelOrder(root);')],
  },
  {
    id: 'lo-level-lines',
    level: 'Medium',
    mem: true,
    title: 'One line per level',
    task: (
      <p>
        Print each level on its own line. Trick: at the start of a level, <code>rear - front</code> is how many nodes that level has. Print exactly that many, then a new line.
      </p>
    ),
    starter: [...P, 'void levelLines(struct node *root) {', '    if (root == NULL) return;', '    struct node *q[100];', '    int front = 0, rear = 0;', '    q[rear++] = root;', '', '}', '', ...MAIN('levelLines(root);')],
    tests: [
      { input: '7  50 30 70 20 40 60 80', expect: '50\n30 70\n20 40 60 80\n' },
      { input: '3  1 2 3', expect: '1\n2\n3\n' },
      { input: '6  8 3 10 1 6 14', expect: '8\n3 10\n1 6 14\n', hidden: true },
    ],
    hints: ['while (front < rear) { int count = rear - front; for (int i = 0; i < count; i++) { ... } printf("\\n"); }', 'Inside the for: take cur = q[front++], print it, add its children.'],
    solution: [...P, 'void levelLines(struct node *root) {', '    if (root == NULL) return;', '    struct node *q[100];', '    int front = 0, rear = 0;', '    q[rear++] = root;', '    while (front < rear) {', '        int count = rear - front;', '        for (int i = 0; i < count; i++) {', '            struct node *cur = q[front++];', '            printf("%d ", cur->data);', '            if (cur->left != NULL) q[rear++] = cur->left;', '            if (cur->right != NULL) q[rear++] = cur->right;', '        }', '        printf("\\n");', '    }', '}', '', ...MAIN('levelLines(root);')],
  },
  {
    id: 'lo-right-view',
    level: 'Hard',
    mem: true,
    title: 'Right side view',
    task: <p>Stand on the right of the tree: you see the <b>last</b> node of every level. Print those values, one per level, separated by spaces.</p>,
    starter: [...P, 'void rightView(struct node *root) {', '    if (root == NULL) return;', '    struct node *q[100];', '    int front = 0, rear = 0;', '    q[rear++] = root;', '', '}', '', ...MAIN('rightView(root);')],
    tests: [
      { input: '7  50 30 70 20 40 60 80', expect: '50 70 80 ' },
      { input: '4  50 30 20 40', expect: '50 30 40 ' },
      { input: '3  3 2 1', expect: '3 2 1 ' },
      { input: '6  8 3 10 1 6 4', expect: '8 10 6 4 ', hidden: true },
    ],
    hints: ['Go level by level as in "One line per level".', 'Inside the for loop, print cur->data only when i == count - 1 (the last node of the level).'],
    solution: [...P, 'void rightView(struct node *root) {', '    if (root == NULL) return;', '    struct node *q[100];', '    int front = 0, rear = 0;', '    q[rear++] = root;', '    while (front < rear) {', '        int count = rear - front;', '        for (int i = 0; i < count; i++) {', '            struct node *cur = q[front++];', '            if (i == count - 1) printf("%d ", cur->data);', '            if (cur->left != NULL) q[rear++] = cur->left;', '            if (cur->right != NULL) q[rear++] = cur->right;', '        }', '    }', '}', '', ...MAIN('rightView(root);')],
  },
];

export const practice: LessonPracticeData = { topic: 'level order traversal', selfCheck, programs };
