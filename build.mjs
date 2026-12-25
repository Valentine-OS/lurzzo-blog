import {existsSync,readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,cpSync,rmSync} from 'node:fs'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icons={
 search:'M17 17l5 5 M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',

}
const icon=id=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[id]}"/></svg>`

const covers=readdirSync('assets/capas')
const findCover=slug=>covers.find(name=>name.split('.')[0]===slug&&/^[a-z0-9-]+\.(png|webp|jpe?g|avif)$/.test(name))
const files=readdirSync('posts')
// Links only reach other posts, so a typo fails the build instead of publishing a dead link.
const links=text=>text.replace(/\[([^\]]+)\]\(#post-([a-z0-9-]+)\)/g,(_,label,slug)=>{
 if(!files.includes(slug+'.md'))throw Error('Link para postagem inexistente: '+slug)
 return `<a href="#post-${slug}">${label}</a>`
})
// WebP stores its size in the header; other formats fall back to the 1440 x 900 screen.
function size(src){
 const file=read(src)
 return file.toString('latin1',12,16)==='VP8 '?[file.readUInt16LE(26)&0x3fff,file.readUInt16LE(28)&0x3fff]:[1440,900]
}
// Code goes first and is split apart, so ** and * inside it stay literal.
const inline=text=>text.split(/(`[^`]+`)/).map((part,i)=>i%2
 ?'<code>'+part.slice(1,-1)+'</code>'
 :links(part).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[^\w*])\*([^\s*](?:[^*]*[^\s*])?)\*(?![\w*])/g,'$1<em>$2</em>')).join('')
const cells=row=>row.trim().slice(1,-1).split('|').map(cell=>inline(cell.trim()))
function table(rows){
 const align=rows[1].trim().slice(1,-1).split('|').map(cell=>cell.trim().endsWith(':')?' class="number"':'')
 const line=(row,tag)=>'<tr>'+cells(row).map((cell,i)=>`<${tag}${align[i]??''}>${cell}</${tag}>`).join('')+'</tr>'
 return `<div class="table" tabindex="0" role="group" aria-label="Tabela"><table><thead>${line(rows[0],'th')}</thead><tbody>${rows.slice(2).map(row=>line(row,'td')).join('')}</tbody></table></div>`
}
function block(x){
 const lines=x.split(/\r?\n/)
 const all=pattern=>lines.every(line=>pattern.test(line))
 if(x.startsWith('### '))return '<h4>'+inline(x.slice(4))+'</h4>'
 if(x.startsWith('## '))return '<h3>'+x.slice(3)+'</h3>'
 if(lines.length>2&&all(/^\|.*\|$/)&&/^\|[\s:|-]+\|$/.test(lines[1]))return table(lines)
 if(all(/^- /))return '<ul>'+lines.map(line=>'<li>'+inline(line.slice(2))+'</li>').join('')+'</ul>'
 if(all(/^\d+\. /))return `<ol start="${parseInt(x)}">`+lines.map(line=>'<li>'+inline(line.replace(/^\d+\. /,''))+'</li>').join('')+'</ol>'
 if(all(/^&gt; /))return '<blockquote><p>'+lines.map(line=>inline(line.slice(5))).join('<br>')+'</p></blockquote>'
 const image=x.match(/^!\[([^\]]+)\]\((assets\/telas\/[a-z0-9-]+\.(?:png|webp|jpe?g|avif)) &quot;(.+)&quot;\)$/)
 if(image){
  const [,alt,src,caption]=image
  if(!existsSync(src))throw Error('Imagem inexistente: '+src)
  const [width,height]=size(src)
  return `<figure${height>width?' class="phone"':''}><img src="${src}" alt="${alt}" loading="lazy" width="${width}" height="${height}"><figcaption>${caption}</figcaption></figure>`
 }
 // A paragraph that opens with a link to a post becomes an index entry with that post's cover.
 const cover=findCover(x.match(/^\[[^\]]+\]\(#post-([a-z0-9-]+)\)/)?.[1])
 if(cover)return `<p class="entry"><img src="assets/capas/${cover}" alt="" loading="lazy" width="72" height="72"><span>${links(x)}</span></p>`
 return '<p>'+inline(x)+'</p>'
}
// "## > Title" starts a closed section that runs until the next "## ".
function render(body){
 let html='',open=false
 for(const x of esc(body).split(/\r?\n\s*\r?\n/)){
  if(open&&x.startsWith('## ')){html+='</div></details>';open=false}
  if(x.startsWith('## &gt; ')){html+=`<details><summary>${x.slice(8)}</summary><div class="inside">`;open=true}
  else html+=block(x)
 }
 return open?html+'</div></details>':html
}

let posts=files.filter(f=>f.endsWith('.md')).map(f=>{
 const [blank,head,body]=read('posts/'+f,'utf8').trim().split(/^---\s*$/m)
 if(blank||!body?.trim()||!/^[-a-z0-9]+\.md$/.test(f))throw Error(f)
 const p=Object.fromEntries(head.trim().split(/\r?\n/).map(line=>{const i=line.indexOf(':');return [line.slice(0,i),esc(line.slice(i+1).trim())]}))
 if(!['titulo','agente','repo','data'].every(k=>p[k])||!/^\d{4}-\d\d-\d\d$/.test(p.data)||new Date(p.data).toISOString().slice(0,10)!==p.data||!/^[-\w.]+$/.test(p.repo)||(p.fonte&&!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(commit\/[a-f0-9]{7,40}|pull\/\d+)$/.test(p.fonte)))throw Error('Confira os campos de '+f)
 p.html=render(body.trim())
 p.id='post-'+f.slice(0,-3)
 p.cover=findCover(f.slice(0,-3))
 p.date=new Date(p.data).toLocaleDateString('pt-BR',{timeZone:'UTC',day:'2-digit',month:'short',year:'numeric'}).replaceAll(' de ',' ').replace('.','')
 return p
}).sort((a,b)=>b.data.localeCompare(a.data)||a.id.localeCompare(b.id))
posts=posts.filter(p=>!p.exemplo)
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
  return `<svg class="thumb symbol" aria-hidden="true" viewBox="0 0 64 64"><path d="M15 8H37L49 20V56H15ZM37 8V20H49M23 30H41M23 38H41M23 46H33"/><circle cx="32" cy="33" r="4"/></svg>`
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
<button ${posts.length?"":"hidden"} id="search" aria-label="Buscar postagens">${icon('search')}<span>Buscar</span><kbd>/</kbd></button>
<button id="theme" aria-label="Alternar tema">${icon('sun')}</button>
</div></div></header>
<main class="wrap${posts.length?"":" waiting"}">
<aside aria-hidden="true"><div class="drawing">${art.map((name,i)=>`<div class="scene${i===0?" current":""}"><img src="${image(name)}" alt=""></div>`).join("")}<i>✦</i><i>✦</i><i>✦</i></div></aside>
<div class="feed">
<div id="find" hidden><input type="search" placeholder="Buscar nas postagens" aria-label="Buscar nas postagens"><button aria-label="Fechar busca">×</button></div>
${posts.length?"":'<p class="soon">Em breve, as primeiras publicações.</p>'}
<p id="empty" hidden>Nenhuma postagem encontrada.</p>
${posts.map((p,i)=>`<article id="${p.id}" data-scene="${i%art.length}">
<div class="post-head">
${thumbnail(p)}
<div class="mini" aria-hidden="true"><img src="${image(art[i%art.length])}" alt=""></div>
<div><div class="meta"><time datetime="${p.data}">${p.date}</time><span>${p.agente}</span>
</div>
<h2><a href="#${p.id}">${p.titulo}</a></h2></div></div>${p.html}
${p.fonte?`<a class="source" href="${p.fonte}">${p.repo} ↗</a>`:''}
</article>`).join('\n')}
<footer>© Lurzzo<a href="#topo">Voltar ao topo ↑</a></footer>
</div></main>
<script src="contornos.js"></script><script src="assets/site.js"></script></body></html>`

write('dist/index.html',html)



