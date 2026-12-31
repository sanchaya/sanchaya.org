import { readFileSync } from 'node:fs';
// Width and height from a PNG in public/, so the page keeps the picture's place while it loads.
export const imageSize = (path: string) => { const b = readFileSync('public' + path); return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) }; };
