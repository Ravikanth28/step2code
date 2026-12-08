import type { Short } from '../types';

const short: Short = {
  slug: 'function-lab-programs',
  title: 'Top 3 function lab programs',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'How many {primes} from 10 to 20?',
      options: ['3', '4', '5'],
      answer: 1,
      say: 'How many prime numbers are there from 10 to 20?',
      cap: [[4.6, '11, 13, 17, 19']],
    },
    {
      kind: 'story',
      d: 7,
      head: 'One function, {one job}',
      pic: 'users',
      cards: [
        ['Bowler bowls', 'cube(d)'],
        ['Umpire: out or not', 'isPrime(n): 1 or 0'],
        ['Captain talks', 'main prints'],
      ],
      say: 'Each player has one job, the umpire says yes or no, the captain talks.',
    },
    {
      kind: 'watch',
      d: 13,
      head: '`isPrime`: {yes or no}',
      code: ['int isPrime(int n) {', '  if (n < 2) return 0;', '  for (int i = 2; i * i <= n; i++)', '    if (n % i == 0) return 0;', '  return 1;', '}', 'for (int k = 10; k <= 20; k++)', '  if (isPrime(k)) printf("%d ", k);'],
      steps: [
        { at: 0.3, ln: 7, vars: [{ n: 'k', v: '10' }] },
        { at: 1.2, ln: 3, vars: [{ n: 'k', v: '10' }, { n: 'i', v: '2' }] },
        { at: 3, ln: 4, check: ['10 % 2 == 0', true] },
        { at: 4.6, check: ['isPrime(10)', false] },
        { at: 6.1, ln: 5, vars: [{ n: 'k', v: '11' }], check: ['isPrime(11)', true] },
        { at: 7.2, ln: 8, out: '11' },
        { at: 8.4, vars: [{ n: 'k', v: '20' }], check: null, out: '11 13 17 19' },
      ],
      say: 'isPrime tries divisors from 2. Any divisor returns 0 at once. None found returns 1. main prints only the primes.',
      cap: [[9.6, 'Functions answer, main talks']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Armstrong: {a function inside}',
      code: ['int cube(int d) { return d * d * d; }', 'int isArm(int n) {', '  int s = 0;', '  for (int t = n; t > 0; t /= 10)', '    s += cube(t % 10);', '  return s == n;', '}', 'printf("%d", isArm(153));'],
      steps: [
        { at: 0.3, ln: 8 },
        { at: 0.9, ln: 3, vars: [{ n: 't', v: '153' }, { n: 's', v: '0' }] },
        { at: 2, ln: 5, vars: [{ n: 't', v: '153' }, { n: 's', v: '27', s: 'hot' }] },
        { at: 2.9, vars: [{ n: 't', v: '15' }, { n: 's', v: '152', s: 'hot' }] },
        { at: 3.9, vars: [{ n: 't', v: '1' }, { n: 's', v: '153', s: 'hot' }] },
        { at: 5.4, ln: 6, vars: [{ n: 't', v: '0' }, { n: 's', v: '153', s: 'good' }], check: ['153 == 153', true] },
        { at: 8.4, ln: 8, out: '1' },
      ],
      say: 'isArm calls cube for each digit: 27, then 125, then 1. The sum is 153, equal to n, so it returns 1.',
      cap: [[3, 't % 10 = last digit']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Menu: {switch} calls a function',
      code: ['int add(int a, int b) { return a + b; }', 'int mul(int a, int b) { return a * b; }', 'int ch = 2, x = 6, y = 4, r = 0;', 'switch (ch) {', '  case 1: r = add(x, y); break;', '  case 2: r = mul(x, y); break;', '}', 'printf("= %d", r);'],
      steps: [
        { at: 0.3, ln: 3, vars: [{ n: 'ch', v: '2' }, { n: 'x', v: '6' }, { n: 'y', v: '4' }, { n: 'r', v: '0' }] },
        { at: 2, ln: 4 },
        { at: 5.8, ln: 6 },
        { at: 6.4, ln: 2 },
        { at: 7.2, ln: 6, vars: [{ n: 'ch', v: '2' }, { n: 'x', v: '6' }, { n: 'y', v: '4' }, { n: 'r', v: '24', s: 'hot' }] },
        { at: 8, ln: 8, out: '= 24' },
      ],
      say: 'The menu choice picks a case, and each case calls one small function. Choice 2 calls mul, so 24.',
      cap: [[3, 'A do-while repeats the menu']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Functions answer, {main talks}',
      lines: [
        ['`isPrime(n)`', '0 or 1'],
        ['`isArm(n)`', 'digit cubes add to n?'],
        ['menu', 'do-while + switch'],
        ['style', 'return here, print in main'],
      ],
      say: 'Small functions return answers, and main does the printing.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int isEven(int n) {', '  printf("%d", n % 2 == 0);', '}', 'if (isEven(8)) printf("even");'],
      bad: 2,
      options: ['  return n % 2 == 0;', '  printf("even");'],
      answer: 0,
      why: 'A check function must return 1 or 0, so main can use it in an if. Printing gives main nothing.',
      say: 'Bug hunt! main cannot use this check. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int isPrime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int cube(int d) {
    return d * d * d;
}

int isArmstrong(int n) {
    int s = 0;
    for (int t = n; t > 0; t = t / 10) {
        s = s + cube(t % 10);
    }
    return s == n;
}

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int main() {
    int a, b, ch, x, y;
    scanf("%d %d", &a, &b);
    printf("Primes from %d to %d: ", a, b);
    for (int k = a; k <= b; k++) {
        if (isPrime(k)) printf("%d ", k);
    }
    printf("\\n");
    int nums[5] = {153, 200, 370, 371, 407};
    for (int k = 0; k < 5; k++) {
        if (isArmstrong(nums[k])) printf("%d is Armstrong\\n", nums[k]);
        else printf("%d is not\\n", nums[k]);
    }
    scanf("%d %d %d", &ch, &x, &y);
    switch (ch) {
        case 1: printf("%d + %d = %d\\n", x, y, add(x, y)); break;
        case 2: printf("%d * %d = %d\\n", x, y, mul(x, y)); break;
        default: printf("Invalid choice\\n");
    }
    return 0;
}`,
    input: '10 20\n2 6 4\n',
  },
  more: [
    {
      code: ['int isPrime(int n) {', '  if (n < 2) return 0;', '  for (int i = 1; i * i <= n; i++)', '    if (n % i == 0) return 0;', '  return 1;', '}'],
      bad: 3,
      options: ['  for (int i = 2; i * i <= n; i++)', '  for (int i = 0; i * i <= n; i++)'],
      answer: 0,
      why: 'Every number divides by 1, so starting at 1 says nothing is prime. Start at 2.',
    },
    {
      code: ['int isArm(int n) {', '  int s = 0;', '  for (int t = n; t > 0; t /= 10)', '    s += cube(t / 10);', '  return s == n;', '}'],
      bad: 4,
      options: ['    s += cube(t % 10);', '    s += t % 10;'],
      answer: 0,
      why: 't % 10 is the last digit. t / 10 is the rest of the number.',
    },
  ],
};
export default short;
