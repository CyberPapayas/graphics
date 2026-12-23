import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { explore, waves } from '../generators/waves.mjs';
import { palette, pngWidth, viewBox } from '../scripts/brand.mjs';
import { replaceGallery } from '../scripts/replace.mjs';
import { addPhotos } from '../scripts/photos.mjs';

test('restaura la biblioteca si falla el movimiento final', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'graphics-swap-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const library = join(dir, 'library');
  mkdirSync(library);
  writeFileSync(join(library, 'index.html'), 'anterior');
  await assert.rejects(replaceGallery(join(dir, 'ausente'), library), { code: 'ENOENT' });
  assert.equal(readFileSync(join(library, 'index.html'), 'utf8'), 'anterior');
});

test('incorpora JPEG originales, conserva el crédito y rechaza IDs compartidos', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'graphics-photos-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const items = [];
  await addPhotos(items, dir);
  const photo = items.find(item => item.id === 'ibm-system-360');
  assert.equal(photo.status, 'review');
  assert.match(photo.credit, /Erik Pitti/);
  assert.deepEqual(readFileSync(join(dir, photo.file)), readFileSync(join('assets/photography/computing', photo.file)));
  await assert.rejects(addPhotos(items, dir), /ID repetido/);
});

test('ampliar el lote conserva las recetas; se rechazan geometrías que saldrían del plano', () => {
  assert.deepEqual(explore(15), explore(50).slice(0, 15));
  assert.throws(() => waves({ ...explore(1)[0].waves, spread: viewBox[3] }, viewBox));
});

test('repetición, originales manuales y conservación de la última salida válida', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'graphics-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(join(cwd, 'assets'));
  copyFileSync('gallery.html', join(cwd, 'gallery.html'));
  copyFileSync('assets/relevo.svg', join(cwd, 'assets/relevo.svg'));
  const run = items => {
    writeFileSync(join(cwd, 'catalog.json'), JSON.stringify(items));
    execFileSync(process.execPath, [resolve('scripts/build.mjs')], {
      cwd, stdio: 'pipe', env: { ...process.env, BRAND_DIR: resolve(process.env.BRAND_DIR || '../brand') },
    });
  };
  const read = file => readFileSync(join(cwd, 'dist/library', file));
  const [recipe] = explore(1);
  const manual = { id: 'original', title: 'Prueba', concepts: ['red'], status: 'review', source: 'relevo.svg' };
  run([recipe, manual]);
  const png = read('dark/lab-001.png');
  assert.equal(png.readUInt32BE(16), pngWidth);
  assert.equal(png.readUInt32BE(20), pngWidth * viewBox[3] / viewBox[2]);
  assert.equal(png[25], 6, 'PNG con canal alfa');
  for (const [mode, { ink }] of Object.entries(palette)) {
    assert.ok(read(`${mode}/original.svg`).includes(ink));
  }
  writeFileSync(join(cwd, 'assets/original.png'), png);
  run([recipe, { ...manual, source: 'original.png' }]);
  assert.ok(png.equals(read('original.png')));
  assert.ok(png.equals(read('dark/lab-001.png')));
  assert.throws(() => run([manual, manual]), /repetido/);
  assert.throws(() => run([{ ...manual, source: 'ausente.svg' }]), /ausente.svg/);
  const photoDir = join(cwd, 'assets/photography/computing');
  mkdirSync(photoDir, { recursive: true });
  const sheet = 'ibm-system-360.json';
  writeFileSync(join(photoDir, sheet), '{}');
  assert.throws(() => run([manual]), /required property/);
  copyFileSync(join('assets/photography/computing', sheet), join(photoDir, sheet));
  assert.throws(() => run([manual]), /ENOENT.*ibm-system-360.jpg/);
  assert.ok(png.equals(read('original.png')));
});
