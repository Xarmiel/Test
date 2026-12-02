import {cpSync,existsSync,mkdirSync,readFileSync,writeFileSync,lstatSync} from 'node:fs';
import {resolve,join,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const [code,seat,dest]=process.argv.slice(2);
if(!code||!/^[A-Za-z0-9_-]{3,40}$/.test(code)||!/^\d{1,3}$/.test(seat||'')||!dest){
  console.error('Uso: npm run entrega -- CODIGO PUESTO "RUTA_DESTINO"');process.exit(2);
}
const root=dirname(fileURLToPath(import.meta.url)); const outbase=resolve(dest);
if(outbase===root||outbase.startsWith(root+sep)){console.error('La copia debe guardarse FUERA del proyecto.');process.exit(2)}
const config=JSON.parse(readFileSync(join(root,'variante.json'),'utf8'));
const n=Number(seat); const esperado='ABCD'[(Math.floor((n-1)/4)+(n-1)%4)%4];
if(!Number.isInteger(n)||n<1||n>160||config.puesto!==n||config.variante!==esperado){
  console.error(`Puesto / variante no coinciden. Ejecuta antes: npm run puesto -- ${seat}`);process.exit(2);
}
const stamp=new Date().toISOString().replace(/[:.]/g,'-');
const name=`${code}_puesto${seat}_${stamp}`;const out=join(outbase,name);
mkdirSync(out,{recursive:true});
for(const item of ['src','server','index.html','package.json','iniciar.mjs','vite.config.js','variante.json','configurar-puesto.mjs','entregar-codigo.mjs','GUIA_VISUAL_SIN_REACT.html']){
  const from=join(root,item); if(!existsSync(from))continue;
  // No seguir enlaces fuera del proyecto ni copiar node_modules.
  cpSync(from,join(out,item),{recursive:true,filter:p=>!lstatSync(p).isSymbolicLink()&&!p.includes('node_modules')&&!p.includes('/.git/')&&!p.includes('\\.git\\')});
}
const variant=config;
writeFileSync(join(out,'ENTREGA.json'),JSON.stringify({codigo:code,puesto:Number(seat),variante:variant.variante,fecha:new Date().toISOString()},null,2));
console.log(`Copia guardada: ${out}`);
