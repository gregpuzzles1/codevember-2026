import { cp, mkdir, rm } from 'node:fs/promises';

const dist = new URL('./dist/', import.meta.url);
await rm(dist, { recursive: true, force: true });
await mkdir(dist);
await cp(new URL('./index.html', import.meta.url), new URL('./index.html', dist));
await cp(new URL('./social-preview.png', import.meta.url), new URL('./social-preview.png', dist));
await cp(new URL('./29/', import.meta.url), new URL('./29/', dist), { recursive: true });
