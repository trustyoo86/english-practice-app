import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const GET = async (
  _req: any,
  { params }: { params: { id: string } }
) => {
  try {
    const result = await query(
      'SELECT id, title, content, eleven_labs_voice_id FROM scripts WHERE id = $1',
      [params.id]
    );

    if (!result.rows || result.rows.length === 0) {
      return NextResponse.json({ message: 'Not found' }, { status: 404 });
    }

    const script = result.rows[0];
    // ponytail: hardcoded URL format, real Eleven Labs integration later
    const audio_url = `https://api.elevenlabs.io/v1/text-to-speech/${script.eleven_labs_voice_id}/stream?api_key=${process.env.ELEVEN_LABS_API_KEY}`;

    return NextResponse.json(
      {
        id: script.id,
        title: script.title,
        content: script.content,
        audio_url,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ message: 'Error' }, { status: 500 });
  }
};
