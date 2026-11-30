import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url));
const pages=['index.html','mara-vey.html','tesela.html','credits.html','privacy.html'];
let checked=0;
const failures=[];
for(const page of pages){
  const source=fs.readFileSync(path.join(root,page),'utf8');
  for(const match of source.matchAll(/\b(?:href|src|data-src)="([^"#]+(?:#[^"]*)?)"/g)){
    const link=match[1];
    if(/^(?:https?:|mailto:|data:|blob:)/.test(link)) continue;
    const [file,anchor]=link.split('?')[0].split('#');
    const target=path.resolve(root,file.replace(/^\//,''));
    checked++;
    if(!fs.existsSync(target)){failures.push(`${page}: missing ${link}`);continue;}
    if(anchor&&file.endsWith('.html')){
      const html=fs.readFileSync(target,'utf8');
      if(!html.includes(`id="${anchor}"`)) failures.push(`${page}: missing anchor ${link}`);
    }
  }
  for(const match of source.matchAll(/href="#([^"]+)"/g)) if(!source.includes(`id="${match[1]}"`)) failures.push(`${page}: missing #${match[1]}`);
  if((source.match(/<h1(?:\s|>)/g)||[]).length!==1) failures.push(`${page}: expected one h1`);
  for(const match of source.matchAll(/type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
}
for(const match of fs.readFileSync(path.join(root,'portfolio.css'),'utf8').matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)) if(!fs.existsSync(path.join(root,match[1]))) failures.push(`CSS missing ${match[1]}`);
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log(`${pages.length} pages: ${checked} local resources and links checked; anchors and JSON-LD valid.`);
