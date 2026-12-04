import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { BUILD, HEAD, INSERT_FRONT, NODE, PRINT_LIST } from './listCode';

// Practice for the lesson "Reverse a linked list": written self-check questions and programs.
const REVERSE = ['struct Node *reverse(struct Node *head) {', '    struct Node *prev = NULL;', '    struct Node *cur = head;', '    while (cur != NULL) {', '        struct Node *next = cur->next;', '        cur->next = prev;', '        prev = cur;', '        cur = next;', '    }', '    return prev;', '}'];
const LIST3 = (a: number, b: number, c: number) => ['    struct Node *head = NULL;', `    head = insertFront(head, ${c});`, `    head = insertFront(head, ${b});`, `    head = insertFront(head, ${a});`];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: [...HEAD, ...NODE, '', ...INSERT_FRONT, '', ...REVERSE, '', ...PRINT_LIST, '', 'int main() {', ...LIST3(1, 2, 3), '    head = reverse(head);', '    printList(head);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['3 2 1'] },
    answer: <p><code>3 2 1</code>. No node moves: every arrow is turned round, and the old last node becomes the head.</p>,
  },
  {
    kind: 'Explain',
    q: 'Reversing uses three pointers: prev, cur and next. What is each one for?',
    check: {
      type: 'points',
      points: [
        { label: 'prev: the part already reversed (the node cur must now point back to)', any: [/prev[\s\S]{0,60}(revers|before|behind|back|previous|point (back|to))/i] },
        { label: 'next: saves the rest of the list before cur->next is changed', any: [/next[\s\S]{0,60}(save|keep|remember|rest|lose|lost|before)/i, /(save|keep|remember)[\s\S]{0,30}next/i] },
        { label: 'cur: the node being turned round now', any: [/cur[\s\S]{0,60}(turn|current|now|working|chang|this node|being)/i] },
      ],
    },
    answer: <p><b>cur</b> is the node being turned round now. <b>prev</b> is the reversed part, so <code>cur-&gt;next = prev</code>. <b>next</b> saves the rest of the list <b>before</b> cur-&gt;next is changed, so we can still step forward.</p>,
  },
  {
    kind: 'Find the bug',
    q: <>This loop body forgets one line: <code>cur-&gt;next = prev; prev = cur; cur = cur-&gt;next;</code> What goes wrong?</>,
    check: {
      type: 'points',
      points: [{ label: 'cur->next was already changed to prev, so cur steps back instead of forward; the rest of the list is lost (save next first)', any: [/lost|lose|back(ward)?|prev|save[\s\S]{0,20}next|next first|already chang|loop|wrong (way|direction)|rest of the list/i] }],
    },
    answer: <p>After <code>cur-&gt;next = prev</code>, <code>cur-&gt;next</code> no longer leads forward. <code>cur = cur-&gt;next</code> steps <b>back</b>, and the rest of the list is <b>lost</b>. Save it first: <code>next = cur-&gt;next;</code></p>,
  },
  {
    kind: 'Trace',
    q: 'When the loop ends, where is prev? What does this print?',
    code: [...HEAD, ...NODE, '', ...INSERT_FRONT, '', 'int main() {', ...LIST3(10, 20, 30), '    struct Node *prev = NULL;', '    struct Node *cur = head;', '    while (cur != NULL) {', '        struct Node *next = cur->next;', '        cur->next = prev;', '        prev = cur;', '        cur = next;', '    }', '    printf("%d", prev->data);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['30'] },
    answer: <p><code>30</code>. cur has run off the end (NULL), and prev is on the old last node: the new head.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why is this reversal O(n) time and O(1) extra memory?',
    check: {
      type: 'points',
      points: [
        { label: 'One pass: each node is visited once', any: [/one (pass|loop|walk)|once|single (pass|loop)|each node[\s\S]{0,20}(one|once)/i] },
        { label: 'No new nodes or array: only three pointers', any: [/no (new|extra)|(three|3|few) pointers|only[\s\S]{0,20}pointer|no array|in place|same nodes/i] },
      ],
    },
    answer: <p>It visits each node <b>once</b> (one pass, O(n)), and it makes <b>no new nodes or arrays</b>: only three pointers, whatever the length (O(1)).</p>,
  },
];

const MAIN = (call: string) => ['int main() {', ...BUILD, `    ${call}`, '    printList(head);', '    return 0;', '}'];

const programs: TopicProgram[] = [
  {
    id: 'rv-reverse',
    level: 'Medium',
    mem: true,
    title: 'Reverse the list',
    task: (
      <p>
        Finish <code>reverse(head)</code>: turn every arrow round and return the new head. Do not make new nodes.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'struct Node *reverse(struct Node *head) {', '', '    return head;', '}', '', ...PRINT_LIST, '', ...MAIN('head = reverse(head);')],
    tests: [
      { input: '4 1 2 3 4', expect: '4 3 2 1 \n' },
      { input: '1 9', expect: '9 \n' },
      { input: '0', expect: 'Empty\n', hidden: true },
      { input: '3 5 5 -1', expect: '-1 5 5 \n', hidden: true },
    ],
    hints: ['prev = NULL, cur = head. Loop while cur != NULL.', 'Save, turn, step, step: next = cur->next; cur->next = prev; prev = cur; cur = next;  Return prev.'],
    solution: [...HEAD, ...NODE, '', ...REVERSE, '', ...PRINT_LIST, '', ...MAIN('head = reverse(head);')],
  },
  {
    id: 'rv-print-backwards',
    level: 'Easy',
    mem: true,
    title: 'Print backwards without changing it',
    task: (
      <p>
        Finish the recursive <code>printBack(node)</code>: print the rest of the list backwards first, then this node. The list itself is not changed.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'void printBack(struct Node *node) {', '', '}', '', 'int main() {', ...BUILD, '    printBack(head);', '    printf("\\n");', '    return 0;', '}'],
    tests: [
      { input: '4 1 2 3 4', expect: '4 3 2 1 \n' },
      { input: '2 7 8', expect: '8 7 \n' },
      { input: '1 5', expect: '5 \n', hidden: true },
    ],
    hints: ['Base case: if (node == NULL) return;', 'printBack(node->next); then printf("%d ", node->data);'],
    solution: [...HEAD, ...NODE, '', 'void printBack(struct Node *node) {', '    if (node == NULL) {', '        return;', '    }', '    printBack(node->next);', '    printf("%d ", node->data);', '}', '', 'int main() {', ...BUILD, '    printBack(head);', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'rv-first-k',
    level: 'Hard',
    mem: true,
    title: 'Reverse only the first k',
    task: (
      <p>
        After the list, read k. Reverse only the first k nodes and keep the rest in order: <code>1 2 3 4 5</code> with k = 3 becomes <code>3 2 1 4 5</code>. If k is bigger than the list, reverse it all.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'struct Node *reverseFirst(struct Node *head, int k) {', '', '    return head;', '}', '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '    int k;', '    scanf("%d", &k);', '    head = reverseFirst(head, k);', '    printList(head);', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 4 5  3', expect: '3 2 1 4 5 \n' },
      { input: '3 1 2 3  1', expect: '1 2 3 \n' },
      { input: '3 7 8 9  10', expect: '9 8 7 \n', hidden: true },
      { input: '4 1 2 3 4  4', expect: '4 3 2 1 \n', hidden: true },
    ],
    hints: ['Reverse as usual, but stop after k nodes (count them).', 'Then the old head is now the last of the reversed part: head->next = cur (the first node not reversed). Return prev.'],
    solution: [...HEAD, ...NODE, '', 'struct Node *reverseFirst(struct Node *head, int k) {', '    struct Node *prev = NULL;', '    struct Node *cur = head;', '    int count = 0;', '    while (cur != NULL && count < k) {', '        struct Node *next = cur->next;', '        cur->next = prev;', '        prev = cur;', '        cur = next;', '        count++;', '    }', '    if (head != NULL) {', '        head->next = cur;', '    }', '    return prev;', '}', '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '    int k;', '    scanf("%d", &k);', '    head = reverseFirst(head, k);', '    printList(head);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'reversing a linked list', selfCheck, programs };
