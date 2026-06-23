import postgres from 'postgres';

const sql = postgres(process.env.DATABASE_URL || 'postgres://localhost/english_practice');

export const query = async (queryStr: string, params?: any[]) => {
  // ponytail: postgres.js handles parameterized queries natively
  const result = params && params.length > 0
    ? await sql.unsafe(queryStr, params)
    : await sql.unsafe(queryStr);
  return { rows: result };
};

export default sql;
