import { sectionByEyebrow, type TourDef } from './Tour';

/**
 * What each tour says. Student tours: a first-login welcome, then one short tour per section.
 * Admin tours: the dashboard, students, payments and insights.
 */

const nav = (href: string) => `.sidebar a[href="${href}"]`;

export const WELCOME: TourDef = {
  id: 'welcome',
  steps: [
    { title: 'Welcome to Step2Code!', text: <>A 30-second tour of where everything is. You can skip it, and press the <b>?</b> button at the top any time to see it again.</> },
    { target: nav('/app/learn'), title: 'C course: start here', text: <>Learn C step by step with stories, animations and small coding tasks. Do the lessons in order.</> },
    { target: nav('/app/logic'), title: 'Logic gym', text: <>Fun puzzles that train your thinking. No coding needed: perfect for a 5-minute break.</> },
    { target: nav('/app/problems'), title: 'Problems', text: <>Real questions solved in 6 easy steps: understand, solve by hand, plan, edge cases, code, test.</> },
    { target: nav('/app/debug'), title: 'Bug Hunt (Debug lab)', text: <>Find and fix mistakes in C programs, read compiler errors, and practise placement debugging rounds.</> },
    { target: nav('/app/programs'), title: 'My programs', text: <>Every program you save in the playground, labs or problems is kept here. Rename, download or open it again.</> },
    { target: '.topbar-right .stat-pill.streak', title: 'XP and streak', text: <>Earn XP for every lesson, puzzle and fix. Practise a little <b>every day</b> to keep your streak (🔥) going.</> },
    { target: '.notif-bell', title: 'Reminders', text: <>The bell shows reminders: your streak, how close the next level is, what you just unlocked, and your payments.</>, optional: true },
    { target: '.help-btn', title: 'Need help later?', text: <>Press <b>?</b> on any page to see how that page works. Have fun learning!</>, optional: true },
  ],
};

const COURSE: TourDef = {
  id: 'course',
  steps: [
    { target: '.course-hero', title: 'Your course', text: <>Your progress, and a <b>Continue</b> button that always takes you to your next lesson.</> },
    { target: '.modules .module', title: 'Modules', text: <>The course is split into modules. Click a module to see its lessons. A green tick means done.</> },
    { target: '.lesson-row.next', title: 'Up next', text: <>This is the lesson to do now. Each lesson takes 10 to 25 minutes.</>, optional: true },
    { target: '.step-tag', title: 'Locked items', text: <>A lock means it opens later: finish the lesson or module before it, like levels in a game.</>, optional: true },
    { target: '.skip-link', title: 'Already know it?', text: <>Take the 5-question skip test. Pass it and the whole module counts as done.</>, optional: true },
  ],
};

const LESSON: TourDef = {
  id: 'lesson',
  steps: [
    { target: '.lesson-header', title: 'How a lesson works', text: <>Every lesson has the same parts, top to bottom. Go through them in order: it takes about 15 minutes.</> },
    { target: sectionByEyebrow('Start here'), title: 'Start here: the story', text: <>An easy story first, with a small animation. Press <b>Listen</b> if you prefer to hear it.</>, optional: true },
    { target: sectionByEyebrow('Watch it', 'See it happen', 'Play with it', 'The idea'), title: 'Watch it', text: <>An animation runs the idea step by step. Use Play, Pause and Next to go at your own speed.</>, optional: true },
    { target: sectionByEyebrow('Be the algorithm'), title: 'Be the algorithm', text: <>A small game: YOU make each move, and Bit tells you if it is right.</>, optional: true },
    { target: sectionByEyebrow('See it in a real program', 'Program 1'), title: 'A real program', text: <>Watch a real C program run line by line, with the memory boxes changing.</>, optional: true },
    { target: sectionByEyebrow('Code it yourself', 'Your turn', 'Practice'), title: 'Code it yourself', text: <>Write the code, press Check, and hidden tests tell you if it works. Hints are there if you get stuck.</>, optional: true },
    { target: '#lesson-quiz', title: 'Quiz', text: <>Answer every question correctly to finish the lesson and earn XP.</>, optional: true },
    { target: '.lesson-footer', title: 'Next lesson', text: <>When you are done, go to the next lesson from here.</>, optional: true },
  ],
};

const LOGIC: TourDef = {
  id: 'logic',
  steps: [
    { target: '.gym-daily', title: "Today's workout", text: <>A few puzzles picked for you every day. Do them to keep your streak.</> },
    { target: '.gym-skills', title: 'Your thinking skills', text: <>These bars grow as you solve puzzles of each kind.</>, optional: true },
    { target: '.gym-tracks', title: 'Skill tracks', text: <>Pick any track: patterns, logic, counting, grids… Each puzzle shows how the idea is used in C.</> },
  ],
};

const PROBLEMS: TourDef = {
  id: 'problems',
  steps: [
    { target: '.we-method', title: 'The 6-step method', text: <>Every problem is solved with the same 6 steps. Learn them once and use them for any question.</> },
    { target: '.gym-tracks', title: 'Worked examples', text: <>Watch the method on real problems first, interview style, with examples and constraints.</> },
    { target: '.pr-list', title: 'Practice', text: <>Then solve problems yourself, easy to hard. The bar shows how many of the 6 steps you have done.</> },
  ],
};

const WORKED: TourDef = {
  id: 'worked',
  steps: [
    { target: '.we-steps', title: 'The 6 steps', text: <>Go through the steps in order. Click any step to jump back to it.</> },
    { target: '.we-body', title: 'Watch, then think', text: <>Each step has an animation with Play and Pause. Read the caption under it.</> },
    { target: '.we-turn', title: 'Your turn', text: <>After each step, a quick question checks that you understood.</>, optional: true },
  ],
};

const DEBUG: TourDef = {
  id: 'debug',
  steps: [
    { target: () => document.querySelectorAll('.gym-section')[0] ?? null, title: '1. Learn the method', text: <>Watch how to find a bug, step by step, on real programs.</> },
    { target: '.dbg-zoo-banner', title: '2. The Bug zoo', text: <>Meet the most common C bugs once, so you recognise them forever.</>, optional: true },
    { target: () => document.querySelectorAll('.gym-section')[2] ?? null, title: '3. Practice', text: <>Spot the bug, read the error, compare expected with actual, and fix it yourself.</>, optional: true },
    { target: () => document.querySelectorAll('.gym-section')[3] ?? null, title: '4. Interview mode', text: <>Placement-style rounds: predict the output, fix a function against a timer, and a mock test.</>, optional: true },
  ],
};

/** Student tours for a page: the welcome first (once), then the page's own tour. */
export function studentTours(path: string): TourDef[] {
  const page =
    path === '/app/learn'
      ? COURSE
      : /^\/app\/learn\/(?!skip\/)[^/]+$/.test(path)
        ? LESSON
        : path === '/app/logic'
          ? LOGIC
          : path === '/app/problems'
            ? PROBLEMS
            : /^\/app\/problems\/learn\//.test(path)
              ? WORKED
              : path === '/app/debug'
                ? DEBUG
                : null;
  return page ? [WELCOME, page] : [WELCOME];
}

// ---------------------------------------------------------------------------
// admin
// ---------------------------------------------------------------------------

const anav = (href: string) => `.sidebar a[href="${href}"]`;

const ADMIN_WELCOME: TourDef = {
  id: 'admin-welcome',
  steps: [
    { title: 'Welcome, admin!', text: <>A quick tour of how to run Step2Code. Press <b>?</b> on any admin page to see its tour again.</> },
    { target: '.adm-stats', title: 'Your class at a glance', text: <>Students, paid plans, who was active today and this week.</>, optional: true },
    { target: anav('/admin/students'), title: 'Students', text: <>Add students, give or renew plans, reset passwords, and switch step-by-step unlocking on or off.</> },
    { target: anav('/admin/payments'), title: 'Payment requests', text: <>Students pay by UPI and send a UTR. Check it in your bank app, then approve or reject here.</> },
    { target: anav('/admin/insights'), title: 'Class insights', text: <>Which topics the class finds hard, and who needs help.</> },
    { target: anav('/admin/pricing'), title: 'Plans & pricing', text: <>Set the price of Basic and Premium.</> },
    { target: anav('/admin/audit'), title: 'Audit log and System health', text: <>Every important action is recorded, and System health shows if the server and database are fine.</>, optional: true },
    { target: '.top-bell', title: 'Payment bell', text: <>A red number here means payments are waiting for you.</>, optional: true },
  ],
};

const ADMIN_STUDENTS: TourDef = {
  id: 'admin-students',
  steps: [
    { target: '.page-header .btn-primary', title: 'Add a student', text: <>Create an account for a student and choose their plan.</>, optional: true },
    { target: '.demo-switch', title: 'Unlock step by step', text: <>Turn this ON and students open lessons one by one, like a game. OFF: everything in their plan is open.</>, optional: true },
    { target: '.adm-filters', title: 'Search and filter', text: <>Find a student by name or email, or show only free, paid, ending soon or ended plans.</> },
    { target: '.adm-table', title: 'Every student', text: <>Plan, XP, lessons done and last active. Use the pencil to edit a student or renew their plan.</>, optional: true },
    { target: () => Array.from(document.querySelectorAll('.adm-table th')).find((th) => th.textContent?.includes('Unlocking')) ?? null, title: 'One student different', text: <>Normally a student follows the main switch. Choose <b>All open</b> or <b>One by one</b> here to make one student different.</>, optional: true },
  ],
};

const ADMIN_PAYMENTS: TourDef = {
  id: 'admin-payments',
  steps: [
    { target: '.pay-upi', title: 'Where students pay', text: <>Your UPI ID. Students scan a QR code made from it.</>, optional: true },
    { target: '.pay-how', title: 'How it works', text: <>1. A student pays and sends the 12-digit UTR. 2. Find the same UTR and amount in your bank app. 3. Approve.</>, optional: true },
    { target: '.adm-filters', title: 'Waiting, approved, rejected', text: <>Start with <b>Waiting</b>. The other tabs keep a history.</> },
    { target: '.pay-table', title: 'Approve or reject', text: <>Approve only after you see the money in your bank. If you reject, choose a reason: the student sees it on their dashboard.</>, optional: true },
  ],
};

const ADMIN_INSIGHTS: TourDef = {
  id: 'admin-insights',
  steps: [{ target: '.page-header', title: 'Class insights', text: <>See which topics the class finds hardest and where students get stuck, so you know what to teach again.</> }],
};

export function adminTours(path: string): TourDef[] {
  const page = path === '/admin/students' ? ADMIN_STUDENTS : path === '/admin/payments' ? ADMIN_PAYMENTS : path === '/admin/insights' ? ADMIN_INSIGHTS : null;
  return page ? [ADMIN_WELCOME, page] : [ADMIN_WELCOME];
}
