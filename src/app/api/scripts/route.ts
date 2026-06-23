import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const GET = async () => {
  try {
    const result = await query('SELECT id, title FROM scripts ORDER BY id');
    return NextResponse.json(result.rows, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching scripts' }, { status: 500 });
  }
};
