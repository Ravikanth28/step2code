// Form checks that match the server's own rules (server/index.mjs: passwordProblem, nameProblem, emailProblem),
// so students see the message at once. The server checks again: these are only for speed.

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 12;
export const PASSWORD_HINT = `${PASSWORD_MIN} to ${PASSWORD_MAX} characters, with at least one letter and one number.`;

/** What is wrong with a new password, or null. */
export function passwordProblem(pw: string, label = 'The password'): string | null {
  if (pw.length < PASSWORD_MIN) return `${label} is too short: it needs at least ${PASSWORD_MIN} characters.`;
  if (pw.length > PASSWORD_MAX) return `${label} is too long: use at most ${PASSWORD_MAX} characters.`;
  if (!pw.trim()) return `${label} cannot be only spaces.`;
  if (!/[A-Za-z]/.test(pw) || !/\d/.test(pw)) return `${label} needs at least one letter and one number.`;
  return null;
}

/** What is wrong with a person's name, or null: only letters, spaces, dots, hyphens and apostrophes, at least 2 letters. */
export function nameProblem(raw: string): string | null {
  const name = raw.trim().replace(/\s+/g, ' ');
  if (!name) return 'Please enter your full name.';
  if (/\d/.test(name)) return 'The name cannot have numbers.';
  if (!/^[\p{L}\p{M} .'-]+$/u.test(name)) return 'The name can only have letters, spaces, dots ( . ), hyphens ( - ) and apostrophes ( \' ).';
  if ((name.match(/\p{L}/gu) ?? []).length < 2) return 'Please enter your full name (at least 2 letters).';
  if (name.length > 60) return 'The name is too long: use at most 60 characters.';
  return null;
}

/** Emails are kept in small letters, so "Aditi@Gmail.COM" and "aditi@gmail.com" are the same account. */
export const tidyEmail = (raw: string) => raw.trim().toLowerCase();

/** What is wrong with an email address (already tidied), or null. */
export function emailProblem(email: string): string | null {
  if (!email) return 'Please enter your email address.';
  if (!/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(email)) return 'Please enter a valid email address, like name@gmail.com.';
  if (/\.\.|^\.|\.@|@-|-\./.test(email)) return 'Please enter a valid email address, like name@gmail.com.';
  return null;
}
