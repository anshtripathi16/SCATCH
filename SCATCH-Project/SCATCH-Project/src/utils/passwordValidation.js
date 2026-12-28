export const PASSWORD_RULES = [
  {
    id: "length",
    label: "At least 8 characters",
    test: (value) => typeof value === "string" && value.length >= 8,
  },
  {
    id: "letter",
    label: "At least 1 letter (A-Z or a-z)",
    test: (value) => /[A-Za-z]/.test(value),
  },
  {
    id: "number",
    label: "At least 1 number (0-9)",
    test: (value) => /[0-9]/.test(value),
  },
  {
    id: "special",
    label: "At least 1 special character (!@#$%^&*)",
    test: (value) => /[^A-Za-z0-9\s]/.test(value),
  },
];

export const getPasswordChecks = (password = "") =>
  PASSWORD_RULES.map((rule) => ({
    ...rule,
    passed: rule.test(password),
  }));

export const validatePassword = (password = "") => {
  if (!password) {
    return "Password is required.";
  }
  const failed = PASSWORD_RULES.find((rule) => !rule.test(password));
  if (failed) {
    return `Password must include: ${failed.label.toLowerCase()}.`;
  }
  return null;
};

export const isValidEmail = (email = "") =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

