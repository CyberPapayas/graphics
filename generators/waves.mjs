// Una curva central y un haz de líneas. La envolvente cambia de signo
// en cada cruce; la fase abre el haz hacia ambos lados de la curva.
export function waves({ lines, amplitude, cycles, spread, twist, phase }, [x, y, width, height]) {
  if (!Number.isInteger(lines) || lines < 2 || lines > 64 ||
      ![amplitude, cycles, spread, twist, phase].every(Number.isFinite) ||
      amplitude < 0 || spread <= 0 || amplitude + spread > height / 2 - 12 ||
      cycles <= 0 || cycles > 6 || twist < 0 || twist > 6) {
    throw Error('Parámetros de ondas fuera de rango o incompletos');
  }
  const paths = [];
  for (let i = 0; i < lines; i++) {
    const offset = 2 * i / (lines - 1) - 1;
    const points = [];
    for (let j = 0; j <= 120; j++) {
      const t = j / 120;
      const center = amplitude * Math.sin(2 * Math.PI * cycles * t + offset * phase);
      const envelope = spread * offset * Math.cos(Math.PI * twist * t);
      const px = x + 18 + t * (width - 36);
      const py = y + height / 2 + center + envelope;
      points.push(`${+px.toFixed(2)},${+py.toFixed(2)}`);
    }
    paths.push(`    <path d="M${points.join(' ')}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${x} ${y} ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">Haz de ondas</title>
  <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
${paths.join('\n')}
  </g>
</svg>\n`;
}

// Una posición del lote conserva su receta al aumentar la cantidad.
export function explore(count) {
  if (!Number.isInteger(count) || count < 1 || count > 500) {
    throw Error('Uso: npm run explore -- <cantidad de 1 a 500>');
  }
  return Array.from({ length: count }, (_, i) => ({
    id: `lab-${String(i + 1).padStart(3, '0')}`,
    title: `Estudio ${i + 1}`,
    concepts: ['ondas', 'señal'],
    status: 'review',
    waves: {
      lines: 9 + (i * 7) % 23,
      amplitude: 30 + (i * 31) % 81,
      cycles: 0.5 + (i * 3) % 11 / 4,
      spread: 52 + (i * 17) % 60,
      twist: i % 5,
      phase: (i * 11) % 19 / 10,
    },
  }));
}
