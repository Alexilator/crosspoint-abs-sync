import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('Plugin Hub repository layout has exactly one direct-child *.crosspoint-plugin directory', () => {
  const entries = fs.readdirSync(repoRoot, { withFileTypes: true });
  const payloadDirs = entries.filter((e) => e.isDirectory() && e.name.endsWith('.crosspoint-plugin'));
  assert.equal(payloadDirs.length, 1, 'Expected exactly one *.crosspoint-plugin directory');

  const payloadDirName = payloadDirs[0].name;
  const stem = payloadDirName.slice(0, -'.crosspoint-plugin'.length);
  const payloadDir = path.join(repoRoot, payloadDirName);

  const manifestPath = path.join(payloadDir, 'manifest.json');
  assert.ok(fs.existsSync(manifestPath), 'manifest.json must exist inside payload directory');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.name, stem, 'Directory stem must exactly match manifest.json -> name');
  assert.match(manifest.name, /^[a-z0-9][a-z0-9-]*$/, 'Plugin name must be safe lowercase letters/digits/hyphens');
  assert.ok(manifest.name.length < 24, 'Plugin name must be < 24 chars for CrossPoint job queue');
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/, 'Version must be MAJOR.MINOR.PATCH');
  assert.ok(Array.isArray(manifest.files) && manifest.files.length > 0, 'manifest.files must be an explicit array');

  for (const rel of manifest.files) {
    assert.equal(path.isAbsolute(rel), false, 'File path must be relative: ' + rel);
    assert.equal(rel.includes('\\'), false, 'File path must not contain backslashes: ' + rel);
    assert.equal(rel.split('/').includes('..'), false, 'File path must not traverse upward: ' + rel);
    const full = path.join(payloadDir, rel);
    assert.ok(fs.existsSync(full), 'Declared manifest file must exist: ' + rel);
  }
  assert.ok(
    manifest.files.includes('plugin.js') || manifest.files.includes('device.json'),
    'Payload must include plugin.js and/or device.json'
  );
});

test('device.json and installable README.md satisfy CrossPoint ESP32-C3 firmware limits', () => {
  const payloadDir = path.join(repoRoot, 'abs-sync.crosspoint-plugin');
  const deviceRaw = fs.readFileSync(path.join(payloadDir, 'device.json'), 'utf8');
  assert.ok(Buffer.byteLength(deviceRaw, 'utf8') < 8 * 1024, 'device.json must be strictly under 8 KB');

  const device = JSON.parse(deviceRaw);
  assert.equal(device.token.file, 'token.json');
  assert.equal(device.config.file, 'config.json');
  assert.equal(device.auth.type, 'password');
  assert.equal(device.browse.format, 'json');
  assert.ok(device.browse.page_size >= 1 && device.browse.page_size <= 16);

  const readmeRaw = fs.readFileSync(path.join(payloadDir, 'README.md'), 'utf8');
  assert.ok(Buffer.byteLength(readmeRaw, 'utf8') <= 16 * 1024, 'On-device README.md must be <= 16 KB');
});

test('LICENSE is GNU General Public License v3.0', () => {
  const license = fs.readFileSync(path.join(repoRoot, 'LICENSE'), 'utf8');
  assert.match(license, /GNU GENERAL PUBLIC LICENSE/);
  assert.match(license, /Version 3, 29 June 2007/);
});

test('Repository contains no private LAN addresses, home paths, or hardcoded secrets', () => {
  const forbidden = [
    /\b192\.168\.\d+\.\d+\b/,
    /\b10\.\d+\.\d+\.\d+\b/,
    /\b172\.(1[6-9]|2\d|3[01])\.\d+\.\d+\b/,
    /\/home\/[a-z0-9_-]+\//i,
    /\bgho_[A-Za-z0-9_]+\b/
  ];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === '.git' || entry.name === 'node_modules') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else {
        const text = fs.readFileSync(full, 'utf8');
        for (const rx of forbidden) {
          assert.equal(rx.test(text), false, `Forbidden pattern ${rx} matched in ${path.relative(repoRoot, full)}`);
        }
      }
    }
  }
  walk(repoRoot);
});
