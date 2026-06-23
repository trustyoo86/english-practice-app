import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { verifyPassword, issueToken } from '@/lib/auth';
import { validateLoginInput } from '@/lib/validation';

export const POST = async (req: NextRequest) => {
  try {
    const { username, password } = await req.json();

    // Validate input
    const validationError = validateLoginInput(username, password);
    if (validationError) {
      return NextResponse.json({ message: validationError }, { status: 400 });
    }

    const result = await query(
      'SELECT id, username, password_hash FROM users WHERE username = $1',
      [username]
    );

    if (!result.rows || result.rows.length === 0) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const user = result.rows[0];
    const isValid = await verifyPassword(password, user.password_hash);

    if (!isValid) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const token = issueToken(user.id, user.username);

    return NextResponse.json(
      { token, user: { id: user.id, username: user.username } },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ message: 'Internal error' }, { status: 500 });
  }
};
