import { copyFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const shared = ['index.html', 'theme.css', 'resources.js', 'guides.js', 'ui.js', 'amber.js', 'garden.css'];
const assets = [
  'amber-avatar.jpg', 'amber-pose-wave.png', 'amber-pose-point.png',
  'cormorantgaramond-OFL.txt', 'dmsans-OFL.txt',
  'cormorantgaramond.woff2', 'dmsans.woff2',
  'independent-visionary-640.webp', 'logo-emblem.svg',
  'mission-intentional-foundations.webp', 'mission-transformative-events.webp',
  'partner-natulique.webp', 'philosophy-sunflower-collective-640.webp',
  'sunflower.png', 'team-faces-behind-the-growth-640.webp'
];
// Refuse stale output without deleting any existing files.
const allowed = new Map([
  ['dist', [...shared, 'accounts', 'assets']],
  ['dist/accounts', ['index.html']],
  ['dist/assets', assets]
]);
for (const [dir, names] of allowed) {
  if (!existsSync(dir)) continue;
  for (const item of readdirSync(dir, {withFileTypes:true})) {
    const folder = allowed.has(dir + '/' + item.name);
    if (!names.includes(item.name) || !(folder ? item.isDirectory() : item.isFile())) {
      throw new Error('Unexpected output entry. Build in a fresh checkout. Check ' + dir + '/' + item.name);
    }
  }
}
for (const dir of ['dist/accounts', 'dist/assets']) mkdirSync(dir, { recursive: true });
for (const name of shared) copyFileSync(name, 'dist/' + name);
copyFileSync('accounts.html', 'dist/accounts/index.html');
for (const name of assets) copyFileSync(name, 'dist/assets/' + name);
console.log('Built the two roadmaps in dist/.');

