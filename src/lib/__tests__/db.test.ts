import { query } from '@/lib/db';

// ponytail: mock postgres.js during tests
jest.mock('postgres', () => {
  return jest.fn(() => ({
    unsafe: jest.fn().mockResolvedValue([{ value: 1 }]),
  }));
});

describe('Database', () => {
  it('connects to PostgreSQL and executes query', async () => {
    const result = await query('SELECT 1 as value');
    expect(result.rows[0].value).toBe(1);
  });
});
