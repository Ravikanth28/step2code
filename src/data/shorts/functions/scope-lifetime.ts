import type { Short } from '../types';

const short: Short = {
  slug: 'scope-lifetime',
  title: 'Scope and lifetime',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Call {f()} three times. What prints?',
      code: ['void f() {', '  static int n = 0;', '  n++;', '  printf("%d", n);', '}'],
      options: ['111', '123', '000'],
      answer: 1,
      say: 'A static counter, called three times. What does it print?',
      cap: [[4.6, 'static remembers!']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Who can {see} it? How {long}?',
      pic: 'school',
      cards: [
        ['Class whiteboard', 'local: wiped'],
        ['Class register', 'static: remembers'],
        ['College notice board', 'global: all see it'],
      ],
      say: 'A whiteboard is wiped after class, a register remembers, a notice board is for all.',
    },
    {
      kind: 'watch',
      d: 12,
      head: 'A {local} starts fresh',
      code: ['void tap() {', '  int n = 0;', '  n++;', '  printf("%d ", n);', '}', 'int main() {', '  tap(); tap(); tap();', '}'],
      steps: [
        { at: 0.3, ln: 7 },
        { at: 1, ln: 2, vars: [{ n: 'n', t: 'local', v: '0' }] },
        { at: 4.2, ln: 3, vars: [{ n: 'n', t: 'local', v: '1', s: 'hot' }] },
        { at: 5.4, ln: 4, out: '1' },
        { at: 7, ln: 7, vars: null },
        { at: 7.6, ln: 2, vars: [{ n: 'n', t: 'local', v: '0' }] },
        { at: 8.4, ln: 4, vars: [{ n: 'n', t: 'local', v: '1', s: 'hot' }], out: '1 1' },
        { at: 9.6, ln: 2, vars: [{ n: 'n', t: 'local', v: '0' }] },
        { at: 10.4, ln: 4, vars: [{ n: 'n', t: 'local', v: '1', s: 'hot' }], out: '1 1 1' },
      ],
      say: 'Each call makes a new n, starting at 0. It becomes 1, prints, and is gone after return. So every call prints 1.',
      cap: [[7.2, 'New n every call']],
    },
    {
      kind: 'watch',
      d: 9,
      head: '`static` {remembers}',
      code: ['void tap() {', '  static int n = 0;', '  n++;', '  printf("%d ", n);', '}', 'int main() {', '  tap(); tap(); tap();', '}'],
      steps: [
        { at: 0.3, ln: 2, mark: { ln: 2, s: 'good' }, vars: [{ n: 'n', t: 'static', v: '0' }] },
        { at: 2, ln: 7 },
        { at: 2.6, ln: 4, vars: [{ n: 'n', t: 'static', v: '1', s: 'hot' }], out: '1' },
        { at: 4.9, ln: 7 },
        { at: 5.3, ln: 4, vars: [{ n: 'n', t: 'static', v: '2', s: 'hot' }], out: '1 2' },
        { at: 6.2, ln: 7 },
        { at: 6.6, ln: 4, vars: [{ n: 'n', t: 'static', v: '3', s: 'hot' }], out: '1 2 3' },
      ],
      say: 'With static, n is made once and keeps its value. It prints 1, 2, 3.',
    },
    {
      kind: 'watch',
      d: 11,
      head: 'A {global} is shared',
      code: ['int total = 0;', 'void add(int x) {', '  total = total + x;', '}', 'add(50);', 'add(20);', 'printf("%d", total);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'total', t: 'global', v: '0' }] },
        { at: 5.8, ln: 5 },
        { at: 6.3, ln: 3, vars: [{ n: 'total', t: 'global', v: '50', s: 'hot' }, { n: 'x', t: 'local', v: '50' }] },
        { at: 7, ln: 6 },
        { at: 7.5, ln: 3, vars: [{ n: 'total', t: 'global', v: '70', s: 'hot' }, { n: 'x', t: 'local', v: '20' }] },
        { at: 8.6, ln: 7, vars: [{ n: 'total', t: 'global', v: '70', s: 'good' }], out: '70' },
      ],
      say: 'total is declared outside every function, so every function can use it. add changes it, and main sees 70.',
      cap: [[3, 'Outside all functions']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {who sees what}',
      lines: [
        ['local', 'fresh every call'],
        ['`static` local', 'made once, remembers'],
        ['global', 'outside all, shared'],
        ['same name', 'the local wins'],
      ],
      say: 'Local forgets, static remembers, global is shared.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['void visit() {', '  int count = 0;', '  count++;', '  printf("%d ", count);', '}', 'visit();', 'visit();'],
      bad: 2,
      options: ['  static int count = 0;', '  int count = 1;', '  count = 0;'],
      answer: 0,
      why: 'A local is made fresh on every call. static makes count only once, so it prints 1 2.',
      say: 'Bug hunt! We want 1 2, but it prints 1 1. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int total = 0;

void tapLocal() {
    int n = 0;
    n++;
    printf("local n = %d\\n", n);
}

void tapStatic() {
    static int n = 0;
    n++;
    printf("static n = %d\\n", n);
}

void add(int x) {
    total = total + x;
}

int main() {
    tapLocal();
    tapLocal();
    tapStatic();
    tapStatic();
    add(50);
    add(20);
    printf("global total = %d\\n", total);
    return 0;
}`,
  },
  more: [
    {
      code: ['int getFee() {', '  int fee = 500;', '  return fee;', '}', 'getFee();', 'printf("%d", fee);'],
      bad: 6,
      options: ['printf("%d", getFee());', 'printf("%d", int fee);'],
      answer: 0,
      why: 'fee is local to getFee and is gone after return. Use the value getFee returns.',
    },
    {
      code: ['int x = 100;', 'void show() {', '  int x = 5;', '  printf("%d", x);', '}', 'show();'],
      bad: 3,
      options: ['  int y = 5;', '  x = 5;'],
      answer: 0,
      why: 'We want the global 100, but a local with the same name hides it. Rename the local, and x means the global again.',
    },
  ],
};
export default short;
