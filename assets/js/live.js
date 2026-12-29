(function(){
if(!window.supabase||SB_URL.indexOf('VOTRE')>-1)return;
var db=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false}}),page=location.pathname.split('/').pop()||'index.html';
function log(t){db.from('events').insert({type:t,page:page}).then()}
log('view');
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
 if(h.indexOf('wa.me')>-1)log('whatsapp');else if(!h.indexOf('tel:'))log('phone');else if(!h.indexOf('mailto:'))log('email')});
var f=document.getElementById('quote-form');if(f)f.addEventListener('submit',function(){log('form')});
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function list(t){return db.from(t).select('*').eq('visible',true).order('position').then(function(r){return r.data})}
var s=document.querySelector('.svc-cards'),p=document.querySelector('.p-grid');
if(s&&page.indexOf('services')===0)list('services').then(function(d){if(!d||!d.length)return;s.innerHTML=d.map(function(x){
 return '<article class="service service-card" id="'+esc(x.slug||'s'+x.id)+'"><figure class="service-media"><img src="'+esc(x.image)+'" alt="" loading="lazy"></figure><div class="service-body"><h2>'+esc(x.title)+'</h2><p class="lead-s">'+esc(x.description)+'</p><ul class="mini-list">'+String(x.items||'').split('\n').filter(Boolean).map(function(i){return'<li>'+esc(i)+'</li>'}).join('')+'</ul><a class="more" href="contact.html?service='+encodeURIComponent(x.title)+'">Demander un devis →</a></div></article>'}).join('')});
if(p&&page.indexOf('projets')===0)list('projects').then(function(d){if(!d||!d.length)return;p.innerHTML=d.map(function(x){
 return '<a class="p-card" href="'+esc(x.url||'projet.html?id='+x.id)+'"><img src="'+esc(x.image)+'" alt="" loading="lazy"><span class="p-body"><strong>'+esc(x.title)+'</strong><span>'+esc(x.description)+'</span><em>Voir le projet →</em></span></a>'}).join('')});
var one=document.getElementById('one');
if(one)db.from('projects').select('*').eq('id',new URLSearchParams(location.search).get('id')).eq('visible',true).maybeSingle().then(function(r){var x=r.data;if(!x){one.innerHTML='<p>Projet introuvable.</p>';return}
 one.innerHTML='<h1>'+esc(x.title)+'</h1><p>'+esc(x.description)+'</p>'+[x.image].concat(x.photos||[]).filter(Boolean).map(function(u){return'<img src="'+esc(u)+'" alt="" style="max-width:100%;margin:12px 0;border-radius:14px">'}).join('')});
db.from('contact').select('*').single().then(function(r){var c=r.data;if(!c)return;
 var n=function(v){return String(v||'').replace(/\D/g,'')};
 if(c.whatsapp)window.AMC_WA=n(c.whatsapp);if(c.email)window.AMC_MAIL=c.email;
 function swap(sel,href,old,val){if(!val)return;document.querySelectorAll(sel).forEach(function(a){
  a.setAttribute('href',href);a.childNodes.forEach(function(t){if(t.nodeType===3)t.textContent=t.textContent.replace(old,val)})})}
 var num=/\+213[\d ]+\d/;
 swap('a[href*="wa.me"]','https://wa.me/'+n(c.whatsapp),num,c.whatsapp);
 var t1=document.querySelectorAll('a[href="tel:+213770173785"]'),t2=document.querySelectorAll('a[href="tel:+213550173785"]');
 [[t1,c.phone],[t2,c.phone2]].forEach(function(g){if(!g[1])return;g[0].forEach(function(a){a.href='tel:+'+n(g[1]);a.childNodes.forEach(function(t){if(t.nodeType===3)t.textContent=t.textContent.replace(num,g[1])})})});
 swap('a[href^="mailto:"]','mailto:'+c.email,/\S+@\S+/,c.email)});
})();
