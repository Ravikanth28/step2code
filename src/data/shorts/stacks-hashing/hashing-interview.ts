import type { Short, VarBox } from '../types';

const A = ['4', '9', '1', '6', '3'];
const W1 = ['m', 'a', 'n', 'g', 'o'];
const W2 = ['a', 'm', 'o', 'n', 'g'];
const P = ['p', 'a', 'p', 'a', 'd'];
/** count boxes, one per letter: cnt(['m', 'a'], { m: 1, a: -1 }) */
function cnt(letters: string[], vals: Record<string, number>, hot?: string, good = false): VarBox[] {
  return letters.map((l): VarBox => {
    const box: VarBox = { n: l, v: String(vals[l] ?? 0) };
    if (good) box.s = 'good';
    else if (l === hot) box.s = 'hot';
    return box;
  });
}
const MANGO = W1;
const PAD = ['p', 'a', 'd'];

const short: Short = {
  slug: 'hashing-interview',
  title: 'Top 3 hashing problems',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Find a pair that adds to {10}. Fastest way?',
      code: ['int a[] = {4, 9, 1, 6, 3};'],
      options: ['Check every pair', 'Remember what you saw'],
      answer: 1,
      say: 'Find two numbers adding to 10. What is the fastest way?',
      cap: [[4.6, 'One pass. Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The hostel {key board}',
      pic: 'key',
      cards: [
        ['One hook per room', 'seen[value]'],
        ['Key 9 on its hook?', 'seen[9] != -1'],
        ['Look once, no search', 'O(1) lookup'],
      ],
      say: 'Hostel key board, one hook per room. Is key 9 in? Check hook 9.',
      cap: [[6.2, 'Array as a hash table']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Problem 1: {pair sum}',
      code: [
        'for (i = 0; i < n; i++) {',
        '    need = 10 - a[i];',
        '    if (seen[need] != -1) {',
        '        printf("%d %d", seen[need], i);',
        '        break;',
        '    }',
        '    seen[a[i]] = i;',
        '}',
      ],
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 'a', v: A, ptr: { i: 0 }, hl: [0] }], out: '' },
        { at: 1.6, ln: 2, vars: [{ n: 'need', v: '6' }] },
        { at: 4.4, ln: 3, vars: [{ n: 'need', v: '6' }, { n: 'seen[6]', v: '-1', s: 'bad' }] },
        { at: 5.6, ln: 7, vars: [{ n: 'need', v: '6' }, { n: 'seen[4]', v: '0', s: 'good' }] },
        { at: 6.9, ln: 2, arr: [{ name: 'a', v: A, ptr: { i: 1 }, hl: [1] }], vars: [{ n: 'need', v: '1' }, { n: 'seen[4]', v: '0' }] },
        { at: 8.2, ln: 7, vars: [{ n: 'need', v: '1' }, { n: 'seen[4]', v: '0' }, { n: 'seen[9]', v: '1', s: 'good' }] },
        { at: 9.6, ln: 2, arr: [{ name: 'a', v: A, ptr: { i: 2 }, hl: [2] }], vars: [{ n: 'need', v: '9' }, { n: 'seen[4]', v: '0' }, { n: 'seen[9]', v: '1' }] },
        { at: 10.6, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 2 }, ok: [1, 2] }], vars: [{ n: 'need', v: '9' }, { n: 'seen[4]', v: '0' }, { n: 'seen[9]', v: '1', s: 'hot' }] },
        { at: 11.6, ln: 4, out: '1 2' },
        { at: 12.3, ln: 5 },
      ],
      say: 'Each number needs 10 minus itself. 4 needs 6, not seen, remember 4. 9 needs 1, remember 9. 1 needs 9: seen!',
      cap: [[12, '9 + 1 = 10']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Problem 2: {anagram}',
      code: [
        'char s[] = "mango", t[] = "among";',
        'int c[26] = {0}, ok = 1;',
        'for (int i = 0; s[i]; i++) {',
        "    c[s[i] - 'a']++; c[t[i] - 'a']--;",
        '}',
        'for (int i = 0; i < 26; i++)',
        '    if (c[i] != 0) ok = 0;',
        'printf("%d", ok);',
      ],
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 's', v: W1 }, { name: 't', v: W2 }], vars: cnt(MANGO, {}), out: '' },
        { at: 1, ln: 4, arr: [{ name: 's', v: W1, ptr: { i: 0 }, hl: [0] }, { name: 't', v: W2, ptr: { i: 0 }, hl: [0] }], vars: cnt(MANGO, { m: 1, a: -1 }) },
        { at: 1.9, arr: [{ name: 's', v: W1, ptr: { i: 1 }, hl: [1] }, { name: 't', v: W2, ptr: { i: 1 }, hl: [1] }], vars: cnt(MANGO, {}) },
        { at: 2.8, arr: [{ name: 's', v: W1, ptr: { i: 2 }, hl: [2] }, { name: 't', v: W2, ptr: { i: 2 }, hl: [2] }], vars: cnt(MANGO, { n: 1, o: -1 }) },
        { at: 3.7, arr: [{ name: 's', v: W1, ptr: { i: 3 }, hl: [3] }, { name: 't', v: W2, ptr: { i: 3 }, hl: [3] }], vars: cnt(MANGO, { g: 1, o: -1 }) },
        { at: 4.6, arr: [{ name: 's', v: W1, ptr: { i: 4 }, hl: [4] }, { name: 't', v: W2, ptr: { i: 4 }, hl: [4] }], vars: cnt(MANGO, {}) },
        { at: 5.8, ln: 7, arr: [{ name: 's', v: W1 }, { name: 't', v: W2 }], vars: cnt(MANGO, {}, undefined, true) },
        { at: 7.3, ln: 8, out: '1' },
      ],
      say: 'Anagram: plus 1 for each letter of mango, minus 1 for among. All zero? Same letters!',
      cap: [[8, 'mango ↔ among']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Problem 3: {first unique}',
      code: [
        'char s[] = "papad";',
        'int c[26] = {0};',
        'for (int i = 0; s[i]; i++)',
        "    c[s[i] - 'a']++;",
        'for (int i = 0; s[i]; i++)',
        "    if (c[s[i] - 'a'] == 1) {",
        '        printf("%c", s[i]); break;',
        '    }',
      ],
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 's', v: P }], vars: cnt(PAD, {}), out: '' },
        { at: 1, ln: 4, vars: cnt(PAD, { p: 2, a: 2, d: 1 }) },
        { at: 2.3, ln: 6, arr: [{ name: 's', v: P, ptr: { i: 0 }, hl: [0] }], vars: cnt(PAD, { p: 2, a: 2, d: 1 }, 'p') },
        { at: 3, arr: [{ name: 's', v: P, ptr: { i: 1 }, hl: [1] }], vars: cnt(PAD, { p: 2, a: 2, d: 1 }, 'a') },
        { at: 3.6, arr: [{ name: 's', v: P, ptr: { i: 2 }, hl: [2] }], vars: cnt(PAD, { p: 2, a: 2, d: 1 }, 'p') },
        { at: 4.2, arr: [{ name: 's', v: P, ptr: { i: 3 }, hl: [3] }], vars: cnt(PAD, { p: 2, a: 2, d: 1 }, 'a') },
        { at: 4.9, arr: [{ name: 's', v: P, ptr: { i: 4 }, hl: [4] }], vars: cnt(PAD, { p: 2, a: 2, d: 1 }, 'd') },
        { at: 5.6, ln: 7, arr: [{ name: 's', v: P, ptr: { i: 4 }, ok: [4] }], out: 'd' },
      ],
      say: 'First unique: count the letters, then scan the word again. In papad, it is d.',
      cap: [[6.4, 'Count, then scan the word']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember what you {saw}',
      lines: [
        ['pair sum', '`need = target - x`, seen?'],
        ['anagram', '`c[26]`: +1, -1, all 0'],
        ['first unique', 'count, then scan again'],
      ],
      say: 'Remember what you have seen, and each lookup takes one step.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['char s[] = "papad";', 'int c[26];', 'for (int i = 0; s[i]; i++)', "    c[s[i] - 'a']++;"],
      bad: 2,
      options: ['int c[26] = {0};', 'char c[26];'],
      answer: 0,
      why: 'A local array starts with garbage. = {0} sets every count to 0 before counting.',
      say: 'Bug hunt! The counts come out as huge random numbers. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 8,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int main() {
    // 1. pair sum: values are 0..99, so seen[100] works as the hash table
    int a[5] = {4, 9, 1, 6, 3};
    int target = 10;
    int seen[100];
    for (int v = 0; v < 100; v++) seen[v] = -1;
    for (int i = 0; i < 5; i++) {
        int need = target - a[i];
        if (need >= 0 && need < 100 && seen[need] != -1) {
            printf("pair: index %d and %d\\n", seen[need], i);
            break;
        }
        seen[a[i]] = i;
    }

    // 2. anagram: +1 for s, -1 for t, all counts must end at 0
    char s[] = "mango";
    char t[] = "among";
    int c[26] = {0};
    for (int i = 0; s[i] != '\\0'; i++) c[s[i] - 'a']++;
    for (int i = 0; t[i] != '\\0'; i++) c[t[i] - 'a']--;
    int same = 1;
    for (int i = 0; i < 26; i++)
        if (c[i] != 0) same = 0;
    printf("anagram: %d\\n", same);

    // 3. first unique: count, then scan the word again
    char w[] = "papad";
    int cnt[26] = {0};
    for (int i = 0; w[i] != '\\0'; i++) cnt[w[i] - 'a']++;
    for (int i = 0; w[i] != '\\0'; i++) {
        if (cnt[w[i] - 'a'] == 1) {
            printf("first unique: %c\\n", w[i]);
            break;
        }
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['for (int i = 0; s[i]; i++)', '    c[s[i]]++;'],
      bad: 2,
      options: ["    c[s[i] - 'a']++;", '    c[i]++;'],
      answer: 0,
      why: "'a' is 97, so c[s[i]] goes far past the 26 boxes. s[i] - 'a' turns a to z into 0 to 25.",
    },
    {
      code: ['need = 10 - a[i];', 'if (seen[need] == -1) {', '    printf("%d %d", seen[need], i);', '    break;', '}', 'seen[a[i]] = i;'],
      bad: 2,
      options: ['if (seen[need] != -1) {', 'if (need != -1) {'],
      answer: 0,
      why: '-1 means not seen yet. We have a pair only when seen[need] is NOT -1.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    char s[] = "papad";',
      '    int c[26] = {0};',
      "    for (int i = 0; s[i] != '\\0'; i++) c[s[i] - 'a']++;",
      '    int pos = -1;',
      '    int k = 0;',
      "    while (s[k] != '\\0' && pos == -1) {",
      "        if (c[s[k] - 'a'] == 1) pos = k;",
      '        k++;',
      '    }',
      '    printf("first unique at %d\\n", pos);',
      '    return 0;',
      '}',
    ],
    loopLine: 8,
    watch: ['k', 'pos'],
    task: 'Fill k, pos and T/F at every check.',
  },
};
export default short;
