import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { BUILD, HEAD, NODE, READ_LIST } from './listCode';

// Practice for the lesson "Fast and slow pointers": written self-check questions and programs.
const MIDDLE = ['    struct Node *slow = head;', '    struct Node *fast = head;', '    while (fast != NULL && fast->next != NULL) {', '        slow = slow->next;', '        fast = fast->next->next;', '    }', '    printf("%d", slow->data);'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'The list is 1 2 3 4 5. What does this print?',
    input: '5 1 2 3 4 5',
    code: [...HEAD, ...NODE, '', ...READ_LIST, '', 'int main() {', '    struct Node *head = readList();', ...MIDDLE, '    return 0;', '}'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. fast moves two steps for slow's one, so when fast reaches the end, slow is halfway.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same code, but the list is 1 2 3 4 5 6. What does it print?',
    input: '6 1 2 3 4 5 6',
    code: [...HEAD, ...NODE, '', ...READ_LIST, '', 'int main() {', '    struct Node *head = readList();', ...MIDDLE, '    return 0;', '}'],
    check: { type: 'exact', answers: ['4'] },
    answer: <p><code>4</code>. With an even length there are two middles (3 and 4); this loop stops on the second one.</p>,
  },
  {
    kind: 'Explain',
    q: 'If the list has a loop, why must fast eventually land on the same node as slow?',
    check: {
      type: 'points',
      points: [
        { label: 'Both end up going round the loop forever (they never reach NULL)', any: [/round|around|circle|inside the loop|forever|never (reach|hit|get to) null|keeps? going/i] },
        { label: 'fast gains one node on slow every step, so the gap closes and they meet', any: [/(gain|close|catch|shrink|one (step|node) (closer|faster|more))|gap[\s\S]{0,30}(1|one|smaller|close)|catch(es)? up|laps?/i] },
      ],
    },
    answer: <p>Inside the loop both pointers go <b>round forever</b>. Each step fast moves one node <b>more</b> than slow, so the gap between them shrinks by one every step until fast <b>catches up</b> and they meet. Without a loop, fast reaches NULL instead.</p>,
  },
  {
    kind: 'Find the bug',
    q: <>Why does <code>while (fast-&gt;next != NULL)</code> crash on some lists, when <code>while (fast != NULL &amp;&amp; fast-&gt;next != NULL)</code> is safe?</>,
    check: {
      type: 'points',
      points: [{ label: 'fast can become NULL (even length), and then fast->next reads through NULL; check fast != NULL first', any: [/fast (is|becomes|can be|turns|may be)[\s\S]{0,10}null|null[\s\S]{0,40}(first|before|crash|segment|deref)|check fast|even/i] }],
    },
    answer: <p>On an even-length list fast jumps <b>to NULL</b>. Then <code>fast-&gt;next</code> reads through NULL and crashes. Checking <code>fast != NULL</code> <b>first</b> stops the loop before that (&& stops early).</p>,
  },
  {
    kind: 'Explain',
    q: 'You could find the middle by counting the nodes first. Why is fast/slow nicer?',
    check: {
      type: 'points',
      points: [{ label: 'One pass instead of two, and no extra memory', any: [/one (pass|walk|loop)|single (pass|walk)|once|not twice|two passes|no extra|o\(1\)/i] }],
    },
    answer: <p>Counting needs <b>two passes</b> (count, then walk to n/2). Fast/slow finds it in <b>one pass</b>, with only two pointers and no extra memory.</p>,
  },
];

// makes a loop: if p > 0, the last node points back to node number p (1 = the first)
const MAKE_LOOP = ['    int p;', '    scanf("%d", &p);', '    if (p > 0) {', '        struct Node *t = head;', '        for (int i = 1; i < p; i++) {', '            t = t->next;', '        }', '        tail->next = t;', '    }'];
const HAS_LOOP = ['int hasLoop(struct Node *head) {', '    struct Node *slow = head;', '    struct Node *fast = head;', '    while (fast != NULL && fast->next != NULL) {', '        slow = slow->next;', '        fast = fast->next->next;', '        if (slow == fast) {', '            return 1;', '        }', '    }', '    return 0;', '}'];

const programs: TopicProgram[] = [
  {
    id: 'fs-middle',
    level: 'Easy',
    mem: true,
    title: 'Find the middle',
    task: (
      <p>
        Use slow and fast pointers to find the middle node and print <code>Middle: 3</code>. For an even length, print the second middle.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 4 5', expect: 'Middle: 3\n' },
      { input: '4 10 20 30 40', expect: 'Middle: 30\n' },
      { input: '1 7', expect: 'Middle: 7\n', hidden: true },
      { input: '2 5 6', expect: 'Middle: 6\n', hidden: true },
    ],
    hints: ['slow = head, fast = head; while (fast != NULL && fast->next != NULL)', 'slow moves one step, fast moves two. Print slow->data.'],
    solution: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '    struct Node *slow = head;', '    struct Node *fast = head;', '    while (fast != NULL && fast->next != NULL) {', '        slow = slow->next;', '        fast = fast->next->next;', '    }', '    printf("Middle: %d\\n", slow->data);', '    return 0;', '}'],
  },
  {
    id: 'fs-has-loop',
    level: 'Medium',
    mem: true,
    title: 'Is there a loop?',
    task: (
      <p>
        main builds the list and may join the last node back to an earlier one (a loop). Finish <code>hasLoop(head)</code> with the tortoise and hare: return 1 if they meet, 0 if fast reaches the end. Walking until NULL would never stop on a loop!
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'int hasLoop(struct Node *head) {', '', '    return 0;', '}', '', 'int main() {', ...BUILD, ...MAKE_LOOP, '    if (hasLoop(head)) {', '        printf("Loop\\n");', '    } else {', '        printf("No loop\\n");', '    }', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 4 5  2', expect: 'Loop\n' },
      { input: '4 1 2 3 4  0', expect: 'No loop\n' },
      { input: '1 9  1', expect: 'Loop\n', hidden: true },
      { input: '3 7 8 9  3', expect: 'Loop\n', hidden: true },
      { input: '1 9  0', expect: 'No loop\n', hidden: true },
    ],
    hints: ['Same loop as finding the middle.', 'After each move: if (slow == fast) return 1;  If the while loop ends, return 0.'],
    solution: [...HEAD, ...NODE, '', ...HAS_LOOP, '', 'int main() {', ...BUILD, ...MAKE_LOOP, '    if (hasLoop(head)) {', '        printf("Loop\\n");', '    } else {', '        printf("No loop\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'fs-loop-length',
    level: 'Hard',
    mem: true,
    title: 'How long is the loop?',
    task: (
      <p>
        Same lists. If there is a loop, print its length like <code>Loop length: 4</code> (the number of nodes going round). Otherwise print <code>No loop</code>.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, ...MAKE_LOOP, '', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 4 5  2', expect: 'Loop length: 4\n' },
      { input: '4 1 2 3 4  0', expect: 'No loop\n' },
      { input: '1 9  1', expect: 'Loop length: 1\n', hidden: true },
      { input: '6 1 2 3 4 5 6  6', expect: 'Loop length: 1\n', hidden: true },
      { input: '3 7 8 9  1', expect: 'Loop length: 3\n', hidden: true },
    ],
    hints: ['First find a meeting point with slow and fast.', 'Then keep one pointer still and walk the other round, counting, until it comes back to the same node.'],
    solution: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, ...MAKE_LOOP, '    struct Node *slow = head;', '    struct Node *fast = head;', '    int met = 0;', '    while (fast != NULL && fast->next != NULL) {', '        slow = slow->next;', '        fast = fast->next->next;', '        if (slow == fast) {', '            met = 1;', '            break;', '        }', '    }', '    if (!met) {', '        printf("No loop\\n");', '        return 0;', '    }', '    int len = 1;', '    struct Node *c = slow->next;', '    while (c != slow) {', '        len++;', '        c = c->next;', '    }', '    printf("Loop length: %d\\n", len);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'fast and slow pointers', selfCheck, programs };
