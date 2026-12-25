const $=s=>document.querySelector(s)
$('#theme').onclick=()=>{
  document.body.classList.toggle('light')
  try{localStorage.theme=document.body.classList.contains('light')?'light':'dark'}catch{}
}
const find=$('#find'), input=$('input')
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const posts=[...document.querySelectorAll('article')].map(post=>[post,norm(post.textContent)])
const sections=[...document.querySelectorAll('details')].map(section=>[section,norm(section.textContent)])
input.oninput=()=>{
  const q=norm(input.value.trim())
  for(const [post,text] of posts)post.hidden=!text.includes(q)
  $('#empty').hidden=!!$('article:not([hidden])')
  // Show matches inside closed sections, and close again only what the search opened.
  for(const [section,text] of sections){
    const match=q.length>2&&text.includes(q)
    if(match&&!section.open){section.open=true;section.dataset.found=''}
    else if(!match&&'found' in section.dataset){section.open=false;delete section.dataset.found}
  }
}
function toggleSearch(open){
  find.hidden=!open
  queueReading()
  if(open){input.focus();find.scrollIntoView({block:'nearest'})}
  else{input.value='';input.oninput();$('#search').focus()}
}
$('#search').onclick=()=>toggleSearch(find.hidden)
$('#find button').onclick=()=>toggleSearch(false)
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&document.activeElement!==input&&!e.ctrlKey&&!e.metaKey){e.preventDefault();toggleSearch(true)}
  if(e.key==='Escape'&&!find.hidden)toggleSearch(false)
})
window.addEventListener('hashchange',()=>{
  const post=document.getElementById(location.hash.slice(1))
  if(post?.hidden){toggleSearch(false);post.scrollIntoView()}
})

const drawing=$('.drawing'), scenes=[...drawing.querySelectorAll('.scene')]
let opened=false, current=null, scheduled=false
function followReading(){
  scheduled=false
  // Shift the reading point toward the bottom so the final post can also activate.
  const range=document.documentElement.scrollHeight-innerHeight
  const progress=range>0?Math.min(1,Math.max(0,scrollY/range)):0
  const focus=innerHeight*(.18+.72*progress)
  let next=null
  for(const [post] of posts){
    if(post.hidden)continue
    if(next && post.getBoundingClientRect().top>focus)break
    next=post
  }
  if(!next||next===current)return
  const index=Number(next.dataset.scene)
  $('.scene.current').classList.remove('current')
  scenes[index].classList.add('current')
  stopGlow()
  if (!document.body.hasAttribute('data-first-only') || (!opened && next===posts[0][0])) {
    const target=drawing.offsetWidth?scenes[index]:next.querySelector('.mini')
    startGlow(target,shapes[index])
  }
  opened=true
  current=next
}
function queueReading(){
  if(!scheduled){scheduled=true;requestAnimationFrame(followReading)}
}
addEventListener('scroll',queueReading,{passive:true})
addEventListener('resize',queueReading)
new ResizeObserver(queueReading).observe($('.feed'))
input.addEventListener('input',queueReading)
queueReading()

// Adapted from the Caderno's contornoVivo. Each subpath draws independently.
// Group nearby cooling times so a detailed illustration needs fewer opacity layers.
let stopGlow=()=>{}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
reduced.addEventListener('change',()=>stopGlow())
function startGlow(target,shape){
  if(reduced.matches||!target.offsetWidth)return
  function el(tag,attrs,parent){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag)
    for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value)
    parent?.appendChild(node)
    return node
  }
  const svg=el('svg',{viewBox:shape.box})
  const height=Number(shape.box.split(' ')[3])
  const mask=el('mask',{id:'reveal',maskUnits:'userSpaceOnUse',x:0,y:0,width:'100%',height:'100%',fill:'white'},el('defs',{},svg))
  el('path',{d:shape.d,class:'ink','fill-rule':'evenodd',mask:'url(#reveal)'},svg)
  const wires=el('g',{class:'filaments'},svg)
  const groups=new Map()
  for(const d of shape.d.split(/(?=M)/)){
    const y=Number(d.match(/^M\s*[\d.-]+[\s,]+([\d.-]+)/)?.[1]||0)/height
    const cool=1450+40*Math.round((1000*y+Math.random()*140)/40)
    if(!groups.has(cool))groups.set(cool,{parts:[],g:el('g',{style:'--cool:'+cool+'ms'},wires)})
    const group=groups.get(cool)
    group.parts.push(d)
    if(d.length>=40)el('path',{d,pathLength:1,style:'--start:'+Math.round(350*y)+'ms'},group.g)
  }
  for(const [cool,group] of groups)el('path',{d:group.parts.join(' '),style:'--cool:'+cool+'ms'},mask)
  target.appendChild(svg)
  target.classList.add('tracing')
  const timer=setTimeout(()=>stopGlow(),3500)
  stopGlow=()=>{
    clearTimeout(timer)
    target.classList.remove('tracing')
    svg.remove()
    stopGlow=()=>{}
  }
}



if(!posts.length)startGlow(scenes[0],shapes[0])
