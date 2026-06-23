import { validateUsername, validatePassword } from '@/lib/validation';

describe('Validation', () => {
  it('validates username (3-255 chars)', () => {
    expect(validateUsername('ab')).toBe(false);
    expect(validateUsername('abc')).toBe(true);
    expect(validateUsername('a'.repeat(255))).toBe(true);
    expect(validateUsername('a'.repeat(256))).toBe(false);
  });

  it('validates password (8+ chars)', () => {
    expect(validatePassword('1234567')).toBe(false);
    expect(validatePassword('12345678')).toBe(true);
  });
});
