import type { Short } from '../types';

const short: Short = {
  slug: 'structure-of-c',
  title: 'Your first C program',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Where does a C program {start} running?',
      options: ['The first line', 'At main', 'At #include'],
      answer: 1,
      say: 'A C file has many lines. Where does it start running?',
      cap: [[4.6, 'Always at main']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Like a {school day}',
      pic: 'school',
      cards: [
        ['Pack your books', '#include'],
        ['First bell: day starts', 'main()'],
        ['Inside the school gate', '{ ... }'],
        ['Home time, all fine', 'return 0;'],
      ],
      say: 'A school day: pack your books, start at the bell, stay inside the gate, then home.',
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Line by {line}',
      code: ['#include <stdio.h>', '', 'int main() {', '    printf("Hello, India!\\n");', '    return 0;', '}'],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 3.7, ln: 3 },
        { at: 6, ln: 4 },
        { at: 7.4, out: 'Hello, India!' },
        { at: 11, ln: 5 },
        { at: 13.6, ln: 6 },
      ],
      say: 'Include stdio dot h brings in printf. Running starts at main. printf shows the text, and a semicolon ends each statement. Return 0 means all went well.',
      cap: [
        [9, '; ends every statement'],
        [12.2, '0 means success'],
      ],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'New line? Use `\\n`',
      code: ['printf("Hi");', 'printf("Bye\\n");', 'printf("Done");'],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 0.8, out: 'Hi' },
        { at: 1.6, ln: 2 },
        { at: 2.2, out: 'HiBye\n' },
        { at: 4.6, ln: 3 },
        { at: 5.2, out: 'HiBye\nDone' },
      ],
      say: 'Without backslash n, Bye sticks to Hi. With it, Done goes to a new line.',
      cap: [[6.2, '\\n = new line']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'C is {case-sensitive}',
      code: ['int marks = 90;', 'int Marks = 35;', 'printf("%d", marks);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'marks', t: 'int', v: '90' }] },
        { at: 1.6, ln: 2, vars: [{ n: 'marks', t: 'int', v: '90' }, { n: 'Marks', t: 'int', v: '35' }] },
        { at: 4, ln: 3, vars: [{ n: 'marks', t: 'int', v: '90', s: 'hot' }, { n: 'Marks', t: 'int', v: '35' }] },
        { at: 4.8, out: '90' },
      ],
      say: 'Small m and capital M make two different boxes. This prints 90.',
    },
    {
      kind: 'rule',
      d: 8,
      head: 'Remember {this}',
      lines: [
        ['`;`', 'ends every statement'],
        ['`main`', 'where running starts'],
        ['`{ }`', 'always in pairs'],
        ['`"text"`', 'double quotes'],
      ],
      say: 'Semicolon ends a statement, start is main, braces pair up, text sits in double quotes.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['#include <stdio.h>', 'int main() {', '    printf("Hello")', '    return 0;', '}'],
      bad: 3,
      options: ['    printf("Hello");', '    printf(Hello);'],
      answer: 0,
      why: 'Every statement ends with a semicolon, like a full stop at the end of a sentence.',
      say: 'Bug hunt! This first program will not compile. Find the line and tap the fix.',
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
    // my first program
    printf("Hello, India!\\n");
    printf("I am learning C.\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['#include <stdio.h>', 'int main() {', '    Printf("Hi");', '    return 0;', '}'],
      bad: 3,
      options: ['    printf("Hi");', '    PRINTF("Hi");'],
      answer: 0,
      why: 'C is case-sensitive. The function is printf, all in lowercase.',
    },
    {
      code: ['#include <stdio.h>', 'int main() {', '    printf("Hi);', '    return 0;', '}'],
      bad: 3,
      options: ['    printf("Hi");', "    printf('Hi');"],
      answer: 0,
      why: 'Text starts and ends with a double quote. Without the closing quote, C cannot tell where the text ends.',
    },
  ],
};
export default short;
