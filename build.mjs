import { copyFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const shared = ['index.html', 'theme.css', 'brand.css', 'brand.js', 'resources.js', 'guides.js', 'ui.js', 'amber.js', 'garden.css','catalog.js','progress.js','admin.js','pilot.css'];
const assets = [
  'films.js','films.css','amber-welcome.webp','welcome-portrait.webp','amber-welcome.mp4','whats-possible.mp4','amber-welcome.vtt','whats-possible.vtt',
  'amber-avatar.jpg', 'amber-stances.png', 'amber-pose-wave.png', 'amber-pose-point.png',
  'amber-pose-thumbsup.png', 'amber-pose-welcome.png', 'amber-pose-armscrossed.png', 'amber-pose-book.png',
  'cormorantgaramond-OFL.txt', 'dmsans-OFL.txt',
  'cormorantgaramond.woff2', 'dmsans.woff2',
  'independent-visionary-640.webp', 'logo-emblem.svg',
  'mission-intentional-foundations.webp', 'mission-transformative-events.webp',
  'partner-natulique.webp', 'philosophy-sunflower-collective-640.webp',
  'sunflower.png', 'team-faces-behind-the-growth-640.webp',
  'sculpted-gold-flower.webp', 'sculpted-gold-roots.webp', 'sculpted-gold-wordmark.webp', 'sculpted-gold-wordmark-ivory.webp', 'sculpted-gold-icon.png'
];
const names=[...shared,'accounts.html','admin.html',...assets];
mkdirSync('dist',{recursive:true});
for(const file of readdirSync('dist',{withFileTypes:true})){
 if(!names.includes(file.name)||!file.isFile())throw Error('Use a fresh build directory.');
}
for(const name of names)copyFileSync(name,'dist/'+name);
console.log('Built both roadmaps and the public admin report.');


