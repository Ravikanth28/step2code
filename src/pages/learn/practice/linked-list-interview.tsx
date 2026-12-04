import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';
import { BUILD, HEAD, NODE, READ_LIST } from './listCode';

// Practice for the lesson "Linked list interview problems": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'The list is 10 20 30 40 50 and k = 2. What does this print?',
    input: '5 10 20 30 40 50',
    code: [...HEAD, ...NODE, '', ...READ_LIST, '', 'int main() {', '    struct Node *head = readList();', '    int k = 2;', '    struct Node *first = head;', '    struct Node *second = head;', '    for (int i = 0; i < k; i++)', '        first = first->next;', '    while (first != NULL) {', '        first = first->next;', '        second = second->next;', '    }', '    printf("%d", second->data);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['40'] },
    answer: <p><code>40</code>, the 2nd from the end. first starts k nodes ahead; when it falls off the end, second is k nodes behind it.</p>,
  },
  {
    kind: 'Explain',
    q: 'Explain the "measuring stick" idea for finding the k-th node from the end in one pass.',
    check: {
      type: 'points',
      points: [
        { label: 'Move the first pointer k steps ahead', any: [/(k|kth) (steps?|nodes?|places?) (ahead|first|forward)|ahead by k|head start|move[\s\S]{0,30}first[\s\S]{0,30}k|first[\s\S]{0,30}k (steps|nodes|times)/i] },
        { label: 'Then move both together until the first reaches the end; the second is the answer', any: [/(both|together|same (speed|time))[\s\S]{0,60}(end|null)|(end|null)[\s\S]{0,60}(second|other|behind)/i] },
      ],
    },
    answer: <p>Give the first pointer a <b>head start of k nodes</b>. Then move <b>both together</b> one step at a time. The gap stays k, so when the first falls off the <b>end</b>, the second is k-th from the end.</p>,
  },
  {
    kind: 'Explain',
    q: 'What special case must the k-th-from-end code check, and how do you notice it?',
    check: {
      type: 'points',
      points: [{ label: 'k bigger than the list length: the first pointer hits NULL during its head start', any: [/(k|it) (is )?(bigger|larger|greater|more) than|longer than|too short|shorter than|length|not enough nodes|null (during|while|before|in) (the )?(head start|first|moving)|hits? null (early|before|first)/i] }],
    },
    answer: <p><b>k larger than the list</b>. You notice it when the first pointer <b>hits NULL during its head start</b>; then there is no k-th node from the end.</p>,
  },
  {
    kind: 'Trace',
    q: 'Checking 1 2 2 1 for a palindrome by copying the values. What does this print?',
    input: '4 1 2 2 1',
    code: [...HEAD, ...NODE, '', ...READ_LIST, '', 'int main() {', '    struct Node *head = readList();', '    int v[50], n = 0;', '    for (struct Node *p = head; p != NULL; p = p->next) {', '        v[n] = p->data;', '        n++;', '    }', '    int ok = 1;', '    for (int i = 0; i < n / 2; i++)', '        if (v[i] != v[n - 1 - i])', '            ok = 0;', '    printf("%d", ok);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['1'] },
    answer: <p><code>1</code>. 1 matches 1 and 2 matches 2, reading from both ends.</p>,
  },
  {
    kind: 'Explain',
    q: 'How can you check if a list is a palindrome with O(1) extra memory (no array)?',
    check: {
      type: 'points',
      points: [
        { label: 'Find the middle with slow and fast pointers', any: [/middle|half|slow[\s\S]{0,20}fast|fast[\s\S]{0,20}slow/i] },
        { label: 'Reverse the second half', any: [/revers/i] },
        { label: 'Compare the two halves node by node', any: [/compar|match|check[\s\S]{0,30}(same|equal|each)|same values|equal/i] },
      ],
    },
    answer: <p>Find the <b>middle</b> with slow/fast pointers, <b>reverse the second half</b>, then <b>compare</b> the first half with the reversed second half node by node. (Reverse it back afterwards to leave the list as it was.)</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'lq-kth-end',
    level: 'Medium',
    mem: true,
    title: 'K-th from the end',
    task: (
      <p>
        After the list, read k. Using two pointers (one pass), print <code>Value: 40</code> for the k-th node from the end (k = 1 is the last), or <code>Too short</code> if the list has fewer than k nodes.
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '    int k;', '    scanf("%d", &k);', '', '    return 0;', '}'],
    tests: [
      { input: '5 10 20 30 40 50  2', expect: 'Value: 40\n' },
      { input: '3 1 2 3  5', expect: 'Too short\n' },
      { input: '3 1 2 3  3', expect: 'Value: 1\n', hidden: true },
      { input: '4 6 7 8 9  1', expect: 'Value: 9\n', hidden: true },
      { input: '0  1', expect: 'Too short\n', hidden: true },
    ],
    hints: ['Move first k steps; if it becomes NULL before the k steps are done, it is too short.', 'Then move first and second together until first is NULL.'],
    solution: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '    int k;', '    scanf("%d", &k);', '    struct Node *first = head;', '    struct Node *second = head;', '    for (int i = 0; i < k; i++) {', '        if (first == NULL) {', '            printf("Too short\\n");', '            return 0;', '        }', '        first = first->next;', '    }', '    while (first != NULL) {', '        first = first->next;', '        second = second->next;', '    }', '    printf("Value: %d\\n", second->data);', '    return 0;', '}'],
  },
  {
    id: 'lq-palindrome',
    level: 'Hard',
    mem: true,
    title: 'Palindrome list',
    task: (
      <p>
        Print <code>Palindrome</code> if the list reads the same both ways, else <code>Not palindrome</code>. Any method is fine; for a challenge, use no array (middle, reverse the second half, compare).
      </p>
    ),
    starter: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 2 1', expect: 'Palindrome\n' },
      { input: '4 1 2 3 1', expect: 'Not palindrome\n' },
      { input: '1 7', expect: 'Palindrome\n', hidden: true },
      { input: '2 4 5', expect: 'Not palindrome\n', hidden: true },
      { input: '4 9 8 8 9', expect: 'Palindrome\n', hidden: true },
    ],
    hints: ['Simple way: copy the values into an array, then compare v[i] with v[n - 1 - i].', 'No-array way: slow/fast to the middle, reverse from slow, compare from head and from the reversed half.'],
    solution: [...HEAD, ...NODE, '', 'int main() {', ...BUILD, '    struct Node *slow = head;', '    struct Node *fast = head;', '    while (fast != NULL && fast->next != NULL) {', '        slow = slow->next;', '        fast = fast->next->next;', '    }', '    struct Node *prev = NULL;', '    while (slow != NULL) {', '        struct Node *nx = slow->next;', '        slow->next = prev;', '        prev = slow;', '        slow = nx;', '    }', '    int ok = 1;', '    struct Node *a = head;', '    struct Node *b = prev;', '    while (b != NULL) {', '        if (a->data != b->data) {', '            ok = 0;', '            break;', '        }', '        a = a->next;', '        b = b->next;', '    }', '    if (ok) {', '        printf("Palindrome\\n");', '    } else {', '        printf("Not palindrome\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'linked list interview problems', selfCheck, programs };
