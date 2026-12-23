// Las herramientas de brand no se incluyen en el tarball de activos.
// Este es el único punto de integración con el checkout de desarrollo.
import { createRequire } from 'node:module';
import { basename, join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve(process.env.BRAND_DIR || '../brand');
const brand = createRequire(join(root, 'package.json'));
let metadata;
try {
  metadata = brand('./package.json');
  brand.resolve('sharp');
} catch {
  throw Error(`Se necesita el repositorio brand con npm ci en ${root}. Consulta README.md o define BRAND_DIR.`);
}
if (metadata.name !== '@cyberpapayas/brand') throw Error(`BRAND_DIR inválido: ${root}`);
const sharp = brand('sharp');
const { renderAsset } = brand('./tools/render-assets.mjs');
const { loadTokens } = brand('./tools/svg-audit/lib/tokens.mjs');
const { toHex } = brand('./tools/svg-audit/lib/color.mjs');
const { colors, modes } = loadTokens();
const catalog = brand('./assets/supergraphics/catalog.json');

export const version = metadata.version;
export const viewBox = catalog.defaults.viewBox;
export const pngWidth = brand('./identity/visual.json').referenceFormats.feed.widthPx;
export const assets = join(root, 'assets');
export const palette = Object.fromEntries(Object.entries(catalog.colorModes).map(([mode, roles]) =>
  [mode, { ink: toHex(colors.get(roles['--sg-ink'])), background: toHex(modes[mode]) }]
));

export async function render(file) {
  await renderAsset(file, { sharp, formats: ['png'], width: pngWidth });
}

export async function checkPng(file) {
  const image = sharp(file);
  const { format, width, height } = await image.metadata();
  if (format !== 'png' || width * viewBox[3] !== height * viewBox[2]) {
    throw Error(`${file}: se esperaba un PNG de proporción ${viewBox[2]}:${viewBox[3]}`);
  }
  await image.stats();
}

export async function checkJpeg(bytes, dimensions) {
  const { format, width, height } = await sharp(bytes).metadata();
  if (format !== 'jpeg' || width !== dimensions.width || height !== dimensions.height) {
    throw Error('Formato JPEG o dimensiones incorrectos');
  }
}

export function audit(directory, mode) {
  const result = execFileSync(process.execPath, [
    join(root, 'tools/svg-audit/audit.mjs'), directory,
    '--modes', mode, '--sizes', `320,${viewBox[2]}`, '--json',
  ], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const { files } = JSON.parse(result);
  for (const { file, viewBox: box } of files) {
    if (box?.join(' ') !== viewBox.join(' ')) {
      throw Error(`${basename(file)}: se esperaba viewBox="${viewBox.join(' ')}"`);
    }
  }
  return files.flatMap(({ file, findings }) => findings
    .filter(f => f.severity !== 'info')
    .map(f => ({ file: `${mode}/${basename(file)}`, ...f })));
}
