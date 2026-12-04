import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Linear probing": written self-check questions and programs.
const PRELUDE = (size: number) => ['#include <stdio.h>', `#define SIZE ${size}`, '', 'int table[SIZE];'];
const INSERT = ['void insert(int key) {', '    int h = key % SIZE;', '    while (table[h] != -1)', '        h = (h + 1) % SIZE;', '    table[h] = key;', '}'];
const SEARCH = ['int search(int key) {', '    int h = key % SIZE;', '    while (table[h] != -1) {', '        if (table[h] == key)', '            return h;', '        h = (h + 1) % SIZE;', '    }', '    return -1;', '}'];
const CLEAR = ['    for (int i = 0; i < SIZE; i++)', '        table[i] = -1;'];
const READ_KEYS = ['    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        insert(x);', '    }'];
const PRINT = ['    for (int i = 0; i < SIZE; i++)', '        printf("%d ", table[i]);', '    printf("\\n");'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'SIZE is 7 and -1 means empty. What does this print?',
    code: [...PRELUDE(7), '', ...INSERT, '', 'int main() {', ...CLEAR, '    insert(5);', '    insert(12);', '    insert(6);', '    insert(13);', '    for (int i = 0; i < SIZE; i++)', '        printf("%d ", table[i]);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['6 13 -1 -1 -1 5 12'] },
    answer: <p><code>6 13 -1 -1 -1 5 12</code>. 5 parks at 5. 12 wants 5, moves to 6. 6 wants 6, wraps round to 0. 13 wants 6, tries 0, parks at 1.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why can search stop and say "not found" as soon as it reaches an empty slot?',
    check: {
      type: 'points',
      points: [{ label: 'Insert follows the same path and would have put the key in that empty slot (or earlier), so it cannot be further on', any: [/(would|could) have (been )?(put|placed|parked|stored|gone|inserted)|insert[\s\S]{0,50}(same path|same way|stop|empty|there)|same path|never (skip|jump|pass)|cannot be (further|after|beyond|later)|stops? at (the )?(first )?empty/i] }],
    },
    answer: <p>Insert walks the <b>same path</b> and parks in the first empty slot. If the key were in the table, it <b>would have been put</b> in that empty slot or before it, never after it.</p>,
  },
  {
    kind: 'Find the bug',
    q: <>To delete a key, someone just writes <code>table[h] = -1;</code>. Why can this break search for other keys?</>,
    check: {
      type: 'points',
      points: [{ label: 'The new hole stops later searches early, so keys parked after it (that probed past it) are not found; use a "deleted" marker instead', any: [/(stop|end|break)s?[\s\S]{0,40}(early|too soon|there|before)|hole|gap|(after|past|beyond) it[\s\S]{0,40}(not found|lost|missed)|not found|tombstone|deleted (marker|flag|mark)|special (value|marker)|-2/i] }],
    },
    answer: <p>The new empty slot is a <b>hole in the path</b>. A later search for a key that had to walk past that slot now <b>stops early</b> and says "not found". Use a special <b>"deleted" marker</b> (a tombstone, like −2) that search walks past but insert may reuse.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Slot <code>h</code> is taken. Write the line that moves <code>h</code> to the next slot, wrapping round at the end.</>,
    check: {
      type: 'points',
      points: [{ label: 'h = (h + 1) % SIZE;', any: [/h\s*=\s*\(\s*h\s*\+\s*1\s*\)\s*%\s*(SIZE|\d+)/, /h\s*=\s*\(\s*1\s*\+\s*h\s*\)\s*%\s*(SIZE|\d+)/] }],
    },
    answer: <p><code>h = (h + 1) % SIZE;</code>: after the last slot, % brings it back to 0.</p>,
  },
  {
    kind: 'Write a line',
    q: 'A table of SIZE 10 holds 5 keys. What is its load factor?',
    check: { type: 'exact', answers: ['0.5', '.5', '1/2', '50%', '0.50'] },
    answer: <p><b>0.5</b> (5 ÷ 10). Keep it below about 0.7, or the clusters grow and probing gets slow.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'hp-insert',
    level: 'Easy',
    mem: true,
    title: 'Park the keys',
    task: (
      <p>
        SIZE is 7 and every slot starts as −1. Finish <code>insert(key)</code> with linear probing (wrap round at the end). main prints the table.
      </p>
    ),
    starter: [...PRELUDE(7), '', 'void insert(int key) {', '', '}', '', 'int main() {', ...CLEAR, ...READ_KEYS, ...PRINT, '    return 0;', '}'],
    tests: [
      { input: '3  10 17 24', expect: '-1 -1 -1 10 17 24 -1 \n' },
      { input: '4  5 12 6 13', expect: '6 13 -1 -1 -1 5 12 \n' },
      { input: '2  0 7', expect: '0 7 -1 -1 -1 -1 -1 \n', hidden: true },
      { input: '0', expect: '-1 -1 -1 -1 -1 -1 -1 \n', hidden: true },
    ],
    hints: ['h = key % SIZE.', 'while (table[h] != -1) h = (h + 1) % SIZE;  then table[h] = key;'],
    solution: [...PRELUDE(7), '', ...INSERT, '', 'int main() {', ...CLEAR, ...READ_KEYS, ...PRINT, '    return 0;', '}'],
  },
  {
    id: 'hp-search',
    level: 'Medium',
    mem: true,
    title: 'Find the parked key',
    task: (
      <p>
        insert() is written. Finish <code>search(key)</code>: return the slot where the key is, or −1. Stop at an empty slot. main prints <code>Found at 4</code> or <code>Not found</code>.
      </p>
    ),
    starter: [...PRELUDE(7), '', ...INSERT, '', 'int search(int key) {', '', '    return -1;', '}', '', 'int main() {', ...CLEAR, ...READ_KEYS, '    int q;', '    scanf("%d", &q);', '    for (int i = 0; i < q; i++) {', '        scanf("%d", &x);', '        int h = search(x);', '        if (h >= 0) {', '            printf("Found at %d\\n", h);', '        } else {', '            printf("Not found\\n");', '        }', '    }', '    return 0;', '}'],
    tests: [
      { input: '3  10 17 24  2  17 31', expect: 'Found at 4\nNot found\n' },
      { input: '4  5 12 6 13  2  13 20', expect: 'Found at 1\nNot found\n' },
      { input: '1  3  2  3 10', expect: 'Found at 3\nNot found\n', hidden: true },
    ],
    hints: ['Start at h = key % SIZE and walk while table[h] != -1.', 'If table[h] == key return h. After the loop, return -1.'],
    solution: [...PRELUDE(7), '', ...INSERT, '', ...SEARCH, '', 'int main() {', ...CLEAR, ...READ_KEYS, '    int q;', '    scanf("%d", &q);', '    for (int i = 0; i < q; i++) {', '        scanf("%d", &x);', '        int h = search(x);', '        if (h >= 0) {', '            printf("Found at %d\\n", h);', '        } else {', '            printf("Not found\\n");', '        }', '    }', '    return 0;', '}'],
  },
  {
    id: 'hp-full',
    level: 'Hard',
    mem: true,
    title: 'When the car park is full',
    task: (
      <p>
        SIZE is now 5, and more keys may come than there are slots. Make <code>insert</code> return 1 if it parked the key, or 0 after trying all SIZE slots (main prints <code>No room for 9</code>). Make <code>search</code> also give up after SIZE tries, so it cannot loop forever on a full table.
      </p>
    ),
    starter: [...PRELUDE(5), '', 'int insert(int key) {', '', '    return 0;', '}', '', 'int search(int key) {', '', '    return -1;', '}', '', 'int main() {', ...CLEAR, '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        if (!insert(x))', '            printf("No room for %d\\n", x);', '    }', '    scanf("%d", &x);', '    if (search(x) >= 0) {', '        printf("Found\\n");', '    } else {', '        printf("Not found\\n");', '    }', '    return 0;', '}'],
    tests: [
      { input: '6  1 2 3 4 5 9  7', expect: 'No room for 9\nNot found\n' },
      { input: '2  3 8  8', expect: 'Found\n' },
      { input: '5  10 20 30 40 50  50', expect: 'Found\n', hidden: true },
      { input: '7  0 1 2 3 4 5 6  6', expect: 'No room for 5\nNo room for 6\nNot found\n', hidden: true },
    ],
    hints: ['Use a counter: for (int t = 0; t < SIZE; t++) { … h = (h + 1) % SIZE; }', 'insert: if table[h] == -1, park and return 1. search: an empty slot means -1; a match returns h.'],
    solution: [...PRELUDE(5), '', 'int insert(int key) {', '    int h = key % SIZE;', '    for (int t = 0; t < SIZE; t++) {', '        if (table[h] == -1) {', '            table[h] = key;', '            return 1;', '        }', '        h = (h + 1) % SIZE;', '    }', '    return 0;', '}', '', 'int search(int key) {', '    int h = key % SIZE;', '    for (int t = 0; t < SIZE; t++) {', '        if (table[h] == -1)', '            return -1;', '        if (table[h] == key)', '            return h;', '        h = (h + 1) % SIZE;', '    }', '    return -1;', '}', '', 'int main() {', ...CLEAR, '    int n, x;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &x);', '        if (!insert(x))', '            printf("No room for %d\\n", x);', '    }', '    scanf("%d", &x);', '    if (search(x) >= 0) {', '        printf("Found\\n");', '    } else {', '        printf("Not found\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'linear probing', selfCheck, programs };
