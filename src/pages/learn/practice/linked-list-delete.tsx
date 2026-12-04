import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { BUILD, HEAD, INSERT_FRONT, NODE, PRINT_LIST } from './listCode';

// Practice for the lesson "Deleting from a linked list": written self-check questions and programs.
const LIST3 = ['    struct Node *head = NULL;', '    head = insertFront(head, 30);', '    head = insertFront(head, 20);', '    head = insertFront(head, 10);'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Deleting the first node. What does this print?',
    code: [...HEAD, ...NODE, '', ...INSERT_FRONT, '', ...PRINT_LIST, '', 'int main() {', ...LIST3, '    struct Node *t = head;', '    head = head->next;', '    free(t);', '    printList(head);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['20 30'] },
    answer: <p><code>20 30</code>. head moves to the second node, then the old first node is freed.</p>,
  },
  {
    kind: 'Explain',
    q: 'To delete a node in the middle, why do you need a pointer to the node BEFORE it?',
    check: {
      type: 'points',
      points: [{ label: "Because the node before has the next pointer that must change to skip over it (prev->next = cur->next)", any: [/prev\w*\s*->\s*next|next (pointer|field)?[\s\S]{0,40}(change|skip|jump|point|bypass|around)|(change|update|fix)[\s\S]{0,40}next|skip|bypass|link[\s\S]{0,30}(around|past|over)|can'?t go back|no (way|pointer) back/i] }],
    },
    answer: <p>The node <b>before</b> holds the <b>next pointer that has to change</b>: <code>prev-&gt;next = cur-&gt;next</code> makes the chain skip the deleted node. You can't walk backwards, so you must stop one node early.</p>,
  },
  {
    kind: 'Trace',
    q: 'Deleting the value 20. What does this print?',
    code: [...HEAD, ...NODE, '', ...INSERT_FRONT, '', ...PRINT_LIST, '', 'int main() {', ...LIST3, '    struct Node *prev = head;', '    while (prev->next != NULL && prev->next->data != 20)', '        prev = prev->next;', '    struct Node *t = prev->next;', '    prev->next = t->next;', '    free(t);', '    printList(head);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['10 30'] },
    answer: <p><code>10 30</code>. prev stops at 10 (its next holds 20); 10 now links straight to 30.</p>,
  },
  {
    kind: 'Find the bug',
    q: <>Freeing a whole list: what is wrong with <code>free(cur); cur = cur-&gt;next;</code>?</>,
    check: {
      type: 'points',
      points: [{ label: 'cur->next is read after cur was freed (use after free); save next first', any: [/after (it is |it was |being )?free|freed|dangling|already (given back|released|free)|save[\s\S]{0,20}next|next first|order|before free|use after/i] }],
    },
    answer: <p>It reads <code>cur-&gt;next</code> <b>after</b> cur was freed: a use after free. Save it first: <code>struct Node *nx = cur-&gt;next; free(cur); cur = nx;</code></p>,
  },
  {
    kind: 'Explain',
    q: 'Why is deleting the FIRST node a special case?',
    check: {
      type: 'points',
      points: [{ label: 'There is no node before it: head itself must change to the second node', any: [/head[\s\S]{0,30}(change|move|update|point|become|second|next)|no (node|one|previous|prev)[\s\S]{0,20}before|nothing before|no prev/i] }],
    },
    answer: <p>There is <b>no node before it</b>, so instead of changing a prev-&gt;next, <b>head itself must change</b> to the second node. That is why delete functions return the new head.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ld-first',
    level: 'Easy',
    mem: true,
    title: 'Remove the first',
    task: (
      <p>
        The list is built for you. Delete the first node (move head, then free the old first node) and print the list. A list that becomes empty prints <code>Empty</code>.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '', '    printList(head);', '    return 0;', '}'],
    tests: [
      { input: '3 10 20 30', expect: '20 30 \n' },
      { input: '1 5', expect: 'Empty\n' },
      { input: '2 -1 -1', expect: '-1 \n', hidden: true },
    ],
    hints: ['struct Node *t = head; head = head->next; free(t);'],
    solution: [...HEAD, ...NODE, '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '    struct Node *t = head;', '    head = head->next;', '    free(t);', '    printList(head);', '    return 0;', '}'],
  },
  {
    id: 'ld-value',
    level: 'Medium',
    mem: true,
    title: 'Remove a value',
    task: (
      <p>
        Finish <code>deleteValue(head, key)</code>: remove the <b>first</b> node holding key, free it, and return the head. If key is not there, print <code>Not found</code> and leave the list alone.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'struct Node *deleteValue(struct Node *head, int key) {', '', '    return head;', '}', '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '    int key;', '    scanf("%d", &key);', '    head = deleteValue(head, key);', '    printList(head);', '    return 0;', '}'],
    tests: [
      { input: '4 10 20 30 20  20', expect: '10 30 20 \n' },
      { input: '3 1 2 3  1', expect: '2 3 \n' },
      { input: '2 1 2  9', expect: 'Not found\n1 2 \n' },
      { input: '1 7  7', expect: 'Empty\n', hidden: true },
      { input: '3 4 5 6  6', expect: '4 5 \n', hidden: true },
    ],
    hints: ['First node: if (head != NULL && head->data == key) { t = head; head = head->next; free(t); return head; }', 'Otherwise walk prev while prev->next != NULL && prev->next->data != key. If prev->next is NULL: Not found.'],
    solution: [...HEAD, ...NODE, '', 'struct Node *deleteValue(struct Node *head, int key) {', '    if (head != NULL && head->data == key) {', '        struct Node *t = head;', '        head = head->next;', '        free(t);', '        return head;', '    }', '    struct Node *prev = head;', '    while (prev != NULL && prev->next != NULL && prev->next->data != key) {', '        prev = prev->next;', '    }', '    if (prev == NULL || prev->next == NULL) {', '        printf("Not found\\n");', '        return head;', '    }', '    struct Node *t = prev->next;', '    prev->next = t->next;', '    free(t);', '    return head;', '}', '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '    int key;', '    scanf("%d", &key);', '    head = deleteValue(head, key);', '    printList(head);', '    return 0;', '}'],
  },
  {
    id: 'ld-all',
    level: 'Hard',
    mem: true,
    title: 'Remove every copy',
    task: (
      <p>
        Finish <code>deleteAll(head, key)</code>: remove <b>every</b> node holding key (free each one) and return the head. Watch out for several copies at the front.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'struct Node *deleteAll(struct Node *head, int key) {', '', '    return head;', '}', '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '    int key;', '    scanf("%d", &key);', '    head = deleteAll(head, key);', '    printList(head);', '    return 0;', '}'],
    tests: [
      { input: '6 2 1 2 3 2 4  2', expect: '1 3 4 \n' },
      { input: '3 5 5 5  5', expect: 'Empty\n' },
      { input: '4 7 7 1 7  7', expect: '1 \n', hidden: true },
      { input: '3 1 2 3  9', expect: '1 2 3 \n', hidden: true },
    ],
    hints: ['While head is not NULL and head->data == key: delete the first node.', 'Then walk cur: if cur->next->data == key, unlink and free cur->next (do not move cur); else cur = cur->next.'],
    solution: [...HEAD, ...NODE, '', 'struct Node *deleteAll(struct Node *head, int key) {', '    while (head != NULL && head->data == key) {', '        struct Node *t = head;', '        head = head->next;', '        free(t);', '    }', '    struct Node *cur = head;', '    while (cur != NULL && cur->next != NULL) {', '        if (cur->next->data == key) {', '            struct Node *t = cur->next;', '            cur->next = t->next;', '            free(t);', '        } else {', '            cur = cur->next;', '        }', '    }', '    return head;', '}', '', ...PRINT_LIST, '', 'int main() {', ...BUILD, '    int key;', '    scanf("%d", &key);', '    head = deleteAll(head, key);', '    printList(head);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'deleting from linked lists', selfCheck, programs };
