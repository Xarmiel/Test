import http from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname,join } from 'node:path';
const here=dirname(fileURLToPath(import.meta.url));
const asignacion=JSON.parse(readFileSync(join(here,'../variante.json'),'utf8'));
const escenarios=JSON.parse(readFileSync(join(here,'../src/data/escenarios.json'),'utf8'));
const caso=escenarios[asignacion.variante]||escenarios.A;
const datos=caso.registros;
let solicitudes=structuredClone(datos);
let siguiente=Number(datos[0].id.replace('SC-',''))+1;
const port=Number(process.env.API_PORT||4318);
function reply(res,status,body){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'GET,POST,OPTIONS'});res.end(JSON.stringify(body));}
const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,`http://127.0.0.1:${port}`);
  if(req.method==='OPTIONS')return reply(res,204,{});
  if(url.pathname==='/api/health')return reply(res,200,{ok:true,registros:solicitudes.length});
  if(url.pathname!=='/api/solicitudes')return reply(res,404,{error:'Ruta no encontrada'});
  if(req.method==='GET'){
    await new Promise(resolve=>setTimeout(resolve,450));
    if(url.searchParams.get('fallo')==='1')return reply(res,503,{error:'Servicio temporalmente no disponible'});
    return reply(res,200,solicitudes);
  }
  if(req.method==='POST'){
    let raw='';for await(const block of req){raw+=block;if(raw.length>8000)return reply(res,413,{error:'Solicitud demasiado grande'});}
    let input;try{input=JSON.parse(raw);}catch{return reply(res,400,{error:'El cuerpo debe ser JSON'});}
    const titulo=String(input?.titulo||'').trim();
    const area=String(input?.area||'');
    const prioridad=String(input?.prioridad||'');
    if(titulo.length<5||titulo.length>100||!['Tecnología','Biblioteca','Laboratorios','Servicios académicos'].includes(area)||!['Alta','Media','Baja'].includes(prioridad))
      return reply(res,400,{error:'Revisa título (5-100 caracteres), área y prioridad'});
    const nuevo={id:`SC-${siguiente++}`,titulo,area,prioridad,detalle:String(input?.detalle||'').trim().slice(0,500),estado:'Pendiente',fecha:'Hoy',responsable:'Mesa de servicios'};
    solicitudes=[nuevo,...solicitudes];return reply(res,201,nuevo);
  }
  return reply(res,405,{error:'Método no permitido'});
});
server.listen(port,'127.0.0.1',()=>console.log(`API local: http://127.0.0.1:${port}/api/health`));
