// Shared C snippets for the linked-list practice files (Module 9).

export const NODE = ['struct Node {', '    int data;', '    struct Node *next;', '};'];

/** main body: reads n numbers and builds the list in the same order (head and tail pointers) */
export const BUILD = [
  '    struct Node *head = NULL;',
  '    struct Node *tail = NULL;',
  '    int n, x;',
  '    scanf("%d", &n);',
  '    for (int i = 0; i < n; i++) {',
  '        scanf("%d", &x);',
  '        struct Node *nn = malloc(sizeof(struct Node));',
  '        nn->data = x;',
  '        nn->next = NULL;',
  '        if (head == NULL) {',
  '            head = nn;',
  '        } else {',
  '            tail->next = nn;',
  '        }',
  '        tail = nn;',
  '    }',
];

/** prints the list, or Empty */
export const PRINT_LIST = [
  'void printList(struct Node *head) {',
  '    if (head == NULL) {',
  '        printf("Empty\\n");',
  '        return;',
  '    }',
  '    for (struct Node *c = head; c != NULL; c = c->next) {',
  '        printf("%d ", c->data);',
  '    }',
  '    printf("\\n");',
  '}',
];

export const INSERT_FRONT = [
  'struct Node *insertFront(struct Node *head, int x) {',
  '    struct Node *n = malloc(sizeof(struct Node));',
  '    n->data = x;',
  '    n->next = head;',
  '    return n;',
  '}',
];

export const HEAD = ['#include <stdio.h>', '#include <stdlib.h>', ''];

/** a function that reads n, then n numbers, and returns them as a list in the same order */
export const READ_LIST = [
  'struct Node *readList() {',
  '    struct Node *head = NULL;',
  '    struct Node *tail = NULL;',
  '    int n, x;',
  '    scanf("%d", &n);',
  '    for (int i = 0; i < n; i++) {',
  '        scanf("%d", &x);',
  '        struct Node *nn = malloc(sizeof(struct Node));',
  '        nn->data = x;',
  '        nn->next = NULL;',
  '        if (head == NULL) {',
  '            head = nn;',
  '        } else {',
  '            tail->next = nn;',
  '        }',
  '        tail = nn;',
  '    }',
  '    return head;',
  '}',
];

/** main body: reads n numbers and builds a CIRCULAR list; `last` points at the last node (last->next is the first) */
export const BUILD_RING = [
  '    struct Node *last = NULL;',
  '    int n, x;',
  '    scanf("%d", &n);',
  '    for (int i = 0; i < n; i++) {',
  '        scanf("%d", &x);',
  '        struct Node *nn = malloc(sizeof(struct Node));',
  '        nn->data = x;',
  '        if (last == NULL) {',
  '            nn->next = nn;',
  '        } else {',
  '            nn->next = last->next;',
  '            last->next = nn;',
  '        }',
  '        last = nn;',
  '    }',
];
