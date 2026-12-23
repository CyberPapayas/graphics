import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { addPhotos } from './photos.mjs';
import { replaceGallery } from './replace.mjs';
import { join } from 'node:path';
import { explore, waves } from '../generators/waves.mjs';
import * as brand from './brand.mjs';

function validate(items) {
  if (!Array.isArray(items) || !items.length) throw Error('Catálogo vacío');
  const ids = new Set();
  for (const { id, title, concepts, status, source, waves } of items) {
    if (typeof id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || ids.has(id)) {
      throw Error(`ID inválido o repetido: ${id}`);
    }
    ids.add(id);
    if (typeof title !== 'string' || !title.trim() || !['review', 'approved'].includes(status) ||
        !Array.isArray(concepts) || !concepts.length || concepts.some(c => typeof c !== 'string' || !c.trim())) {
      throw Error(`${id}: revisa title, status y concepts`);
    }
    if (!!source === !!waves || (source && (typeof source !== 'string' || !/^[a-z0-9-]+\.(svg|png)$/.test(source)))) {
      throw Error(`${id}: indica una receta waves o un archivo SVG/PNG de assets/`);
    }
  }
}

async function build(items, dir, collection) {
  const modes = Object.keys(brand.palette);
  for (const mode of modes) await mkdir(join(dir, mode));
  let vectors = 0;
  for (const item of items) {
    const { id, source } = item;
    if (source?.endsWith('.png')) {
      await brand.checkPng(join('assets', source));
      await copyFile(join('assets', source), join(dir, `${id}.png`));
      continue;
    }
    let svg;
    try {
      svg = source ? await readFile(join('assets', source), 'utf8') : waves(item.waves, brand.viewBox);
      if (!svg.includes('currentColor')) throw Error('usa currentColor para la tinta adaptable');
      for (const mode of modes) {
        const file = join(dir, mode, `${id}.svg`);
        await writeFile(file, svg.replaceAll('currentColor', brand.palette[mode].ink));
        await brand.render(file);
      }
    } catch (error) {
      throw Error(`${id}: ${error.message}`);
    }
    vectors++;
  }
  const findings = vectors ? modes.flatMap(mode => brand.audit(join(dir, mode), mode)) : [];
  const errors = findings.filter(f => f.severity === 'error');
  if (errors.length) throw Error(`Auditoría: ${errors.length} errores. ${JSON.stringify(errors.slice(0, 3))}`);

  const graphics = items.length;
  if (collection === 'library') await addPhotos(items, dir);
  const catalog = { brand: brand.version, collection, palette: brand.palette, items };
  const json = JSON.stringify(catalog, null, 2);
  await writeFile(join(dir, 'catalog.json'), json + '\n');
  await writeFile(join(dir, 'warnings.json'), JSON.stringify(findings, null, 2) + '\n');
  const template = await readFile('gallery.html', 'utf8');
  await writeFile(join(dir, 'index.html'), template.replace('/*CATALOG*/', () => json.replaceAll('<', '\\u003c')));
  for (const file of ['fonts/SpaceGrotesk-Variable.ttf', 'fonts/SpaceGrotesk-OFL.txt',
    'fonts/IBMPlexMono-Regular.ttf', 'fonts/IBMPlexMono-OFL.txt', 'logos/imagotipo-dark.svg']) {
    await copyFile(join(brand.assets, file), join(dir, file.split('/')[1]));
  }
  const total = vectors * modes.length;
  console.log(`${items.length} recursos · ${total} SVG · ${total + graphics - vectors} PNG · ${items.length - graphics} JPEG · ${findings.length} avisos`);
}

async function main() {
  const lab = process.argv[2] === '--explore';
  const items = lab ? explore(Number(process.argv[3])) : JSON.parse(await readFile('catalog.json', 'utf8'));
  validate(items);
  const collection = lab ? 'lab' : 'library';
  const destination = `dist/${collection}`;
  await mkdir('dist', { recursive: true });
  const temp = await mkdtemp('dist/build-');
  try {
    await build(items, temp, collection);
    await replaceGallery(temp, destination);
    console.log(`${destination}/index.html · brand ${brand.version}`);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
