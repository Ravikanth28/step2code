import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Hash table with chaining": written self-check questions and programs.
const PRELUDE = ['#include <stdio.h>', '#include <stdlib.h>', '#define SIZE 5', '', 'struct node {', '    int key;', '    struct node *next;', '};', 'struct node *table[SIZE];', '', 'int hash(int key) { return key % SIZE; }'];
const INSERT = ['void insert(int key) {', '    struct node *n = malloc(sizeof(struct node));', '    n->key = key;', '    n->next = table[hash(key)];', '    table[hash(key)] = n;', '}'];
const SEARCH = ['int search(int key) {', '    for (struct node *p = table[hash(key)]; p != NULL; p = p->next)', '        if (p->key == key)', '            return 1;', '    return 0;', '}'];
const CLEAR = ['    for (int i = 0; i < SIZE; i++)', '        table[i] = NULL;'];
const READ_KEYS = ['    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        insert(x);', '    }'];
const PRINT_TABLE = ['void printTable() {', '    for (int i = 0; i < SIZE; i++) {', '        printf("%d:", i);', '        for (struct node *p = table[i]; p != NULL; p = p->next)', '            printf(" %d", p->key);', '        printf("\\n");', '    }', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'New keys go at the FRONT of their chain. What does this print?',
    code: [...PRELUDE, '', ...INSERT, '', 'int main() {', ...CLEAR, '    insert(12);', '    insert(7);', '    insert(3);', '    insert(17);', '    for (struct node *p = table[2]; p != NULL; p = p->next)', '        printf("%d ", p->key);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['17 7 12'] },
    answer: <p><code>17 7 12</code>. 12, 7 and 17 all give remainder 2 (3 goes to bucket 3). Each new key goes in front, so the newest is first.</p>,
  },
  {
    kind: 'Explain',
    q: 'What is a collision, and how does chaining deal with it?',
    check: {
      type: 'points',
      points: [
        { label: 'A collision: two different keys hash to the same bucket', any: [/(two|2|different|many|more than one) keys?[\s\S]{0,50}(same) (bucket|slot|index|place|hash)|same (bucket|slot|index|hash)[\s\S]{0,40}(two|different|another|keys)/i] },
        { label: 'Chaining keeps a linked list in each bucket and adds the key to it', any: [/(linked )?list|chain[\s\S]{0,30}(node|key|add|link)|add(ed)? to the (chain|list)|(node|nodes) (in|per) (each|the) bucket/i] },
      ],
    },
    answer: <p>A <b>collision</b> is when two different keys land in the <b>same bucket</b>. Chaining keeps a small <b>linked list</b> in every bucket, so both keys simply go on that bucket's list.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Write the return line of <code>hash(int key)</code> for a table of 10 buckets.</>,
    check: {
      type: 'points',
      points: [{ label: 'return key % 10;', any: [/return\s*\(?\s*key\s*%\s*(10|SIZE)\s*\)?\s*;?/] }],
    },
    answer: <p><code>return key % 10;</code>: the remainder is always 0 to 9, a valid bucket number.</p>,
  },
  {
    kind: 'Trace',
    q: 'This prints the length of each chain. What does it print?',
    code: [...PRELUDE, '', ...INSERT, '', 'int main() {', ...CLEAR, '    insert(10);', '    insert(15);', '    insert(3);', '    insert(8);', '    insert(20);', '    for (int i = 0; i < SIZE; i++) {', '        int len = 0;', '        for (struct node *p = table[i]; p != NULL; p = p->next)', '            len++;', '        printf("%d ", len);', '    }', '    return 0;', '}'],
    check: { type: 'exact', answers: ['3 0 0 2 0'] },
    answer: <p><code>3 0 0 2 0</code>. 10, 15 and 20 all end in 0 or 5 (remainder 0), 3 and 8 give remainder 3. Bad keys make long chains.</p>,
  },
  {
    kind: 'Explain',
    q: 'Search is "almost O(1)". When is it fast, and what is the worst case?',
    check: {
      type: 'points',
      points: [
        { label: 'Fast when keys spread out, so each chain is short: jump to one bucket, check a few nodes', any: [/spread|short (chain|list)|few (keys|nodes)|evenly|small (chain|list)|jump/i] },
        { label: 'Worst case: all keys in one bucket, a single long chain: O(n)', any: [/o\(n\)|same bucket|one bucket|single (bucket|chain|list)|one long (chain|list)|all (keys )?(in|go)[\s\S]{0,20}(one|same)/i] },
      ],
    },
    answer: <p>When the keys <b>spread out</b>, every chain is short: jump to one bucket and check a few nodes. In the worst case <b>all keys land in one bucket</b>, which is just one long list: O(n).</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'hc-print-table',
    level: 'Easy',
    mem: true,
    title: 'Show the buckets',
    task: (
      <p>
        insert() is written (new keys go in front). Finish <code>printTable()</code>: one line per bucket, like <code>0: 15 10</code>, and just <code>2:</code> for an empty bucket.
      </p>
    ),
    starter: [...PRELUDE, '', ...INSERT, '', 'void printTable() {', '', '}', '', 'int main() {', ...CLEAR, ...READ_KEYS, '    printTable();', '    return 0;', '}'],
    tests: [
      { input: '4  10 15 7 3', expect: '0: 15 10\n1:\n2: 7\n3: 3\n4:\n' },
      { input: '0', expect: '0:\n1:\n2:\n3:\n4:\n' },
      { input: '3  4 9 14', expect: '0:\n1:\n2:\n3:\n4: 14 9 4\n', hidden: true },
    ],
    hints: ['for each i from 0 to SIZE - 1: printf("%d:", i); then walk table[i].', 'Print " %d" for each key (space first), then "\\n".'],
    solution: [...PRELUDE, '', ...INSERT, '', ...PRINT_TABLE, '', 'int main() {', ...CLEAR, ...READ_KEYS, '    printTable();', '    return 0;', '}'],
  },
  {
    id: 'hc-insert-search',
    level: 'Medium',
    mem: true,
    title: 'Insert and search',
    task: (
      <p>
        Finish <code>insert(key)</code> (put the new node at the front of its bucket) and <code>search(key)</code> (1 if found, else 0). main inserts n keys, then answers q questions with <code>Found</code> or <code>Not found</code>.
      </p>
    ),
    starter: [...PRELUDE, '', 'void insert(int key) {', '', '}', '', 'int search(int key) {', '', '    return 0;', '}', '', 'int main() {', ...CLEAR, ...READ_KEYS, '    int q;', '    scanf("%d", &q);', '    for (int i = 0; i < q; i++) {', '        scanf("%d", &x);', '        if (search(x)) {', '            printf("Found\\n");', '        } else {', '            printf("Not found\\n");', '        }', '    }', '    return 0;', '}'],
    tests: [
      { input: '3  12 7 9  2  7 5', expect: 'Found\nNot found\n' },
      { input: '0  1  4', expect: 'Not found\n' },
      { input: '4  5 10 15 20  3  20 25 5', expect: 'Found\nNot found\nFound\n', hidden: true },
    ],
    hints: ['insert: n = malloc; n->key = key; n->next = table[hash(key)]; table[hash(key)] = n;', 'search: walk only table[hash(key)] and compare p->key with key.'],
    solution: [...PRELUDE, '', ...INSERT, '', ...SEARCH, '', 'int main() {', ...CLEAR, ...READ_KEYS, '    int q;', '    scanf("%d", &q);', '    for (int i = 0; i < q; i++) {', '        scanf("%d", &x);', '        if (search(x)) {', '            printf("Found\\n");', '        } else {', '            printf("Not found\\n");', '        }', '    }', '    return 0;', '}'],
  },
  {
    id: 'hc-delete',
    level: 'Hard',
    mem: true,
    title: 'Delete a key',
    task: (
      <p>
        Finish <code>removeKey(key)</code>: unlink the key from its chain and free it, returning 1, or return 0 if it is not there. Careful when it is the first node of the bucket. main prints <code>Deleted</code> or <code>Not found</code>, then the table.
      </p>
    ),
    starter: [...PRELUDE, '', ...INSERT, '', ...PRINT_TABLE, '', 'int removeKey(int key) {', '', '    return 0;', '}', '', 'int main() {', ...CLEAR, ...READ_KEYS, '    int d;', '    scanf("%d", &d);', '    if (removeKey(d)) {', '        printf("Deleted\\n");', '    } else {', '        printf("Not found\\n");', '    }', '    printTable();', '    return 0;', '}'],
    tests: [
      { input: '3  5 10 15  10', expect: 'Deleted\n0: 15 5\n1:\n2:\n3:\n4:\n' },
      { input: '2  1 2  7', expect: 'Not found\n0:\n1: 1\n2: 2\n3:\n4:\n' },
      { input: '3  5 10 15  15', expect: 'Deleted\n0: 10 5\n1:\n2:\n3:\n4:\n', hidden: true },
      { input: '3  5 10 15  5', expect: 'Deleted\n0: 15 10\n1:\n2:\n3:\n4:\n', hidden: true },
      { input: '1  8  8', expect: 'Deleted\n0:\n1:\n2:\n3:\n4:\n', hidden: true },
    ],
    hints: ['Keep prev = NULL and cur = table[hash(key)]. Walk until cur->key == key.', 'If prev == NULL, table[h] = cur->next; else prev->next = cur->next. Then free(cur) and return 1.'],
    solution: [...PRELUDE, '', ...INSERT, '', ...PRINT_TABLE, '', 'int removeKey(int key) {', '    int h = hash(key);', '    struct node *prev = NULL;', '    struct node *cur = table[h];', '    while (cur != NULL) {', '        if (cur->key == key) {', '            if (prev == NULL) {', '                table[h] = cur->next;', '            } else {', '                prev->next = cur->next;', '            }', '            free(cur);', '            return 1;', '        }', '        prev = cur;', '        cur = cur->next;', '    }', '    return 0;', '}', '', 'int main() {', ...CLEAR, ...READ_KEYS, '    int d;', '    scanf("%d", &d);', '    if (removeKey(d)) {', '        printf("Deleted\\n");', '    } else {', '        printf("Not found\\n");', '    }', '    printTable();', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'hash tables with chaining', selfCheck, programs };
