import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const COST = 10;
const SECRET = process.env.JWT_SECRET || 'dev-secret';

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, COST);
};

export const verifyPassword = async (
  password: string,
  hash: string
): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const issueToken = (userId: number, username: string): string => {
  return jwt.sign({ userId, username }, SECRET, { expiresIn: '7d' });
};

export const verifyToken = (token: string): { userId: number; username: string } | null => {
  try {
    return jwt.verify(token, SECRET) as { userId: number; username: string };
  } catch {
    return null;
  }
};
