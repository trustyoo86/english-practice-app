import { query } from '@/lib/db';

jest.mock('@/lib/db');

describe('GET /api/scripts', () => {
  it('returns scripts list', async () => {
    const mockQuery = query as jest.MockedFunction<typeof query>;
    mockQuery.mockResolvedValueOnce({
      rows: [
        { id: 1, title: 'Hello World' },
        { id: 2, title: 'Weather' },
      ],
    } as any);

    const { GET } = require('@/app/api/scripts/route');
    const res = await GET();
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data).toEqual([
      { id: 1, title: 'Hello World' },
      { id: 2, title: 'Weather' },
    ]);
  });
});
