import { mkdir, cp, readFile, writeFile, access, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const output=resolve('dist');
await mkdir(output,{recursive:true});
for(const folder of ['assets','css','js']) await cp(folder,resolve(output,folder),{recursive:true});
let html=await readFile('index.html','utf8');
const rawURL=process.env.SITE_URL;
let origin='';
if(rawURL){
  const parsed=new URL(rawURL);
  if(parsed.protocol!=='https:' || parsed.username || parsed.password || parsed.pathname!=='/' || parsed.search || parsed.hash) throw new Error('SITE_URL deve conter somente a origem HTTPS real, sem caminho, credenciais ou parâmetros.');
  origin=parsed.origin;
  html=html.replace('<!-- Canonical, og:url, og:image e sitemap são configurados no build com SITE_URL. -->', `<link rel="canonical" href="${origin}/"><meta property="og:url" content="${origin}/"><meta property="og:image" content="${origin}/assets/images/brand/logo-melo-souza-cunha.png"><meta property="og:image:alt" content="Melo Souza Cunha — Advocacia e Consultoria Jurídica"><meta name="twitter:image" content="${origin}/assets/images/brand/logo-melo-souza-cunha.png">`);
}
await writeFile(resolve(output,'index.html'),html);
await writeFile(resolve(output,'robots.txt'),`User-agent: *\nAllow: /\n${origin?`Sitemap: ${origin}/sitemap.xml\n`:''}`);
await writeFile(resolve(output,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${origin?`<url><loc>${origin}/</loc></url>`:''}</urlset>\n`);
for(const match of html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)){
  const path=match[1];
  if(/^(https?:|data:|mailto:|tel:)/.test(path))continue;
  await access(resolve(output,path));
}
const cssFiles=await readdir('css');
for(const name of cssFiles){
  const source=await readFile(`css/${name}`,'utf8');
  for(const match of source.matchAll(/(?:url\(['"]?|@import\s+['"])([^'"\)]+)(?:['"]?\)|['"])/g)){
    if(!match[1].startsWith('http')) await access(resolve(output,'css',match[1]));
  }
}
console.log(`Site estático gerado em dist/. Assets e referências locais verificados.${origin?' SEO configurado para '+origin: ' Domínio pendente: configure SITE_URL antes da publicação final.'}`);
