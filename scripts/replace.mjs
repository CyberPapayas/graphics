import { mkdir, rename, rm, rmdir } from 'node:fs/promises';
import { join } from 'node:path';

export async function replaceGallery(staged, destination) {
  const lock = destination + '.swap';
  const previous = join(lock, 'previous');
  await mkdir(lock);
  let saved = false;
  try {
    try {
      await rename(destination, previous);
      saved = true;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    try {
      await rename(staged, destination);
    } catch (error) {
      if (saved) {
        await rename(previous, destination);
        saved = false;
      }
      throw error;
    }
    if (saved) {
      await rm(previous, { recursive: true });
      saved = false;
    }
  } finally {
    if (!saved) await rmdir(lock);
  }
}
