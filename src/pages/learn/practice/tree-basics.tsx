import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { prelude } from '@/pages/learn/lessons/trees/treeC';

// Practice for the lesson "What is a tree?": written self-check questions and programs.
const TREE_TEXT = '50 is the root. Its children are 30 and 70. 30 has two children, 20 and 40. 70 has one child, 60.';
const READ4 = ['    int a, b, c, d;', '    scanf("%d %d %d %d", &a, &b, &c, &d);'];
const BUILD4 = ['    struct node *root = newNode(a);', '    root->left = newNode(b);', '    root->right = newNode(c);', '    root->left->left = newNode(d);'];
const READ_BST = ['    struct node *root = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        root = insert(root, x);', '    }'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'What is the root of a tree, and what is a leaf?',
    check: {
      type: 'points',
      points: [
        { label: 'The root is the top node: it has no parent', any: [/root[\s\S]{0,60}(top|first|start|no parent|without (a )?parent)|(top|first) node[\s\S]{0,30}root/i] },
        { label: 'A leaf is a node with no children', any: [/leaf[\s\S]{0,50}(no (child|children|kids)|without (any )?(child|children)|zero children|bottom|end)|(no (child|children))[\s\S]{0,30}leaf/i] },
      ],
    },
    answer: <p>The <b>root</b> is the top node: it is the only node with no parent. A <b>leaf</b> is a node with no children (both its left and right are NULL).</p>,
  },
  {
    kind: 'Trace',
    q: `${TREE_TEXT} How many leaves does this tree have?`,
    check: { type: 'exact', answers: ['3', 'three'] },
    answer: <p><b>3</b>: 20, 40 and 60 have no children. 30, 70 and 50 each have at least one child, so they are not leaves.</p>,
  },
  {
    kind: 'Trace',
    q: `${TREE_TEXT} What is the depth of 60? (The root has depth 0.)`,
    check: { type: 'exact', answers: ['2', 'two'] },
    answer: <p><b>2</b>: 50 → 70 → 60 is two arrows down from the root.</p>,
  },
  {
    kind: 'Trace',
    q: `${TREE_TEXT} What is the height of the tree, counted in levels?`,
    check: { type: 'exact', answers: ['3', 'three'] },
    answer: <p><b>3</b> levels: 50 | 30 70 | 20 40 60.</p>,
  },
  {
    kind: 'Explain',
    q: 'A linked list node has one next pointer. What is different about a tree node, and where do we see trees in real life?',
    check: {
      type: 'points',
      points: [
        { label: 'A tree node can have more than one child (a binary node has left and right)', any: [/(two|2|more than one|many|several|multiple) (child|children|pointers|next|links)|left and right|left[\s\S]{0,10}right/i] },
        { label: 'Trees show a hierarchy / branching, like folders or a family tree', any: [/hierarch|branch|folder|family|organi[sz]ation|levels?|parent|file system|menu/i] },
      ],
    },
    answer: <p>A tree node can point to <b>more than one child</b>: a binary tree node has a <b>left</b> and a <b>right</b> pointer. Trees show a <b>hierarchy</b>, like folders inside folders, a family tree or a company chart.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'tb-link-nodes',
    level: 'Easy',
    mem: true,
    title: 'Link four nodes',
    task: (
      <p>
        Read four numbers a b c d. Make <b>a</b> the root, <b>b</b> its left child, <b>c</b> its right child and <b>d</b> the left child of b. The printf lines are written: you only add the links.
      </p>
    ),
    starter: [...prelude(), 'int main() {', ...READ4, '    struct node *root = newNode(a);', '    // link b, c and d here', '', '    printf("Root: %d\\n", root->data);', '    printf("Left: %d\\n", root->left->data);', '    printf("Right: %d\\n", root->right->data);', '    printf("Left of left: %d\\n", root->left->left->data);', '    return 0;', '}'],
    tests: [
      { input: '1 2 3 4', expect: 'Root: 1\nLeft: 2\nRight: 3\nLeft of left: 4\n' },
      { input: '50 30 70 20', expect: 'Root: 50\nLeft: 30\nRight: 70\nLeft of left: 20\n', hidden: true },
    ],
    hints: ['root->left = newNode(b); makes b the left child.', 'd hangs under b: root->left->left = newNode(d);'],
    solution: [...prelude(), 'int main() {', ...READ4, ...BUILD4, '    printf("Root: %d\\n", root->data);', '    printf("Left: %d\\n", root->left->data);', '    printf("Right: %d\\n", root->right->data);', '    printf("Left of left: %d\\n", root->left->left->data);', '    return 0;', '}'],
  },
  {
    id: 'tb-is-leaf',
    level: 'Medium',
    mem: true,
    title: 'Leaf or not?',
    task: (
      <p>
        The same four-node tree is built for you. Finish <code>isLeaf(n)</code>: return 1 when the node has no children, else 0. main prints each node with <code>leaf</code> or <code>not leaf</code>.
      </p>
    ),
    starter: [...prelude(), 'int isLeaf(struct node *n) {', '', '    return 0;', '}', '', 'void show(struct node *n) {', '    if (isLeaf(n)) {', '        printf("%d: leaf\\n", n->data);', '    } else {', '        printf("%d: not leaf\\n", n->data);', '    }', '}', '', 'int main() {', ...READ4, ...BUILD4, '    show(root);', '    show(root->left);', '    show(root->right);', '    show(root->left->left);', '    return 0;', '}'],
    tests: [
      { input: '1 2 3 4', expect: '1: not leaf\n2: not leaf\n3: leaf\n4: leaf\n' },
      { input: '9 8 7 6', expect: '9: not leaf\n8: not leaf\n7: leaf\n6: leaf\n', hidden: true },
    ],
    hints: ['A leaf has n->left == NULL and n->right == NULL.', 'return n->left == NULL && n->right == NULL;'],
    solution: [...prelude(), 'int isLeaf(struct node *n) {', '    if (n->left == NULL && n->right == NULL) {', '        return 1;', '    }', '    return 0;', '}', '', 'void show(struct node *n) {', '    if (isLeaf(n)) {', '        printf("%d: leaf\\n", n->data);', '    } else {', '        printf("%d: not leaf\\n", n->data);', '    }', '}', '', 'int main() {', ...READ4, ...BUILD4, '    show(root);', '    show(root->left);', '    show(root->right);', '    show(root->left->left);', '    return 0;', '}'],
  },
  {
    id: 'tb-left-path',
    level: 'Hard',
    mem: true,
    title: 'Walk down the left side',
    task: (
      <p>
        A tree is built from the input for you. Starting at the root, keep going to the <b>left</b> child and print every value you pass, until there is no left child. Then print the depth of the last node on a new line as <code>Depth: d</code>.
      </p>
    ),
    starter: [...prelude({ insert: true }), 'int main() {', ...READ_BST, '    // walk left from the root here', '', '    return 0;', '}'],
    tests: [
      { input: '5  50 30 70 20 40', expect: '50 30 20 \nDepth: 2\n' },
      { input: '1  8', expect: '8 \nDepth: 0\n' },
      { input: '4  10 20 30 5', expect: '10 5 \nDepth: 1\n', hidden: true },
    ],
    hints: ['struct node *p = root; while (p != NULL) { print p->data; move p = p->left; }', 'Count the steps: the depth is the number of moves, one less than the number of values printed.'],
    solution: [...prelude({ insert: true }), 'int main() {', ...READ_BST, '    struct node *p = root;', '    int count = 0;', '    while (p != NULL) {', '        printf("%d ", p->data);', '        count++;', '        p = p->left;', '    }', '    printf("\\nDepth: %d\\n", count - 1);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'trees', selfCheck, programs };
