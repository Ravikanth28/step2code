import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { BUILD_RING, NODE } from './listCode';

// Practice for the lesson "Circular linked list": written self-check questions and programs.
const RING3 = ['    struct Node a, b, c;', '    a.data = 1;', '    b.data = 2;', '    c.data = 3;', '    a.next = &b;', '    b.next = &c;', '    c.next = &a;'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'A ring of three nodes. What does this print?',
    code: ['#include <stdio.h>', '', ...NODE, '', 'int main() {', ...RING3, '    struct Node *head = &a;', '    struct Node *p = head;', '    do {', '        printf("%d ", p->data);', '        p = p->next;', '    } while (p != head);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1 2 3'] },
    answer: <p><code>1 2 3</code>. The walk stops when p comes back round to head.</p>,
  },
  {
    kind: 'Explain',
    q: <>Why does the usual <code>while (p != NULL)</code> walk never stop on a circular list?</>,
    check: {
      type: 'points',
      points: [{ label: 'No next is ever NULL (the last node points back to the first), so the loop goes round forever', any: [/never (null|ends|stops|reach)|no null|not null|no (end|last)|points? back|goes? round|forever|infinite|keeps? going/i] }],
    },
    answer: <p>In a ring <b>no next pointer is NULL</b>: the last node points back to the first. So <code>p != NULL</code> is always true and the walk goes <b>round forever</b>.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why use do-while, not while, with the test p != head?',
    check: {
      type: 'points',
      points: [{ label: 'At the start p == head, so a while loop would stop at once; do-while runs the body (prints head) first and checks after', any: [/at (the )?(start|first|once)|already (equal|head)|p\s*==\s*head|stop (at once|immediately|before)|never (run|start)|(runs?|body)[\s\S]{0,30}(once|first|before)|at least once|check(s|ed)? (after|later|at the end)/i] }],
    },
    answer: <p>At the start p <b>is</b> head, so <code>while (p != head)</code> would stop before printing anything. do-while runs the body <b>at least once</b> and checks afterwards.</p>,
  },
  {
    kind: 'Trace',
    q: 'Passing the parcel: a ring 1 2 3 4 5, the parcel starts at 1 and is passed 7 times. What does this print?',
    input: '5 1 2 3 4 5',
    code: ['#include <stdio.h>', '#include <stdlib.h>', '', ...NODE, '', 'int main() {', ...BUILD_RING, '    struct Node *p = last->next;', '    for (int i = 0; i < 7; i++)', '        p = p->next;', '    printf("%d", p->data);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. Five passes bring it back to 1, two more reach 3.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why do circular lists usually keep a pointer to the LAST node instead of the first?',
    check: {
      type: 'points',
      points: [{ label: 'last->next is the first node, so both the first and the last are one step away: insert at front or end in O(1)', any: [/last\s*->\s*next|next (of|after) (the )?last|first is (one step|right after|next)|both (ends|the first and)|front and (the )?end|o\(1\)|without walking/i] }],
    },
    answer: <p>Because <code>last-&gt;next</code> <b>is</b> the first node. With one pointer you reach <b>both ends</b>, so inserting at the front or the end is O(1) without walking the ring.</p>,
  },
];

const PRINT_RING = ['void printRing(struct Node *last) {', '    struct Node *p = last->next;', '    do {', '        printf("%d ", p->data);', '        p = p->next;', '    } while (p != last->next);', '    printf("\\n");', '}'];

const programs: TopicProgram[] = [
  {
    id: 'cl-walk',
    level: 'Easy',
    mem: true,
    title: 'Walk the ring once',
    task: (
      <p>
        main builds a ring and keeps <code>last</code>. Start at <code>last-&gt;next</code> (the first node), print every value once with a do-while, then print <code>Count: 4</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <stdlib.h>', '', ...NODE, '', 'int main() {', ...BUILD_RING, '', '    return 0;', '}'],
    tests: [
      { input: '4 1 2 3 4', expect: '1 2 3 4 \nCount: 4\n' },
      { input: '1 9', expect: '9 \nCount: 1\n' },
      { input: '3 5 5 5', expect: '5 5 5 \nCount: 3\n', hidden: true },
    ],
    hints: ['struct Node *p = last->next; do { … p = p->next; } while (p != last->next);'],
    solution: ['#include <stdio.h>', '#include <stdlib.h>', '', ...NODE, '', 'int main() {', ...BUILD_RING, '    int count = 0;', '    struct Node *p = last->next;', '    do {', '        printf("%d ", p->data);', '        count++;', '        p = p->next;', '    } while (p != last->next);', '    printf("\\nCount: %d\\n", count);', '    return 0;', '}'],
  },
  {
    id: 'cl-insert-end',
    level: 'Medium',
    mem: true,
    title: 'Add at the end of a ring',
    task: (
      <p>
        Finish <code>insertEnd(last, x)</code>: put a new node after the last one (so it becomes the new last) and return the new last. An empty ring (last == NULL) becomes a ring of one node that points to itself.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <stdlib.h>', '', ...NODE, '', 'struct Node *insertEnd(struct Node *last, int x) {', '', '    return last;', '}', '', ...PRINT_RING, '', 'int main() {', '    struct Node *last = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        last = insertEnd(last, x);', '    }', '    if (last == NULL) {', '        printf("Empty\\n");', '    } else {', '        printRing(last);', '    }', '    return 0;', '}'],
    tests: [
      { input: '3 1 2 3', expect: '1 2 3 \n' },
      { input: '1 7', expect: '7 \n' },
      { input: '4 4 3 2 1', expect: '4 3 2 1 \n', hidden: true },
    ],
    hints: ['Make the node. If last == NULL: n->next = n; return n;', 'Else: n->next = last->next; last->next = n; return n;'],
    solution: ['#include <stdio.h>', '#include <stdlib.h>', '', ...NODE, '', 'struct Node *insertEnd(struct Node *last, int x) {', '    struct Node *n = malloc(sizeof(struct Node));', '    n->data = x;', '    if (last == NULL) {', '        n->next = n;', '        return n;', '    }', '    n->next = last->next;', '    last->next = n;', '    return n;', '}', '', ...PRINT_RING, '', 'int main() {', '    struct Node *last = NULL;', '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        last = insertEnd(last, x);', '    }', '    if (last == NULL) {', '        printf("Empty\\n");', '    } else {', '        printRing(last);', '    }', '    return 0;', '}'],
  },
  {
    id: 'cl-josephus',
    level: 'Hard',
    mem: true,
    title: 'Who is left standing?',
    task: (
      <p>
        n people (1 to n) stand in a ring. Counting starts at person 1; every k-th person is out and leaves the ring. Read n and k, print the order they leave like <code>Out: 2 4 1 5</code>, then <code>Winner: 3</code>. (n is at least 2.)
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <stdlib.h>', '', ...NODE, '', 'int main() {', '    int n, k;', '    scanf("%d %d", &n, &k);', '    struct Node *last = NULL;', '    for (int i = 1; i <= n; i++) {', '        struct Node *nn = malloc(sizeof(struct Node));', '        nn->data = i;', '        if (last == NULL) {', '            nn->next = nn;', '        } else {', '            nn->next = last->next;', '            last->next = nn;', '        }', '        last = nn;', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '5 2', expect: 'Out: 2 4 1 5\nWinner: 3\n' },
      { input: '4 1', expect: 'Out: 1 2 3\nWinner: 4\n' },
      { input: '7 3', expect: 'Out: 3 6 2 7 5 1\nWinner: 4\n', hidden: true },
      { input: '2 5', expect: 'Out: 1\nWinner: 2\n', hidden: true },
    ],
    hints: ['Keep prev = last (the node BEFORE the one being counted). While prev->next != prev (more than one left):', 'Move prev k - 1 times; the person out is prev->next. Print it, unlink it, free it.', 'The winner is the one left: prev->data.'],
    solution: ['#include <stdio.h>', '#include <stdlib.h>', '', ...NODE, '', 'int main() {', '    int n, k;', '    scanf("%d %d", &n, &k);', '    struct Node *last = NULL;', '    for (int i = 1; i <= n; i++) {', '        struct Node *nn = malloc(sizeof(struct Node));', '        nn->data = i;', '        if (last == NULL) {', '            nn->next = nn;', '        } else {', '            nn->next = last->next;', '            last->next = nn;', '        }', '        last = nn;', '    }', '    struct Node *prev = last;', '    printf("Out:");', '    while (prev->next != prev) {', '        for (int i = 1; i < k; i++) {', '            prev = prev->next;', '        }', '        struct Node *out = prev->next;', '        printf(" %d", out->data);', '        prev->next = out->next;', '        free(out);', '    }', '    printf("\\nWinner: %d\\n", prev->data);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'circular linked lists', selfCheck, programs };
