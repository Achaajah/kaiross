document.documentElement.classList.add('js');
var ALT={login:'Layar masuk Kairos dengan tombol Lanjut dengan Google',ringkasan:'Layar Ringkasan: planner aktif dan statistik tugas',kebiasaan:'Layar Ringkasan: kebiasaan hari ini',tambah:'Layar Tambah Tugas dengan progres dan lampiran foto',bulan:'Layar Bulan: daftar tugas dan deadline',rekap:'Layar Rekap Progres Bulanan',profil:'Layar Profil: preferensi dan pengaturan akun',welcome:'Layar selamat datang untuk membuat planner'};
var ORDER=['ringkasan','kebiasaan','tambah','bulan','rekap','profil'];
function mk(el,list){el.innerHTML=list.map(function(k,i){return '<div class="scr'+(i?'':' on')+'"><img src="assets/screens/'+k+'.jpg" alt="'+ALT[k]+'" width="540" height="1098"></div>'}).join('')}
mk(document.getElementById('hp'),['ringkasan','bulan','tambah','kebiasaan','rekap','profil','login']);mk(document.getElementById('fp'),ORDER);
var hs=document.querySelectorAll('#hp .scr'),hi=0;
setInterval(function(){hs[hi].classList.remove('on');hi=(hi+1)%hs.length;hs[hi].classList.add('on')},3200);
function show(i,c){document.querySelectorAll('#fp .scr').forEach(function(s,n){s.classList.toggle('on',n==i)});var p=document.getElementById('pan');p.style.background=c;document.getElementById('fp').style.setProperty('--rot',(i%2?3:-3)+'deg');document.querySelectorAll('.bl').forEach(function(b){b.classList.toggle('act',+b.dataset.i==i)})}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)show(+e.target.dataset.i,e.target.dataset.c)})},{rootMargin:'-45% 0px -45% 0px'});
document.querySelectorAll('.bl').forEach(function(b){io.observe(b)});
var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(e,i){e.style.transitionDelay=(i%4)*90+'ms';rv.observe(e)});
var T=document.getElementById('tilt'),H=document.getElementById('hero'),SP=document.getElementById('sp');
H.addEventListener('mousemove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;T.style.setProperty('--ry',(-18+x*10)+'deg');T.style.setProperty('--rx',(7-y*8)+'deg')});
addEventListener('scroll',function(){if(innerWidth>900)SP.style.setProperty('--py',Math.min(scrollY,700)*.22+'px')},{passive:true});

/* ===== Tombol naik ke atas ===== */
(function(){
var top=document.getElementById('toTop');
function onScroll(){top.hidden=window.scrollY<500}
addEventListener('scroll',onScroll,{passive:true});onScroll();
top.addEventListener('click',function(){var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;window.scrollTo({top:0,behavior:calm?'auto':'smooth'})});
})();
