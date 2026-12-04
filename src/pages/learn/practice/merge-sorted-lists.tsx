import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { BUILD, HEAD, NODE, PRINT_LIST, READ_LIST } from './listCode';

// Practice for the lesson "Merge two sorted lists": written self-check questions and programs.
const MERGE = ['struct Node *merge(struct Node *a, struct Node *b) {', '    struct Node dummy;', '    struct Node *tail = &dummy;', '    while (a != NULL && b != NULL) {', '        if (a->data <= b->data) {', '            tail->next = a;', '            a = a->next;', '        } else {', '            tail->next = b;', '            b = b->next;', '        }', '        tail = tail->next;', '    }', '    if (a != NULL) {', '        tail->next = a;', '    } else {', '        tail->next = b;', '    }', '    return dummy.next;', '}'];
const TWO_LISTS = ['    struct Node *a = readList();', '    struct Node *b = readList();'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Lists 1 4 7 and 2 3 9. What does this print?',
    input: '3 1 4 7  3 2 3 9',
    code: [...HEAD, ...NODE, '', ...READ_LIST, '', ...MERGE, '', ...PRINT_LIST, '', 'int main() {', ...TWO_LISTS, '    printList(merge(a, b));', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 2 3 4 7 9'] },
    answer: <p><code>1 2 3 4 7 9</code>. Only the two front nodes are compared each time; the smaller one is hung on the tail.</p>,
  },
  {
    kind: 'Explain',
    q: <>Why does merge start with a <b>dummy</b> node?</>,
    check: {
      type: 'points',
      points: [{ label: 'So tail always has a node to attach to: no special case for the first node / empty result; the answer is dummy.next', any: [/special case|first node|empty|always (has|a node|something)|no (need to )?check|attach|hang|start(ing)? point|dummy\.next|head (is )?(not|unknown|null)/i] }],
    },
    answer: <p>So <b>tail always has a node to attach to</b>, even before the first real node is chosen. There is no special case for "the result is still empty"; the real head is simply <code>dummy.next</code>.</p>,
  },
  {
    kind: 'Explain',
    q: 'Merging two lists makes no new nodes. How is that possible, and why is it good?',
    check: {
      type: 'points',
      points: [
        { label: 'It only changes next pointers to relink the existing nodes', any: [/(change|relink|re-link|reconnect|rewire|link)[\s\S]{0,30}(next|pointer|node|existing)|next pointers|existing nodes|same nodes/i] },
        { label: 'So no extra memory (no malloc / copying)', any: [/memory|malloc|cop(y|ies|ying)|o\(1\)|space|free/i] },
      ],
    },
    answer: <p>It only <b>changes next pointers</b>, hanging the existing nodes on one chain in order. Nothing is copied and nothing is malloc'd, so it uses <b>no extra memory</b>.</p>,
  },
  {
    kind: 'Write a line',
    q: <>After the loop one list may still have nodes (<code>a</code> or <code>b</code> is not NULL). Write the line(s) that attach what is left to <code>tail</code>.</>,
    check: {
      type: 'points',
      points: [{ label: 'tail->next = (a != NULL) ? a : b;  (or an if / else)', any: [/tail\s*->\s*next\s*=\s*\(?\s*a\s*(!=\s*NULL\s*)?\)?\s*\?\s*a\s*:\s*b/, /tail\s*->\s*next\s*=\s*\(?\s*a\s*==\s*NULL\s*\)?\s*\?\s*b\s*:\s*a/, /if\s*\(\s*a\s*(!=\s*NULL\s*)?\)\s*\{?\s*tail\s*->\s*next\s*=\s*a\s*;?\s*\}?\s*else\s*\{?\s*tail\s*->\s*next\s*=\s*b/, /if\s*\(\s*a\s*==\s*NULL\s*\)\s*\{?\s*tail\s*->\s*next\s*=\s*b\s*;?\s*\}?\s*else\s*\{?\s*tail\s*->\s*next\s*=\s*a/] }],
    },
    answer: <p><code>tail-&gt;next = (a != NULL) ? a : b;</code> The leftover part is already sorted, so it is hung on in one step, not node by node.</p>,
  },
  {
    kind: 'Write a line',
    q: 'Merging a list of n nodes with a list of m nodes: what is the time complexity?',
    check: { type: 'exact', answers: ['O(n+m)', 'O(n + m)', 'n+m', 'n + m', 'O(m+n)', 'O(m + n)'] },
    answer: <p><b>O(n + m)</b>: each comparison places one node, so every node is handled once.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'mg-merge',
    level: 'Medium',
    mem: true,
    title: 'Merge two sorted lists',
    task: (
      <p>
        main reads two sorted lists. Finish <code>merge(a, b)</code>: relink the nodes into one sorted list (no new nodes) and return its head.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', ...READ_LIST, '', 'struct Node *merge(struct Node *a, struct Node *b) {', '', '    return a;', '}', '', ...PRINT_LIST, '', 'int main() {', ...TWO_LISTS, '    printList(merge(a, b));', '    return 0;', '}'],
    tests: [
      { input: '3 1 4 7  3 2 3 9', expect: '1 2 3 4 7 9 \n' },
      { input: '2 5 6  0', expect: '5 6 \n' },
      { input: '0  2 1 2', expect: '1 2 \n', hidden: true },
      { input: '0  0', expect: 'Empty\n', hidden: true },
      { input: '3 2 2 8  2 2 9', expect: '2 2 2 8 9 \n', hidden: true },
    ],
    hints: ['struct Node dummy; struct Node *tail = &dummy;', 'While both have nodes, hang the smaller front on tail->next and move on. Then attach what is left. Return dummy.next.'],
    solution: [...HEAD, ...NODE, '', ...READ_LIST, '', ...MERGE, '', ...PRINT_LIST, '', 'int main() {', ...TWO_LISTS, '    printList(merge(a, b));', '    return 0;', '}'],
  },
  {
    id: 'mg-remove-dups',
    level: 'Easy',
    mem: true,
    title: 'Remove repeats from a sorted list',
    task: (
      <p>
        The list is sorted, so repeats sit next to each other. Remove the extra copies (free them) so each value appears once.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '', '    printList(head);', '    return 0;', '}'],
    tests: [
      { input: '6 1 1 2 3 3 3', expect: '1 2 3 \n' },
      { input: '3 4 5 6', expect: '4 5 6 \n' },
      { input: '4 7 7 7 7', expect: '7 \n', hidden: true },
      { input: '0', expect: 'Empty\n', hidden: true },
    ],
    hints: ['cur = head; while (cur != NULL && cur->next != NULL)', 'If cur->next->data == cur->data: unlink and free cur->next (stay on cur). Else move cur on.'],
    solution: [...HEAD, ...NODE, '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '    struct Node *cur = head;', '    while (cur != NULL && cur->next != NULL) {', '        if (cur->next->data == cur->data) {', '            struct Node *t = cur->next;', '            cur->next = t->next;', '            free(t);', '        } else {', '            cur = cur->next;', '        }', '    }', '    printList(head);', '    return 0;', '}'],
  },
  {
    id: 'mg-common',
    level: 'Hard',
    mem: true,
    title: 'Values in both lists',
    task: (
      <p>
        Both lists are sorted, with no repeats inside one list. Walk them together (like merge) and print the values found in <b>both</b>, like <code>Common: 3 7</code>, or <code>Common: none</code>.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', ...READ_LIST, '', 'int main() {', ...TWO_LISTS, '', '    return 0;', '}'],
    tests: [
      { input: '4 1 3 5 7  3 3 4 7', expect: 'Common: 3 7\n' },
      { input: '2 1 2  2 3 4', expect: 'Common: none\n' },
      { input: '3 1 2 3  3 1 2 3', expect: 'Common: 1 2 3\n', hidden: true },
      { input: '0  2 1 2', expect: 'Common: none\n', hidden: true },
    ],
    hints: ['If a->data < b->data move a; if bigger move b; if equal print it and move both.', 'Keep a count so you can print "none" at the end.'],
    solution: [...HEAD, ...NODE, '', ...READ_LIST, '', 'int main() {', ...TWO_LISTS, '    int found = 0;', '    printf("Common:");', '    while (a != NULL && b != NULL) {', '        if (a->data < b->data) {', '            a = a->next;', '        } else if (a->data > b->data) {', '            b = b->next;', '        } else {', '            printf(" %d", a->data);', '            found++;', '            a = a->next;', '            b = b->next;', '        }', '    }', '    if (found == 0) {', '        printf(" none");', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'merging sorted lists', selfCheck, programs };
