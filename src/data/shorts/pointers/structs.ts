import type { Short } from '../types';

const short: Short = {
  slug: 'structs',
  title: 'Structs',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'p points to k. What {prints}?',
      code: ['struct player k = {45, 30};', 'struct player *p = &k;', 'p->runs = 50;', 'printf("%d", k.runs);'],
      options: ['45', '50', '30'],
      answer: 1,
      say: 'p points to player k. Change runs through p. What prints?',
      cap: [[4.6, 'p->runs is k.runs']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'One {scorecard} row',
      pic: 'clipboard-list',
      cards: [
        ["Batter's scorecard row", 'struct player'],
        ['Runs', 'int runs'],
        ['Balls faced', 'int balls'],
        ['Read one column', 'k.runs'],
      ],
      say: "One scorecard row keeps a batter's runs and balls together. That is a struct.",
      cap: [[6.5, 'Many fields, one name']],
    },
    {
      kind: 'memory',
      d: 10,
      head: 'Fields sit {side by side}',
      rows: [
        { label: '0x100', cells: 4, note: 'k.runs = 45' },
        { label: '0x104', cells: 4, note: 'k.balls = 30' },
      ],
      foot: 'struct player k: one 8-byte block',
      say: 'struct player is just a design. The variable k gets one block, runs and balls side by side.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Reach a field with a {dot}',
      code: ['struct player {', '  int runs;', '  int balls;', '};', 'struct player k = {45, 30};', 'k.runs = k.runs + 4;', 'printf("%d off %d", k.runs, k.balls);'],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 1.3, ln: 2 },
        { at: 1.9, ln: 3 },
        { at: 2.9, ln: 5 },
        {
          at: 3.4,
          vars: [
            { n: 'k.runs', t: 'int', v: '45' },
            { n: 'k.balls', t: 'int', v: '30' },
          ],
        },
        {
          at: 6,
          ln: 6,
          vars: [
            { n: 'k.runs', t: 'int', v: '45', s: 'hot' },
            { n: 'k.balls', t: 'int', v: '30' },
          ],
        },
        {
          at: 9.4,
          vars: [
            { n: 'k.runs', t: 'int', v: '49', s: 'hot' },
            { n: 'k.balls', t: 'int', v: '30' },
          ],
        },
        { at: 11.2, ln: 7 },
        { at: 11.8, out: '49 off 30' },
      ],
      say: 'The design has two fields. k is made with 45 and 30. k dot runs picks one field, a four makes it 49.',
      cap: [[7, 'k.runs = one field of k']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Through a pointer: {arrow}',
      code: ['struct player k = {45, 30};', 'struct player *p = &k;', 'p->runs = 50;', 'printf("%d", k.runs);'],
      steps: [
        {
          at: 0.3,
          ln: 1,
          vars: [
            { n: 'k.runs', t: 'int', v: '45' },
            { n: 'k.balls', t: 'int', v: '30' },
          ],
        },
        {
          at: 1.2,
          ln: 2,
          vars: [
            { n: 'k.runs', t: 'int', v: '45' },
            { n: 'k.balls', t: 'int', v: '30' },
            { n: 'p', t: 'struct player *', v: '0x100', s: 'hot' },
          ],
        },
        { at: 2.4, ln: 3 },
        {
          at: 4.2,
          vars: [
            { n: 'k.runs', t: 'int', v: '50', s: 'hot' },
            { n: 'k.balls', t: 'int', v: '30' },
            { n: 'p', t: 'struct player *', v: '0x100' },
          ],
        },
        { at: 5.6, ln: 4 },
        { at: 6.2, out: '50' },
      ],
      say: "With a pointer, use arrow: p arrow runs is k's own runs, now 50.",
      cap: [[6.6, 'p->runs means (*p).runs']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Dot or {arrow}?',
      lines: [
        ['`k.runs`', 'k is a struct variable'],
        ['`p->runs`', 'p is a pointer to it'],
        ['`(*p).runs`', 'same as `p->runs`'],
      ],
      say: 'Dot for a struct variable. Arrow for a pointer to one.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['struct player k = {45, 30};', 'struct player *p = &k;', 'p.runs = 50;'],
      bad: 3,
      options: ['p->runs = 50;', '*p->runs = 50;'],
      answer: 0,
      why: 'p is a pointer, so it needs the arrow. The dot is for a struct variable like k.',
      say: 'Bug hunt! This line does not compile. Tap the right fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

struct player {
    int runs;
    int balls;
};

void hitFour(struct player *p) {
    p->runs = p->runs + 4;
    p->balls = p->balls + 1;
}

int main() {
    struct player k = {45, 30};
    printf("%d off %d\\n", k.runs, k.balls);
    hitFour(&k);
    printf("%d off %d\\n", k.runs, k.balls);

    struct player team[2] = {{12, 10}, {60, 41}};
    for (int i = 0; i < 2; i++) {
        printf("batter %d: %d off %d\\n", i + 1, team[i].runs, team[i].balls);
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['struct player {', '  int runs;', '  int balls;', '}', 'struct player k;'],
      bad: 4,
      options: ['};', '});'],
      answer: 0,
      why: 'A struct design must end with a semicolon after the closing brace.',
    },
    {
      code: ['struct player { char name[10]; };', 'struct player k;', 'k.name = "Ravi";'],
      bad: 3,
      options: ['strcpy(k.name, "Ravi");', "k.name = 'Ravi';"],
      answer: 0,
      why: 'name is a char array, and arrays cannot be assigned with =. Copy the text in with strcpy.',
    },
  ],
};
export default short;
