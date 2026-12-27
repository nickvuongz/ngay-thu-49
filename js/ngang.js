/* ===== CẦM NGANG LÀ CHUẨN =====
 Điện thoại cầm ngang chỉ cao chừng 320 điểm: bảng nào cũng chia hai bên, bên trái là tên bảng với các nút, bên phải là nội dung cuộn riêng, nút chính lúc nào cũng thấy */
const NGQ='(min-aspect-ratio:21/20) and (max-height:560px)',laNg=()=>matchMedia(NGQ).matches;
{const m=document.createElement('style');m.textContent=`.ph9,.pm9,.pa9{display:contents}
@media ${NGQ}{
#panel{padding:0;overflow:hidden;align-items:stretch}
#panel .card{--l:max(16px,env(safe-area-inset-left));--r:max(16px,env(safe-area-inset-right));width:100%;max-width:980px;height:100%;margin:0 auto;padding:12px var(--r) 12px var(--l);display:grid;grid-template-columns:minmax(212px,31%) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;column-gap:20px;overflow:hidden}
#panel .ph9,#panel .pm9,#panel .pa9{display:block;min-height:0;min-width:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:#b59a68 #0000}
#panel .ph9{grid-area:1/1}#panel .pa9{grid-area:2/1;max-height:70vh;padding-top:8px}#panel .pm9{grid-area:1/2/3/3;padding:2px 6px 10px 2px}
#panel .pm9>:first-child{margin-top:0}
.card h2{font-size:30px;line-height:1.04;padding-top:.1em;margin-bottom:5px}.card .skr:empty{display:none}.card h3{font-size:20px;margin:12px 0 5px}.card p{font-size:15px;line-height:1.4;margin-bottom:8px}
.card .menu{width:100%;margin-top:0;gap:6px}.card .menu .btn{min-height:44px;font-size:19px}.card .btn small{font-size:13px;margin-top:1px}
#panel .pm9 .menu{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}
/* bảng chỉ có nút: nút sang bên phải, xếp hai cột */
.card.kn9 .pa9{grid-area:1/2/3/3!important;max-height:none!important;padding-top:2px!important;align-self:center}.card.kn9 .ph9{grid-area:1/1/3/2!important}
.card.kn9 .pa9{max-height:calc(100vh - 20px)!important}.card.kn9 .menu{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.card.kn9:not(.it9) .menu:has(>.btn:nth-child(10)){grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.card.kn9:not(.it9) .menu:has(>.btn:nth-child(10)) .btn{font-size:17px;padding:5px 6px}.card.kn9:not(.it9) .menu:has(>.btn:nth-child(10)) .btn small{font-size:12px}#bpan .chips:has(>.chip:nth-child(9)){gap:6px}#bpan .chips:has(>.chip:nth-child(9)) .chip{min-height:38px;padding:0 10px;font-size:13.5px}.card.kn9 .menu .btn.red:first-child{grid-column:1/-1}.card.kn9.it9{grid-template-columns:minmax(0,1.25fr) minmax(220px,1fr)!important}.card.kn9.it9 .menu{grid-template-columns:minmax(0,1fr)}
/* bảng không có tên: nội dung bên trái, nút bên phải */
.card.kh9{grid-template-columns:minmax(0,1fr) minmax(212px,31%)!important}.card.kh9 .pm9{grid-area:1/1/3/2!important}.card.kh9 .pa9{grid-area:1/2/3/3!important;max-height:none!important;align-self:center}
.card .its{grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}.card .its{align-content:start}.card .bua9{grid-template-columns:repeat(auto-fit,minmax(172px,1fr))}
.card .pap.bill{margin:0;padding:14px 18px;font-size:13.5px;line-height:1.45}
.card .r2h{display:block;margin:0}.card .r2h dl{margin-top:8px;justify-content:flex-start;gap:16px}.card .r2h dl div{justify-items:start}
.card.bd9 .pm9{display:grid!important;padding:0!important}.card.bd9 .r2m{height:100%!important;min-height:0!important;margin:0!important;max-width:none!important;width:100%!important}
#panel .card.bd9{max-width:none;grid-template-columns:minmax(232px,33%) minmax(0,1fr);column-gap:14px}.card.bd9 h2{font-size:23px}.card.bd9 .r2h p{font-size:13.5px;margin:0}.card.bd9 .r2h dl{margin-top:3px;gap:12px}.card.bd9 .r2h dl div{display:flex;align-items:baseline;gap:5px}.card.bd9 .r2h dd{font-size:17px}.card.bd9 .r2d{margin:6px 0 0;padding:6px 10px 7px;min-height:0;font-size:13.5px;line-height:1.28}.card.bd9 .r2d b{font-size:17px}.card.bd9 .bg8{font-size:12.5px;padding:3px 8px;margin:5px 0 0}.card.bd9 .menu .btn{min-height:42px}.card.bd9 .menu .row .btn{font-size:15px;padding:3px 5px}#bbox{width:min(410px,50%)!important}#btop{right:min(410px,50%)!important}#bphoto,#bcall{right:calc(min(410px,50%) + 12px)!important}#bphoto{top:112px}#phc{bottom:8px!important;gap:5px!important;padding:2px 0 8px!important}#phtb button{min-height:38px!important}#phrow:not(.col){max-height:176px!important}#phrow .chip{min-height:40px}#phs{width:54px!important;height:54px!important}#phs i{width:40px!important;height:40px!important}#btabs button{font-size:15.5px!important;white-space:nowrap;letter-spacing:-.01em}#bbox #bgo{min-height:44px}#bpan{padding-top:10px!important}
#panel:not([hidden])~#me{top:auto;bottom:8px;left:auto;right:12px;transform:none;max-width:60%}
}
body.coxoay #title h1{margin-top:52px}.r2h{flex-wrap:wrap}.r2h dl{flex:none}#xoay9{position:fixed;left:50%;top:max(8px,env(safe-area-inset-top));translate:-50% 0;z-index:60;display:flex;align-items:center;gap:8px;width:min(400px,calc(100% - 16px));padding:6px 6px 6px 10px;background:#f5e9cf;color:#2a1517;box-shadow:0 8px 30px #000a}#xoay9[hidden]{display:none}
#xoay9 svg{flex:none;width:30px;height:30px;fill:none;stroke:#c8321f;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#xoay9 p{flex:1;margin:0;font-size:14px;line-height:1.3}#xoay9 button{flex:none;min-height:44px;padding:0 11px;font-size:14.5px;background:#c8321f;color:#fff3dc;font-weight:600}#xoay9 button+button{background:#e2d0a8;color:#2a1517}
#xoay9 g{transform-origin:12px 12px;animation:xn9 2.6s ease-in-out infinite}@keyframes xn9{0%,30%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}@media (prefers-reduced-motion:reduce){#xoay9 g{animation:none}}`;document.body.append(m)}
/* chia nội dung bảng thành ba phần: tên, nội dung, nút. Cầm dọc thì ba phần này coi như không có */
function xepNg(){const c=$('card');if(!c||!c.firstElementChild)return;if(!c.querySelector(':scope>.ph9,:scope>.pm9')){const L=[...c.children],H=[],M=[];let A=null;if(L.length>1&&L[L.length-1].classList.contains('menu'))A=L.pop();const f=L[0];if(f&&(f.tagName==='H2'||f.classList.contains('r2h'))){H.push(L.shift());while(L[0]&&L[0].tagName==='P'&&H.length<4)H.push(L.shift())}M.push(...L);
  const b=(k,q)=>{if(!q.length)return;const d=document.createElement('div');d.className=k;d.append(...q);c.append(d)};const rong=c.classList.contains('rong');c.className='card'+(rong?' rong':'')+(c.querySelector('.r2m')?' bd9':'')+(H.length&&!M.length&&A?' kn9'+(A.querySelectorAll('.btn').length<4?' it9':''):'')+(!H.length&&A?' kh9':'');b('ph9',H);b('pm9',M);b('pa9',A?[A]:[])}
 ngVua(c);ngMap(c)}
/* lời dẫn dài quá thì sang đứng đầu cột nội dung */
function ngVua(c){const d=c.querySelector('.r2d');if(d){const q=c.querySelector(laNg()?':scope>.ph9':':scope>.pm9');if(q&&d.parentElement!==q)q.append(d)}if(!laNg()||c.classList.contains('bd9'))return;const p=c.querySelector(':scope>.ph9'),m=c.querySelector(':scope>.pm9');if(!p||!m)return;while(p.children.length>1&&p.scrollHeight>p.clientHeight+3&&p.lastElementChild.tagName==='P')m.prepend(p.lastElementChild)}
/* sơ đồ khách sạn: cầm ngang thì đi từ trái sang phải */
function ngMap(c){const m=c.querySelector('.r2m');if(!m)return;const g=laNg();if((m.dataset.ng||'')===(g?'1':''))return;m.dataset.ng=g?'1':'';for(const b of m.querySelectorAll('.nd2')){const s=b.style;if(!b.dataset.o)b.dataset.o=parseFloat(s.left)+','+parseFloat(s.top);const[x,y]=b.dataset.o.split(',').map(Number);s.left=(g?100-y:x)+'%';s.top=(g?x:y)+'%'}
 for(const l of m.querySelectorAll('line')){if(!l.dataset.o)l.dataset.o=['x1','y1','x2','y2'].map(k=>l.getAttribute(k)).join();const[a,b,p,q]=l.dataset.o.split(',').map(Number);const v=g?[100-b,a,100-q,p]:[a,b,p,q];['x1','y1','x2','y2'].forEach((k,i)=>l.setAttribute(k,v[i]))}}
let NGT='';
{const p0=panel;panel=function(h,acts){const c=$('card'),o=c.querySelector('.pm9'),s=o?o.scrollTop:0,t0=NGT;p0(h,acts);NGT=(c.querySelector('h2')||{}).textContent||'';queueMicrotask(()=>{xepNg();if(s&&t0&&t0===NGT){const n=c.querySelector('.pm9');if(n)n.scrollTop=s}})}}
addEventListener('resize',()=>{if(!$('panel').hidden){ngVua($('card'));ngMap($('card'))}xoayNhac()});
/* quay cả khung game: bật thì tải lại trang, đầu trang tự dựng khung nằm ngang */
const trongKhung=()=>{try{return!!(window.frameElement&&window.frameElement.id==='xg9')}catch(_){return false}},xmBat=()=>{try{return localStorage.getItem('n49xoay')==='1'}catch(_){return false}};
function xoayMem(b){try{localStorage.setItem('n49xoay',b?'1':'0');if((localStorage.getItem('n49xoay')==='1')!==!!b)return false;save();setTimeout(()=>{(trongKhung()?parent:window).location.reload()},60);return true}catch(_){return false}}
/* nhắc xoay ngang: chỉ nhắc, không chặn */
function xoayNhac(){const e=$('xoay9');if(!e)return;e.hidden=!(matchMedia('(pointer:coarse)').matches&&innerHeight>innerWidth*1.05&&!SV.docok&&MODE==='title'&&$('gate').hidden!==false);document.body.classList.toggle('coxoay',!e.hidden)}
{const e=document.createElement('div');e.id='xoay9';e.hidden=true;e.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><g><rect x="7.5" y="3" width="9" height="18" rx="2"/><path d="M11 18.4h2"/></g></svg><p>Cầm ngang nhìn được xa hơn.</p><button id="xo1">Xoay ngang</button><button id="xo2">Thôi</button>';document.body.append(e);
 $('xo2').onclick=()=>{AU.init();AU.sfx('ui');SV.docok=1;save();e.hidden=true};
 $('xo1').onclick=async()=>{AU.init();AU.sfx('ui');let ok=0;try{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'});if(screen.orientation&&screen.orientation.lock){await screen.orientation.lock('landscape');ok=1}}catch(_){}if(!ok&&innerHeight>innerWidth&&!xoayMem(1))e.children[1].textContent='Bạn tắt khoá xoay màn hình rồi cầm ngang là được.'};
 setInterval(xoayNhac,700)}
