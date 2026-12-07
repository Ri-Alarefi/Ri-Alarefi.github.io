// Builds the site into dist/ with esbuild: one JS bundle, one CSS bundle, static files copied from public/.
// `node build.mjs --serve` starts a local server with rebuild on change.
import * as esbuild from 'esbuild';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const serve = process.argv.includes('--serve');
const outdir = 'dist';

const options = {
  entryPoints: { app: 'src/main.tsx' },
  bundle: true,
  minify: !serve,
  sourcemap: serve,
  format: 'esm',
  target: ['es2020', 'chrome100', 'safari15', 'firefox100'],
  jsx: 'automatic',
  outdir: `${outdir}/assets`,
  entryNames: serve ? '[name]' : '[name]-[hash]',
  loader: { '.css': 'css' },
  define: { 'process.env.NODE_ENV': JSON.stringify(serve ? 'development' : 'production') },
  metafile: true,
  logLevel: 'info'
};

const writeHtml = async metafile => {
  const outputs = Object.keys(metafile.outputs);
  const js = outputs.find(f => f.endsWith('.js')).replace(`${outdir}/`, '');
  const css = outputs.find(f => f.endsWith('.css'))?.replace(`${outdir}/`, '');
  let html = await readFile('index.html', 'utf8');
  html = html
    .replace('<!-- CSS -->', css ? `<link rel="stylesheet" href="${css}">` : '')
    .replace('<!-- JS -->', `<script type="module" src="${js}"></script>`);
  await writeFile(`${outdir}/index.html`, html);
  // GitHub Pages serves 404.html for unknown paths; send visitors back to the home page.
  await writeFile(
    `${outdir}/404.html`,
    '<!DOCTYPE html><meta charset="utf-8"><title>Riad Al-Arefi</title><meta http-equiv="refresh" content="0; url=/"><a href="/">Riad Al-Arefi</a>'
  );
  await writeFile(`${outdir}/.nojekyll`, '');
};

await rm(outdir, { recursive: true, force: true });
await mkdir(outdir, { recursive: true });
await cp('public', outdir, { recursive: true });

if (serve) {
  const ctx = await esbuild.context({
    ...options,
    plugins: [{ name: 'html', setup: b => b.onEnd(r => r.metafile && writeHtml(r.metafile)) }]
  });
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: outdir, port: 5173 });
  console.log(`Serving on http://localhost:${port}`);
} else {
  const result = await esbuild.build(options);
  await writeHtml(result.metafile);
  const sizes = Object.entries(result.metafile.outputs).map(([f, o]) => `${f}  ${(o.bytes / 1024).toFixed(1)} KB`);
  console.log(sizes.join('\n'));
  console.log('build id', createHash('sha1').update(sizes.join()).digest('hex').slice(0, 8));
}
