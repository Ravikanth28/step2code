import type { Short } from '../types';

const short: Short = {
  slug: 'switch-case',
  title: 'switch case',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'You press {1}. What does the menu print?',
      code: ['int key = 1;', 'switch (key) {', '  case 1: printf("Balance ");', '  case 2: printf("Recharge ");', '    break;', '}'],
      options: ['Balance', 'Balance Recharge'],
      answer: 1,
      say: 'Customer care menu. You press 1. What does it print?',
      cap: [[4.6, 'Both?! Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'switch {jumps} to a case',
      pic: 'phone',
      cards: [
        ['The key you press', 'switch (key)'],
        ['Press 1, press 2', 'case 1:  case 2:'],
        ['Done, hang up', 'break;'],
        ['Wrong key', 'default:'],
      ],
      say: 'switch is like a phone menu: it jumps straight to the case you press.',
    },
    {
      kind: 'watch',
      d: 12,
      head: '{break} leaves the switch',
      code: [
        'int key = 2;',
        'switch (key) {',
        '  case 1: printf("Balance");',
        '    break;',
        '  case 2: printf("Recharge");',
        '    break;',
        '  default: printf("Try again");',
        '}',
      ],
      steps: [
        { at: 0.4, ln: 1, vars: [{ n: 'key', t: 'int', v: '2' }] },
        { at: 2, ln: 2 },
        { at: 3.6, ln: 5 },
        { at: 5, out: 'Recharge' },
        { at: 7, ln: 6 },
        { at: 8.6, ln: 8 },
      ],
      say: 'key is 2, so switch jumps straight to case 2 and prints Recharge. Then break leaves the switch. Nothing else runs.',
      cap: [[9.6, 'case 1 never ran']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'No break? It {falls through}',
      code: [
        'int key = 1;',
        'switch (key) {',
        '  case 1: printf("Balance ");',
        '  case 2: printf("Recharge ");',
        '    break;',
        '  default: printf("Try again");',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'key', t: 'int', v: '1' }] },
        { at: 1.4, ln: 3 },
        { at: 3, out: 'Balance ' },
        { at: 4.6, mark: { ln: 3, s: 'bad' } },
        { at: 6.4, ln: 4 },
        { at: 8.6, out: 'Balance Recharge ' },
        { at: 10, ln: 5 },
      ],
      say: 'key is 1, so case 1 prints Balance. There is no break, so it falls into case 2 and prints Recharge too!',
      cap: [[9.2, 'Fall-through!']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'No match? {default} runs',
      code: [
        'int key = 7;',
        'switch (key) {',
        '  case 1: printf("Balance");',
        '    break;',
        '  case 2: printf("Recharge");',
        '    break;',
        '  default: printf("Try again");',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'key', t: 'int', v: '7' }] },
        { at: 1.4, ln: 2 },
        { at: 3.4, ln: 7 },
        { at: 4.4, out: 'Try again' },
      ],
      say: 'Press 7, and no case matches. So default runs, like the final else.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`switch (x)`', 'x is an int or char'],
        ['`case 2:`', 'a fixed value, a colon'],
        ['`break;`', 'leave the switch'],
        ['`default:`', 'no case matched'],
      ],
      say: 'Each case needs a fixed value and a break, or it falls through.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ["char s = 'W';", 'switch (s) {', "  case 'W': printf(\"Window\");", "  case 'A': printf(\"Aisle\");", '    break;', '}'],
      bad: 3,
      options: ["  case 'W': printf(\"Window\"); break;", '  case "W": printf("Window");'],
      answer: 0,
      why: "Without break, case 'W' falls through into case 'A', so Aisle prints too.",
      say: 'Bug hunt! A window seat also prints Aisle. Find the line and tap the fix.',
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
    int key = 2;
    printf("1. Balance  2. Recharge\\n");
    switch (key) {
        case 1:
            printf("Your balance is Rs 120\\n");
            break;
        case 2:
            printf("Recharge done\\n");
            break;
        default:
            printf("Wrong key, try again\\n");
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['int level = 3;', 'switch (level) {', '  case 3; printf("Library");', '    break;', '}'],
      bad: 3,
      options: ['  case 3: printf("Library");', '  case = 3: printf("Library");'],
      answer: 0,
      why: 'A case label ends with a colon, not a semicolon.',
    },
    {
      code: ['int day = 1;', 'switch (day) {', '  case "1": printf("Monday");', '    break;', '}'],
      bad: 3,
      options: ['  case 1: printf("Monday");', '  case day: printf("Monday");'],
      answer: 0,
      why: 'A case label must be a fixed int or char, like 1. "1" is a string, and a variable like day is not allowed.',
    },
  ],
};
export default short;
