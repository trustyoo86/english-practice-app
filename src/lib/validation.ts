export const validateUsername = (username: string): boolean => {
  return username.length >= 3 && username.length <= 255;
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 8;
};

export const validateLoginInput = (username: string, password: string): string | null => {
  if (!validateUsername(username)) return 'Username must be 3-255 characters';
  if (!validatePassword(password)) return 'Password must be 8+ characters';
  return null;
};
