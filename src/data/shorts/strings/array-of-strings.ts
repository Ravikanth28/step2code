import type { Short } from '../types';

const R0 = ['A', 'd', 'y', 'a', 'r', '\\0', '', ''];
const R1 = ['G', 'u', 'i', 'n', 'd', 'y', '\\0', ''];
const R2 = ['P', 'o', 'r', 'u', 'r', '\\0', '', ''];
const rows = (hlRow = -1, hl: number[] = [], ok: number[] = []) =>
  [R0, R1, R2].map((v, r) => ({
    name: `stops[${r}]`,
    v,
    noIdx: true,
    ...(r === hlRow ? { hl } : {}),
    ...(ok.includes(r) ? { ok: v.map((_, i) => i).filter((i) => v[i] !== '') } : {}),
  }));

const short: Short = {
  slug: 'array-of-strings',
  title: 'Array of strings',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does `stops[1]` print?',
      code: ['char stops[3][8] =', '  {"Adyar", "Guindy", "Porur"};', 'printf("%s", stops[1]);'],
      options: ['Adyar', 'Guindy', 'G'],
      answer: 1,
      say: 'Three bus stops in one array. What does stops of 1 print?',
      cap: [[4.6, 'One index = a whole name']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A route board of {names}',
      pic: 'bus',
      cards: [
        ['The route board', 'char stops[3][8]'],
        ['One stop name', 'stops[i]'],
        ['One letter of it', 'stops[i][j]'],
      ],
      say: 'A route board shows one stop per row, just like a 2D char array.',
    },
    {
      kind: 'memory',
      d: 10,
      head: '`char stops[3][8]`',
      rows: [
        { label: 'stops[0]', cells: 8, note: 'Adyar', vals: R0 },
        { label: 'stops[1]', cells: 8, note: 'Guindy', vals: R1 },
        { label: 'stops[2]', cells: 8, note: 'Porur', vals: R2 },
      ],
      foot: '3 rows × 8 boxes = 24 bytes',
      say: 'Three rows of 8 boxes. Each row holds one name with its own backslash zero.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'One index, {one name}',
      code: [
        'char stops[3][8] =',
        '  {"Adyar", "Guindy", "Porur"};',
        'for (int i = 0; i < 3; i++)',
        '    printf("%s ", stops[i]);',
        'printf("%c", stops[1][0]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: rows() },
        { at: 1, ln: 3 },
        { at: 2, ln: 4, arr: rows(0, [0, 1, 2, 3, 4]), out: 'Adyar' },
        { at: 2.7, arr: rows(1, [0, 1, 2, 3, 4, 5], [0]), out: 'Adyar Guindy' },
        { at: 3.4, arr: rows(2, [0, 1, 2, 3, 4], [0, 1]), out: 'Adyar Guindy Porur' },
        { at: 4.8, ln: 5, arr: rows() },
        { at: 7, arr: rows(1, [0]) },
        { at: 8.6, out: 'Adyar Guindy Porur G' },
      ],
      say: 'One index gives a whole row, so percent s prints each stop. Two indexes give one letter: stops of 1, 0 is G.',
      cap: [[9.2, 'stops[1][0] is G']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Find a name with {strcmp}',
      code: [
        'char stops[3][8] =',
        '  {"Adyar", "Guindy", "Porur"};',
        'for (int i = 0; i < 3; i++)',
        '  if (strcmp(stops[i], "Porur") == 0)',
        '    printf("Stop %d", i + 1);',
      ],
      steps: [
        { at: 0.3, ln: 3, arr: rows(0, [0, 1, 2, 3, 4]) },
        { at: 0.8, ln: 4, check: ['strcmp(stops[0], "Porur") == 0', false] },
        { at: 1.6, arr: rows(1, [0, 1, 2, 3, 4, 5]), check: ['strcmp(stops[1], "Porur") == 0', false] },
        { at: 2.6, arr: rows(2, [0, 1, 2, 3, 4]), check: ['strcmp(stops[2], "Porur") == 0', true] },
        { at: 4.4, ln: 5, arr: rows(-1, [], [2]) },
        { at: 5.4, out: 'Stop 3' },
      ],
      say: 'Compare each row with strcmp. Porur matches row 2, so it is stop 3.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`char s[3][8]`', '3 names, up to 7 letters'],
        ['`s[i]`', 'one whole name'],
        ['`s[i][j]`', 'one letter'],
        ['`strcpy` `strcmp`', 'copy and compare rows'],
      ],
      say: 'One index gives a whole name, and two indexes give one letter.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['char t[8];', 't = stops[0];', 'printf("%s", t);'],
      bad: 2,
      options: ['strcpy(t, stops[0]);', 't == stops[0];'],
      answer: 0,
      why: 'A row is an array, and arrays cannot be assigned with =. Copy it with strcpy.',
      say: 'Bug hunt! This copy does not even compile. Find the fix.',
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

int main() {
    char stops[4][15];
    printf("Type 4 bus stops: ");
    for (int i = 0; i < 4; i++) {
        scanf("%s", stops[i]);
    }
    for (int i = 0; i < 4; i++) {
        printf("Stop %d: %s (%d letters)\\n", i + 1, stops[i], strlen(stops[i]));
    }
    return 0;
}`,
    input: 'Adyar Guindy Porur Tambaram\n',
  },
  more: [
    {
      code: ['char names[5][20];', 'for (i = 0; i < 5; i++)', '    scanf("%s", &names[i][20]);'],
      bad: 3,
      options: ['    scanf("%s", names[i]);', '    scanf("%s", names[20][i]);'],
      answer: 0,
      why: 'names[i] is already the address of row i. names[i][20] is past the end of the row.',
    },
    {
      code: ['char s[3][5] =', '  {"Adyar", "Guindy", "Velachery"};'],
      bad: 1,
      options: ['char s[3][10] =', 'char s[10][3] ='],
      answer: 0,
      why: 'Each row needs the longest name plus 1. "Velachery" needs 10 boxes.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '#include <string.h>',
      '',
      'int main() {',
      '    char stops[4][10] = {"Adyar", "Guindy", "Porur", "Tambaram"};',
      '    int pos = -1;',
      '    for (int i = 0; i < 4; i++) {',
      '        if (strcmp(stops[i], "Porur") == 0) pos = i;',
      '    }',
      '    printf("Porur is stop %d\\n", pos + 1);',
      '    return 0;',
      '}',
    ],
    loopLine: 6,
    watch: ['i', 'pos'],
    task: 'Fill i, pos and T/F at every check.',
  },
};
export default short;
