import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { HEAD, NODE } from './listCode';

// Practice for the lesson "Stack and queue with linked lists": written self-check questions and programs.
const STACK = ['struct Node *top = NULL;', '', 'void push(int x) {', '    struct Node *n = malloc(sizeof(struct Node));', '    n->data = x;', '    n->next = top;', '    top = n;', '}', '', 'int pop() {', '    struct Node *t = top;', '    int x = t->data;', '    top = t->next;', '    free(t);', '    return x;', '}'];
const QUEUE = ['struct Node *front = NULL;', 'struct Node *rear = NULL;', '', 'void enqueue(int x) {', '    struct Node *n = malloc(sizeof(struct Node));', '    n->data = x;', '    n->next = NULL;', '    if (rear == NULL) {', '        front = n;', '    } else {', '        rear->next = n;', '    }', '    rear = n;', '}', '', 'int dequeue() {', '    struct Node *t = front;', '    int x = t->data;', '    front = t->next;', '    if (front == NULL) {', '        rear = NULL;', '    }', '    free(t);', '    return x;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'A stack made of nodes. What does this print?',
    code: [...HEAD, ...NODE, '', ...STACK, '', 'int main() {', '    push(1);', '    push(2);', '    push(3);', '    pop();', '    push(4);', '    while (top != NULL)', '        printf("%d ", pop());', '    return 0;', '}'],
    check: { type: 'exact', answers: ['4 2 1'] },
    answer: <p><code>4 2 1</code>. Push and pop both work at the front, so the newest node comes off first.</p>,
  },
  {
    kind: 'Trace',
    q: 'A queue made of nodes. What does this print?',
    code: [...HEAD, ...NODE, '', ...QUEUE, '', 'int main() {', '    enqueue(1);', '    enqueue(2);', '    enqueue(3);', '    dequeue();', '    enqueue(4);', '    while (front != NULL)', '        printf("%d ", dequeue());', '    return 0;', '}'],
    check: { type: 'exact', answers: ['2 3 4'] },
    answer: <p><code>2 3 4</code>. New nodes join at rear, and dequeue takes from front, so 1 left first.</p>,
  },
  {
    kind: 'Explain',
    q: 'A stack built from a linked list: where do push and pop happen, and how fast are they?',
    check: {
      type: 'points',
      points: [
        { label: 'Both at the front (head / top) of the list', any: [/front|head|top|start|beginning/i] },
        { label: 'O(1): no walking', any: [/o\(1\)|constant|no (walk|loop|travers)|without (walk|loop)|instant|same time/i] },
      ],
    },
    answer: <p>Both happen at the <b>front</b> (top) of the list, so they never walk the list: <b>O(1)</b>.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why does a linked-list queue keep a rear pointer as well as front?',
    check: {
      type: 'points',
      points: [{ label: 'To add at the end without walking the whole list (O(1) enqueue); remove at front', any: [/(add|insert|enqueue|join)[\s\S]{0,40}(end|back|rear|last)[\s\S]{0,60}(without|no|not)[\s\S]{0,15}(walk|travers|loop|go)|without (walk|travers)|no (walk|travers)|o\(1\)|directly|straight (to|away)|quick(ly)?[\s\S]{0,20}(end|last)|reach the (end|last)/i] }],
    },
    answer: <p>New items join at the <b>end</b>. With a rear pointer we reach the last node <b>directly</b>, without walking the whole list, so enqueue is O(1). Dequeue uses front.</p>,
  },
  {
    kind: 'Explain',
    q: 'What is the big advantage of a linked-list stack over an array stack?',
    check: {
      type: 'points',
      points: [{ label: 'No fixed size: it never overflows while there is memory', any: [/no (fixed|max|limit)|not fixed|any size|never (full|overflow)|no overflow|grow|unlimited|as (big|many|much)|until memory|size limit/i] }],
    },
    answer: <p>It has <b>no fixed size</b>: each push asks malloc for one more node, so it never says "Overflow" while there is memory left.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'lsq-stack',
    level: 'Medium',
    mem: true,
    title: 'A stack with no size limit',
    task: (
      <p>
        Build a stack from nodes (<code>top</code> pointer). Read n commands: <code>1 x</code> pushes x, <code>2</code> pops and prints the value (or <code>Underflow</code> if empty). At the end print <code>Top: 5</code> or <code>Empty</code>.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'struct Node *top = NULL;', '', 'int main() {', '    int n, cmd, x;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '4 1 5 1 8 2 2', expect: '8\n5\nEmpty\n' },
      { input: '5 1 1 1 2 1 3 1 4 2', expect: '4\nTop: 3\n' },
      { input: '2 2 1 9', expect: 'Underflow\nTop: 9\n', hidden: true },
    ],
    hints: ['Push: n = malloc(…); n->data = x; n->next = top; top = n;', 'Pop: if (top == NULL) Underflow; else print top->data, then t = top; top = top->next; free(t);'],
    solution: [...HEAD, ...NODE, '', 'struct Node *top = NULL;', '', 'int main() {', '    int n, cmd, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &cmd);', '        if (cmd == 1) {', '            scanf("%d", &x);', '            struct Node *nn = malloc(sizeof(struct Node));', '            nn->data = x;', '            nn->next = top;', '            top = nn;', '        } else if (top == NULL) {', '            printf("Underflow\\n");', '        } else {', '            printf("%d\\n", top->data);', '            struct Node *t = top;', '            top = top->next;', '            free(t);', '        }', '    }', '    if (top == NULL) {', '        printf("Empty\\n");', '    } else {', '        printf("Top: %d\\n", top->data);', '    }', '    return 0;', '}'],
  },
  {
    id: 'lsq-queue',
    level: 'Hard',
    mem: true,
    title: 'A queue with front and rear',
    task: (
      <p>
        Build a queue from nodes with <code>front</code> and <code>rear</code> pointers. Read n commands: <code>1 x</code> enqueues x, <code>2</code> dequeues and prints the value (or <code>Empty</code>). At the end print what is still waiting, like <code>Waiting: 3 4</code>, or <code>Waiting: none</code>.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'struct Node *front = NULL;', 'struct Node *rear = NULL;', '', 'int main() {', '    int n, cmd, x;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5 1 1 1 2 2 1 3 1 4', expect: '1\nWaiting: 2 3 4\n' },
      { input: '4 1 7 2 2 1 8', expect: '7\nEmpty\nWaiting: 8\n' },
      { input: '3 1 5 2 2', expect: '5\nEmpty\nWaiting: none\n', hidden: true },
      { input: '1 2', expect: 'Empty\nWaiting: none\n', hidden: true },
    ],
    hints: ['Enqueue: new node with next = NULL; if rear == NULL, front = rear = it; else rear->next = it; rear = it;', 'Dequeue: take front; front = front->next; if front becomes NULL, set rear = NULL too.'],
    solution: [...HEAD, ...NODE, '', 'struct Node *front = NULL;', 'struct Node *rear = NULL;', '', 'int main() {', '    int n, cmd, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &cmd);', '        if (cmd == 1) {', '            scanf("%d", &x);', '            struct Node *nn = malloc(sizeof(struct Node));', '            nn->data = x;', '            nn->next = NULL;', '            if (rear == NULL) {', '                front = nn;', '            } else {', '                rear->next = nn;', '            }', '            rear = nn;', '        } else if (front == NULL) {', '            printf("Empty\\n");', '        } else {', '            printf("%d\\n", front->data);', '            struct Node *t = front;', '            front = front->next;', '            if (front == NULL) {', '                rear = NULL;', '            }', '            free(t);', '        }', '    }', '    printf("Waiting:");', '    if (front == NULL) {', '        printf(" none");', '    }', '    for (struct Node *c = front; c != NULL; c = c->next) {', '        printf(" %d", c->data);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'stacks and queues with linked lists', selfCheck, programs };
