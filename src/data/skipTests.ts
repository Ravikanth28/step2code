/**
 * Skip tests: 5 quick questions per module. Passing (4 of 5) counts the module as finished for
 * step-by-step unlocking, so a student who already knows a topic does not have to wait.
 */
export interface SkipQ {
  q: string;
  code?: string;
  options: string[];
  answer: number;
}

export const SKIP_TESTS: Record<string, SkipQ[]> = {
  basics: [
    { q: 'What does every C program start running from?', options: ['main()', 'start()', 'The first line of the file', 'printf()'], answer: 0 },
    { q: 'What does this print?', code: 'printf("%d", 7 / 2);', options: ['3', '3.5', '4', '7/2'], answer: 0 },
    { q: 'Which line reads a whole number into x?', options: ['scanf("%d", &x);', 'scanf("%d", x);', 'printf("%d", &x);', 'read(x);'], answer: 0 },
    { q: 'Which type stores 3.75 correctly?', options: ['float', 'int', 'char', 'void'], answer: 0 },
    { q: 'What is wrong here?', code: 'int x = 5\nprintf("%d", x);', options: ['A semicolon is missing after 5', 'x is not declared', '%d is wrong for int', 'Nothing'], answer: 0 },
  ],
  operators: [
    { q: 'What is 17 % 5?', options: ['2', '3', '3.4', '12'], answer: 0 },
    { q: 'What is printed?', code: 'int a = 5;\na += 3;\nprintf("%d", a);', options: ['8', '5', '3', '53'], answer: 0 },
    { q: 'What is 2 + 3 * 4?', options: ['14', '20', '24', '9'], answer: 0 },
    { q: '(5 > 3) && (2 > 4) is…', options: ['0 (false)', '1 (true)', '2', 'an error'], answer: 0 },
    { q: 'What does x++ do when x is 4?', options: ['x becomes 5', 'x becomes 3', 'x stays 4', 'x becomes 8'], answer: 0 },
  ],
  conditions: [
    { q: 'What is printed when marks = 75?', code: 'if (marks >= 90) printf("A");\nelse if (marks >= 70) printf("B");\nelse printf("C");', options: ['B', 'A', 'C', 'AB'], answer: 0 },
    { q: 'Which checks "n is even"?', options: ['n % 2 == 0', 'n / 2 == 0', 'n % 2 == 1', 'n == 2'], answer: 0 },
    { q: 'What is the bug?', code: 'if (x = 5) printf("five");', options: ['= stores 5; to compare use ==', 'if needs a semicolon', 'printf is wrong', 'No bug'], answer: 0 },
    { q: 'In a switch, what does break do?', options: ['Stops falling into the next case', 'Ends the program', 'Skips the default case only', 'Nothing'], answer: 0 },
    { q: 'A year is a leap year if…', options: ['divisible by 4 and not by 100, or divisible by 400', 'divisible by 4 only', 'divisible by 100', 'even'], answer: 0 },
  ],
  loops: [
    { q: 'How many times does this print?', code: 'for (int i = 0; i < 5; i++) printf("*");', options: ['5', '4', '6', 'forever'], answer: 0 },
    { q: 'What is printed?', code: 'int s = 0;\nfor (int i = 1; i <= 3; i++) s += i;\nprintf("%d", s);', options: ['6', '3', '5', '0'], answer: 0 },
    { q: 'Which loop always runs at least once?', options: ['do-while', 'while', 'for', 'none'], answer: 0 },
    { q: 'How many stars?', code: 'for (int i = 0; i < 3; i++)\n  for (int j = 0; j < 4; j++) printf("*");', options: ['12', '7', '3', '4'], answer: 0 },
    { q: 'What does continue do inside a loop?', options: ['Skips to the next round', 'Leaves the loop', 'Restarts the program', 'Nothing'], answer: 0 },
  ],
  arrays: [
    { q: 'int a[5]; what are the valid indexes?', options: ['0 to 4', '1 to 5', '0 to 5', '1 to 4'], answer: 0 },
    { q: 'What is printed?', code: 'int a[] = {4, 9, 2};\nprintf("%d", a[1]);', options: ['9', '4', '2', 'an error'], answer: 0 },
    { q: 'To find the biggest value, max should start as…', options: ['a[0]', '0', '-1', 'n'], answer: 0 },
    { q: 'int m[2][3]; how many ints is that?', options: ['6', '5', '2', '3'], answer: 0 },
    { q: 'What is wrong?', code: 'int a[3] = {1, 2, 3};\nprintf("%d", a[3]);', options: ['a[3] is outside the array', 'a needs 4 values', '%d is wrong', 'Nothing'], answer: 0 },
  ],
  strings: [
    { q: 'How is the end of a string marked in C?', options: ["'\\0'", "'\\n'", "' '", 'Nothing'], answer: 0 },
    { q: 'char s[] = "Hi"; how many chars does s hold?', options: ['3', '2', '1', '4'], answer: 0 },
    { q: 'What does strlen("code") return?', options: ['4', '5', '3', '0'], answer: 0 },
    { q: 'Which compares two strings correctly?', options: ['strcmp(a, b) == 0', 'a == b', 'a = b', 'strlen(a) == strlen(b)'], answer: 0 },
    { q: "What is 'A' + 1 as a char?", options: ["'B'", "'A1'", '66 only, never a char', "'a'"], answer: 0 },
  ],
  functions: [
    { q: 'What does this return?', code: 'int sq(int x) { return x * x; }\n... sq(4)', options: ['16', '8', '4', '44'], answer: 0 },
    { q: 'A function that returns nothing has return type…', options: ['void', 'int', 'none', 'null'], answer: 0 },
    { q: 'After calling change(x) with void change(int a) { a = 9; }, x is…', options: ['unchanged (a copy was changed)', '9', '0', 'an error'], answer: 0 },
    { q: 'Every recursive function needs…', options: ['a base case that stops it', 'a loop', 'a global variable', 'two parameters'], answer: 0 },
    { q: 'fact(3) with fact(n) = n * fact(n-1), fact(1) = 1 is…', options: ['6', '3', '9', '1'], answer: 0 },
  ],
  dsa: [
    { q: 'Binary search needs the array to be…', options: ['sorted', 'short', 'all different', 'of chars'], answer: 0 },
    { q: 'A loop inside a loop over n items is usually…', options: ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'], answer: 0 },
    { q: 'A stack gives back items in which order?', options: ['Last in, first out', 'First in, first out', 'Sorted', 'Random'], answer: 0 },
    { q: 'Which sort splits the array in halves and merges them?', options: ['Merge sort', 'Bubble sort', 'Selection sort', 'Insertion sort'], answer: 0 },
    { q: 'Binary search on 1,000 sorted items takes at most about…', options: ['10 steps', '500 steps', '1,000 steps', '100 steps'], answer: 0 },
  ],
  pointers: [
    { q: 'If int x = 5; int *p = &x; what is *p?', options: ['5', 'the address of x', '0', 'p'], answer: 0 },
    { q: 'What does & give?', options: ['The address of a variable', 'Its value', 'AND of two numbers only', 'A new variable'], answer: 0 },
    { q: 'malloc memory must be given back with…', options: ['free()', 'delete', 'return', 'nothing'], answer: 0 },
    { q: 'The last node of a linked list has next = …', options: ['NULL', '0x1000', 'itself', 'head'], answer: 0 },
    { q: 'p->data is the same as…', options: ['(*p).data', '*p.data', 'p.data', '&p.data'], answer: 0 },
  ],
  'lists-deeper': [
    { q: 'Reversing a list needs which three pointers?', options: ['prev, cur, next', 'head, tail, mid', 'left, right, root', 'only head'], answer: 0 },
    { q: 'Fast moves 2 steps, slow 1. When fast reaches the end, slow is at…', options: ['the middle', 'the head', 'the end', 'NULL'], answer: 0 },
    { q: 'In a circular list the last node points to…', options: ['the first node', 'NULL', 'itself', 'the middle'], answer: 0 },
    { q: 'If slow == fast at some point, the list…', options: ['has a loop', 'is empty', 'is sorted', 'has 2 nodes'], answer: 0 },
    { q: 'Merging two sorted lists of n and m nodes takes…', options: ['O(n + m)', 'O(n × m)', 'O(1)', 'O(log n)'], answer: 0 },
  ],
  'stacks-hashing': [
    { q: 'Postfix 3 4 + 2 * equals…', options: ['14', '11', '10', '24'], answer: 0 },
    { q: 'With table size 5, key 12 goes to bucket…', options: ['2', '12', '5', '0'], answer: 0 },
    { q: 'Two keys landing in the same bucket is called…', options: ['a collision', 'a clash error', 'overflow', 'a loop'], answer: 0 },
    { q: 'Linear probing on a collision…', options: ['tries the next slot', 'deletes the old key', 'makes a linked list', 'stops'], answer: 0 },
    { q: 'Next greater element is solved in one pass with…', options: ['a stack', 'a queue', 'sorting', 'recursion only'], answer: 0 },
  ],
  trees: [
    { q: 'In a binary search tree, smaller values go…', options: ['left', 'right', 'to the root', 'anywhere'], answer: 0 },
    { q: 'Which traversal prints a BST in sorted order?', options: ['Inorder', 'Preorder', 'Postorder', 'Level order'], answer: 0 },
    { q: 'Level order traversal uses a…', options: ['queue', 'stack', 'hash table', 'sort'], answer: 0 },
    { q: 'height(NULL) is…', options: ['0', '1', '-1', 'undefined'], answer: 0 },
    { q: 'Deleting a node with two children uses its…', options: ['inorder successor', 'parent', 'left child only', 'root'], answer: 0 },
  ],
};
