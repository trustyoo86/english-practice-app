import { hashPassword, verifyPassword } from '@/lib/auth';

describe('Authentication', () => {
  it('hashes password with bcrypt', async () => {
    const hash = await hashPassword('test-password');
    expect(hash).toBeTruthy();
    expect(hash.length).toBeGreaterThan(20);
  });

  it('verifies correct password', async () => {
    const hash = await hashPassword('test-password');
    const isValid = await verifyPassword('test-password', hash);
    expect(isValid).toBe(true);
  });

  it('rejects wrong password', async () => {
    const hash = await hashPassword('test-password');
    const isValid = await verifyPassword('wrong-password', hash);
    expect(isValid).toBe(false);
  });
});
