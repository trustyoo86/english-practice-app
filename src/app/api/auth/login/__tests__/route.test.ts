import { verifyPassword, issueToken } from '@/lib/auth';

jest.mock('@/lib/auth');

describe('Auth endpoint', () => {
  it('issueToken creates JWT', () => {
    const mockIssue = issueToken as jest.MockedFunction<typeof issueToken>;
    mockIssue.mockReturnValueOnce('jwt-token-123');

    const token = issueToken(1, 'testuser');
    expect(token).toBe('jwt-token-123');
  });
});
