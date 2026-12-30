const $ = selector => document.querySelector(selector)
const main = $('main')
const pages = {about:'About',projects:'Projects',experience:'Experience',certifications:'Certifications',resume:'Résumé',contact:'Contact'}
const external = (url,text) => `<a class="action" href="${url}" target="_blank" rel="noopener">${text} ↗</a>`
const cover = p => `<div class="album"><i></i><img src="${p.art}.png" alt=""></div>`
let list = false
function library(){
 return `<div class="bar"><h1><img class="title" src="projects.png" alt="Projects"></h1>
 <div class="toggle"><button data-mode="grid" aria-label="Grid view" aria-pressed="${!list}">⊞</button><button data-mode="list" aria-label="List view" aria-pressed="${list}">☰</button></div></div>
 <div class="records ${list?'list':''}">${projects.map(p=>`<a href="#project/${p.id}">${cover(p)}<div><h2>${p.title}</h2><small>${p.tools}</small></div></a>`).join('')}</div>`
}
function detail(p){
 return `<a class="back" href="#projects">← All projects</a><h1>${p.title}</h1><div class="split detail">${cover(p)}
 <div><h3>${p.intro}</h3><p>${p.detail}</p><small>${p.tools}</small><br>
 <div class="project-links">${p.demo?external(p.demo,p.demoLabel||'Live demo'):''}${p.repo?external(p.repo,'View on GitHub'):''}${p.tester?external(p.tester,'Scan a policy'):''}${p.policy?external(p.policy,'Privacy policy'):''}</div>
</div></div>`
}
function page(key){
 switch(key){
 case 'about':return `<div class="split about"><div><h1>Hey, I'm Addison!</h1>${bio.map(x=>`<p>${x}</p>`).join('')}<a class="action" href="#projects">View projects ↗</a></div><div class="portrait"><img src="portrait.jpg" alt="Addison Lewis"></div></div>`
 case 'experience':return '<h1>Experience</h1>'+experience.map(([when,city,org,role,bullets])=>`<article><small>${when}<span>${city}</span></small><div><h2>${org}</h2><strong>${role}</strong><ul>${bullets.map(point=>`<li>${point}</li>`).join('')}</ul></div></article>`).join('')
 case 'certifications':return '<h1>Certifications</h1><div class="tickets">'+certificates.map(([name,issuer,date,file])=>`<a href="${file}" target="_blank" rel="noopener"><small>★ &nbsp; ${date ? 'Completed '+date : 'Course completed'}</small><h2>${name}</h2><p>${issuer}</p><u>${file.startsWith('https:') ? 'Verify credential' : 'View certificate (PDF)'} ↗</u></a>`).join('')+'</div>'
 case 'resume':return `<div class="bar"><h1>Résumé</h1><a class="action" href="${resume}" download>Download PDF ↓</a></div><object data="${resume}" type="application/pdf"><a href="${resume}">Open résumé PDF ↗</a></object><a href="${resume}" target="_blank" rel="noopener">Open in a new tab ↗</a>`
 case 'contact':return `<div class="split contact"><div><h1>Let’s talk</h1><a href="mailto:${email}">${email} ↗</a><a href="${linkedin}">LinkedIn ↗</a><a href="${github}">GitHub ↗</a></div><img src="contact.png" alt=""></div>`
 default:return library()
 }
}
function render(){
 const [key,id]=location.hash.slice(1).split('/')
 const p=key==='project'&&projects.find(x=>x.id===id)
 const active=p?'projects':Object.hasOwn(pages,key)?key:'about'
 document.title=(p?p.title:pages[active])+' • Addison Lewis'
 $('nav').innerHTML=Object.entries(pages).map(([k,v])=>`<a href="#${k}" ${active===k?'aria-current="page"':''}>${v}</a>`).join('')
 main.innerHTML=p?detail(p):page(active)
 main.focus({preventScroll:true})
 window.scrollTo(0,0)
}
main.onclick=e=>{
 const mode=e.target.dataset.mode
 if(mode){list=mode==='list';main.innerHTML=library();$('[data-mode='+mode+']').focus()}
}
window.addEventListener('hashchange',render)
render()

// Keep the selected Spotify embed mounted across page changes.
let song=0
const queue=$('#queue'), playlist=$('#playlist')
function showList(open){
 playlist.hidden=!open
 queue.setAttribute('aria-expanded',String(open))
 queue.innerHTML='☷ Addison’s Mix <small>'+tracks.length+' tracks '+(open?'▾':'▴')+'</small>'
}
function selectTrack(index){
 song=(index+tracks.length)%tracks.length
 const [title,artist,id]=tracks[song]
 $('#player').innerHTML=`<iframe title="Listen to ${title} by ${artist}" src="https://open.spotify.com/embed/track/${id}?theme=0" width="100%" height="80" allow="encrypted-media; fullscreen; picture-in-picture"></iframe>`
 $('#spotify').href='https://open.spotify.com/track/'+id
 playlist.innerHTML=tracks.map(([name,by],i)=>`<button data-index="${i}" aria-current="${i===song}"><span>${String(i+1).padStart(2,'0')}</span><b>${name}</b><small>${by}</small></button>`).join('')
 showList(false)
}
queue.onclick=()=>showList(playlist.hidden)
playlist.onclick=e=>{
 const row=e.target.closest('button')
 if(row){selectTrack(Number(row.dataset.index));queue.focus()}
}
$('#prev').onclick=()=>selectTrack(song-1)
$('#next').onclick=()=>selectTrack(song+1)
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!playlist.hidden){showList(false);queue.focus()}
})
window.addEventListener('click',e=>{if(!e.target.closest('footer'))showList(false)})
selectTrack(0)
