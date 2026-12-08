import type { Short } from '../types';

const short: Short = {
  slug: 'what-is-an-operator',
  title: 'What is an operator?',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'How many {operators} here?',
      code: ['bill = n * 30 + 10;'],
      options: ['2', '3', '4'],
      answer: 1,
      say: 'Count the operators in this line. Two, three or four?',
      cap: [[4.6, '= is one too!']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Operator = the {action}',
      pic: 'cart',
      cards: [
        ['3 kg rice at ₹50', '3 * 50'],
        ['Multiply: the action', 'operator *'],
        ['3 and 50', 'operands'],
        ['₹150 to pay', 'one value'],
      ],
      say: '3 kilo rice at 50 each. Times is the operator, 3 and 50 are operands.',
    },
    {
      kind: 'watch',
      d: 12,
      head: 'The CPU does the {work}',
      code: ['int kg = 3, rate = 50;', 'int bill = kg * rate;', 'printf("%d", bill);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'kg', t: 'int', v: '3' }, { n: 'rate', t: 'int', v: '50' }] },
        { at: 1.2, ln: 2, vars: [{ n: 'kg', t: 'int', v: '3', s: 'hot' }, { n: 'rate', t: 'int', v: '50', s: 'hot' }] },
        { at: 4.6, vars: [{ n: 'kg', t: 'int', v: '3' }, { n: 'rate', t: 'int', v: '50' }, { n: 'bill', t: 'int', v: '150', s: 'hot' }] },
        { at: 7.4, vars: [{ n: 'kg', t: 'int', v: '3', s: 'good' }, { n: 'rate', t: 'int', v: '50', s: 'good' }, { n: 'bill', t: 'int', v: '150' }] },
        { at: 8.6, ln: 3 },
        { at: 9.3, out: '150' },
      ],
      say: 'The CPU reads 3 and 50. The ALU multiplies, and 150 goes into bill. kg and rate stay the same.',
      cap: [[4.8, 'ALU: the calculator in a CPU']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Operator {families}',
      code: ['int a = 12, b = 5;', 'printf("%d ", a + b);', 'printf("%d ", a > b);', 'printf("%d ", a > 0 && b > 0);', 'a++;', 'printf("%d", a);'],
      steps: [
        { at: 0.2, ln: 1, vars: [{ n: 'a', t: 'int', v: '12' }, { n: 'b', t: 'int', v: '5' }] },
        { at: 0.8, ln: 2 },
        { at: 1.6, out: '17 ' },
        { at: 2.4, ln: 3, check: ['a > b', true] },
        { at: 4, out: '17 1 ' },
        { at: 5.1, ln: 4, check: ['a > 0 && b > 0', true] },
        { at: 7.6, out: '17 1 1 ' },
        { at: 8.7, ln: 5, check: null, vars: [{ n: 'a', t: 'int', v: '13', s: 'hot' }, { n: 'b', t: 'int', v: '5' }] },
        { at: 10, ln: 6, out: '17 1 1 13' },
      ],
      say: 'Arithmetic plus gives 17. Relational greater-than says yes, 1. Logical and and joins two checks, 1. Plus plus adds one, 13.',
      cap: [[11.2, 'Each family: its own lesson']],
    },
    {
      kind: 'watch',
      d: 7,
      head: '`=` runs {last}',
      code: ['int n = 2;', 'int bill = n * 30 + 10;', 'printf("%d", bill);'],
      steps: [
        { at: 0.2, ln: 1, vars: [{ n: 'n', t: 'int', v: '2' }] },
        { at: 0.6, ln: 2, arr: [{ name: 'n * 30 + 10', v: ['2', '*', '30', '+', '10'], hl: [0, 1, 2], noIdx: true }] },
        { at: 1.1, arr: [{ name: 'n * 30 + 10', v: ['60', '+', '10'], hl: [0, 1, 2], noIdx: true }] },
        { at: 2.4, arr: [{ name: 'n * 30 + 10', v: ['70'], ok: [0], noIdx: true }] },
        { at: 3.6, vars: [{ n: 'n', t: 'int', v: '2' }, { n: 'bill', t: 'int', v: '70', s: 'hot' }] },
        { at: 4.6, ln: 3, arr: null },
        { at: 5.2, out: '70' },
      ],
      say: 'Times first, 60, then plus, 70. Equals runs last and stores it.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Operands: {1, 2 or 3}',
      lines: [
        ['`-x`  `x++`', 'unary: 1 operand'],
        ['`a + b`', 'binary: 2 operands'],
        ['`c ? a : b`', 'ternary: 3 operands'],
      ],
      say: 'Unary takes one operand, binary takes two, and the ternary takes three.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int price = 40, qty = 3;', 'int total = price x qty;', 'printf("%d", total);'],
      bad: 2,
      options: ['int total = price * qty;', 'int total = price . qty;'],
      answer: 0,
      why: 'C has no x operator. Multiply is written with *.',
      say: 'Bug hunt! This multiply does not compile. Find the line and tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int main() {
    int kg = 3, rate = 50;
    int bill = kg * rate;          // arithmetic
    int costly = bill > 100;       // relational
    int ok = kg > 0 && rate > 0;   // logical
    kg++;                          // increment
    bill += 20;                    // assignment
    printf("bill=%d costly=%d ok=%d kg=%d\\n", bill, costly, ok, kg);
    return 0;
}`,
  },
  more: [
    {
      code: ['int a = 10;', 'int half = a ÷ 2;', 'printf("%d", half);'],
      bad: 2,
      options: ['int half = a / 2;', 'int half = a : 2;'],
      answer: 0,
      why: 'C divides with /. The ÷ sign is not a C operator.',
    },
    {
      code: ['int score;', '100 = score;', 'printf("%d", score);'],
      bad: 2,
      options: ['score = 100;', 'score == 100;'],
      answer: 0,
      why: '= stores the right side into the box on the left, so the variable must be on the left.',
    },
  ],
};
export default short;
