import { readdir, readFile, writeFile, unlink } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const prefix = (process.env.PREVIEW_BASE || '').replace(/\/$/, '');
if (!prefix) process.exit(0);

async function visit(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await visit(path);
    else if (entry.name.endsWith('.html')) {
      const source = await readFile(path, 'utf8');
      const output = source.replace(/(href|src|action)=(['"])\/(?!\/)/g, `$1=$2${prefix}/`)
        // Social sites read these two, and would otherwise look for the preview's pages on the live site.
        .replace(/(property="og:(?:url|image)" content=")https:\/\/sanchaya\.org\//g, `$1https://sanchaya.github.io${prefix}/`);
      await writeFile(path, output);
    }
  }
}

await visit(root);
await unlink(join(root, 'CNAME')).catch(() => {});
console.log(`Prepared GitHub Pages preview under ${prefix}/; production CNAME omitted.`);
