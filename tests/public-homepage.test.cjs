const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const homepage = fs.readFileSync(
  path.join(__dirname, '../src/app/routes/index.tsx'),
  'utf8'
);

test('public homepage presents the community, programs, and direct join paths', () => {
  for (const section of ['hero', 'programs', 'stories', 'join']) {
    assert.match(homepage, new RegExp(`id=["']${section}["']`), `missing ${section} section`);
  }
  assert.match(homepage, /chat\.whatsapp\.com\//, 'missing WhatsApp join link');
  assert.match(homepage, /forms\.gle\//, 'missing application link');
});

test('homepage retains the two deliberate scroll-led visual moments', () => {
  assert.match(homepage, /className="iu-ring-section"/);
  assert.match(homepage, /className="iu-drift-window"/);
});
