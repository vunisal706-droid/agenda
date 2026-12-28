// Saca de index.html las tareas del curso que valen para cualquier colegio y las guarda en tareas.json.
// Las lee Brújula Séneca. Deja fuera lo que es solo de nuestro centro: ZTS, Más Equidad, PROA+, actividades y elecciones.
const fs=require('fs');const s=fs.readFileSync('index.html','utf8').split('\n');
const a=s.findIndex(l=>l.startsWith("const W='https://webcretaria")),b=s.findIndex(l=>l.startsWith('BASE.push(...CEL)'));
if(a<0||b<a)throw new Error('No encuentro las tareas en index.html');
const el=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':el,set:()=>true,apply:()=>el});
const B=new Function('document','localStorage','window','fetch',s.slice(a,b+1).join('\n')+';return BASE')(el,{getItem:()=>null},{},()=>el);
const T=B.filter(x=>x.src==='Webcretaría'||x.src==='Agenda ED').map(x=>({m:x.m,s:x.s||0,e:x.e||0,q:x.who,t:x.t,r:x.r||''}));
if(T.length<100)throw new Error('Salen muy pocas tareas: '+T.length);
fs.writeFileSync('tareas.json','[\n'+T.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n');console.log(T.length,'tareas');
