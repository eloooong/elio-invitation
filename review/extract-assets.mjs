import fs from 'node:fs';

const html = fs.readFileSync('paper-cut-preview/index.html', 'utf8');
fs.mkdirSync('review/assets', { recursive: true });

let m = html.match(/<symbol id="storybook-leaves"[^>]*><image[^>]*href="data:image\/webp;base64,([A-Za-z0-9+/=]+)"/);
if (!m) throw new Error('leaves not found');
fs.writeFileSync('review/assets/leaves.webp', Buffer.from(m[1], 'base64'));

m = html.match(/--paper-grain:url\('data:image\/webp;base64,([A-Za-z0-9+/=]+)'\)/);
if (!m) throw new Error('grain not found');
fs.writeFileSync('review/assets/grain.webp', Buffer.from(m[1], 'base64'));

fs.copyFileSync('review/hero.jpg', 'review/assets/hero.jpg');
fs.copyFileSync('paper-cut-preview/assets/caprasimo.woff2', 'review/assets/caprasimo.woff2');
fs.copyFileSync('paper-cut-preview/assets/figtree.woff2', 'review/assets/figtree.woff2');
fs.copyFileSync('paper-cut-preview/assets/diorama.webp', 'review/assets/diorama.webp');

for (const f of fs.readdirSync('review/assets')) console.log(f, fs.statSync('review/assets/' + f).size);
