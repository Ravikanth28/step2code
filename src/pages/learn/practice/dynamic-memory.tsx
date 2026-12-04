import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Dynamic memory": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: <>Why use <code>malloc</code> instead of a fixed array like <code>int a[100];</code>?</>,
    check: {
      type: 'points',
      points: [{ label: 'The size can be decided while the program runs (exactly what is needed), and the memory stays until free', any: [/run.?time|while (the program )?(is )?running|(user|input)[\s\S]{0,30}(size|n)|exact(ly)? (size|what|as much)|as much as (needed|we need)|not (a )?guess|any size|decide[\s\S]{0,30}(later|run)|stays|until free/i] }],
    },
    answer: <p>A fixed array is a <b>guess</b> made before the program runs: too small breaks, too big wastes. malloc asks for <b>exactly the size needed while the program runs</b> (for example n from the user), and that memory stays until you free it.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '#include <stdlib.h>', '', 'int main() {', '    int *p = malloc(3 * sizeof(int));', '    p[0] = 4;', '    p[1] = p[0] * 2;', '    p[2] = p[1] + p[0];', '    printf("%d %d %d", p[0], p[1], p[2]);', '    free(p);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['4 8 12'] },
    answer: <p><code>4 8 12</code>. The heap block is used just like an array: p[0], p[1], p[2].</p>,
  },
  {
    kind: 'Explain',
    q: 'What is a memory leak?',
    check: {
      type: 'points',
      points: [{ label: 'Heap memory that is never freed (often because the pointer to it was lost), so it cannot be used again', any: [/never free|not free|no free|forg[eo]t[\s\S]{0,20}free|without free|lost|lose|no (pointer|way)[\s\S]{0,20}(to it|back|reach)|can'?t (be )?(reach|free|use)/i] }],
    },
    answer: <p>Memory taken with malloc that is <b>never freed</b>, often because the only pointer to it was <b>lost</b>. The program cannot use it or give it back, and a long-running program slowly fills up.</p>,
  },
  {
    kind: 'Find the bug',
    q: <>What is wrong here? <code>free(p);</code> then <code>printf("%d", *p);</code></>,
    check: {
      type: 'points',
      points: [{ label: 'Use after free: the block was given back, so p is a dangling pointer', any: [/after (it is |it was |being )?free|freed|dangling|already (given back|released|free)|given back|no longer (ours|yours|valid|belongs)|released/i] }],
    },
    answer: <p><b>Use after free.</b> After <code>free(p)</code> the block is given back; p still holds the old address (a <b>dangling pointer</b>). Read before freeing, and set <code>p = NULL;</code> after.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Write one line that makes <code>int *a</code> point to heap space for <code>n</code> ints.</>,
    check: {
      type: 'points',
      points: [{ label: 'int *a = malloc(n * sizeof(int));', any: [/\ba\s*=\s*(\(\s*int\s*\*\s*\)\s*)?(malloc\s*\(\s*(n\s*\*\s*sizeof\s*\(\s*int\s*\)|sizeof\s*\(\s*int\s*\)\s*\*\s*n)\s*\)|calloc\s*\(\s*n\s*,\s*sizeof\s*\(\s*int\s*\)\s*\))/] }],
    },
    answer: <p><code>int *a = malloc(n * sizeof(int));</code>. <code>calloc(n, sizeof(int))</code> also works and fills the boxes with 0.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'dm-reverse',
    level: 'Easy',
    mem: true,
    title: 'Exactly n boxes',
    task: (
      <p>
        Read n, then ask malloc for exactly n ints. Read n numbers into it, print them in reverse order, and free the memory.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <stdlib.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    int *a = NULL;', '', '    return 0;', '}'],
    tests: [
      { input: '4 1 2 3 4', expect: '4 3 2 1 \n' },
      { input: '2 9 -5', expect: '-5 9 \n' },
      { input: '1 7', expect: '7 \n', hidden: true },
    ],
    hints: ['a = malloc(n * sizeof(int));', 'Read into a[i], print from i = n - 1 down to 0, then free(a);'],
    solution: ['#include <stdio.h>', '#include <stdlib.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    int *a = NULL;', '    a = malloc(n * sizeof(int));', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    for (int i = n - 1; i >= 0; i--) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    free(a);', '    return 0;', '}'],
  },
  {
    id: 'dm-evens',
    level: 'Medium',
    mem: true,
    title: 'Keep only the evens',
    task: (
      <p>
        Read n numbers into a malloc array. Count the even ones, malloc a second array of <b>exactly</b> that size, copy the evens into it and print <code>Evens: 2 4</code>. If there are none, print <code>No evens</code>. Free both arrays.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <stdlib.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    int *a = malloc(n * sizeof(int));', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '', '    free(a);', '    return 0;', '}'],
    tests: [
      { input: '5 1 2 3 4 5', expect: 'Evens: 2 4\n' },
      { input: '3 1 3 5', expect: 'No evens\n' },
      { input: '4 0 -2 7 8', expect: 'Evens: 0 -2 8\n', hidden: true },
    ],
    hints: ['First loop: count the evens (a[i] % 2 == 0).', 'int *e = malloc(count * sizeof(int)); second loop copies them with k++.', 'printf("Evens:"); then printf(" %d", e[i]); then a newline.'],
    solution: ['#include <stdio.h>', '#include <stdlib.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    int *a = malloc(n * sizeof(int));', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int count = 0;', '    for (int i = 0; i < n; i++) {', '        if (a[i] % 2 == 0) {', '            count++;', '        }', '    }', '    if (count == 0) {', '        printf("No evens\\n");', '    } else {', '        int *e = malloc(count * sizeof(int));', '        int k = 0;', '        for (int i = 0; i < n; i++) {', '            if (a[i] % 2 == 0) {', '                e[k] = a[i];', '                k++;', '            }', '        }', '        printf("Evens:");', '        for (int i = 0; i < k; i++) {', '            printf(" %d", e[i]);', '        }', '        printf("\\n");', '        free(e);', '    }', '    free(a);', '    return 0;', '}'],
  },
  {
    id: 'dm-grow',
    level: 'Hard',
    mem: true,
    title: 'Make the array bigger',
    task: (
      <p>
        Read n numbers into a malloc array. Then read m more numbers. Make a <b>new</b> array of n + m ints, copy the old values over, free the old array, and put the m new values after them. Print all n + m values.
      </p>
    ),
    starter: ['#include <stdio.h>', '#include <stdlib.h>', '', 'int main() {', '    int n, m;', '    scanf("%d", &n);', '    int *a = malloc(n * sizeof(int));', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &m);', '', '    return 0;', '}'],
    tests: [
      { input: '3 1 2 3  2 4 5', expect: '1 2 3 4 5 \n' },
      { input: '1 9  3 8 7 6', expect: '9 8 7 6 \n' },
      { input: '2 5 5  0', expect: '5 5 \n', hidden: true },
    ],
    hints: ['int *b = malloc((n + m) * sizeof(int)); copy a[i] into b[i].', 'free(a); a = b;  then read the m new values into a[n + i].'],
    solution: ['#include <stdio.h>', '#include <stdlib.h>', '', 'int main() {', '    int n, m;', '    scanf("%d", &n);', '    int *a = malloc(n * sizeof(int));', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    scanf("%d", &m);', '    int *b = malloc((n + m) * sizeof(int));', '    for (int i = 0; i < n; i++) {', '        b[i] = a[i];', '    }', '    free(a);', '    a = b;', '    for (int i = 0; i < m; i++) {', '        scanf("%d", &a[n + i]);', '    }', '    for (int i = 0; i < n + m; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    free(a);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'dynamic memory', selfCheck, programs };
