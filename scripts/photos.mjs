import { glob, readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { checkJpeg } from './brand.mjs';

const ajv = new Ajv();
addFormats(ajv);
const schema = JSON.parse(await readFile(new URL('../schemas/photograph.schema.json', import.meta.url)));
const valid = ajv.compile(schema);

export async function addPhotos(items, dir) {
  const ids = new Set(items.map(item => item.id));
  const files = await Array.fromAsync(glob('assets/photography/**/*.json'));
  for (const file of files.sort()) {
    try {
      const photo = JSON.parse(await readFile(file));
      if (!valid(photo)) throw Error(ajv.errorsText(valid.errors));
      if (ids.has(photo.id)) throw Error(`ID repetido: ${photo.id}`);
      ids.add(photo.id);
      if (basename(file, '.json') !== photo.id || photo.file !== photo.id + '.jpg') {
        throw Error('El ID y los nombres de los archivos deben coincidir');
      }
      const bytes = await readFile(join(dirname(file), photo.file));
      if (createHash('sha256').update(bytes).digest('hex') !== photo.sha256) throw Error('SHA-256 incorrecto');
      await checkJpeg(bytes, photo.composition);
      if (photo.rights.editorialStatus === 'blocked') continue;
      await writeFile(join(dir, photo.file), bytes);
      items.push({ ...photo, type: 'photo', status: photo.rights.editorialStatus === 'pending' ? 'review' : 'approved' });
    } catch (error) {
      throw Error(`${file}: ${error.message}`);
    }
  }
}
