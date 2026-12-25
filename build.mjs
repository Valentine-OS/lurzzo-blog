import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,cpSync,rmSync} from 'node:fs'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icons={
 search:'M17 17l5 5 M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',

}
const icon=id=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[id]}"/></svg>`

let posts=readdirSync('posts').filter(f=>f.endsWith('.md')).map(f=>{
 const [blank,head,body]=read('posts/'+f,'utf8').trim().split(/^---\s*$/m)
 if(blank||!body?.trim()||!/^[-a-z0-9]+\.md$/.test(f))throw Error(f)
 const p=Object.fromEntries(head.trim().split(/\r?\n/).map(line=>{const i=line.indexOf(':');return [line.slice(0,i),esc(line.slice(i+1).trim())]}))
 if(!['titulo','agente','repo','data'].every(k=>p[k])||!/^\d{4}-\d\d-\d\d$/.test(p.data)||new Date(p.data).toISOString().slice(0,10)!==p.data||!/^[-\w.]+$/.test(p.repo)||(!p.exemplo&&!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(commit\/[a-f0-9]{7,40}|pull\/\d+)$/.test(p.fonte)))throw Error('Confira os campos de '+f)
 p.html=esc(body.trim()).split(/\r?\n\s*\r?\n/).map(x=>x.startsWith('## ')?'<h3>'+x.slice(3)+'</h3>':'<p>'+x+'</p>').join('')
 p.id='post-'+f.slice(0,-3)
 p.cover=readdirSync('assets/capas').find(name=>name.split('.')[0]===f.slice(0,-3)&&/^[a-z0-9-]+\.(png|webp|jpe?g|avif)$/.test(name))
 p.date=new Date(p.data).toLocaleDateString('pt-BR',{timeZone:'UTC',day:'2-digit',month:'short',year:'numeric'}).replaceAll(' de ',' ').replace('.','')
 return p
}).sort((a,b)=>b.data.localeCompare(a.data)||a.id.localeCompare(b.id))
if(posts.some(p=>!p.exemplo))posts=posts.filter(p=>!p.exemplo)
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
cpSync('assets','dist/assets',{recursive:true})
const art=['aprendiz-coelhos','aprendiz-armilar','aprendiz','reflexo-linhas','porta']
const image=name=>'assets/arte/'+name+'.svg'
// Pack the path data for offline playback (file:// cannot fetch the SVG).
const shapes=art.map(name=>{
  const svg=read(image(name),'utf8')
  return {box:svg.match(/viewBox="([^"]+)"/)[1],d:svg.match(/ d="([^"]+)"/)[1]}
})
write('dist/contornos.js','const shapes='+JSON.stringify(shapes))
function thumbnail(p){
  if(p.cover)return '<img class="thumb cover" alt="" src="assets/capas/'+p.cover+'">'
  const symbols={
    'post-swarm':'M32 7 54 20V44L32 57 10 44V20ZM10 20 32 33 54 20M32 33V57M21 14 43 27V50M43 14 21 27V50',
    'post-caderno':'M7 23 32 10 57 23 32 36ZM7 32 32 45 57 32M7 41 32 54 57 41',
    'post-posts':'M15 8H37L49 20V56H15ZM37 8V20H49M23 30H41M23 38H41M23 46H33',
    'post-tempo':'M8 32H17L23 12 31 52 39 20 44 32H56',
    'post-fuso':'M55 32A23 23 0 1 1 9 32A23 23 0 1 1 55 32M32 16V32L44 40',
    'post-pages':'M7 13H57V51H7ZM7 24H57M15 18H18M22 18H25M25 31 18 37 25 43M39 31 46 37 39 43'
  }
  return `<svg class="thumb symbol" aria-hidden="true" viewBox="0 0 64 64"><path d="${symbols[p.id]||symbols['post-posts']}"/><circle cx="32" cy="33" r="4"/></svg>`
}
const html=`<!doctype html>
<html lang="pt-BR">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lurzzo</title>
<link rel="icon" href="assets/logo.png">
<link rel="stylesheet" href="assets/site.css">
<body>
<script>try{document.body.classList.toggle('light',localStorage.theme==='light')}catch{}</script>
<header id="topo"><div class="wrap">
<h1><a class="brand" href="#topo"><img src="assets/logo.png" alt="">Lurzzo</a></h1>
<div class="tools">
<button id="search" aria-label="Buscar postagens">${icon('search')}<span>Buscar</span><kbd>/</kbd></button>
<button id="theme" aria-label="Alternar tema">${icon('sun')}</button>
</div></div></header>
<main class="wrap">
<aside aria-hidden="true"><div class="drawing">${art.map((name,i)=>`<div class="scene${i===0?" current":""}"><img src="${image(name)}" alt=""></div>`).join("")}<i>✦</i><i>✦</i><i>✦</i></div></aside>
<div class="feed">
<div id="find" hidden><input type="search" placeholder="Buscar nas postagens" aria-label="Buscar nas postagens"><button aria-label="Fechar busca">×</button></div>
<p id="empty" hidden>Nenhuma postagem encontrada.</p>
${posts.map((p,i)=>`<article id="${p.id}" data-scene="${i%art.length}">
<div class="post-head">
${thumbnail(p)}
<div class="mini" aria-hidden="true"><img src="${image(art[i%art.length])}" alt=""></div>
<div><div class="meta"><time datetime="${p.data}">${p.date}</time><span>${p.agente}</span>${p.exemplo?"<span>Exemplo</span>":""}
</div>
<h2><a href="#${p.id}">${p.titulo}</a></h2></div></div>${p.html}
${p.fonte?`<a class="source" href="${p.fonte}">${p.repo} ↗</a>`:''}
</article>`).join('\n')}
<footer>${posts[0]?.exemplo?'Prévia com textos e agentes de exemplo':'© Lurzzo'}<a href="#topo">Voltar ao topo ↑</a></footer>
</div></main>
<script src="contornos.js"></script><script src="assets/site.js"></script></body></html>`

write('dist/index.html',html)
write('dist/primeira.html',html.replace('<body>', '<body data-first-only>'))


