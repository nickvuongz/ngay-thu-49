/* ===== BÁO CHIÊU CỦA TRÙM =====
 Chiêu nào cũng có hình trên sàn trước khi ra, chỉ đúng hướng, đúng tầm; dấu trên đầu trùm chạy vòng đếm; trùm ở ngoài khung thì dấu bám mép màn hình và chỉ hướng.
 Đỏ: phải né. Vàng: đỡ được. Xanh: chỗ an toàn. Trùm bị choáng thì chiêu đang gồng bị huỷ hẳn. */
const TEN9={blast:'Đạn ghém',dash:'Húc thẳng',hook:'Móc rơi',fish:'Quạt đạn',ice:'Thùng đá rơi',slide:'Lao tới',ring:'Vòng đạn',fan:'Quạt đạn',spin:'Đạn xoáy',vial:'Ném thuốc',dart:'Phi liền tay',laser:'Đang ngắm',burst:'Quét đạn',stamp:'Đóng dấu',paper:'Giấy bay',file:'Vòng đạn',wind:'Quay neo',swing:'Quay neo',wave:'Sóng đạn',tri:'Bắn liền tay',amb:'Đánh úp',burn:'Lửa rơi',aim:'Lao tới',luoi:'Lưới cắt',ba:'Húc liên tiếp',song:'Sóng: lăn xuyên qua',vong:'Đứng vào khe xanh',xoan:'Đạn xoáy',mua:'Đứng chỗ trống',theo:'Đạn đuổi: gạt được',don:'Chém: đỡ được',goi:'Gọi người',tat:'Tắt đèn'};
const fF9=(k,w,r)=>(b,a)=>[{k,x:b.x,y:b.y,a,w,r}];
/* hình của từng chiêu; w9: ít nhất phải gồng bấy nhiêu giây trước phát đầu */
const HINH={
 fish:{w9:.62,f:(b,a,h)=>[{k:'cone',x:b.x,y:b.y,a,w:(h<.5?3:2)*.19+.13,r:150}]},
 ring:{w9:.65,f:(b,a)=>[{k:'circ',x:b.x,y:b.y,r:40}]},
 fan:{w9:.62,f:fF9('cone',.50,150)},
 spin:{w9:.75,f:(b,a)=>[{k:'circ',x:b.x,y:b.y,r:26},...[0,3.1416].map(k=>({k:'line',x:b.x,y:b.y,a:b.n*.31+k,w:7,r:120}))]},
 dart:{w9:.60,f:fF9('line',9,230)},
 burst:{w9:.62,f:(b,a)=>[{k:'cone',x:b.x,y:b.y,a:b.sa+(b.sd||1)*.56,w:.64,r:160}]},
 paper:{w9:.62,f:fF9('cone',.60,150)},
 file:{w9:.65,f:(b,a)=>[{k:'circ',x:b.x,y:b.y,r:40}]},
 wind:{w9:.75,f:(b,a)=>[{k:'circ',x:b.x,y:b.y,r:72}]},
 swing:{w9:0,f:(b,a)=>[{k:'circ',x:b.x,y:b.y,r:72}]},
 wave:{w9:.60,f:fF9('cone',.86,150)},
 tri:{w9:.50,f:fF9('line',8,230)},
 zvong:{w9:.75,f:(b,a)=>[{k:'khe',x:b.x,y:b.y,r:58,a:b.kh||0,gw:.34}]},
 zxoan:{w9:.75,f:(b,a,h)=>{const m=b.gd===3?4:3;return[{k:'circ',x:b.x,y:b.y,r:26},...Array.from({length:m},(_,k)=>({k:'line',x:b.x,y:b.y,a:b.n*.19*(b.zd||1)+k/m*6.2832,w:7,r:120}))]}},
 ztheo:{w9:.62,f:(b,a)=>[{k:'circ',x:b.x,y:b.y,r:22,cl:'#ffb52a'},{k:'line',x:b.x,y:b.y,a:a+(b.n%2?.9:-.9),w:7,r:46,cl:'#ffb52a'}]},
 zdon:{w9:0,f:(b,a)=>b.zq>0?[{k:'cone',x:b.x,y:b.y,a:b.a,w:1.25,r:34,cl:'#ffb52a',p:1-b.zq/(b.zq0||.5)}]:[]},
 zgoi:{w9:.5,f:(b,a)=>[{k:'circ',x:b.x,y:b.y,r:24,cl:'#ffb52a'}]},
 in:{w9:0,f:(b,a)=>[{k:'circ',x:b.x,y:b.y,r:17,cl:'#ffb52a'}]}};
const DO9={zdon:1,ztheo:1};/* đỡ hoặc gạt được */
let BV9=null;/* trùm đang được tính bước */
{const t0=tele;tele=function(o){const b=BV9;if(b&&!('by' in o)){o.by=b;o.a9=b.act;if(o.k!=='circ'&&hyp(o.x-b.x,o.y-b.y)<3){o.at=1;o.d=Math.max(o.d,.52)}else if(o.k==='circ')o.d=Math.max(o.d,.6)}t0(o)}}
/* bị choáng giữa chừng thì huỷ chiêu đang gồng */
function huyChieu(b){const n=G.tele.length;G.tele=G.tele.filter(t=>!(t.at&&t.by===b));const mat=G.tele.length<n;if(!mat&&!HINH[b.act]||b.act==='in')return;b.zc=0;b.zl2=0;b.zq=0;b.vis=1;if(/^z/.test(b.act))trXong(b,.55);else wait(b,.55);if(mat){FX('stars',b.x,b.y,{});once3('huychieu','Choáng đúng lúc hắn gồng là chiêu đó hỏng luôn.',3)}}
const tenC=b=>TEN9[/^z/.test(b.act)?b.act.slice(1):b.act]||'';
function baoMoi(b){const k=/^z/.test(b.act)?b.act.slice(1):b.act;b.bk9=k;b.bt9=G.t;AU.sfx(DO9[b.act]?'baov':'baod',.9);const S=SV.bao9=SV.bao9||{};S[k]=(S[k]||0)+1;b.bl9=S[k]<=6?tenC(b):''}
{const u0=bossUp;bossUp=function(b,dt){if(!b.fighting||REP)return u0(b,dt);if(b.stun>.25){if(!b.hu9){b.hu9=1;huyChieu(b)}}else b.hu9=0;
 const a0=b.act,q0=b.zq>0,n0=G.tele.length;BV9=b;try{u0(b,dt)}finally{BV9=null}
 for(const t of G.tele)if(t.at&&t.by===b){t.x=b.x;t.y=b.y}
 const H=HINH[b.act];if(b.act!==a0){if(H&&H.w9){b.tm=Math.max(b.tm,H.w9);b.b9p=b.tm}else b.b9p=Math.max(.01,b.tm);if(H&&b.act!=='in'&&b.act!=='swing'&&b.act!=='zdon')baoMoi(b)}else if(b.tm>(b.b9t??0)+.02)b.b9p=b.tm;b.b9t=b.tm;
 if(!q0&&b.zq>0)baoMoi(b);else if(G.tele.length>n0&&(b.bk9!==b.act.replace(/^z/,'')||G.t-(b.bt9||-9)>1.6)&&!H)baoMoi(b);
 /* bụi sáng gom vào người lúc gồng */const p=baoP(b);if(p>0&&p<1&&W3&&b.vis>.5&&Math.random()<dt*26){const z=Math.random()*6.283,r=.9*(1-p*.5),c=DO9[b.act]?'#ffc84a':'#ff5a34';W3.pa.add(b.x/T+Math.cos(z)*r,.3+Math.random()*1.5,b.y/T+Math.sin(z)*r,-Math.cos(z)*r*2.4,.3,-Math.sin(z)*r*2.4,.32,c,.075,{fl:1})}}}
/* tiến độ gồng: 0 chưa, 1 là ra đòn */
function baoP(b){const H=HINH[b.act];if(H&&b.act!=='swing'){if(b.act==='zdon')return b.zq>0?cl(1-b.zq/(b.zq0||.5),.01,1):0;if(!(b.b9p>.2))return 1;return cl(1-b.tm/b.b9p,.01,1)}let m=0;for(const t of G.tele)if(t.by===b)m=Math.max(m,cl(t.t/t.d,.01,.999));return m}
const RONG9=[];
function baoVe(){const b=G&&G.boss;if(REP||!b||!b.fighting||!(G.fight)||b.cg>0||b.stun>.25)return RONG9;const H=HINH[b.act];if(!H||b.vis<.3&&b.act!=='in')return RONG9;const P=G.P,a=Math.atan2(P.y-b.y,P.x-b.x),L=H.f(b,a,b.hp/b.mh),nh=!(b.b9p>.2)||b.act==='swing',p=nh?1:cl(1-b.tm/b.b9p,0,1);for(const q of L){if(q.p===undefined)q.p=p;q.t=q.p;q.d=1;q.al=nh?.62:1}return L}
/* ---------- dấu trên đầu ---------- */
{const el=document.createElement('div');el.id='bao9';el.hidden=true;el.innerHTML='<i><b>!</b></i><span></span><u></u>';$('ovl').append(el);const st=document.createElement('style');
 st.textContent='#bao9{position:absolute;left:0;top:0;width:0;height:0;z-index:4;pointer-events:none;--p:0;--c:#ff4a2a}#bao9[hidden]{display:none}#bao9 i{position:absolute;left:-19px;top:-19px;width:38px;height:38px;border-radius:50%;background:conic-gradient(var(--c) calc(var(--p)*360deg),#1a0d0ce0 0);display:grid;place-items:center;font-style:normal;box-shadow:0 0 0 2px #1a0d0c,0 0 14px var(--c)}#bao9 i::before{content:"";position:absolute;inset:5px;border-radius:50%;background:#1a0d0c}#bao9 b{position:relative;font:800 21px/1 var(--fd,inherit);color:var(--c)}#bao9.sap i{transform:scale(1.18)}#bao9.sap i::before{background:var(--c)}#bao9.sap b{color:#1a0d0c}#bao9 span{position:absolute;bottom:22px;left:0;transform:translateX(-50%);white-space:nowrap;font-size:13px;font-weight:700;color:#fff2d6;text-shadow:0 1px 0 #1a0d0c,1px 0 0 #1a0d0c,-1px 0 0 #1a0d0c,0 -1px 0 #1a0d0c,0 0 6px #1a0d0c}#bao9.lo span{bottom:auto;top:22px}#bao9 u{display:none;position:absolute;left:-10px;top:-10px;width:20px;height:20px;background:none;text-decoration:none;transform:rotate(var(--r)) translateX(32px)}#bao9 u::before{content:"";position:absolute;inset:0;background:var(--c);clip-path:polygon(0 0,100% 50%,0 100%)}#bao9.ng u{display:block}#bao9.im i{opacity:.55;transform:scale(.72)}#bao9.im b{display:none}';document.head.append(st);
 const lb=el.children[1];let l9='',c9='';const d0=drawFrame;drawFrame=function(dt){d0(dt);const b=G&&G.boss,on=b&&MODE==='play'&&!REP&&G.fight&&b.fighting&&!G.won&&!(b.cg>0);if(!on){if(!el.hidden)el.hidden=true;return}
  const p=b.stun>.25?0:baoP(b),an=b.vis<.3&&b.act!=='amb'&&!(p>0&&G.tele.some(t=>t.by===b&&t.at)),[X,Y,v]=project(b.x/T,2.25,b.y/T),W=innerWidth,H=innerHeight,ng=!v||X<26||X>W-26||Y<30||Y>H-34;if(an||!p&&!ng){if(!el.hidden)el.hidden=true;return}
  let x=X,y=Math.max(66,Y-20),r=0;if(ng){const P=G.P,[px,py]=project(P.x/T,.9,P.y/T);const dx=(b.x-P.x),dy=(b.y-P.y)*.8,l=hyp(dx,dy)||1;r=Math.atan2(dy,dx);const kx=Math.min(W*.5-54,W*.36),ky=H*.5-58;const k=1/Math.max(Math.abs(dx/l)/kx,Math.abs(dy/l)/ky);x=TOUCH&&W>H?cl(W/2+dx/l*k,W*.25,W*.64):cl(W/2+dx/l*k,46,W-46);y=cl(H/2+dy/l*k,66,TOUCH&&W>H?H*.64:H-52)}
  el.hidden=false;el.style.transform=`translate(${x|0}px,${y|0}px)`;el.style.setProperty('--p',p.toFixed(2));if(ng)el.style.setProperty('--r',r.toFixed(2)+'rad');const c=DO9[b.act]||b.act==='zgoi'?'#ffc23a':'#ff4a2a';if(c!==c9){c9=c;el.style.setProperty('--c',c)}const t=p>0&&b.bl9?b.bl9:'';if(t!==l9){l9=t;lb.textContent=t}el.className=(ng?'ng ':'')+(y<100?'lo ':'')+(p>.78?'sap ':'')+(p?'':'im')}}
/* ---------- tiếng báo ---------- */
{const s0=AU.sfx;AU.sfx=function(n,v=1){if(n!=='baod'&&n!=='baov')return s0.call(this,n,v);const c=this.c;if(!c||!this.on)return;const t=c.currentTime;if(n==='baod'){this.osc(196,t,.10,.20*v,{w:'triangle'});this.osc(262,t+.09,.16,.22*v,{w:'triangle',to:330});this.osc(98,t,.22,.22*v,{w:'sine',to:130})}else{this.osc(1175,t,.10,.10*v,{w:'triangle'});this.osc(1568,t+.07,.22,.11*v,{w:'sine',echo:1})}}}
/* ---------- máy quay giữ cả hai trong khung ---------- */
function quayTrum(D,tall,ax,az){const W=W3,b=G.boss,P=G.P,Q=W.qt9||(W.qt9={x:0,z:0,k:1});D*=tall?1:1.05;if(b&&b.fighting&&b.vis>.5){const dx=b.x/T-P.x/T,dz=b.y/T-P.y/T,E=k=>[(tall?.145:TOUCH?.44:.54)*D*k,(tall?.29:.38)*D*k,(tall?.25:TOUCH?.175:.205)*D*k];let k=1;{const[ex,up,dn]=E(1);k=cl(Math.max(Math.abs(dx)/(2*ex*.92),Math.abs(dz)/((up+dn)*.94)),1,tall?1.36:1.5)}const[ex,up,dn]=E(k);
  let sx=dx*.16,sz=dz*.16;sx=cl(sx,dx-ex,dx+ex);sz=cl(sz,dz-dn,dz+up);sx=cl(sx,-ex*.92,ex*.92);sz=cl(sz,-dn*.9,up*.9);Q.x=sx;Q.z=sz;Q.k=k}
 return[D*Q.k,P.x/T+Q.x+Math.cos(P.a)*.35,P.y/T+Q.z+Math.sin(P.a)*.35]}
