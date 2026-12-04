import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { BUILD, HEAD, NODE } from './listCode';

// Practice for the lesson "Linked list basics": written self-check questions and programs.
const THREE = ['    struct Node a, b, c;', '    a.data = 5;', '    b.data = 8;', '    c.data = 2;', '    a.next = &c;', '    c.next = &b;', '    b.next = NULL;', '    struct Node *head = &a;'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Follow the arrows, not the letters. What does this print?',
    code: ['#include <stdio.h>', '', ...NODE, '', 'int main() {', ...THREE, '    for (struct Node *p = head; p != NULL; p = p->next)', '        printf("%d ", p->data);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['5 2 8'] },
    answer: <p><code>5 2 8</code>. a points to c, and c points to b. The order comes from the next pointers, not from where the nodes are.</p>,
  },
  {
    kind: 'Explain',
    q: 'What two things does every node of a linked list hold?',
    check: {
      type: 'points',
      points: [
        { label: 'The data (the value)', any: [/data|value|number|info/i] },
        { label: 'A pointer to the next node (NULL for the last)', any: [/(pointer|address|link|arrow)[\s\S]{0,40}next|next[\s\S]{0,30}(pointer|address|node|link)/i] },
      ],
    },
    answer: <p>The <b>data</b> (the value), and a <b>pointer to the next node</b>. The last node's next is NULL.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same list. What does this print?',
    code: ['#include <stdio.h>', '', ...NODE, '', 'int main() {', ...THREE, '    struct Node *p = head;', '    while (p->next != NULL)', '        p = p->next;', '    printf("%d", p->data);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['8'] },
    answer: <p><code>8</code>. The loop stops on the node whose next is NULL: the last node, b.</p>,
  },
  {
    kind: 'Explain',
    q: 'Name one thing a linked list does better than an array, and one thing it does worse.',
    check: {
      type: 'points',
      points: [
        { label: 'Better: grows to any size; insert/delete without shifting', any: [/(insert|delet|add|remov)[\s\S]{0,40}(easy|easier|fast|quick|no shift|without shift|cheap)|grow|any size|no (fixed )?size|resiz|no shift|without shift|flexib|dynamic/i] },
        { label: 'Worse: no a[i]; you must walk from head to reach a node (or: extra memory for pointers)', any: [/walk|travers|from (the )?(head|start)|no (direct|random) (access|index)|cannot jump|can'?t jump|index|a\[i\]|slow(er)? (to )?(access|reach|search|find)|extra memory|more memory|memory for (the )?pointer/i] },
      ],
    },
    answer: <p><b>Better:</b> it grows to any size, and inserting or deleting needs <b>no shifting</b>, only a few pointer changes. <b>Worse:</b> there is no <code>a[i]</code>; to reach a node you must <b>walk from head</b>. Each node also needs extra memory for its pointer.</p>,
  },
  {
    kind: 'Find the bug',
    q: <>This prints the list correctly, but afterwards main cannot use the list any more. Why? <code>while (head != NULL) {'{'} printf("%d ", head-&gt;data); head = head-&gt;next; {'}'}</code></>,
    check: {
      type: 'points',
      points: [{ label: 'head itself was moved to NULL, so the start of the list is lost; walk with a separate pointer (cur = head)', any: [/lost|lose|head (is|becomes|ends up|now)[\s\S]{0,15}null|can'?t (get|go|find)[\s\S]{0,20}(back|start)|no longer|(use|with) (a )?(cur|temp|another|separate|copy|second)|moved head|changes head|head (moved|changed)/i] }],
    },
    answer: <p>It moves <b>head</b> itself, so at the end head is NULL and the <b>start of the list is lost</b>. Walk with a separate pointer: <code>struct Node *cur = head;</code> and move cur.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'lb-print-count',
    level: 'Easy',
    mem: true,
    title: 'Walk the list',
    task: (
      <p>
        The list is built for you from n numbers. Walk it with a separate pointer and print <code>List: 1 2 3</code> and then <code>Count: 3</code>.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '', '    return 0;', '}'],
    tests: [
      { input: '3 1 2 3', expect: 'List: 1 2 3\nCount: 3\n' },
      { input: '5 9 4 9 0 -1', expect: 'List: 9 4 9 0 -1\nCount: 5\n' },
      { input: '1 42', expect: 'List: 42\nCount: 1\n', hidden: true },
    ],
    hints: ['struct Node *cur = head; while (cur != NULL) { …; cur = cur->next; }', 'printf("List:"); then printf(" %d", cur->data); and count++ in the same loop.'],
    solution: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '    int count = 0;', '    printf("List:");', '    struct Node *cur = head;', '    while (cur != NULL) {', '        printf(" %d", cur->data);', '        count++;', '        cur = cur->next;', '    }', '    printf("\\nCount: %d\\n", count);', '    return 0;', '}'],
  },
  {
    id: 'lb-sum-max',
    level: 'Medium',
    mem: true,
    title: 'Sum and largest',
    task: (
      <p>
        Write <code>sumList(head)</code> and <code>maxList(head)</code>. Each walks the list. main prints <code>Sum: 10</code> and <code>Max: 4</code>.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'int sumList(struct Node *head) {', '    return 0;', '}', '', 'int maxList(struct Node *head) {', '    return 0;', '}', '', 'int main() {', ...BUILD, '    printf("Sum: %d\\n", sumList(head));', '    printf("Max: %d\\n", maxList(head));', '    return 0;', '}'],
    tests: [
      { input: '4 1 2 3 4', expect: 'Sum: 10\nMax: 4\n' },
      { input: '3 -5 -1 -9', expect: 'Sum: -15\nMax: -1\n' },
      { input: '1 7', expect: 'Sum: 7\nMax: 7\n', hidden: true },
    ],
    hints: ['Inside a function, moving head is fine: it is a copy of main\'s pointer.', 'maxList: start with best = head->data, then walk from head->next.'],
    solution: [...HEAD, ...NODE, '', 'int sumList(struct Node *head) {', '    int s = 0;', '    while (head != NULL) {', '        s = s + head->data;', '        head = head->next;', '    }', '    return s;', '}', '', 'int maxList(struct Node *head) {', '    int best = head->data;', '    for (struct Node *c = head->next; c != NULL; c = c->next) {', '        if (c->data > best) {', '            best = c->data;', '        }', '    }', '    return best;', '}', '', 'int main() {', ...BUILD, '    printf("Sum: %d\\n", sumList(head));', '    printf("Max: %d\\n", maxList(head));', '    return 0;', '}'],
  },
  {
    id: 'lb-search',
    level: 'Medium',
    mem: true,
    title: 'Where is it?',
    task: (
      <p>
        After the list, read a key. Print <code>Found at position 2</code> (positions start at 1, first match) or <code>Not found</code>.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '    int key;', '    scanf("%d", &key);', '', '    return 0;', '}'],
    tests: [
      { input: '4 10 20 30 20  20', expect: 'Found at position 2\n' },
      { input: '3 1 2 3  9', expect: 'Not found\n' },
      { input: '2 5 6  5', expect: 'Found at position 1\n', hidden: true },
      { input: '3 4 4 8  8', expect: 'Found at position 3\n', hidden: true },
    ],
    hints: ['Walk with cur and a counter pos that starts at 1.', 'When cur->data == key, print and stop (break).'],
    solution: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '    int key;', '    scanf("%d", &key);', '    int pos = 1, found = 0;', '    struct Node *cur = head;', '    while (cur != NULL) {', '        if (cur->data == key) {', '            found = 1;', '            break;', '        }', '        pos++;', '        cur = cur->next;', '    }', '    if (found) {', '        printf("Found at position %d\\n", pos);', '    } else {', '        printf("Not found\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'linked lists', selfCheck, programs };
