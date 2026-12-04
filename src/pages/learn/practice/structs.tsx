import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Structures": written self-check questions and programs.
const POINT = ['struct Point {', '    int x;', '    int y;', '};'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', ...POINT, '', 'int main() {', '    struct Point p;', '    p.x = 3;', '    p.y = 4;', '    p.x = p.x + p.y;', '    printf("%d %d", p.x, p.y);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['7 4'] },
    answer: <p><code>7 4</code>. Only the x field changes: 3 + 4 = 7.</p>,
  },
  {
    kind: 'Explain',
    q: <>When do you use <code>.</code> and when do you use <code>-&gt;</code>?</>,
    check: {
      type: 'points',
      points: [
        { label: 'Dot with a struct variable itself', any: [/(dot|\.)(?:(?!pointer|arrow|->)[^,;]){0,40}(variable|struct itself|the struct\b(?! *pointer)|object|normal|direct)/i, /(variable|struct itself)(?:(?!pointer|arrow|->)[^,;]){0,40}(dot|\.\s)/i] },
        { label: 'Arrow with a pointer to a struct', any: [/(arrow|->)(?:(?!variable|dot)[^,;]){0,60}pointer|pointer(?:(?!variable|dot)[^,;]){0,60}(arrow|->)/i] },
      ],
    },
    answer: <p>Use the <b>dot</b> with a struct <b>variable</b>: <code>s.marks</code>. Use the <b>arrow</b> with a <b>pointer</b> to a struct: <code>ptr-&gt;marks</code>, which is short for <code>(*ptr).marks</code>.</p>,
  },
  {
    kind: 'Trace',
    q: 'One function gets a copy, the other gets the address. What does this print?',
    code: ['#include <stdio.h>', '', ...POINT, '', 'void moveCopy(struct Point q) {', '    q.x = 100;', '}', '', 'void movePtr(struct Point *q) {', '    q->x = 100;', '}', '', 'int main() {', '    struct Point p;', '    p.x = 3;', '    p.y = 4;', '    moveCopy(p);', '    printf("%d ", p.x);', '    movePtr(&p);', '    printf("%d", p.x);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['3 100'] },
    answer: <p><code>3 100</code>. moveCopy changes only its own copy. movePtr gets the address, so <code>q-&gt;x</code> is p's real box.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Given <code>struct Student s;</code> and <code>struct Student *ptr = &amp;s;</code>, write one statement that sets s's marks to 90 <b>using ptr</b>.</>,
    check: {
      type: 'points',
      points: [{ label: 'ptr->marks = 90;  (or (*ptr).marks = 90;)', any: [/(ptr\s*->\s*marks|\(\s*\*\s*ptr\s*\)\s*\.\s*marks)\s*=\s*90\b/] }],
    },
    answer: <p><code>ptr-&gt;marks = 90;</code> (the same as <code>(*ptr).marks = 90;</code>).</p>,
  },
  {
    kind: 'Explain',
    q: 'Why use a struct instead of separate variables like name1, marks1, name2, marks2 …?',
    check: {
      type: 'points',
      points: [{ label: 'It groups related details (of different types) under one name, so one student is one thing you can pass, store in arrays, etc.', any: [/group|together|one (name|thing|unit|variable|place)|related|bundle|combine|single/i] }],
    },
    answer: <p>A struct <b>groups related details</b>, even of different types, into <b>one thing</b>. One student is one variable you can pass to a function, copy, or keep in an array of students.</p>,
  },
];

const STUDENT = ['struct Student {', '    char name[20];', '    int marks;', '};'];
const ITEM = ['struct Item {', '    char name[20];', '    int price;', '};'];

const programs: TopicProgram[] = [
  {
    id: 'st-rect',
    level: 'Easy',
    mem: true,
    title: 'Rectangle',
    task: (
      <p>
        Finish <code>area(struct Rect r)</code> and <code>perimeter(struct Rect r)</code>. main reads the width and height and prints both.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'struct Rect {', '    int w;', '    int h;', '};', '', 'int area(struct Rect r) {', '    return 0;', '}', '', 'int perimeter(struct Rect r) {', '    return 0;', '}', '', 'int main() {', '    struct Rect r;', '    scanf("%d %d", &r.w, &r.h);', '    printf("Area: %d Perimeter: %d\\n", area(r), perimeter(r));', '    return 0;', '}'],
    tests: [
      { input: '3 4', expect: 'Area: 12 Perimeter: 14\n' },
      { input: '5 5', expect: 'Area: 25 Perimeter: 20\n' },
      { input: '1 9', expect: 'Area: 9 Perimeter: 20\n', hidden: true },
    ],
    hints: ['area: return r.w * r.h;', 'perimeter: return 2 * (r.w + r.h);'],
    solution: ['#include <stdio.h>', '', 'struct Rect {', '    int w;', '    int h;', '};', '', 'int area(struct Rect r) {', '    return r.w * r.h;', '}', '', 'int perimeter(struct Rect r) {', '    return 2 * (r.w + r.h);', '}', '', 'int main() {', '    struct Rect r;', '    scanf("%d %d", &r.w, &r.h);', '    printf("Area: %d Perimeter: %d\\n", area(r), perimeter(r));', '    return 0;', '}'],
  },
  {
    id: 'st-topper',
    level: 'Medium',
    mem: true,
    title: 'Class topper',
    task: (
      <p>
        Read n students (name and marks) into an array of <code>struct Student</code>. Print the topper like <code>Topper: Ravi 91</code>. If two have the same top marks, the first one wins.
      </p>
    ),
    starter: ['#include <stdio.h>', '', ...STUDENT, '', 'int main() {', '    struct Student s[10];', '    int n;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%s %d", s[i].name, &s[i].marks);', '    }', '', '    return 0;', '}'],
    tests: [
      { input: '3 Asha 70 Ravi 91 Mia 85', expect: 'Topper: Ravi 91\n' },
      { input: '2 Zoe 50 Ali 50', expect: 'Topper: Zoe 50\n' },
      { input: '1 Sam 33', expect: 'Topper: Sam 33\n', hidden: true },
    ],
    hints: ['Keep the index of the best: best = 0; for i from 1: if (s[i].marks > s[best].marks) best = i;', 'printf("Topper: %s %d\\n", s[best].name, s[best].marks);'],
    solution: ['#include <stdio.h>', '', ...STUDENT, '', 'int main() {', '    struct Student s[10];', '    int n;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%s %d", s[i].name, &s[i].marks);', '    }', '    int best = 0;', '    for (int i = 1; i < n; i++) {', '        if (s[i].marks > s[best].marks) {', '            best = i;', '        }', '    }', '    printf("Topper: %s %d\\n", s[best].name, s[best].marks);', '    return 0;', '}'],
  },
  {
    id: 'st-price-rise',
    level: 'Medium',
    mem: true,
    title: 'Price rise',
    task: (
      <p>
        Finish <code>raise(struct Item *it, int pct)</code>: it adds pct percent to the item's price (whole numbers: <code>price + price * pct / 100</code>). main reads n items and pct, raises each one and prints them.
      </p>
    ),
    starter: ['#include <stdio.h>', '', ...ITEM, '', 'void raise(struct Item *it, int pct) {', '', '}', '', 'int main() {', '    struct Item items[10];', '    int n, pct;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%s %d", items[i].name, &items[i].price);', '    }', '    scanf("%d", &pct);', '    for (int i = 0; i < n; i++) {', '        raise(&items[i], pct);', '        printf("%s %d\\n", items[i].name, items[i].price);', '    }', '    return 0;', '}'],
    tests: [
      { input: '2 pen 20 book 150 10', expect: 'pen 22\nbook 165\n' },
      { input: '1 bag 400 25', expect: 'bag 500\n' },
      { input: '2 cap 99 mug 50 0', expect: 'cap 99\nmug 50\n', hidden: true },
    ],
    hints: ['it is a pointer, so use the arrow: it->price', 'it->price = it->price + it->price * pct / 100;'],
    solution: ['#include <stdio.h>', '', ...ITEM, '', 'void raise(struct Item *it, int pct) {', '    it->price = it->price + it->price * pct / 100;', '}', '', 'int main() {', '    struct Item items[10];', '    int n, pct;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%s %d", items[i].name, &items[i].price);', '    }', '    scanf("%d", &pct);', '    for (int i = 0; i < n; i++) {', '        raise(&items[i], pct);', '        printf("%s %d\\n", items[i].name, items[i].price);', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'structures', selfCheck, programs };
