// One password rule everywhere: 8+ characters with at least one letter and one number.
export const passwordChecks = (pw) => [
  { label: "At least 8 characters", ok: pw.length >= 8 },
  { label: "Includes a letter", ok: /[A-Za-z]/.test(pw) },
  { label: "Includes a number", ok: /\d/.test(pw) },
];

export const isPasswordStrong = (pw) => passwordChecks(pw).every((c) => c.ok);
