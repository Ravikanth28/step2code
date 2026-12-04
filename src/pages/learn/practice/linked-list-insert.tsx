import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { HEAD, INSERT_FRONT, NODE, PRINT_LIST } from './listCode';

// Practice for the lesson "Inserting into a linked list": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Three inserts at the front. What does this print?',
    code: [...HEAD, ...NODE, '', ...INSERT_FRONT, '', ...PRINT_LIST, '', 'int main() {', '    struct Node *head = NULL;', '    head = insertFront(head, 1);', '    head = insertFront(head, 2);', '    head = insertFront(head, 3);', '    printList(head);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['3 2 1'] },
    answer: <p><code>3 2 1</code>. Each new node goes in front of the old head, so the last one inserted comes first.</p>,
  },
  {
    kind: 'Explain',
    q: 'What are the steps to insert a new value at the front of a list?',
    check: {
      type: 'points',
      points: [
        { label: 'Make a new node with malloc and put the value in it', any: [/malloc|new node|create|make (a )?node|allocat/i] },
        { label: 'Point its next at the old head', any: [/next\s*=\s*head|next[\s\S]{0,30}(old )?head|point[\s\S]{0,30}(old )?head|link[\s\S]{0,30}head/i] },
        { label: 'Make head point at the new node', any: [/head\s*=\s*(n|new|the new)|head[\s\S]{0,30}(new node|point[\s\S]{0,15}new|becomes|update|move)|update head/i] },
      ],
    },
    answer: <p>1. <b>malloc a new node</b> and put the value in it. 2. Set its <b>next to the old head</b>. 3. Make <b>head = the new node</b>.</p>,
  },
  {
    kind: 'Explain',
    q: <>Why must <code>n-&gt;next = head;</code> come <b>before</b> <code>head = n;</code>?</>,
    check: {
      type: 'points',
      points: [{ label: 'Otherwise head already points at n, so n->next = head makes n point to itself and the old list is lost', any: [/lost|lose|itself|loop|cycle|own|overwrit|forget|no longer (know|have)/i] }],
    },
    answer: <p>If head = n runs first, the address of the old list is gone: <code>n-&gt;next = head</code> would make n <b>point to itself</b>, and the rest of the list is <b>lost</b>.</p>,
  },
  {
    kind: 'Trace',
    q: 'Insert 3 after the second node. What does this print?',
    code: [...HEAD, ...NODE, '', ...INSERT_FRONT, '', ...PRINT_LIST, '', 'int main() {', '    struct Node *head = NULL;', '    head = insertFront(head, 4);', '    head = insertFront(head, 2);', '    head = insertFront(head, 1);', '    struct Node *p = head->next;', '    struct Node *n = malloc(sizeof(struct Node));', '    n->data = 3;', '    n->next = p->next;', '    p->next = n;', '    printList(head);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 2 3 4'] },
    answer: <p><code>1 2 3 4</code>. p is the node 2; the new node takes over p's next (4), then p points to the new node.</p>,
  },
  {
    kind: 'Explain',
    q: 'Inserting at the front of an array is O(n). Why is it O(1) for a linked list?',
    check: {
      type: 'points',
      points: [{ label: 'No values have to shift: only a couple of pointers change', any: [/no shift|without shift|not shift|nothing (is )?(shift|move)|only[\s\S]{0,30}pointer|(two|2|few|couple)[\s\S]{0,15}pointer|no (values|elements) (move|shift)/i] }],
    },
    answer: <p>Nothing has to <b>shift</b>. However long the list is, only <b>two pointers</b> change: the new node's next and head.</p>,
  },
];

const MAIN = (fn: string) => ['int main() {', '    struct Node *head = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', `        head = ${fn}(head, x);`, '    }', '    printList(head);', '    return 0;', '}'];

const programs: TopicProgram[] = [
  {
    id: 'li-front',
    level: 'Easy',
    mem: true,
    title: 'Insert at the front',
    task: (
      <p>
        Finish <code>insertFront(head, x)</code>: make a node for x, put it before head, and return the new head. main inserts every number it reads, so the list comes out reversed.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'struct Node *insertFront(struct Node *head, int x) {', '', '    return head;', '}', '', ...PRINT_LIST, '', ...MAIN('insertFront')],
    tests: [
      { input: '3 1 2 3', expect: '3 2 1 \n' },
      { input: '1 9', expect: '9 \n' },
      { input: '4 5 5 0 -2', expect: '-2 0 5 5 \n', hidden: true },
    ],
    hints: ['struct Node *n = malloc(sizeof(struct Node)); n->data = x;', 'n->next = head; return n;'],
    solution: [...HEAD, ...NODE, '', ...INSERT_FRONT, '', ...PRINT_LIST, '', ...MAIN('insertFront')],
  },
  {
    id: 'li-end',
    level: 'Medium',
    mem: true,
    title: 'Insert at the end',
    task: (
      <p>
        Finish <code>insertEnd(head, x)</code>: the new node goes after the last node. If the list is empty, the new node is the head. Return the head.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'struct Node *insertEnd(struct Node *head, int x) {', '', '    return head;', '}', '', ...PRINT_LIST, '', ...MAIN('insertEnd')],
    tests: [
      { input: '3 1 2 3', expect: '1 2 3 \n' },
      { input: '1 9', expect: '9 \n' },
      { input: '4 5 5 0 -2', expect: '5 5 0 -2 \n', hidden: true },
    ],
    hints: ['Make the node with next = NULL. If head == NULL, return it.', 'Otherwise walk: while (cur->next != NULL) cur = cur->next; then cur->next = n;'],
    solution: [...HEAD, ...NODE, '', 'struct Node *insertEnd(struct Node *head, int x) {', '    struct Node *n = malloc(sizeof(struct Node));', '    n->data = x;', '    n->next = NULL;', '    if (head == NULL) {', '        return n;', '    }', '    struct Node *cur = head;', '    while (cur->next != NULL) {', '        cur = cur->next;', '    }', '    cur->next = n;', '    return head;', '}', '', ...PRINT_LIST, '', ...MAIN('insertEnd')],
  },
  {
    id: 'li-sorted',
    level: 'Hard',
    mem: true,
    title: 'Keep it sorted',
    task: (
      <p>
        Finish <code>insertSorted(head, x)</code>: put x in its place so the list stays smallest first. main inserts every number, so the list is printed sorted.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'struct Node *insertSorted(struct Node *head, int x) {', '', '    return head;', '}', '', ...PRINT_LIST, '', ...MAIN('insertSorted')],
    tests: [
      { input: '5 30 10 40 20 25', expect: '10 20 25 30 40 \n' },
      { input: '3 3 2 1', expect: '1 2 3 \n' },
      { input: '4 5 -1 5 0', expect: '-1 0 5 5 \n', hidden: true },
    ],
    hints: ['Case 1: empty list, or x is smaller than head->data: insert at the front.', 'Case 2: walk while (cur->next != NULL && cur->next->data < x), then insert after cur.'],
    solution: [...HEAD, ...NODE, '', 'struct Node *insertSorted(struct Node *head, int x) {', '    struct Node *n = malloc(sizeof(struct Node));', '    n->data = x;', '    if (head == NULL || x < head->data) {', '        n->next = head;', '        return n;', '    }', '    struct Node *cur = head;', '    while (cur->next != NULL && cur->next->data < x) {', '        cur = cur->next;', '    }', '    n->next = cur->next;', '    cur->next = n;', '    return head;', '}', '', ...PRINT_LIST, '', ...MAIN('insertSorted')],
  },
];

export const practice: LessonPracticeData = { topic: 'inserting into linked lists', selfCheck, programs };
