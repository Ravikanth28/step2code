import type { Short } from '../types';

const NI = ['n', 'i', 't', 'i', 'n', '\\0', '', ''];
const P = (i: number, hl: number[], ok: number[] = []) => ({ name: 's', v: NI, ptr: { i, 'n-1-i': 4 - i }, hl, ok });

const short: Short = {
  slug: 'string-programs',
  title: 'Top 3 string programs',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Which name reads the {same backwards}?',
      options: ['rahul', 'nitin', 'sunil'],
      answer: 1,
      say: 'Three names. Which one reads the same backwards?',
      cap: [[4.6, 'nitin is a palindrome']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Lab exam {top 3}',
      pic: 'trophy',
      cards: [
        ['Read it backwards', 'reverse'],
        ['MALAYALAM', 'palindrome'],
        ['Caps Lock flip', 'toggle case'],
      ],
      say: 'Lab favourites: reverse a string, check a palindrome like Malayalam, and flip the case.',
    },
    {
      kind: 'memory',
      d: 9,
      head: 'Pair the {ends}',
      rows: [
        { label: 's', cells: 5, note: 'n = 5', vals: ['n', 'i', 't', 'i', 'n'] },
        { label: 'pair 1', cells: 2, note: 's[0] and s[4]', vals: ['n', 'n'] },
        { label: 'pair 2', cells: 2, note: 's[1] and s[3]', vals: ['i', 'i'] },
        { label: 'middle', cells: 1, note: 'no partner, skip', vals: ['t'] },
      ],
      foot: 'Only n / 2 pairs to check',
      say: 'Pair first with last, second with second last. The middle t has no partner.',
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Palindrome {check}',
      code: [
        'char s[8] = "nitin";',
        'int n = strlen(s), ok = 1;',
        'for (int i = 0; i < n / 2; i++)',
        '    if (s[i] != s[n - 1 - i])',
        '        ok = 0;',
        'if (ok) printf("palindrome");',
        'else printf("not palindrome");',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: NI }] },
        { at: 0.9, ln: 2, vars: [{ n: 'n', t: 'int', v: '5' }, { n: 'ok', t: 'int', v: '1' }] },
        { at: 2.2, ln: 3, arr: [P(0, [0, 4])] },
        { at: 2.8, ln: 4 },
        { at: 4.6, arr: [P(0, [], [0, 4])] },
        { at: 5.1, ln: 3, arr: [P(1, [1, 3], [0, 4])] },
        { at: 5.4, ln: 4 },
        { at: 6, arr: [P(1, [], [0, 1, 3, 4])] },
        { at: 7.1, ln: 3, arr: [{ name: 's', v: NI, ptr: { i: 2 }, hl: [2], ok: [0, 1, 3, 4] }] },
        { at: 8.6, ln: 6 },
        { at: 9.2, vars: [{ n: 'n', t: 'int', v: '5' }, { n: 'ok', t: 'int', v: '1', s: 'good' }] },
        { at: 10, out: 'palindrome' },
      ],
      say: 'ok starts as 1. s of 0 and s of 4 are both n, then i matches i. At the middle the loop stops, and ok is still 1.',
      cap: [[7.8, 'i = 2 = n / 2: stop']],
    },
    {
      kind: 'watch',
      d: 8,
      head: '{Case} matters',
      code: ['char s[8] = "Nitin";', 'printf("%d", s[0] == s[4]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: ['N', 'i', 't', 'i', 'n', '\\0', '', ''] }] },
        { at: 1.2, ln: 2, arr: [{ name: 's', v: ['N', 'i', 't', 'i', 'n', '\\0', '', ''], bad: [0, 4] }], check: ["'N' == 'n'", false] },
        { at: 3.8, out: '0' },
      ],
      say: 'Careful, capital N is not small n, so Nitin fails. Make it lowercase first.',
      cap: [[5, 'Use tolower on both']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'The {top 3}',
      lines: [
        ['palindrome', '`s[i]` vs `s[n-1-i]`'],
        ['reverse', 'swap the ends, move in'],
        ['toggle case', 'small −32, capital +32'],
      ],
      say: 'Reverse swaps the ends, and toggle case adds or takes away 32.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int i = 0, j = strlen(s);', 'while (i < j) {', '    t = s[i]; s[i] = s[j];', '    s[j] = t; i++; j--;', '}'],
      bad: 1,
      options: ['int i = 0, j = strlen(s) - 1;', 'int i = 1, j = strlen(s);'],
      answer: 0,
      why: "j starts on the '\\0'. Swapping it to the front makes the string empty.",
      say: 'Bug hunt! The reversed string prints nothing at all. Fix it.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char s[30];
    printf("Type a word: ");
    scanf("%s", s);
    int n = strlen(s), ok = 1;
    for (int i = 0; i < n / 2; i++) {
        if (tolower(s[i]) != tolower(s[n - 1 - i])) ok = 0;
    }
    if (ok) printf("%s is a palindrome\\n", s);
    else printf("%s is not a palindrome\\n", s);
    return 0;
}`,
    input: 'Malayalam\n',
  },
  more: [
    {
      code: ["if (s[i] >= 'a' || s[i] <= 'z')", '    s[i] = s[i] - 32;'],
      bad: 1,
      options: ["if (s[i] >= 'a' && s[i] <= 'z')", "if (s[i] >= 'A' || s[i] <= 'Z')"],
      answer: 0,
      why: 'A range needs &&. With || every character changes, even spaces and digits.',
    },
    {
      code: ['int n = strlen(s), ok = 1;', 'for (i = 0; i < n / 2; i++)', '    if (s[i] != s[n - i]) ok = 0;'],
      bad: 3,
      options: ['    if (s[i] != s[n - 1 - i]) ok = 0;', '    if (s[i] == s[n - i]) ok = 0;'],
      answer: 0,
      why: "The last letter is at n - 1. s[n] is the '\\0'.",
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '#include <string.h>',
      '',
      'int main() {',
      '    char s[12] = "malayalam";',
      '    int n = strlen(s), ok = 1;',
      '    for (int i = 0; i < n / 2; i++) {',
      '        if (s[i] != s[n - 1 - i]) ok = 0;',
      '    }',
      '    printf("ok = %d\\n", ok);',
      '    return 0;',
      '}',
    ],
    loopLine: 6,
    watch: ['i', 'ok'],
    task: 'Fill i, ok and T/F at every check.',
  },
};
export default short;
