import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const ids=['risto-lab','manzo-ai','s-comodo','torremolinos','lune-x'];
const sitemap=readFileSync('out/sitemap.xml','utf8');
for(const prefix of ['', 'it/', 'es/']){
 for(const route of ['', 'projects/', 'links/']){
  const file=`out/${prefix}${route}index.html`;const html=readFileSync(file,'utf8');
  assert.deepEqual([...html.matchAll(/data-showcase-project="([^"]+)"/g)].map(match=>match[1]),ids,file);
  const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||'';
  const visible=main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,' ');
  assert.doesNotMatch(visible,/Villa All|Prometeus|VERUM|OIKO|HACCP SMART/,file);
 }
 for(const id of ids){
  const file=`out/${prefix}projects/${id}/index.html`;assert.ok(existsSync(file),file);
  const html=readFileSync(file,'utf8');assert.ok(html.includes(`data-project-story="${id}"`),file);
  assert.match(html,/Astro|Python|Jekyll|Node\.js|JavaScript/,file);
  if(id==='torremolinos')assert.match(html,/Work in progress/,file);
  assert.ok(sitemap.includes(`https://marcelojfc.github.io/portfolio/${prefix}projects/${id}/`));
 }
 for(const id of ['prometeus','verum','villa-pitosfori']){
  const html=readFileSync(`out/${prefix}projects/${id}/index.html`,'utf8');
  assert.match(html,/<meta name="robots" content="noindex, follow"/);
  assert.ok(!sitemap.includes(`/projects/${id}/`));
 }
 for(const route of ['services/','resources/','recruiter/']){
  const html=readFileSync(`out/${prefix}${route}index.html`,'utf8');
  assert.doesNotMatch(html,/<a[^>]+href="[^"]*\/(?:projects\/(?:verum|prometeus|villa-pitosfori)|lab|library|cases)\//,route);
 }
}
console.log('Five projects, RISTO-LAB first, narrative/technology, WIP and archive exclusion verified in all three languages.');
