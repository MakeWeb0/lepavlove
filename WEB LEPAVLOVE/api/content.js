import { readFile } from 'node:fs/promises';
import { head } from '@vercel/blob';

const headers = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store, max-age=0' };

export async function GET() {
  try {
    const meta = await head('data/content.json');
    const res = await fetch(`${meta.url}?v=${new Date(meta.uploadedAt).getTime()}`, { cache: 'no-store' });
    if (res.ok) return new Response(await res.text(), { headers });
  } catch {}
  const fallback = await readFile(new URL('../data/content.json', import.meta.url));
  return new Response(fallback, { headers });
}
