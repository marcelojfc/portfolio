import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

// Original vector artwork for the current public project selection.
const cards=[['portfolio','PORTFOLIO','Five projects. Practical ideas.','#244f9b'],['risto-lab','RISTO-LAB','Hospitality. Learning. Practice.','#244f9b'],['manzo-ai','MANZO AI','Understand. Try. Verify.','#0c615d'],['s-comodo','S-COMODO','Stories. Context. Sources.','#b13f28'],['torremolinos','TORREMOLINOS','Digital city guide / Work in progress','#67439a'],['lune-x','LUNE_X','Music. Ideas. Creative identity.','#963f6c']];
for(const [id,title,subtitle,color] of cards){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#f4f7fc"/><rect x="35" y="35" width="1130" height="560" rx="34" fill="white"/><circle cx="1100" cy="100" r="210" fill="${color}" opacity=".055"/><circle cx="1090" cy="115" r="146" fill="none" stroke="${color}" opacity=".17" stroke-width="2"/><rect x="85" y="190" width="72" height="7" rx="4" fill="${color}"/><text x="85" y="115" font-family="Arial,sans-serif" font-size="25" fill="#52647a">Marcelo Fernandez · Portfolio</text><text x="85" y="300" font-family="Arial,sans-serif" font-size="68" font-weight="700" fill="#172a42">${title}</text><text x="85" y="365" font-family="Arial,sans-serif" font-size="32" fill="${color}">${subtitle}</text><line x1="85" y1="470" x2="1115" y2="470" stroke="#e1e7f0"/><text x="85" y="535" font-family="Arial,sans-serif" font-size="25" fill="#52647a">marcelojfc.github.io/portfolio/</text></svg>`;
 await writeFile(`public/media/showcase-${id}.svg`,svg);
 await sharp(Buffer.from(svg)).png().toFile(`public/media/showcase-${id}.png`);
}
console.log('Six current portfolio sharing cards generated.');
