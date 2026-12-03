const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');

test('the redirect and its fallback both point to the canonical portfolio', () => {
  const page = readFileSync(join(__dirname, '../index.html'), 'utf8');
  const redirect = page.match(/<meta http-equiv="refresh" content="\d+;url=([^"]+)"/i);
  const fallback = page.match(/<a href="([^"]+)">click here<\/a>/i);
  assert.ok(redirect, 'missing automatic redirect');
  assert.ok(fallback, 'missing fallback link');
  assert.equal(new URL(redirect[1]).href, 'https://tverderesi.dev/');
  assert.equal(new URL(fallback[1]).href, new URL(redirect[1]).href);
});
