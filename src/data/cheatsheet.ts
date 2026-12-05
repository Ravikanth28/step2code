// C syntax cheat sheet: one page with the rules students look up most.
// Each card is short: what it is, the syntax, one example. `run: true` examples are whole programs that open in the
// C playground ("Try it"); scratchpad tests run every one of them, so they must work in the playground engines.

export interface SheetRow {
  /** left column: the code or symbol */
  code: string;
  /** right column: what it means */
  means: string;
}

/** One labelled piece of a syntax diagram. No label = punctuation such as ( ) ; { } */
export interface SyntaxPart {
  c: string;
  l?: string;
}
/** A syntax diagram: the shape of a statement, piece by piece, then one plain sentence. */
export interface SyntaxRow {
  name?: string;
  parts: SyntaxPart[];
  read?: string;
}

export interface SheetCard {
  title: string;
  /** labelled syntax diagrams shown at the top of the card */
  syntax?: SyntaxRow[];
  /** one easy sentence */
  say?: string;
  /** code lines shown with colours */
  code?: string[];
  /** a whole program that can be opened in the playground */
  run?: boolean;
  /** what the program prints, shown under the code */
  output?: string;
  rows?: SheetRow[];
  /** a small tip under the card */
  tip?: string;
  /** common slip: the wrong code and the right code */
  wrong?: string;
  right?: string;
}

export interface SheetSection {
  id: string;
  title: string;
  /** colour of the section icon */
  tone: 'blue' | 'green' | 'amber' | 'purple' | 'red' | 'teal';
  /** links to the lesson that teaches it (lesson slug) */
  lesson?: string;
  cards: SheetCard[];
}

export const SHEET: SheetSection[] = [
  {
    id: 'basics',
    title: 'Program skeleton',
    tone: 'blue',
    lesson: 'structure-of-c',
    cards: [
      {
        title: 'Every C program looks like this',
        say: 'The computer starts running at main(). Each statement ends with a semicolon ;',
        code: ['#include <stdio.h>      // lets us use printf and scanf', '', 'int main() {', '    printf("Hello, C!\\n");', '    return 0;           // 0 means "finished OK"', '}'],
        run: true,
        output: 'Hello, C!',
      },
      {
        title: 'Comments',
        say: 'Notes for people. The compiler skips them.',
        rows: [
          { code: '// one line', means: 'comment till the end of the line' },
          { code: '/* many\n   lines */', means: 'comment over several lines' },
        ],
      },
      {
        title: 'Rules for names',
        rows: [
          { code: 'marks, total_2, sumOfAll', means: 'OK: letters, digits, _ (not starting with a digit)' },
          { code: '2nd, my-mark, int', means: 'Not OK: starts with digit, has -, is a keyword' },
          { code: 'Marks ≠ marks', means: 'C sees capital and small letters as different' },
        ],
      },
    ],
  },
  {
    id: 'types',
    title: 'Data types and format specifiers',
    tone: 'green',
    lesson: 'data-types',
    cards: [
      {
        title: 'Types and their printf / scanf code',
        say: 'Pick the type for the value, then use its % code in printf and scanf.',
        rows: [
          { code: 'int      %d', means: 'whole numbers: 25, -7  (4 bytes)' },
          { code: 'float    %f', means: 'decimals: 3.14  (4 bytes, about 6 digits)' },
          { code: 'double   %lf', means: 'bigger decimals: 3.14159265  (8 bytes)' },
          { code: 'char     %c', means: "one letter: 'A'  (1 byte)" },
          { code: 'char s[] %s', means: 'a word / string: "Ravi"' },
          { code: 'long     %ld', means: 'big whole numbers' },
          { code: 'unsigned %u', means: 'whole numbers that are never negative' },
          { code: 'pointer  %p', means: 'an address in memory' },
        ],
      },
      {
        title: 'Variables and constants',
        syntax: [{parts: [{c: "int", l: "data type"}, {c: "age", l: "variable name"}, {c: "="}, {c: "18", l: "first value"}, {c: ";"}], read: "Make a box called age that holds whole numbers, and put 18 in it."}],
        code: ['int age = 18;', 'float price = 49.5;', "char grade = 'A';", 'const int DAYS = 7;   // cannot be changed later', '#define PI 3.14      // a name for a value (no ; and no =)'],
        tip: "Single quotes for one char 'A', double quotes for strings \"A\".",
      },
      {
        title: 'Neat number printing',
        rows: [
          { code: '%.2f', means: '2 digits after the point: 3.14' },
          { code: '%5d', means: 'take 5 spaces, number on the right' },
          { code: '%-5d', means: 'take 5 spaces, number on the left' },
          { code: '%05d', means: 'fill with zeros: 00042' },
        ],
      },
    ],
  },
  {
    id: 'io',
    title: 'Input and output',
    tone: 'teal',
    lesson: 'printf',
    cards: [
      {
        title: 'printf and scanf',
        syntax: [{name: "printf", parts: [{c: "printf", l: "print"}, {c: "("}, {c: "\"Sum = %d\\n\"", l: "text with a %d seat"}, {c: ","}, {c: "sum", l: "value for the seat"}, {c: ")"}, {c: ";"}], read: "Print the text; put the value of sum where %d is."}, {name: "scanf", parts: [{c: "scanf", l: "read input"}, {c: "("}, {c: "\"%d\"", l: "what type to read"}, {c: ","}, {c: "&n", l: "address of n (&)"}, {c: ")"}, {c: ";"}], read: "Read a whole number from the keyboard and store it in n."}],
        say: 'scanf needs & before the variable name (except for strings).',
        code: ['#include <stdio.h>', '', 'int main() {', '    int a, b;', '    printf("Enter two numbers: ");', '    scanf("%d %d", &a, &b);', '    printf("Sum = %d\\n", a + b);', '    return 0;', '}'],
        run: true,
        output: 'Enter two numbers: 5 7\nSum = 12',
      },
      {
        title: 'Escape sequences',
        rows: [
          { code: '\\n', means: 'new line' },
          { code: '\\t', means: 'tab space' },
          { code: '\\\\', means: 'print a \\' },
          { code: '\\"', means: 'print a " inside a string' },
          { code: '%%', means: 'print a % in printf' },
        ],
      },
    ],
  },
  {
    id: 'operators',
    title: 'Operators',
    tone: 'purple',
    lesson: 'arithmetic-operators',
    cards: [
      {
        title: 'Maths',
        rows: [
          { code: '+  -  *  /', means: 'add, subtract, multiply, divide' },
          { code: '7 / 2  →  3', means: 'int / int drops the decimal part' },
          { code: '7.0 / 2  →  3.5', means: 'one decimal number gives a decimal answer' },
          { code: '7 % 2  →  1', means: 'remainder (only for whole numbers)' },
        ],
      },
      {
        title: 'Compare and combine (answer is 1 = true, 0 = false)',
        rows: [
          { code: '==   !=', means: 'equal, not equal' },
          { code: '<  >  <=  >=', means: 'less, greater, less-or-equal, greater-or-equal' },
          { code: '&&', means: 'AND: both must be true' },
          { code: '||', means: 'OR: at least one true' },
          { code: '!', means: 'NOT: flips true and false' },
        ],
      },
      {
        title: 'Shortcuts',
        rows: [
          { code: 'x++   ++x', means: 'add 1 to x (x++ uses the old value first)' },
          { code: 'x--   --x', means: 'take 1 from x' },
          { code: 'x += 5', means: 'same as x = x + 5  (also -=, *=, /=, %=)' },
          { code: 'big = (a > b) ? a : b;', means: 'ternary: if a > b then a, else b' },
        ],
      },
      {
        title: 'Which goes first? (high to low)',
        rows: [
          { code: '()', means: 'brackets first' },
          { code: '!  ++  --', means: 'one-value operators' },
          { code: '*  /  %', means: 'then multiply and divide' },
          { code: '+  -', means: 'then add and subtract' },
          { code: '<  >  <=  >=  then  ==  !=', means: 'then compare' },
          { code: '&&  then  ||', means: 'then AND, then OR' },
          { code: '=  +=  -=', means: 'assignment comes last' },
        ],
        tip: 'Not sure? Add brackets. (a + b) * c is always clear.',
      },
    ],
  },
  {
    id: 'decisions',
    title: 'Decisions: if and switch',
    tone: 'amber',
    lesson: 'if-else',
    cards: [
      {
        title: 'if / else if / else',
        syntax: [{parts: [{c: "if", l: "keyword"}, {c: "("}, {c: "condition", l: "true or false?"}, {c: ")"}, {c: "{"}, {c: "code", l: "runs if true"}, {c: "}"}, {c: "else", l: "otherwise"}, {c: "{"}, {c: "code", l: "runs if false"}, {c: "}"}], read: "If the condition is true do the first block, otherwise do the second."}],
        code: ['#include <stdio.h>', '', 'int main() {', '    int marks = 72;', '    if (marks >= 90) {', '        printf("Grade A\\n");', '    } else if (marks >= 60) {', '        printf("Grade B\\n");', '    } else {', '        printf("Try again\\n");', '    }', '    return 0;', '}'],
        run: true,
        output: 'Grade B',
      },
      {
        title: 'switch',
        syntax: [{parts: [{c: "switch", l: "keyword"}, {c: "("}, {c: "day", l: "value to check"}, {c: ")"}, {c: "{"}, {c: "case 1:", l: "if it is 1"}, {c: "code", l: "do this"}, {c: "break;", l: "stop here"}, {c: "default:", l: "none matched"}, {c: "}"}], read: "Jump to the case that matches day; break stops it running into the next case."}],
        say: 'Good when one variable can be one of many fixed values. Do not forget break;',
        code: ['switch (day) {', '    case 1:', '        printf("Monday");', '        break;', '    case 2:', '        printf("Tuesday");', '        break;', '    default:', '        printf("Other day");', '}'],
      },
    ],
  },
  {
    id: 'loops',
    title: 'Loops',
    tone: 'blue',
    lesson: 'for-loop',
    cards: [
      {
        title: 'for: when you know how many times',
        syntax: [{parts: [{c: "for", l: "keyword"}, {c: "("}, {c: "int i = 1", l: "start (once)"}, {c: ";"}, {c: "i <= 5", l: "check (every round)"}, {c: ";"}, {c: "i++", l: "change (after each round)"}, {c: ")"}, {c: "{"}, {c: "body", l: "repeat this"}, {c: "}"}], read: "Start i at 1; while i <= 5 run the body, then add 1 to i."}],
        code: ['for (int i = 1; i <= 5; i++) {', '    printf("%d ", i);', '}', '// prints: 1 2 3 4 5'],
        rows: [{ code: 'for (start; check; change)', means: 'start once, check before each round, change after each round' }],
      },
      {
        title: 'while: repeat while the condition is true',
        syntax: [{parts: [{c: "while", l: "keyword"}, {c: "("}, {c: "n > 0", l: "check first"}, {c: ")"}, {c: "{"}, {c: "body", l: "repeat this"}, {c: "n--;", l: "change it!"}, {c: "}"}], read: "Check, run, check, run… stop when the check is false."}],
        code: ['int n = 3;', 'while (n > 0) {', '    printf("%d ", n);', '    n--;          // without this it never stops!', '}', '// prints: 3 2 1'],
      },
      {
        title: 'do-while: runs at least once',
        syntax: [{parts: [{c: "do", l: "keyword"}, {c: "{"}, {c: "body", l: "run first"}, {c: "}"}, {c: "while", l: "keyword"}, {c: "("}, {c: "x < 5", l: "then check"}, {c: ")"}, {c: "; ", l: "needed here"}], read: "Run the body once, then keep repeating while the check is true."}],
        code: ['int x = 10;', 'do {', '    printf("%d", x);', '} while (x < 5);   // note the ; at the end', '// prints: 10'],
      },
      {
        title: 'break and continue',
        rows: [
          { code: 'break;', means: 'leave the loop now' },
          { code: 'continue;', means: 'skip the rest of this round, go to the next one' },
        ],
      },
      {
        title: 'Loop inside a loop',
        code: ['#include <stdio.h>', '', 'int main() {', '    for (int i = 1; i <= 3; i++) {', '        for (int j = 1; j <= i; j++) {', '            printf("* ");', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
        run: true,
        output: '*\n* *\n* * *',
      },
    ],
  },
  {
    id: 'functions',
    title: 'Functions',
    tone: 'green',
    lesson: 'defining-calling-functions',
    cards: [
      {
        title: 'Write once, use many times',
        syntax: [{name: "Define", parts: [{c: "int", l: "gives back"}, {c: "add", l: "name"}, {c: "("}, {c: "int a, int b", l: "inputs (parameters)"}, {c: ")"}, {c: "{"}, {c: "return a + b;", l: "send the answer back"}, {c: "}"}]}, {name: "Call", parts: [{c: "s", l: "gets the answer"}, {c: "="}, {c: "add", l: "name"}, {c: "("}, {c: "4, 6", l: "values (arguments)"}, {c: ")"}, {c: ";"}], read: "4 goes into a, 6 goes into b, and the returned 10 goes into s."}],
        code: ['#include <stdio.h>', '', 'int add(int a, int b) {     // return type, name, inputs', '    return a + b;', '}', '', 'int main() {', '    int s = add(4, 6);       // call it', '    printf("%d\\n", s);', '    return 0;', '}'],
        run: true,
        output: '10',
      },
      {
        title: 'Parts of a function',
        rows: [
          { code: 'int add(int a, int b);', means: 'declaration (prototype): put it above main if the function is written below main' },
          { code: 'void show() { ... }', means: 'void = gives nothing back' },
          { code: 'return x;', means: 'send a value back and leave the function' },
          { code: 'add(4, 6)', means: 'call: 4 and 6 are copied into a and b' },
        ],
        tip: 'Values are copied in. To change the caller\'s variable, pass its address (see Pointers).',
      },
    ],
  },
  {
    id: 'arrays',
    title: 'Arrays',
    tone: 'amber',
    lesson: 'declaring-arrays',
    cards: [
      {
        title: 'Many values of one type, in a row',
        syntax: [{name: "Make", parts: [{c: "int", l: "type of each box"}, {c: "marks", l: "array name"}, {c: "["}, {c: "5", l: "how many boxes"}, {c: "]"}, {c: "="}, {c: "{70, 85, …}", l: "starting values"}, {c: ";"}]}, {name: "Use", parts: [{c: "marks", l: "array name"}, {c: "["}, {c: "i", l: "box number, from 0"}, {c: "]"}], read: "marks[0] is the first box and marks[4] is the last one."}],
        code: ['#include <stdio.h>', '', 'int main() {', '    int marks[5] = {70, 85, 90, 60, 75};', '    int sum = 0;', '    for (int i = 0; i < 5; i++) {', '        sum += marks[i];', '    }', '    printf("Total = %d\\n", sum);', '    return 0;', '}'],
        run: true,
        output: 'Total = 380',
      },
      {
        title: 'Remember',
        rows: [
          { code: 'int a[5];', means: 'boxes a[0] to a[4] (5 boxes)' },
          { code: 'a[5]', means: 'out of range: a bug, C will not warn you' },
          { code: 'int a[] = {1, 2, 3};', means: 'size is counted for you: 3' },
          { code: 'int m[2][3];', means: '2 rows, 3 columns: m[row][col]' },
        ],
      },
    ],
  },
  {
    id: 'strings',
    title: 'Strings',
    tone: 'purple',
    lesson: 'string-functions',
    cards: [
      {
        title: 'A string is a char array ending with \\0',
        syntax: [{parts: [{c: "char", l: "letters"}, {c: "name", l: "string name"}, {c: "["}, {c: "20", l: "room for 19 letters + \\0"}, {c: "]"}, {c: "="}, {c: "\"Ravi\"", l: "the text"}, {c: ";"}], read: "A row of 20 char boxes; C adds \\0 after the last letter."}],
        code: ['char name[20] = "Ravi";   // R a v i \\0', 'printf("%s", name);', 'scanf("%s", name);        // no & for strings; stops at a space', 'fgets(name, 20, stdin);   // reads a full line with spaces'],
      },
      {
        title: '#include <string.h>',
        rows: [
          { code: 'strlen(s)', means: 'length (not counting \\0)' },
          { code: 'strcpy(d, s)', means: 'copy s into d  (d = s does NOT work)' },
          { code: 'strcat(d, s)', means: 'add s at the end of d' },
          { code: 'strcmp(a, b)', means: '0 if same, <0 if a comes first, >0 if b comes first' },
        ],
      },
    ],
  },
  {
    id: 'pointers',
    title: 'Pointers',
    tone: 'red',
    lesson: 'pointers-basics',
    cards: [
      {
        title: '& gives the address, * goes to the address',
        syntax: [{name: "Make", parts: [{c: "int", l: "type it points to"}, {c: "*", l: "pointer"}, {c: "p", l: "pointer name"}, {c: "="}, {c: "&x", l: "address of x"}, {c: ";"}]}, {name: "Use", parts: [{c: "*p", l: "the value at that address"}, {c: "="}, {c: "25", l: "new value"}, {c: ";"}], read: "p holds where x lives; *p means \"x itself\"."}],
        code: ['#include <stdio.h>', '', 'int main() {', '    int x = 10;', '    int *p = &x;        // p holds the address of x', '    *p = 25;            // change x through p', '    printf("x = %d\\n", x);', '    return 0;', '}'],
        run: true,
        output: 'x = 25',
      },
      {
        title: 'Pointer words',
        rows: [
          { code: 'int *p;', means: 'p can hold the address of an int' },
          { code: '&x', means: '"address of x"' },
          { code: '*p', means: '"the value at the address in p"' },
          { code: 'p = NULL;', means: 'points nowhere (check before using *p)' },
          { code: 'arr  ==  &arr[0]', means: 'an array name is the address of its first box' },
          { code: '*(arr + i)  ==  arr[i]', means: 'pointer arithmetic moves by whole boxes' },
        ],
      },
      {
        title: 'Swap using pointers',
        code: ['void swap(int *a, int *b) {', '    int t = *a;', '    *a = *b;', '    *b = t;', '}', '// call: swap(&x, &y);'],
      },
    ],
  },
  {
    id: 'structs',
    title: 'Structures',
    tone: 'teal',
    lesson: 'structs',
    cards: [
      {
        title: 'Group different values into one thing',
        syntax: [{name: "Design", parts: [{c: "struct", l: "keyword"}, {c: "student", l: "type name"}, {c: "{"}, {c: "int roll; float marks;", l: "members"}, {c: "}"}, {c: ";", l: "needed here"}]}, {name: "Use", parts: [{c: "s", l: "struct variable"}, {c: ".roll", l: "member with ."}, {c: " or "}, {c: "p", l: "pointer"}, {c: "->roll", l: "member with ->"}], read: "Use . with the variable, -> with a pointer to it."}],
        code: ['#include <stdio.h>', '', 'struct student {', '    int roll;', '    float marks;', '};', '', 'int main() {', '    struct student s = {12, 88.5};', '    struct student *p = &s;', '    printf("%d %.1f\\n", s.roll, p->marks);', '    return 0;', '}'],
        run: true,
        output: '12 88.5',
      },
      {
        title: 'Dot or arrow?',
        rows: [
          { code: 's.roll', means: 'use . with a struct variable' },
          { code: 'p->roll', means: 'use -> with a pointer to a struct (same as (*p).roll)' },
          { code: 'typedef struct { ... } Student;', means: 'a short name: write Student instead of struct ...' },
        ],
        tip: 'The } of a struct needs a ; after it.',
      },
    ],
  },
  {
    id: 'memory',
    title: 'Dynamic memory',
    tone: 'red',
    lesson: 'dynamic-memory',
    cards: [
      {
        title: 'Ask for memory while the program runs',
        syntax: [{parts: [{c: "int *", l: "pointer type"}, {c: "a", l: "name"}, {c: "="}, {c: "malloc", l: "ask for memory"}, {c: "("}, {c: "5 * sizeof(int)", l: "how many bytes"}, {c: ")"}, {c: ";"}], read: "Get room for 5 ints; a points to the first one. free(a) gives it back."}],
        code: ['#include <stdlib.h>', '', 'int *a = malloc(5 * sizeof(int));   // 5 ints', 'if (a == NULL) {', '    printf("No memory");', '    return 1;', '}', 'a[0] = 10;', 'free(a);       // give it back when done', 'a = NULL;'],
        rows: [
          { code: 'malloc(bytes)', means: 'memory with garbage values' },
          { code: 'calloc(n, size)', means: 'n boxes, all set to 0' },
          { code: 'realloc(p, bytes)', means: 'make the block bigger or smaller' },
          { code: 'free(p)', means: 'return it; every malloc needs one free' },
        ],
      },
    ],
  },
  {
    id: 'files',
    title: 'Files',
    tone: 'green',
    cards: [
      {
        title: 'Write to and read from a file',
        syntax: [{parts: [{c: "FILE *", l: "file pointer"}, {c: "f", l: "name"}, {c: "="}, {c: "fopen", l: "open"}, {c: "("}, {c: "\"marks.txt\"", l: "file name"}, {c: ","}, {c: "\"w\"", l: "mode: r / w / a"}, {c: ")"}, {c: ";"}], read: "Open marks.txt for writing; f is NULL if it could not open."}],
        code: ['FILE *f = fopen("marks.txt", "w");   // "r" read, "w" write, "a" add at end', 'if (f == NULL) return 1;', 'fprintf(f, "%d\\n", 95);', 'fclose(f);', '', 'f = fopen("marks.txt", "r");', 'int m;', 'fscanf(f, "%d", &m);', 'fclose(f);'],
        tip: 'Always check fopen did not give NULL, and always fclose.',
      },
    ],
  },
  {
    id: 'libs',
    title: 'Useful headers',
    tone: 'blue',
    cards: [
      {
        title: 'Which #include for what',
        rows: [
          { code: '<stdio.h>', means: 'printf, scanf, fgets, files' },
          { code: '<string.h>', means: 'strlen, strcpy, strcat, strcmp' },
          { code: '<math.h>', means: 'sqrt, pow, abs for decimals (fabs), ceil, floor' },
          { code: '<stdlib.h>', means: 'malloc, free, abs, rand, atoi' },
          { code: '<ctype.h>', means: 'isdigit, isalpha, toupper, tolower' },
        ],
      },
    ],
  },
  {
    id: 'mistakes',
    title: 'Common mistakes',
    tone: 'red',
    cards: [
      { title: '= is not ==', say: '= puts a value in. == compares.', wrong: 'if (x = 5)', right: 'if (x == 5)' },
      { title: 'Missing & in scanf', say: 'scanf needs the address of the variable.', wrong: 'scanf("%d", n);', right: 'scanf("%d", &n);' },
      { title: 'Missing ;', say: 'Every statement ends with a semicolon.', wrong: 'printf("Hi")', right: 'printf("Hi");' },
      { title: '; right after if or for', say: 'The ; ends the if, so the block always runs.', wrong: 'if (x > 0); {', right: 'if (x > 0) {' },
      { title: 'Going past the array', say: 'int a[5] has a[0] to a[4].', wrong: 'for (i = 0; i <= 5; i++)', right: 'for (i = 0; i < 5; i++)' },
      { title: 'Whole-number division', say: 'int / int drops the decimals.', wrong: 'float avg = sum / 3;', right: 'float avg = sum / 3.0;' },
      { title: 'Wrong % code', say: 'Use the code that matches the type.', wrong: 'printf("%d", 3.5);', right: 'printf("%f", 3.5);' },
      { title: 'Loop that never ends', say: 'Change the loop variable inside the loop.', wrong: 'while (i < 5) { printf("%d", i); }', right: 'while (i < 5) { printf("%d", i); i++; }' },
    ],
  },
];
