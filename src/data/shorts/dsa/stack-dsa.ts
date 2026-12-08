import type { Short } from '../types';

const top = (v: string, s?: 'hot') => ({ n: 'top', t: 'int', v, ...(s ? { s } : {}) });

const short: Short = {
  slug: 'stack-dsa',
  title: 'Stack',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Push 10, 20, 30. {Pop} once. Out comes?',
      options: ['10', '30', '20'],
      answer: 1,
      say: 'Push 10, then 20, then 30. Pop once. What comes out?',
      cap: [[4.6, 'Last in, first out']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A {roti box} is a stack',
      pic: 'layers',
      cards: [
        ['New roti on top', 'push'],
        ['Take the top roti', 'pop'],
        ['Last made, first eaten', 'LIFO'],
        ['Box is empty', 'top = -1'],
      ],
      say: 'A hot box of rotis: new ones go on top, and you take from the top.',
      cap: [[6.5, 'Only the top is reachable']],
    },
    {
      kind: 'watch',
      d: 12,
      head: '{push}: top goes up',
      code: ['int st[5], top = -1;', 'top++; st[top] = 10;', 'top++; st[top] = 20;', 'top++; st[top] = 30;', 'printf("top %d: %d", top, st[top]);'],
      steps: [
        { at: 0.3, ln: 1, stack: { title: 'st', v: [] }, vars: [top('-1')] },
        { at: 3.2, ln: 2, stack: { title: 'st', v: ['10'], hl: 0 }, vars: [top('0', 'hot')] },
        { at: 4.6, ln: 3, stack: { title: 'st', v: ['10', '20'], hl: 1 }, vars: [top('1', 'hot')] },
        { at: 6.0, ln: 4, stack: { title: 'st', v: ['10', '20', '30'], hl: 2 }, vars: [top('2', 'hot')] },
        { at: 7.8, ln: 5, out: 'top 2: 30' },
      ],
      say: 'Empty means top is minus 1. Each push moves top up, then stores the value. Now top is 2, holding 30.',
      cap: [[9.6, 'top = index of the top item']],
    },
    {
      kind: 'watch',
      d: 12,
      head: '{pop}: take from the top',
      code: ['int st[5] = {10, 20, 30}, top = 2;', 'int x = st[top];', 'top--;', 'printf("popped %d\\n", x);', 'printf("top is %d", st[top]);'],
      steps: [
        { at: 0.3, ln: 1, stack: { title: 'st', v: ['10', '20', '30'], hl: 2 }, vars: [top('2')] },
        { at: 1.0, ln: 2, vars: [top('2'), { n: 'x', t: 'int', v: '30', s: 'hot' }] },
        { at: 3.0, ln: 3, stack: { title: 'st', v: ['10', '20'], hl: 1 }, vars: [top('1', 'hot'), { n: 'x', t: 'int', v: '30' }] },
        { at: 5.0, ln: 4, out: 'popped 30' },
        { at: 8.0, ln: 5, out: 'popped 30\ntop is 20' },
      ],
      say: 'Pop reads the top box, 30, then moves top down. The 30 is still in memory, but no longer in the stack.',
      cap: [[9.6, 'Last in, first out: LIFO']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Pop an empty stack? {Underflow}',
      code: ['int st[5], top = -1;', 'if (top == -1)', '  printf("Underflow!");', 'else', '  top--;'],
      steps: [
        { at: 0.3, ln: 1, stack: { title: 'st', v: [] }, vars: [top('-1')] },
        { at: 1.6, ln: 2, vars: null, check: ['top == -1', true] },
        { at: 3.6, ln: 3, out: 'Underflow!' },
        { at: 5.0, check: null, vars: [top('-1')] },
      ],
      say: 'Always check: pop with top at minus 1 is underflow, push with top at 4 is overflow.',
      cap: [[5.2, 'Overflow: top == 4']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`top = -1`', 'empty stack'],
        ['`st[++top] = x`', 'push on top'],
        ['`st[top--]`', 'pop from the top'],
        ['LIFO', 'last in, first out'],
      ],
      say: 'Push and pop both use the top: last in, first out.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int st[5], top = -1;', 'void push(int x) {', '  if (top == 5) {', '    printf("Overflow!");', '    return;', '  }', '  st[++top] = x;', '}'],
      bad: 3,
      options: ['  if (top == 4) {', '  if (top == -1) {'],
      answer: 0,
      why: 'st has boxes 0 to 4. When top is 4 the stack is full. With top == 5, the sixth push writes st[5], outside the array.',
      say: 'Bug hunt! The sixth push writes outside the array. Find the wrong line.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int st[5];
int top = -1;

void push(int x) {
    if (top == 4) {
        printf("Overflow! %d not pushed\\n", x);
        return;
    }
    top++;
    st[top] = x;
}

int pop() {
    if (top == -1) {
        printf("Underflow!\\n");
        return -1;
    }
    int x = st[top];
    top--;
    return x;
}

int main() {
    push(10);
    push(20);
    push(30);
    printf("popped %d\\n", pop());
    printf("popped %d\\n", pop());
    push(40);
    printf("top item is %d\\n", st[top]);
    return 0;
}`,
  },
  more: [
    {
      code: ['int pop() {', '  if (top == 0) {', '    printf("Underflow!");', '    return -1;', '  }', '  return st[top--];', '}'],
      bad: 2,
      options: ['  if (top == -1) {', '  if (top == 4) {'],
      answer: 0,
      why: 'top == 0 still has one item, in st[0]. The stack is empty only when top is -1.',
    },
    {
      code: ['int pop() {', '  return st[--top];', '}'],
      bad: 2,
      options: ['  return st[top--];', '  return st[top++];'],
      answer: 0,
      why: 'st[top--] reads the top item first, then moves top down. --top moves first and returns the item below it.',
    },
  ],
};
export default short;
