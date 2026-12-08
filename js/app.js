(function(){
var MAP="https://www.google.com/maps/search/?api=1&query=AVENOOR+Jabborov+Rasulov+9+Dushanbe";
var D=[
{n:"Мизи ошхона",h:170,r:400/220,t:"Миз бо андозаи ошхонаи шумо сохта мешавад. Мавод, ранг ва шакли пойҳо бо шумо мувофиқа мешаванд, то миз ба хона мувофиқ бошад.",
 s:'<g><rect x="20" y="40" width="360" height="22" rx="4" fill="#c98f52"/><rect x="20" y="58" width="360" height="6" fill="#8f5c2c"/><rect x="40" y="64" width="320" height="14" fill="#a8703a"/><path d="M52 78h24l-8 130H58zM324 78h24l-6 130h-10zM98 78h14l-2 110h-8zM288 78h14l-4 110h-8z" fill="#8f5c2c"/><rect x="20" y="40" width="360" height="5" fill="#e3b178" opacity=".7"/></g>'},
{n:"Кат",h:230,r:440/260,t:"Кат бо тахтаи сар ва пойгоҳи мустаҳкам аз рӯи андозаи матраси шумо сохта мешавад. Ранг ва шакли тахтаи сарро худатон интихоб мекунед.",
 s:'<g><rect x="30" y="20" width="380" height="120" rx="10" fill="#a8703a"/><rect x="48" y="36" width="344" height="88" rx="6" fill="#c98f52"/><rect x="20" y="130" width="400" height="60" rx="8" fill="#e8dccb"/><ellipse cx="120" cy="124" rx="62" ry="20" fill="#f3e9da"/><ellipse cx="320" cy="124" rx="62" ry="20" fill="#f3e9da"/><rect x="10" y="176" width="420" height="40" rx="6" fill="#8f5c2c"/><rect x="24" y="214" width="26" height="40" fill="#5a3a22"/><rect x="390" y="214" width="26" height="40" fill="#5a3a22"/></g>'},
{n:"Диван",h:190,r:440/200,t:"Диван барои меҳмонхонаи шумо бо андоза ва матои дилхоҳ сохта мешавад. Асоси чӯбин ва болиштҳо аз рӯи хоҳиши шумо ҳамоҳанг карда мешаванд.",
 s:'<g><rect x="30" y="30" width="380" height="100" rx="26" fill="#b0763c"/><rect x="10" y="80" width="64" height="90" rx="20" fill="#9a6230"/><rect x="366" y="80" width="64" height="90" rx="20" fill="#9a6230"/><rect x="64" y="90" width="150" height="62" rx="14" fill="#c98f52"/><rect x="226" y="90" width="150" height="62" rx="14" fill="#c98f52"/><rect x="40" y="168" width="14" height="28" fill="#4a2f1b"/><rect x="386" y="168" width="14" height="28" fill="#4a2f1b"/><rect x="64" y="90" width="150" height="6" fill="#e3b178" opacity=".7"/></g>'},
{n:"Шкафи китоб",h:400,r:260/400,t:"Шкафи китобу ҳуҷҷатҳо барои идора ё хона. Миқдори рафҳо, баландӣ ва ранг аз рӯи ҷойи шумо ҳисоб карда мешаванд.",
 s:'<g><rect x="10" y="10" width="240" height="380" rx="6" fill="#8f5c2c"/><rect x="24" y="24" width="212" height="352" fill="#14100d"/><g fill="#c98f52"><rect x="24" y="116" width="212" height="8"/><rect x="24" y="210" width="212" height="8"/><rect x="24" y="304" width="212" height="8"/></g><g><rect x="34" y="52" width="16" height="64" fill="#e3b178"/><rect x="54" y="62" width="14" height="54" fill="#a8703a"/><rect x="72" y="48" width="18" height="68" fill="#d9c8ae"/><rect x="150" y="70" width="60" height="46" fill="#c98f52"/><rect x="40" y="150" width="70" height="60" fill="#a8703a"/><rect x="120" y="164" width="30" height="46" fill="#e3b178"/><rect x="34" y="248" width="20" height="56" fill="#d9c8ae"/><rect x="58" y="238" width="16" height="66" fill="#c98f52"/><rect x="150" y="258" width="70" height="46" fill="#a8703a"/><rect x="40" y="326" width="40" height="50" fill="#e3b178"/></g></g>'}
];
var $=function(i){return document.getElementById(i)},st=$('stage'),W,H,S,BASE,mob,sc=0,tg=0,vel=0,drag=0,busy=0,sel=-1,P,items=[],mx=0,my=0,px=0,py=0,openT=[];
D.forEach(function(d,i){
 var e=document.createElement('div');e.className='item';
 var vb=[[400,220],[440,260],[440,200],[260,400]][i];
 e.innerHTML='<div class="in2"><svg viewBox="0 0 '+vb[0]+' '+vb[1]+'" role="img" aria-label="'+d.n+'">'+d.s+'</svg></div>';
 st.appendChild(e);items.push(e);
 var b=document.createElement('li'),bt=document.createElement('button');bt.textContent=d.n;bt.onclick=function(){open(i)};b.appendChild(bt);$('vh').appendChild(b);
});
function lay(){
 W=innerWidth;H=st.clientHeight;mob=W<=820||H>W;
 S=mob?Math.min(H/900*.74,W/520):Math.min(W/1440,H/900);
 BASE=mob?H-Math.max(56,H*.085):H-93*S;
 var tot=0;D.forEach(function(d){d.w=d.h*d.r*S;d.hh=d.h*S;tot+=d.w});
 var g=Math.max(110*S,(W*1.3-tot)/4),x=g/2;P=tot+g*4;
 D.forEach(function(d){d.c=x+d.w/2;x+=d.w+g});
 items.forEach(function(e,i){e.style.width=D[i].w+'px';e.style.height=D[i].hh+'px'});
 if(sel>=0&&!busy)plinth(sel,1);
}
function slot(i){var d=D[i],x=(((d.c+sc-d.w/2)%P)+P)%P;if(x>P-d.w)x-=P;return x}
function tf(i,x,y,k){items[i].style.transform='translate3d('+x+'px,'+y+'px,0) scale('+k+')'}
var born=0;
function frame(t){
 var dt=Math.min(.05,(t-(frame.l||t))/1000);frame.l=t;
 if(!drag&&sel<0){if(Math.abs(vel)>1){sc+=vel*dt;vel*=Math.exp(-dt/.38)}else vel=0;var df=tg-sc;if(!drag&&Math.abs(tg-sc)>.5&&Math.abs(vel)<1)sc+=df*(1-Math.exp(-dt/.16));else if(Math.abs(vel)>=1)tg=sc}
 var rise=born?Math.min(1,(t-born)/1000):0,e=1-Math.pow(1-rise,3);
 items.forEach(function(el,i){
  if(i===sel&&(st.classList.contains('open'))){}else tf(i,slot(i),BASE-D[i].hh+(1-e)*40*S,1);
 });
 var k=1-Math.exp(-dt/.07);px+=(mx-px)*k;py+=(my-py)*k;
 if(st.classList.contains('open')){
  document.querySelectorAll('#room .lay[data-f]').forEach(function(l){var f=+l.dataset.f;l.style.transform='translate('+(-px*f)+'px,'+(-py*f*.7)+'px)'});
 }
 requestAnimationFrame(frame);
}
function pl(i){
 var d=D[i],sx=mob?.61:.62,cx=W*sx,by=H*.66+6,h=Math.min(H*.42,d.hh*(mob?1.0:1.15)),k=h/d.hh;
 return{x:cx-d.w*k/2,y:by-h,k:k,cx:cx,by:by,w:d.w*k}
}
function plinth(i,now){var p=pl(i);if(now)items[i].classList.remove('fly');tf(i,p.x,p.y,p.k);sh(p)}
function sh(p){var s=$('shadow');s.style.left=p.cx-p.w*.44+'px';s.style.top=p.by-p.w*.05+'px';s.style.width=p.w*.88+'px';s.style.height=p.w*.1+'px'}
function T(f,ms){openT.push(setTimeout(f,ms))}
function clr(){openT.forEach(clearTimeout);openT=[]}
function open(i){
 if(busy||sel>=0)return;busy=1;sel=i;clr();var d=D[i],el=items[i];
 $('tt').textContent=d.n;$('cp').textContent=d.t;$('order').href=MAP;
 st.classList.add('open');$('pdp').setAttribute('aria-hidden','false');
 var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 el.classList.add('spin');
 T(function(){el.classList.remove('spin');st.classList.add('ui-out');items.forEach(function(o,j){if(j!==i)o.classList.add('dim')})},reduce?0:800);
 T(function(){$('room').style.transition='opacity .55s';$('room').style.opacity=1},reduce?0:1000);
 T(function(){el.classList.add('fly');plinth(i);},reduce?0:1050);
 T(function(){$('shadow').style.opacity=1},reduce?0:1700);
 T(function(){fit();st.classList.add('show');$('close').focus()},reduce?0:1900);
 T(function(){busy=0},reduce?0:2300);
}
function fit(){
 var t=$('tt'),ti=$('title');t.style.fontSize='';ti.style.fontSize='';
 var cs=parseFloat(getComputedStyle(ti).fontSize),w=t.offsetWidth*.66,L=ti.getBoundingClientRect().left,
 lim=mob?W-32:pl(sel).x-24-L;if(w>lim)ti.style.fontSize=Math.max(30,cs*lim/w)+'px';
}
function close(){
 if(busy||sel<0)return;busy=1;clr();var i=sel,el=items[i];
 st.classList.remove('show');$('shadow').style.opacity=0;
 T(function(){$('room').style.opacity=0},200);
 T(function(){
  el.classList.add('fly');tf(i,slot(i),BASE-D[i].hh,1);
  st.classList.remove('ui-out');items.forEach(function(o){o.classList.remove('dim')});
 },500);
 T(function(){el.classList.remove('fly');st.classList.remove('open');$('pdp').setAttribute('aria-hidden','true');sel=-1;busy=0},1750);
}
$('close').onclick=close;
document.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(e){e.stopPropagation();open(+b.dataset.p)}});
document.querySelectorAll('.gz button').forEach(function(b,_,a){b.onclick=function(){a.forEach(function(o){o.setAttribute('aria-pressed',o===b)})}});
function hit(x,y){for(var i=0;i<D.length;i++){var s=slot(i),by=BASE;if(x>=s&&x<=s+D[i].w&&y>=by-D[i].hh&&y<=by)return i}return -1}
var sx0,lx,lt,moved;
st.addEventListener('pointerdown',function(e){if(sel>=0||busy||e.target.closest('#nav'))return;drag=1;moved=0;sx0=lx=e.clientX;lt=performance.now();vel=0;st.classList.add('drag');st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',function(e){
 if(e.pointerType==='mouse'){mx=e.clientX-W/2;my=e.clientY-H/2}
 if(!drag){st.classList.toggle('hov',sel<0&&hit(e.clientX,e.clientY)>=0);return}
 var n=performance.now(),dx=e.clientX-lx,dtm=Math.max(1,n-lt)/1000;sc+=dx;tg=sc;vel=vel*.6+(dx/dtm)*.4;lx=e.clientX;lt=n;if(Math.abs(e.clientX-sx0)>6)moved=1;
});
function up(e){if(!drag)return;drag=0;st.classList.remove('drag');if(performance.now()-lt>80)vel=0;if(!moved){var i=hit(e.clientX,e.clientY);if(i>=0)open(i)}}
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',function(){drag=0;st.classList.remove('drag')});
document.addEventListener('pointerleave',function(){mx=my=0});
st.addEventListener('wheel',function(e){if(sel>=0||busy)return;e.preventDefault();var d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(e.deltaMode===1)d*=32;vel=0;tg-=d},{passive:false});
addEventListener('keydown',function(e){
 if(e.key==='Escape'){close();return}
 if(sel>=0||busy)return;
 if(e.key==='ArrowLeft'){tg+=380*S;vel=0}else if(e.key==='ArrowRight'){tg-=380*S;vel=0}
 else if(e.key==='Enter'&&document.activeElement===document.body){var b=0,bd=1e9;D.forEach(function(d,i){var q=Math.abs(slot(i)+d.w/2-W/2);if(q<bd){bd=q;b=i}});open(b)}
});
addEventListener('resize',lay);
lay();
var fo=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
Promise.race([fo,new Promise(function(r){setTimeout(r,2500)})]).then(function(){born=performance.now();items.forEach(function(e){e.classList.add('in')})});
requestAnimationFrame(frame);
})();
