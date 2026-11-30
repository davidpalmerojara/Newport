import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(fileURLToPath(new URL('..',import.meta.url)));
const out=path.join(root,'dist');
// The output is an explicit public allowlist. Research, Blender sources, CV
// source and development tools can never enter the deployment directory.
await fs.mkdir(out,{recursive:true});
const files=['index.html','mara-vey.html','tesela.html','paxl.html','picklet.html','privacy.html','credits.html','404.html','portfolio.css','portfolio.js','cinema.css','plates.js','mara-demo.js','mara-entry.js','mara-exit.js','mara-mosaic.js','styles.css','script.js','legal.js','_headers','_redirects','robots.txt','sitemap.xml','llms.txt','site.webmanifest','favicon.svg','apple-touch-icon.png','icon-192.png','icon-512.png'];
for(const file of files) await fs.copyFile(path.join(root,file),path.join(out,file));
await fs.cp(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
await fs.mkdir(path.join(out,'output/pdf'),{recursive:true});
for(const lang of ['es','en']) await fs.copyFile(path.join(root,`output/pdf/david-palmero-jara-cv-${lang}.pdf`),path.join(out,`output/pdf/david-palmero-jara-cv-${lang}.pdf`));
const entries=await fs.readdir(out);
if(entries.some(entry=>entry.startsWith('.')||['production','cv','node_modules'].includes(entry))) throw new Error('Unexpected private source in dist');
console.log(`Built static site in ${out}. No deployment performed.`);
