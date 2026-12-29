import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const config = JSON.parse(readFileSync(new URL('vercel.json', root), 'utf8'));

test('every path asks search engines not to list it', () => {
  const all = config.headers.find((rule) => rule.source === '/(.*)');
  const robots = all.headers.filter((h) => h.key.toLowerCase() === 'x-robots-tag');
  assert.deepEqual(robots.map((h) => h.value), ['noindex, nofollow']);
});

test('robots.txt never stops crawlers from reading that header', () => {
  const file = new URL('robots.txt', root);
  if (existsSync(file)) assert.doesNotMatch(readFileSync(file, 'utf8'), /^\s*disallow:\s*\/\s*$/im);
});
