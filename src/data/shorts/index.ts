// The list of all concept shorts (titles only). Each short's full data is its own file,
// src/data/shorts/<module id>/<short slug>.ts, loaded only when the short opens.
// Shorts are free for everyone (they are the advertising), so none of these files is gated.
import { course } from '@/data/course';
import type { Short } from './types';

export interface ShortMeta {
  slug: string;
  /** the lesson this short belongs to */
  lesson: string;
  title: string;
}

/** By module id, in course order. Lessons that teach two ideas have two shorts. */
export const SHORTS_BY_MODULE: Record<string, ShortMeta[]> = {
  basics: [
    { slug: 'what-is-a-program', lesson: 'what-is-a-program', title: 'What is a program?' },
    { slug: 'how-a-computer-works', lesson: 'how-a-computer-works', title: 'How a computer runs code' },
    { slug: 'structure-of-c', lesson: 'structure-of-c', title: 'Your first C program' },
    { slug: 'data-types', lesson: 'data-types', title: 'Data types' },
    { slug: 'variables', lesson: 'variables', title: 'Variables' },
    { slug: 'format-specifiers', lesson: 'format-specifiers', title: 'Format specifiers' },
    { slug: 'printf', lesson: 'printf', title: 'printf' },
    { slug: 'scanf', lesson: 'scanf', title: 'scanf' },
  ],
  operators: [
    { slug: 'what-is-an-operator', lesson: 'what-is-an-operator', title: 'What is an operator?' },
    { slug: 'arithmetic-operators', lesson: 'arithmetic-operators', title: 'Arithmetic operators' },
    { slug: 'relational-operators', lesson: 'relational-logical', title: 'Relational operators' },
    { slug: 'logical-operators', lesson: 'relational-logical', title: 'Logical operators' },
    { slug: 'assignment-operators', lesson: 'assignment-operators', title: 'Assignment operators' },
    { slug: 'increment-decrement', lesson: 'increment-decrement', title: 'Increment and decrement' },
    { slug: 'operator-precedence', lesson: 'operator-precedence', title: 'Operator precedence' },
  ],
  conditions: [
    { slug: 'what-is-a-condition', lesson: 'what-is-a-condition', title: 'What is a condition?' },
    { slug: 'writing-conditions', lesson: 'writing-conditions', title: 'Writing conditions' },
    { slug: 'if-else', lesson: 'if-else', title: 'if and if-else' },
    { slug: 'else-if-nested', lesson: 'else-if-nested', title: 'else-if ladder' },
    { slug: 'switch-case', lesson: 'switch-case', title: 'switch case' },
    { slug: 'ternary-operator', lesson: 'switch-case', title: 'The ?: operator' },
  ],
  loops: [
    { slug: 'what-is-a-loop', lesson: 'what-is-a-loop', title: 'What is a loop?' },
    { slug: 'while-loop', lesson: 'while-loop', title: 'while loop' },
    { slug: 'do-while-loop', lesson: 'do-while-loop', title: 'do-while loop' },
    { slug: 'for-loop', lesson: 'for-loop', title: 'for loop' },
    { slug: 'tracing-loops', lesson: 'tracing-loops', title: 'Tracing a loop' },
    { slug: 'loops-with-conditions', lesson: 'loops-with-conditions', title: 'Loops with conditions' },
    { slug: 'break-statement', lesson: 'break-continue', title: 'break' },
    { slug: 'continue-statement', lesson: 'break-continue', title: 'continue' },
    { slug: 'nested-loops', lesson: 'nested-loops', title: 'Nested loops' },
    { slug: 'pattern-printing', lesson: 'pattern-printing', title: 'Pattern printing' },
    { slug: 'loop-lab-programs', lesson: 'loop-lab-programs', title: 'Top 3 loop lab programs' },
  ],
  arrays: [
    { slug: 'what-is-an-array', lesson: 'what-is-an-array', title: 'What is an array?' },
    { slug: 'arrays-in-memory', lesson: 'arrays-in-memory', title: 'Arrays in memory' },
    { slug: 'declaring-arrays', lesson: 'declaring-arrays', title: 'Declaring arrays' },
    { slug: 'read-print-arrays', lesson: 'read-print-arrays', title: 'Read and print an array' },
    { slug: 'tracing-arrays', lesson: 'tracing-arrays', title: 'Tracing an array' },
    { slug: 'sum-max-min', lesson: 'sum-max-min', title: 'Sum, max and min' },
    { slug: 'searching-arrays', lesson: 'searching-arrays', title: 'Linear search' },
    { slug: 'array-programs', lesson: 'array-programs', title: 'Top 3 array programs' },
    { slug: 'insert-array', lesson: 'insert-delete', title: 'Insert into an array' },
    { slug: 'delete-array', lesson: 'insert-delete', title: 'Delete from an array' },
    { slug: 'frequency-duplicates', lesson: 'frequency-duplicates', title: 'Frequency and duplicates' },
    { slug: 'bubble-sort', lesson: 'bubble-sort', title: 'Bubble sort' },
    { slug: '2d-arrays', lesson: '2d-arrays', title: '2D arrays' },
    { slug: 'matrix-programs', lesson: 'matrix-programs', title: 'Top 3 matrix programs' },
    { slug: '3d-arrays', lesson: '3d-arrays', title: '3D arrays' },
  ],
  strings: [
    { slug: 'what-is-a-string', lesson: 'what-is-a-string', title: 'What is a string?' },
    { slug: 'strings-in-memory', lesson: 'strings-in-memory', title: 'Strings in memory' },
    { slug: 'declaring-strings', lesson: 'declaring-strings', title: 'Declaring strings' },
    { slug: 'read-print-strings', lesson: 'read-print-strings', title: 'Read and print strings' },
    { slug: 'tracing-strings', lesson: 'tracing-strings', title: 'Tracing a string' },
    { slug: 'characters-ascii', lesson: 'characters-ascii', title: 'Characters and ASCII' },
    { slug: 'string-length-counting', lesson: 'string-length-counting', title: 'String length' },
    { slug: 'string-functions', lesson: 'string-functions', title: 'string.h functions' },
    { slug: 'string-programs', lesson: 'string-programs', title: 'Top 3 string programs' },
    { slug: 'char-frequency', lesson: 'char-frequency', title: 'Character frequency' },
    { slug: 'array-of-strings', lesson: 'array-of-strings', title: 'Array of strings' },
    { slug: 'searching-strings', lesson: 'searching-strings', title: 'Searching in a string' },
  ],
  functions: [
    { slug: 'what-is-a-function', lesson: 'what-is-a-function', title: 'What is a function?' },
    { slug: 'defining-calling-functions', lesson: 'defining-calling-functions', title: 'Defining and calling' },
    { slug: 'parameters-arguments', lesson: 'parameters-arguments', title: 'Parameters and arguments' },
    { slug: 'return-values', lesson: 'return-values', title: 'Return values' },
    { slug: 'function-prototypes', lesson: 'function-prototypes', title: 'Function prototypes' },
    { slug: 'tracing-function-calls', lesson: 'tracing-function-calls', title: 'Tracing function calls' },
    { slug: 'pass-by-value', lesson: 'pass-by-value', title: 'Pass by value' },
    { slug: 'scope-lifetime', lesson: 'scope-lifetime', title: 'Scope and lifetime' },
    { slug: 'arrays-to-functions', lesson: 'arrays-to-functions', title: 'Arrays to functions' },
    { slug: 'recursion-basics', lesson: 'recursion-basics', title: 'Recursion' },
    { slug: 'recursion-programs', lesson: 'recursion-programs', title: 'Top 3 recursion programs' },
    { slug: 'function-lab-programs', lesson: 'function-lab-programs', title: 'Top 3 function lab programs' },
  ],
  dsa: [
    { slug: 'what-is-dsa', lesson: 'what-is-dsa', title: 'What is DSA?' },
    { slug: 'time-complexity', lesson: 'time-complexity', title: 'Big-O' },
    { slug: 'binary-search', lesson: 'binary-search', title: 'Binary search' },
    { slug: 'selection-sort', lesson: 'selection-sort', title: 'Selection sort' },
    { slug: 'insertion-sort', lesson: 'insertion-sort', title: 'Insertion sort' },
    { slug: 'merge-sort', lesson: 'merge-sort', title: 'Merge sort' },
    { slug: 'quick-sort', lesson: 'quick-sort', title: 'Quick sort' },
    { slug: 'stack-dsa', lesson: 'stack-dsa', title: 'Stack' },
    { slug: 'queue', lesson: 'queue-dsa', title: 'Queue' },
    { slug: 'circular-queue', lesson: 'queue-dsa', title: 'Circular queue' },
    { slug: 'two-pointers', lesson: 'two-pointers-window', title: 'Two pointers' },
    { slug: 'sliding-window', lesson: 'two-pointers-window', title: 'Sliding window' },
    { slug: 'prefix-sums', lesson: 'prefix-sums-hashing', title: 'Prefix sums' },
    { slug: 'hashing-count', lesson: 'prefix-sums-hashing', title: 'Counting with hashing' },
    { slug: 'interview-problems', lesson: 'interview-problems', title: 'Top 3 interview problems' },
  ],
  pointers: [
    { slug: 'pointers-basics', lesson: 'pointers-basics', title: 'Pointers and swap' },
    { slug: 'pointers-arrays', lesson: 'pointers-arrays', title: 'Pointers and arrays' },
    { slug: 'structs', lesson: 'structs', title: 'Structs' },
    { slug: 'dynamic-memory', lesson: 'dynamic-memory', title: 'malloc and free' },
    { slug: 'linked-list-basics', lesson: 'linked-list-basics', title: 'Linked list' },
    { slug: 'linked-list-insert', lesson: 'linked-list-insert', title: 'Linked list: insert' },
    { slug: 'linked-list-delete', lesson: 'linked-list-delete', title: 'Linked list: delete' },
    { slug: 'linked-stack-queue', lesson: 'linked-list-stack-queue', title: 'Stack and queue with lists' },
    { slug: 'doubly-linked-list', lesson: 'linked-list-stack-queue', title: 'Doubly linked list' },
  ],
  'lists-deeper': [
    { slug: 'reverse-linked-list', lesson: 'reverse-linked-list', title: 'Reverse a linked list' },
    { slug: 'fast-slow-pointers', lesson: 'fast-slow-pointers', title: 'Fast and slow pointers' },
    { slug: 'merge-sorted-lists', lesson: 'merge-sorted-lists', title: 'Merge two sorted lists' },
    { slug: 'circular-linked-list', lesson: 'circular-linked-list', title: 'Circular linked list' },
    { slug: 'linked-list-interview', lesson: 'linked-list-interview', title: 'Top 3 linked list problems' },
  ],
  'stacks-hashing': [
    { slug: 'postfix-evaluation', lesson: 'postfix-evaluation', title: 'Evaluate postfix' },
    { slug: 'infix-to-postfix', lesson: 'infix-to-postfix', title: 'Infix to postfix' },
    { slug: 'next-greater-element', lesson: 'next-greater-element', title: 'Next greater element' },
    { slug: 'hash-table-chaining', lesson: 'hash-table-chaining', title: 'Hash table with chaining' },
    { slug: 'hash-collisions-probing', lesson: 'hash-collisions-probing', title: 'Linear probing' },
    { slug: 'hashing-interview', lesson: 'hashing-interview', title: 'Top 3 hashing problems' },
  ],
  trees: [
    { slug: 'tree-basics', lesson: 'tree-basics', title: 'What is a tree?' },
    { slug: 'binary-tree-c', lesson: 'binary-tree-c', title: 'A binary tree in C' },
    { slug: 'tree-traversals', lesson: 'tree-traversals', title: 'Pre, in and postorder' },
    { slug: 'level-order-traversal', lesson: 'level-order-traversal', title: 'Level order (BFS)' },
    { slug: 'bst-insert-search', lesson: 'bst-insert-search', title: 'BST insert and search' },
    { slug: 'bst-delete', lesson: 'bst-delete', title: 'BST delete' },
    { slug: 'tree-height-count', lesson: 'tree-height-count', title: 'Height, count and leaves' },
    { slug: 'tree-interview', lesson: 'tree-interview', title: 'Top 3 tree questions' },
  ],
};

export interface ShortEntry extends ShortMeta {
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  /** position in the whole list (0-based) */
  index: number;
}

/** Every short, in course order. */
export const SHORTS: ShortEntry[] = course.flatMap((m) => (SHORTS_BY_MODULE[m.id] ?? []).map((s) => ({ ...s, moduleId: m.id, moduleNumber: m.number, moduleTitle: m.title }))).map((s, index) => ({ ...s, index }));

export const findShort = (slug: string) => SHORTS.find((s) => s.slug === slug) ?? null;
/** The shorts of one lesson (one or two). */
export const shortsOfLesson = (lesson: string) => SHORTS.filter((s) => s.lesson === lesson);

const FILES = import.meta.glob<{ default: Short }>(['./*/*.ts']);
/** Is the short's file written yet? */
export const hasShortFile = (e: ShortEntry) => !!FILES[`./${e.moduleId}/${e.slug}.ts`];
/** Load one short's data (its own small file). */
export async function loadShort(e: ShortEntry): Promise<Short | null> {
  const load = FILES[`./${e.moduleId}/${e.slug}.ts`];
  if (!load) return null;
  return (await load()).default;
}
