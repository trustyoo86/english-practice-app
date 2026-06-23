import { query } from '@/lib/db';

jest.mock('@/lib/db');

describe('GET /api/scripts/:id', () => {
  it('returns script detail with audio URL', async () => {
    const mockQuery = query as jest.MockedFunction<typeof query>;
    mockQuery.mockResolvedValueOnce({
      rows: [
        {
          id: 1,
          title: 'Hello World',
          content: 'Hello, my name is John.',
          eleven_labs_voice_id: 'voice-1',
        },
      ],
    } as any);

    const { GET } = require('@/app/api/scripts/[id]/route');
    const res = await GET(null, { params: { id: '1' } });
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.title).toBe('Hello World');
    expect(data.content).toBe('Hello, my name is John.');
    expect(data.audio_url).toBeTruthy();
  });

  it('returns 404 for non-existent script', async () => {
    const mockQuery = query as jest.MockedFunction<typeof query>;
    mockQuery.mockResolvedValueOnce({ rows: [] } as any);

    const { GET } = require('@/app/api/scripts/[id]/route');
    const res = await GET(null, { params: { id: '999' } });

    expect(res.status).toBe(404);
  });
});
