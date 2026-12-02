import {readFileSync,writeFileSync} from 'node:fs';
const seat=Number(process.argv[2]);
if (!Number.isInteger(seat)||seat<1||seat>160){console.error('Indica un puesto válido: npm run puesto -- 12');process.exit(2)}
const row=Math.floor((seat-1)/4), col=(seat-1)%4;
const variant='ABCD'[(row+col)%4];
writeFileSync(new URL('./variante.json',import.meta.url),JSON.stringify({variante:variant,puesto:seat},null,2)+'\n');
console.log(`Puesto ${seat} · Variante ${variant}. Ahora ejecuta npm run dev.`);
