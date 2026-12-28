/* ===== NGƯỜI CHƠI, ĐẠN, THIẾT BỊ, TRÙM ===== */
const IN={x:0,y:0,fire:false,wx:0,wy:0,lx:0,ly:0,drag:0,da:0,coin:null};
function hurt(n,why,by){const P=G.P;if(P.inv>0||P.roll>0||P.hp<=0||G.god||G.won)return false;P.hp-=n;P.inv=.8;G.st.hit++;G.shake=.25;G.red=.35;AU.sfx('hurt');AU.bark&&AU.bark('lamhurt',Math.random()*3|0,0,P.x,P.y);blood(P.x,P.y,.5,by&&by.x!==undefined?Math.atan2(P.y-by.y,P.x-by.x):undefined,1);setA(P,'hit',.3);if(P.drag)P.drag=null;
 if(P.hp<=0){P.hp=0;MODE='dead';G.dt=0;G.by=by||G.lastBy||null;G.cause=why||'đạn';AU.play('');AU.sfx('die')}return true}
function hit(e,dmg,b){e.fl=.09;AU.sfx('hit',.8);const ba=b?Math.atan2(b.vy,b.vx):G.P.a;if(e.t==='armor'&&!e.boss)part2(e.x,e.y,'#ffe08a',7);else blood(e.x,e.y,e.boss?.35:.5,ba);
 if(e.boss){if(!e.fighting)return;e.hp-=dmg*(e.stun>0?1.6:1);if(e.hp<=0)bossDown(e);return}
 const calm=e.s==='patrol'||(e.s==='sus'&&e.det<.6);if(calm&&e.t!=='armor')dmg*=4;e.hp-=dmg;if(e.hp<=0){const w=b&&b.w||'pistol',f=w==='shotgun'?6.4:w==='smg'?1.7:2.3,z=(Math.random()-.5)*.6;if(!calm&&(w==='pistol'||w==='smg')&&canDown(e)&&Math.random()<.45){downed(e,ba);return}bigHit(e.x/T,e.y/T,ba,w==='shotgun'?1.5:calm?.9:.55);if(calm){G.slow=Math.max(G.slow,.2);gain(.06)}drop(e,ba,{big:w==='shotgun',imp:[Math.cos(ba+z)*f,w==='shotgun'?2.0:.5,Math.sin(ba+z)*f]});return}if(!e.act)setA(e,'hit',.28);
 if(e.s!=='combat'){e.s=e.s==='wake'?'sus':e.s;e.a=Math.atan2(G.P.y-e.y,G.P.x-e.x);inv(e,G.P.x,G.P.y,true);e.det=.7}}
function shoot(){const P=G.P,W=GUN[P.gun],A=P.am[P.gun];if(!W){if(arc())return;if(!(G.farT>G.t)){G.farT=G.t+3;toast('Tay không. Chỉ có cái muôi.',1.4)}return}if(P.cd>0||P.rel>0||P.roll>0||P.busy>0)return;if(P.jam){P.cd=.35;AU.sfx('dry');if(!(P.jamT>G.t)){P.jamT=G.t+2.4;toast(TOUCH?'Súng kẹt. Lăn một vòng để gỡ.':'Súng kẹt. Nhấn R hoặc lăn để gỡ.',2)}return}
 if(A[0]<=0){if(A[1]>0)reload();else if(P.tmps[P.gun]||arc())throwGun();else{P.cd=.3;AU.sfx('dry');const o=P.guns.find(g=>P.am[g][0]+P.am[g][1]>0);if(o){P.gun=o;toast('Đổi sang '+GUN[o].n.toLowerCase(),1.2)}else toast('Hết đạn. Áp sát mà đánh.',1.6)}return}
 const first=PK.dau&&A[0]>=mag(P.gun)?1+2*PK.dau:1;if(P.drag)P.drag=null;A[0]--;if(!G.fight)G.st.sh0++;P.cd=W.rate;P.mf=.06;P.rc=1;P.ex=.4;AU.sfx(P.gun);FX('muzzle',P.x,P.y,{a:P.a,s:P.gun==='shotgun'?1.8:P.gun==='pistol'?.6:1,p:1});if(P.gun==='shotgun')G.shake=.16;const U1=SV.ups,n0=W.n0+(P.gun==='shotgun'&&U1.spel?3:0),sp=W.sp*(P.gun==='smg'&&U1.macc?.5:1),dm=W.dmg*(P.gun==='pistol'&&U1.pdmg?1.4:1)*(PK.dmg||1)*first*(P.chain>0?5:1);if(P.chain>0){P.chain=0;quip('noi',.5)}
 const tg=P.tgt,lk=tg&&!tg.g&&!tg.sw,H=new Map();let far=1;
 for(let i=0;i<n0;i++){const near=lk&&hyp(tg.x-P.x,tg.y-P.y)<W.r1,k=lk&&i===0?0:near&&n0===1?.35:1,a=P.a+rnd(-sp,sp)*k,h=cast(P.x,P.y,a,W.r2,lk?tg:null);if(h.d<W.r2-1)far=0;
  if(h.e){const f=h.d<=W.r1?1:1-.65*(h.d-W.r1)/(W.r2-W.r1),o=H.get(h.e)||{d:0,a};o.d+=dm*f;H.set(h.e,o)}else if(h.l){if(h.l.g)breakLamp(h.l);else{h.l.on=0;AU.sfx('glass');FX('glass',h.l.x,h.l.y,{h:1.9})}}else if(h.w)FX('impact',P.x+Math.cos(a)*(h.d-1),P.y+Math.sin(a)*(h.d-1),{});
  hitBody(P.x,P.y,a,h.d);const L=Math.max(12,h.d-9);G.B.push({own:'t',x:P.x+Math.cos(a)*9,y:P.y+Math.sin(a)*9,vx:Math.cos(a)*1500,vy:Math.sin(a)*1500,t:L/1500,r:1,L})}
 for(const[e,o]of H)hit(e,o.d,{vx:Math.cos(o.a),vy:Math.sin(o.a),w:P.gun});P.shT=G.t;
 if(!H.size&&far&&!(G.farT>G.t)&&G.E.some(e=>act(e)&&!e.boss&&e.s==='combat'||e===G.boss&&e.fighting)){G.farT=G.t+5;toast('Xa quá. Đạn không tới.',1.2)}
 hear(P.x,P.y,W.noise*(P.gun==='pistol'&&U1.noise?.6:1),'shot');if(A[0]<=0&&A[1]>0)setR=.25}
/* bắn một tia: gặp tường thì dừng, gặp người thì trúng. lk = mục tiêu đang khoá, được nới vùng trúng */
function cast(x,y,a,max,lk){const c=Math.cos(a),n=Math.sin(a),dw=ray(x,y,c,n,max);let r={d:dw,w:dw<max-.5};for(const e of G.E){if(!act(e)||(e.boss&&(!e.fighting||e.vis<.4)))continue;const dx=e.x-x,dy=e.y-y,t=dx*c+dy*n,p=Math.abs(dx*n-dy*c),R=e.boss?10:8;if(t<-3||p>R+(e===lk?4:0)||t-R*.6>r.d)continue;r={d:Math.max(0,t),e}}
 if(!r.e)for(const o of[...G.cams,...(G.P.tgt&&G.P.tgt.g?[G.P.tgt]:[])]){if(!o.on)continue;const dx=o.x-x,dy=o.y-y,t=dx*c+dy*n;if(t>0&&t<r.d+9&&Math.abs(dx*n-dy*c)<8)r={d:t,l:o}}return r}
let setR=0;
function reload(){if(G.P.jam){G.P.jam=0;AU.sfx('reload');toast('Gỡ được rồi',1)}const P=G.P,W=GUN[P.gun],A=P.am[P.gun];if(!W)return;if(P.rel>0||A[0]>=mag(P.gun)||A[1]<=0)return;P.rel=W.rel*PK.reload;setA(P,'reload',P.rel);AU.sfx('reload')}
function swap(k){const P=G.P;if(!G||P.guns.length<2)return toast(P.guns.length?'Mới có một khẩu súng':'Đêm đó tôi chưa có súng',1.2);P.gun=k&&P.guns.includes(k)?k:P.guns[(P.guns.indexOf(P.gun)+1)%P.guns.length];P.rel=0;if(P.act?.k==='reload')P.act=null;AU.sfx('reload');P.swT=G.t;toast(GUN[P.gun].n+'. Chắc trúng trong '+Math.round(GUN[P.gun].r1/T)+' mét',1.6)}
function roll(){const P=G.P;if(P.shd)return letGo('push');if(P.rcd>0||P.busy>0)return;P.drag=null;if(P.jam){P.jam=0;AU.sfx('reload');toast('Gỡ được rồi',1)}const m=hyp(IN.x,IN.y);P.ra=m>.2?Math.atan2(IN.y,IN.x):P.fa??P.a;P.roll=.36;P.rcd=.78*(1+.6*(PK.lua||0));if(PK.lua)P.unseen=.36+1.2*PK.lua;P.act=null;P.rel=0;P.inv=Math.max(P.inv,.34);AU.sfx('roll');hear(P.x,P.y,34,'step')}
/* hành động theo ngữ cảnh */
function ctx(){const P=G.P;if(P.busy>0)return null;if(XM&&XM.noT)return XM.ctx();let b=null,bd=24;const hot=G.E.some(e=>e.s==='combat')||G.fight;
 for(const e of G.E){if(!act(e)||(e.boss&&!e.fighting))continue;const d=hyp(e.x-P.x,e.y-P.y);if(d<bd&&los(P.x,P.y,e.x,e.y)){bd=d;b=e}}
 if(b){if(b.boss)return{k:'melee',e:b,l:'Đánh'};if(b.s!=='combat'||b.stun>0){if(b.t==='armor'&&!(b.stun>0)&&Math.abs(ang(b.a,Math.atan2(b.y-P.y,b.x-P.x)))>1.3)return{k:'melee',e:b,l:'Đánh'};return b.t==='dog'?{k:'take',e:b,l:'Gãi tai'}:{k:'take',e:b,l:'Đánh ngất',l2:G.D.dream?null:'Kết liễu'}}return{k:'melee',e:b,l:'Đánh'}}
 if(P.drag)return{k:'drop',e:P.drag,l:'Thả'};
 const S=G.mk.S;if(S&&G.th===2&&G.power<=0&&hyp(S[0]-P.x,S[1]-P.y)<24)return{k:'power',e:{x:S[0],y:S[1]},l:'Ngắt điện'};
 if(!hot){bd=17;for(const e of G.E)if((e.s==='ko'||e.s==='dead')&&!e.boss&&!e.hide&&!e.thai&&!(e.mv0&&e.mv0.m.hang)){const d=hyp(e.x-P.x,e.y-P.y);if(d<bd){bd=d;b=e}}if(b)return{k:'drag',e:b,l:'Kéo'}}return null}
function doAct(kill){const P=G.P,c=G.ctx;if(!c)return;const e=c.e;if(kill&&(c.k!=='take'||!c.l2))kill=0;
 if(c.k==='moc'){G.key=true;e.key=0;P.a=P.fa=Math.atan2(e.y-P.y,e.x-P.x);setA(P,'throw',.45);AU.sfx('key',.6);checkpoint();toast('Đã móc được '+G.D.key,2);say1('moc',0,.1);return}
 if(c.k==='take'){if(XM&&XM.took)XM.took(e);const a=Math.atan2(e.y-P.y,e.x-P.x);P.a=P.fa=a;const front=e.t!=='dog'&&e.stun>0&&Math.abs(ang(e.a,a))>1.9,m=pickMove(e,kill,front),d=hyp(e.x-P.x,e.y-P.y),D=m.t*PK.take,dd=m.d*T;if(!front&&e.t!=='dog')e.a=a;else if(e.t!=='dog')e.a=a+3.14;P.rel=0;P.act=null;P.busy=D;P.inv=Math.max(P.inv,D);P.fx=P.x;P.fy=P.y;
  const tx=e.x-Math.cos(a)*dd,ty=e.y-Math.sin(a)*dd;if(!bad(P,tx,ty)){P.x=tx;P.y=ty}else{const k=d-dd;if(k<0){const nx=P.x+Math.cos(a)*dd,ny=P.y+Math.sin(a)*dd;if(!bad(e,nx,ny)){e.x=nx;e.y=ny}}}
  const wd=ray(e.x,e.y,Math.cos(a),Math.sin(a),48)/T,V=[e];if(m.e2)V.push(m.e2);const sd=m.end[3]*(m.sd||(Math.random()<.5?-1:1));
  V.forEach((q,i)=>{const s2=i?-1:1,vf=m.end[1],vs=m.two?s2*m.end[3]:sd,imp=[Math.cos(a)*vf-Math.sin(a)*vs,m.end[2],Math.sin(a)*vf+Math.cos(a)*vs],kd=D*m.end[0];q.mv0={m,t:0,d:D,a,wd,i,front};q.stiff=m.stiff||0;q.tone=m.tone;if(i){q.a=a;q.x=e.x;q.y=e.y}if(kill){drop(q,front?a:a+3.14,{imp,kd,quiet:1})}else{knock(q,front?a:a+3.14);q.imp=imp;q.kd=kd}if(e.t==='dog')q.kd=D*.6});
  P.mv0={m,t:0,d:D,a,wd,e,e2:m.e2,x:P.x,y:P.y,k:0,kill,pf:0};G.cine={t:D+.45,x:(P.x+e.x)/2,y:(P.y+e.y)/2,z:kill?.40:.44,a};MVS[m.id]=1;SV.mvs=MVS;if(!kill&&e.t!=='dog'&&Math.random()<.34&&G.t-(G.lk0||-9)>9){G.lk0=G.t;setTimeout(()=>{if(G)AU.bark('lam_k',Math.random()*BARK.lam_k.length|0,0,P.x,P.y)},D*820)}}
 else if(c.k==='melee'){P.busy=.34;P.a=Math.atan2(e.y-P.y,e.x-P.x);setA(P,'melee',.42);P.mk=(P.mk||0)+1;AU.sfx('thud',.8);if(e.boss)hit(e,1.6);else{e.stun=e.t==='armor'?.7:1.1;e.wu=0;e.br=0;e.fl=.12;if(e.t==='armor')e.hp-=1;if(arc()&&e.t!=='armor'){AU.sfx('dam');blood(e.x,e.y,1.4,P.a);G.slow=Math.max(G.slow,.12);drop(e,P.a,{imp:[Math.cos(P.a)*3.4,1.2,Math.sin(P.a)*3.4]})}else if(e.hp<=0)knock(e,P.a);part2(e.x,e.y,'#fff0b0',6)}mv(e,Math.cos(P.a)*5,Math.sin(P.a)*5)}
 else if(c.k==='drag'){P.drag=e;AU.sfx('grab')}else if(c.k==='drop')P.drag=null;
 else if(c.k==='power'){G.power=20;relit();AU.sfx('power');toast('Cả nhà thương tối đen trong 20 giây',2.2);let b=null,bd=1e9;for(const o of G.E)if(act(o)&&!o.boss&&o.s==='patrol'){const d=hyp(o.x-e.x,o.y-e.y);if(d<bd){bd=d;b=o}}if(b)inv(b,e.x,e.y,false)}}
/* sự kiện trong đòn: tiếng, tia lửa, rung máy */
let MVS=SV.mvs||{};
function moveTick(dt){const P=G.P,q=P.mv0;if(!q)return;q.t+=dt;const e=q.e,ev=q.m.ev;while(q.k<ev.length&&q.t>=ev[q.k][0]*q.d){const[,n,a]=ev[q.k++],hx0=e.x+Math.cos(q.a)*2,hy0=e.y+Math.sin(q.a)*2;if(n==='sfx')AU.sfx(a,ev[q.k-1][3]||1);else if(n==='hit'){AU.sfx('thud',a);G.shake=Math.max(G.shake,.07*a);part2(hx0,hy0,'#ffe8c0',5);G.slow=Math.max(G.slow,.16)}else if(n==='wall'){AU.sfx('ko');G.shake=.16;const w=Math.min(q.wd*T,34);FX('dust',e.x+Math.cos(q.a)*w,e.y+Math.sin(q.a)*w);hear(e.x,e.y,46,'step')}else if(n==='keng'){AU.sfx('keng',a||1);G.shake=Math.max(G.shake,.06);part2(hx0,hy0,'#fff6c0',10);FX('stars',e.x,e.y,{});G.slow=Math.max(G.slow,.22);hear(e.x,e.y,40,'step')}else if(n==='huh')AU.sfx('huh',.8);else if(n==='rac'){AU.sfx('rac');G.slow=Math.max(G.slow,.2)}else if(n==='dam'){AU.sfx('dam');e.wet=1;stain(.10);blood(e.x,e.y,.9,q.a+rnd(-.9,.9));G.slow=Math.max(G.slow,.18)}else if(n==='pang'){e.wet=1;AU.sfx('pistol',1.5);bigHit(e.x/T,e.y/T,q.a,.7);FX('muzzle',P.x+Math.cos(q.a)*3,P.y+Math.sin(q.a)*3,{a:q.a,s:.55,p:1});blood(e.x+Math.cos(q.a)*5,e.y+Math.sin(q.a)*5,1.3,q.a);G.shake=.08;hear(P.x,P.y,30,'step')}else if(n==='doang'){e.wet=1;AU.sfx('shotgun',1);bigHit(e.x/T,e.y/T,q.a,1.6);stain(.4);FX('muzzle',P.x,P.y,{a:q.a,s:1.8,p:1});blood(e.x,e.y,2.0,q.a);G.shake=.24;hear(P.x,P.y,GUN.shotgun.noise,'shot');const A=P.am.shotgun;if(A[0]>0)A[0]--}else if(n==='gau')AU.sfx('bark',.35);else if(EVX[n])EVX[n](q,e,ev[q.k-1])}
 if(q.t>=q.d||mvCut(q)){if(['muoi','dep','hu'].includes(q.m.id))aside(q.m.id,{once:1,w:.7});else if(!P.mvN||P.mvN%3===0){ME.fid=1;ME.pg=clock+.35}P.mvN=(P.mvN||0)+1;mvOut(q);if(q.m.id==='tuoc'||q.kill)P.cd=.2}}
function throwCoin(a,d){const P=G.P;if(P.coin<=0)return toast('Hết xu. Nhặt lại những đồng đã ném.',1.6);P.coin--;const r=Math.min(d,Math.max(6,ray(P.x,P.y,Math.cos(a),Math.sin(a),d)-6));G.items.push({k:'coin',x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,sx:P.x,sy:P.y,f:0});setA(P,'throw',.45);AU.sfx('roll')}

function player(dt){const P=G.P,m=Math.min(1,hyp(IN.x,IN.y)),ox=P.x,oy=P.y;P.rc=Math.max(0,(P.rc||0)-dt*7);if(P.act&&(P.act.t+=dt)>P.act.d)P.act=null;for(const k of['cd','rcd','inv','busy','mf','ex','kn'])if(P[k]>0)P[k]-=dt;
 if(P.rel>0){P.rel-=dt;if(P.rel<=0){const W=GUN[P.gun],A=P.am[P.gun],n=Math.min(mag(P.gun)-A[0],A[1]);A[0]+=n;A[1]-=n;AU.sfx('reload')}}
 if(setR>0){setR-=dt;if(setR<=0&&P.gun&&P.am[P.gun][0]<=0)reload()}
 let sp=P.shd?38:P.drag?30*PK.drag:P.sneak?40*(PK.snk||1):80*(PK.run||1);if(P.busy>0)sp*=P.mv0?0:.2;
 if(P.roll>0){P.roll-=dt;mv(P,Math.cos(P.ra)*180*dt,Math.sin(P.ra)*180*dt);if(rnd()<.3)FX('dust',P.x,P.y)}
 else if(m>.12){const a=Math.atan2(IN.y,IN.x);P.fa=a;diMuot(P,Math.cos(a)*sp*m,Math.sin(a)*sp*m,dt);P.anim+=dt*sp*m*.13;P.mv=1;if(TOUCH&&!IN.fire&&!(P.ex>0))P.a+=clamp(ang(P.a,a),-14*dt,14*dt);
  if(!P.sneak&&!P.drag){P.step+=dt*m;if(P.step>.29){P.step=0;AU.sfx('step');if(!(XM&&XM.calm&&XM.calm())&&!P.dis)hear(P.x,P.y,44*PK.step,'step');FX('step',P.x,P.y)}}}else{P.mv=0;P.step=.15;diMuot(P,0,0,dt)}
 // ngắm
 P.tgt=null;
 const W0=GUN[P.gun],R2=W0?Math.min(W0.r2,215):0;
 if(TOUCH){const man=IN.fire&&IN.drag>14,fa=man?IN.da:P.fa??P.a;let b=null,bs=1e9;for(const e of G.E){if(!act(e)||(e.boss&&(!e.fighting||e.vis<.5)))continue;const d=hyp(e.x-P.x,e.y-P.y);if(d>R2)continue;const q=Math.abs(ang(fa,Math.atan2(e.y-P.y,e.x-P.x)));if(man&&q>.20+.16*(1-d/R2)+Math.min(.25,7/Math.max(d,8)))continue;if(!los(P.x,P.y,e.x,e.y))continue;const s=man?q*120+d*.2:d+q*26-(e.s==='combat'?50:0)-(e===P.lt?14:0);if(s<bs){bs=s;b=e}}
   if(!b&&!G.fight&&W0&&!man){bs=96;for(const o of[...G.cams,...G.lamps]){if(!o.on||G.power>0)continue;const d=hyp(o.x-P.x,o.y-P.y)*(1+Math.abs(ang(P.fa??P.a,Math.atan2(o.y-P.y,o.x-P.x)))*.3);if(d<bs&&los(P.x,P.y,o.x,o.y)){bs=d;b=o}}}
   if(b&&!b.boss&&(b.s==='combat'||man)){const o=tpTot(b);if(o){P.lt=b;b=o}}P.tgt=b;if(!b||!b.tp)P.lt=b;if(man)P.a=IN.da;if(IN.fire&&b)P.a=Math.atan2(b.y-P.y,b.x-P.x)}
 else{const wx=IN.wx,wy=IN.wy;P.a=Math.atan2(wy-P.y,wx-P.x);let b=null,bs=30;if(typeof project==='function'&&W3&&W0)for(const e of G.E){if(!act(e)||(e.boss&&(!e.fighting||e.vis<.5)))continue;const p=project(e.x/T,.15,e.y/T),x0=p[0],y0=p[1],q=project(e.x/T,1.7,e.y/T),k=clamp(((MX-x0)*(q[0]-x0)+(MY-y0)*(q[1]-y0))/Math.max(1,(q[0]-x0)**2+(q[1]-y0)**2),0,1),d=hyp(MX-x0-(q[0]-x0)*k,MY-y0-(q[1]-y0)*k);if(d<bs&&los(P.x,P.y,e.x,e.y)){bs=d;b=e}}
  if(b){P.tgt=b;P.a=Math.atan2(b.y-P.y,b.x-P.x)}else for(const o of[...(G.tp||[]),...G.lamps])if(o.on&&(o.tp&&typeof project==='function'&&W3&&(p=>hyp(MX-p[0],MY-p[1])<34)(project(o.x/T,o.h,o.y/T))||hyp(o.x-IN.lx,o.y-IN.ly)<10||hyp(o.x-wx,o.y-wy)<7)&&los(P.x,P.y,o.x,o.y)){P.tgt=o;P.a=Math.atan2(o.y-P.y,o.x-P.x)}}
 if(IN.fire)shoot();P.vx=(P.x-ox)/dt;P.vy=(P.y-oy)/dt;G.trT-=dt;if(G.trT<0&&P.mv){G.trT=.35;G.trail.push({x:P.x,y:P.y,t:G.t});if(G.trail.length>40)G.trail.shift()}
 // ẩn hay lộ
 const tx=P.x/T|0,ty=P.y/T|0;P.hid=P.sneak&&!P.roll&&tileAt(tx,ty)===HI&&!(P.ex>0);P.lit=lightAt(P.x,P.y)>.2||P.ex>0;
 if(P.drag){const e=P.drag,d=hyp(e.x-P.x,e.y-P.y);if(d>11){const k=(d-11)/d;e.x+=(P.x-e.x)*k;e.y+=(P.y-e.y)*k}e.found=0}
 // nhặt đồ
 G.items=G.items.filter(o=>{if(o.k==='coin'&&o.f<1){o.f+=dt/.42;if(o.f>=1){AU.sfx('coin');hear(o.x,o.y,100,'coin');if(PK.xu){P.coin=Math.min(P.cmax,P.coin+1);FX('spark',o.x,o.y,{c:'#ffe08a',n:8});return false}}return true}
  if(hyp(o.x-P.x,o.y-P.y)>12)return true;const W=P.am;
  if(o.k==='coin'){if(P.coin>=P.cmax)return true;P.coin++;AU.sfx('pick');return false}
  if(o.k==='gun'){if(P.drag||P.busy>0||(P.am[o.w]&&P.am[o.w][0]+P.am[o.w][1]>0&&P.guns.includes(o.w)&&arc()))return true;if(arc()&&P.gun&&P.am[P.gun][0]>0)return true;giveGun(o.w,o.n);return false}
  if(o.k==='heal'){if(PK.mau){if(!(G.bmT>G.t)){G.bmT=G.t+4;toast('Lá bùa Máu gọi máu chê bánh mì.',1.6)}return true}if(P.hp>=P.max)return true;P.hp=Math.min(P.max,P.hp+2);AU.sfx('pick');FX('heal',P.x,P.y);toast('Bánh mì. Thêm hai nén nhang.',1.6)}
  if(o.k==='ammo'){const n=o.sm?.5:1;const dn=PK.dan||1;W.pistol[1]=Math.min(48*dn,W.pistol[1]+(o.sm?6:14)*dn);if(P.guns.includes('shotgun'))W.shotgun[1]=Math.min(24,W.shotgun[1]+(o.sm?1:5)*dn);if(P.guns.includes('smg'))W.smg[1]=Math.min(130,W.smg[1]+(o.sm?8:30)*dn);AU.sfx('pick');if(!o.sm)toast('Nhặt được đạn',1)}
  if(!o.sm)G.took.push(o.x+','+o.y);
  if(o.k==='the'||o.k==='so')return nhatKhu(o);
  if(o.k==='nl'){nlNhat(o);return false}
  if(o.k==='key'){G.key=true;AU.sfx('key');checkpoint();toast('Đã lấy '+G.D.key,2)}
  if(o.k==='note'){const k=G.i+'_'+o.n;SV.notes[k]=1;save();AU.sfx('page');readNote(G.i,o.n,1)}
  if(o.k==='mem'){G.st.mem=1;SV.mem[G.D.m]=1;save();AU.sfx('mem');memScene()}
  return false});
}

function bullets(dt){G.B=G.B.filter(b=>{b.t-=dt;if(b.t<=0)return false;if(b.own==='t'){b.x+=b.vx*dt;b.y+=b.vy*dt;return true}const v=hyp(b.vx,b.vy)*dt,n=Math.ceil(v/4);
  for(let i=0;i<n;i++){b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;const tx=b.x/T|0,ty=b.y/T|0;
   if(opq(tx,ty)||(b.own==='e'&&G.P.sneak&&tileAt(tx,ty)===LO&&hyp(b.x-G.P.x,b.y-G.P.y)<34)){FX('impact',b.x,b.y,{});return false}
   if(b.own==='e'){const P=G.P,q=hyp(P.x-b.x,P.y-b.y);if(P.par>0&&q<20){reflect(b);return false}if(P.shd&&q<13&&Math.abs(ang(P.a,Math.atan2(-b.vy,-b.vx)))<1.4){shieldHit(b);return false}}
   if(hyp(G.P.x-b.x,(G.P.y-b.y)*1.1)<4+b.r){if(G.P.roll>0||G.P.inv>0)continue;hurt(b.dmg,'đạn',b.by);return false}}
  return true})}

function devices(dt){const P=G.P;
 if(G.power>0){G.power-=dt;if(G.power<=0){relit();AU.sfx('door',3)}}
 for(const d of G.doors){const X=d.x*T+8,Y=d.y*T+8,pd=hyp(P.x-X,P.y-Y);let w=0;
  if(d.k==='lock'){if(pd<26){if(G.key){d.k='n';AU.sfx('key');toast(G.D.dream?'Mở được rồi':'Đã mở khoá',1.2)}else if(!(G.lk>G.t)){G.lk=G.t+3;AU.sfx('dry');toast(G.D.lock||'Cửa khoá. Cần '+G.D.key+'.',2)}}}
  else if(d.k==='gate')w=(G.fight&&!G.won)?0:pd<26;
  else w=pd<19||G.E.some(e=>act(e)&&hyp(e.x-X,e.y-Y)<19)||G.E.some(e=>!act(e)&&hyp(e.x-X,e.y-Y)<9);
  const o=d.o;d.o=clamp(d.o+(w?dt*6:-dt*3),0,1);if(o<.1&&d.o>=.1)AU.sfx('door',pd<130?1:.2)}
 for(const c of G.cams){if(!c.on||G.power>0){c.det=0;continue}c.a=c.a0+Math.sin(G.t*.65+c.x)*c.sw*.5;c.cd-=dt;const d=hyp(P.x-c.x,P.y-c.y),r=(P.lit||!P.sneak?104:56);if(!P.hid&&!P.dis&&d<r&&Math.abs(ang(c.a,Math.atan2(P.y-c.y,P.x-c.x)))<.42&&los(c.x,c.y+4,P.x,P.y,0)){c.det+=dt*(.9+1.2*(1-d/r))*DIFF[SV.diff].see;if(c.det>=1&&c.cd<=0)alarm(c)}else c.det=Math.max(0,c.det-dt*.6)}
 for(const s of G.spots){s.p+=dt*.32;const k=(Math.sin(s.p)+1)/2;s.x=s.a[0]+(s.b[0]-s.a[0])*k;s.y=s.a[1]+(s.b[1]-s.a[1])*k+Math.sin(s.p*2.3)*18;s.cd-=dt;const i=hyp(P.x-s.x,(P.y-s.y)*1.2)<s.r;if(i)P.lit=true;if(i&&!P.hid&&!P.dis){s.det+=dt*1.25*DIFF[SV.diff].see;if(s.det>=1&&s.cd<=0)alarm(s)}else s.det=Math.max(0,s.det-dt*.8)}}
function alarm(c){if(G.cams.includes(c))G.st.cam++;c.cd=5;c.det=0;G.st.spot++;G.st.alarm++;AU.sfx('alert');G.slow=.5;shout(G.P.x,G.P.y,260);toast('Bị phát hiện! Cả khu đổ về đây.',1.8)}

/* --- trùm --- */
const pickA=(far)=>{const P=G.P;let b=G.acells[0],bs=-1;for(let i=0;i<10;i++){const c=G.acells[rnd(G.acells.length)|0],d=hyp(c[0]-P.x,c[1]-P.y),s=far?d+rnd(40):-Math.abs(d-70)+rnd(30)+500;if(d>30&&s>bs){bs=s;b=c}}return b};
let tele=(o)=>{G.tele.push({t:0,...o})};
const inC=(x,y,r)=>hyp(G.P.x-x,(G.P.y-y)*1.15)<r;
const wait=(b,s,n='walk')=>{b.act=n;b.tm=s};
const ringB=(b,n,v,o=0,c)=>{for(let i=0;i<n;i++)foeShoot(b,o+i/n*6.2832,v,{c:c||'#ffd06a',r:2,life:3})};
const BOSS={
 keo:{hp:38,up(b,dt,d,a,h){const P=G.P;
  if(b.act==='walk'){if(d>44)go(b,P.x,P.y,48,dt);else turn(b,a,dt);b.tm-=dt;if(b.tm<=0){const r=rnd();if(h<.55&&r<.35){b.act='hook';b.n=0;b.tm=0}else if(d<104&&r<.72){b.act='blast';const A=a;b.a=a;tele({k:'cone',x:b.x,y:b.y,a:A,w:.45,r:112,d:.62,f(){AU.sfx('shotgun');G.shake=.2;for(let i=-3;i<=3;i++)foeShoot(b,A+i*.14,175,{life:.7});wait(b,h<.5&&rnd()<.5?.25:1.2)}})}
     else{b.act='aim';b.ca=a;b.a=a;tele({k:'line',x:b.x,y:b.y,a,w:9,r:190,d:.55,f(){b.act='dash';b.tm=.85}})}}}
  else if(b.act==='dash'){b.tm-=dt;b.mv=.1;const q=mv(b,Math.cos(b.ca)*225*dt,Math.sin(b.ca)*225*dt);if(hyp(P.x-b.x,P.y-b.y)<15)hurt(1);if(q===3||(q&&Math.abs(q&1?Math.cos(b.ca):Math.sin(b.ca))>.6)){G.shake=.3;AU.sfx('boom');b.stun=1.25;wait(b,.5)}else if(b.tm<=0)wait(b,.7)}
  else if(b.act==='hook'){b.tm-=dt;if(b.tm<=0){b.tm=.42;const x=P.x,y=P.y;tele({k:'circ',x,y,r:19,d:.8,f(){AU.sfx('boom');G.shake=.2;FX('boom',x,y,{r:1.2});if(inC(x,y,20))hurt(1)}});if(++b.n>=5)wait(b,1.6)}}}},
 ngan:{hp:36,up(b,dt,d,a,h){turn(b,a,dt);b.tm-=dt;
  if(h<.55&&!b.once.s){b.once.s=1;G.power=9;relit();AU.sfx('power');bubble(b,0);for(let i=0;i<2;i++){const c=pickA(1);spawn('gun',c)}}
  if(b.act==='walk'){if(b.tm<=0){b.act='out';b.tm=.28}}
  else if(b.act==='out'){b.vis=clamp(b.tm/.28,0,1);if(b.tm<=0){FX('puff',b.x,b.y,{c:'#e9b44c'});[b.x,b.y]=pickA(1);b.act='in';b.tm=.3;AU.sfx('roll')}}
  else if(b.act==='in'){b.vis=clamp(1-b.tm/.3,0,1);if(b.tm<=0){b.vis=1;const r=rnd();b.act=h<.65&&r<.35?'spin':r<.68?'ring':'fan';b.n=0;b.tm=.35}}
  else if(b.act==='ring'){if(b.tm<=0){b.tm=.55;ringB(b,h<.5?13:10,82,b.n*.3+rnd(.2),'#ffb0c0');AU.sfx('smg',.5);if(++b.n>=3)wait(b,1)}}
  else if(b.act==='fan'){if(b.tm<=0){b.tm=.5;for(let i=-2;i<=2;i++)foeShoot(b,a+i*.2,128,{c:'#ffb0c0'});AU.sfx('enemy');if(++b.n>=3)wait(b,.9)}}
  else if(b.act==='spin'){if(b.tm<=0){b.tm=.07;for(const k of[0,3.1416])foeShoot(b,b.n*.31+k,88,{c:'#ffe08a',life:3});if(b.n%3===0)AU.sfx('smg',.35);if(++b.n>=30)wait(b,1.2)}}}},
 vinh:{hp:46,up(b,dt,d,a,h){const P=G.P;b.tm-=dt;if(b.act!=='flee')turn(b,a,dt);
  if(h<.55&&!b.once.s){b.once.s=1;G.power=12;relit();AU.sfx('power');bubble(b,0)}
  if(b.act==='walk'){if(b.tm<=0){b.act='flee';b.to=pickA(1);b.tm=1.7}}
  else if(b.act==='flee'){if(go(b,b.to[0],b.to[1],84,dt)||b.tm<=0){b.act=rnd()<.5?'vial':'dart';b.n=0;b.tm=.3;if(b.lastA===b.act)b.act=b.act==='vial'?'dart':'vial';b.lastA=b.act}}
  else if(b.act==='vial'){if(b.tm<=0){const n=h<.5?5:3;for(let i=0;i<n;i++){const x=P.x+(i?rnd(-52,52):0),y=P.y+(i?rnd(-40,40):0);tele({k:'circ',x,y,r:21,d:.8+i*.08,c:1,fx:b.x,fy:b.y,f(){AU.sfx('glass');G.gas.push({x,y,r:23,t:0,d:4.2})}})}AU.sfx('roll');wait(b,1)}}
  else if(b.act==='dart'){if(b.tm<=0){b.tm=.17;foeShoot(b,a+rnd(-.05,.05),168,{c:'#c8ffe8'});AU.sfx('pistol');if(++b.n>=(h<.5?7:5)){if(h<.5)ringB(b,9,90,a,'#c8ffe8');wait(b,.8)}}}}},
 trach:{hp:54,up(b,dt,d,a,h){const P=G.P;b.tm-=dt;
  if((h<.72&&!b.once.a)||(h<.38&&!b.once.b)){b.once[b.once.a?'b':'a']=1;AU.sfx('bark');bubble(b,0);for(let i=0;i<2;i++)spawn('dog',pickA(1))}
  if(b.act==='walk'){b.face=1;turn(b,a,dt);if(d>95)go(b,P.x,P.y,46,dt);else{mv(b,-Math.sin(a)*30*dt*(b.sd||1),Math.cos(a)*30*dt*(b.sd||1));b.mv=.1}if(b.tm<=0){b.sd=rnd()<.5?1:-1;if(rnd()<.5){b.act='laser';const L={k:'line',x:b.x,y:b.y,a,w:3,r:260,d:.95,tr:b,f(){for(let i=0;i<4;i++)setTimeout(()=>{if(G&&G.fight&&b.fighting){foeShoot(b,L.a,300,{c:'#ff8a5a',r:3});AU.sfx('enemy');G.shake=.08}},i*70);wait(b,1)}};tele(L);b.tm=9}else{b.act='burst';b.n=0;b.tm=.35;b.sa=a-.5*(b.sd)}}}
  else if(b.act==='laser')turn(b,a,dt,3);
  else if(b.act==='burst'){if(b.tm<=0){b.tm=.075;b.a=b.sa+b.n*.075*b.sd;foeShoot(b,b.a,150);b.mf=.05;if(b.n%2)AU.sfx('smg',.6);if(++b.n>=15)wait(b,h<.4?.6:1.1)}}}},
 can:{hp:40,up(b,dt,d,a,h){const P=G.P;b.tm-=dt;if(b.act!=='slide')turn(b,a,dt,6);
  if(h<.6&&!b.once.s){b.once.s=1;bubble(b,0)}
  if(b.act==='walk'){if(d>70)go(b,P.x,P.y,46,dt);if(b.tm<=0){const r=rnd();b.n=0;if(r<.34){b.act='fish';b.tm=.3}else if(r<.68){b.act='ice';b.tm=.1}else{b.ca=a;b.act='aim';tele({k:'line',x:b.x,y:b.y,a,w:10,r:200,d:.6,f(){b.act='slide';b.tm=.95;AU.sfx('roll')}})}}}
  else if(b.act==='fish'){if(b.tm<=0){b.tm=.42;const k=h<.5?3:2;for(let i=-k;i<=k;i++)foeShoot(b,a+i*.19+rnd(-.04,.04),118,{c:'#a8e0ff',r:3,life:2});AU.sfx('roll');if(++b.n>=(h<.5?4:3))wait(b,1)}}
  else if(b.act==='ice'){if(b.tm<=0){b.tm=.34;const x=P.x+P.vx*.35+rnd(-14,14),y=P.y+P.vy*.35+rnd(-10,10);tele({k:'circ',x,y,r:20,d:.78,f(){AU.sfx('glass');FX('boom',x,y,{r:.8});G.shake=.14;if(inC(x,y,20))hurt(1,'thùng đá')}});if(++b.n>=(h<.5?7:5))wait(b,1.2)}}
  else if(b.act==='slide'){b.mv=.1;const q=mv(b,Math.cos(b.ca)*250*dt,Math.sin(b.ca)*250*dt);FX('dust',b.x,b.y);if(hyp(P.x-b.x,P.y-b.y)<15)hurt(1,'bị húc');if(q){if(h<.5&&b.n<1){/* bật tường rồi húc lần nữa: cũng phải báo */b.n++;b.ca=a;b.act='aim';AU.sfx('thud');G.shake=Math.max(G.shake,.14);tele({k:'line',x:b.x,y:b.y,a,w:10,r:200,d:.52,f(){b.act='slide';b.tm=.8;AU.sfx('roll')}})}else{G.shake=.24;AU.sfx('boom');b.stun=1.1;wait(b,.5)}}else if(b.tm<=0)wait(b,.8)}}},
 dau:{hp:42,up(b,dt,d,a,h){const P=G.P;b.tm-=dt;turn(b,a,dt,8);
  for(const[k,v]of[['s1',.7],['s2',.35]])if(h<v&&!b.once[k]){b.once[k]=1;bubble(b,0);for(let i=0;i<2;i++)spawn(i&&k==='s2'?'shot':'gun',pickA(1))}
  if(b.act==='walk'){const s=b.sd||1;if(d<70)mv(b,-Math.cos(a)*50*dt,-Math.sin(a)*50*dt);if(mv(b,-Math.sin(a)*40*dt*s,Math.cos(a)*40*dt*s))b.sd=-s;b.mv=.1;if(b.tm<=0){const r=rnd();b.n=0;b.sd=rnd()<.5?1:-1;if(r<.4){b.act='stamp';b.tm=.1;if(rnd()<.4)bubble(b,1)}else if(r<.75){b.act='paper';b.tm=.25}else{b.act='file';b.tm=.2}}}
  else if(b.act==='stamp'){if(b.tm<=0){b.tm=h<.4?.3:.4;const x=P.x,y=P.y;tele({k:'circ',x,y,r:24,d:.72,f(){AU.sfx('thud',1.4);G.shake=.16;FX('stamp',x,y,{});if(inC(x,y,23))hurt(1,'con dấu')}});if(++b.n>=(h<.4?6:4))wait(b,1.1)}}
  else if(b.act==='paper'){if(b.tm<=0){b.tm=.11;foeShoot(b,a+Math.sin(b.n*.7)*.5,126,{c:'#ffffff',r:2.4,life:2.4});if(b.n%2)AU.sfx('page',.6);if(++b.n>=(h<.5?18:13))wait(b,.9)}}
  else if(b.act==='file'){if(b.tm<=0){b.tm=.6;ringB(b,h<.5?14:11,92,b.n*.25,'#fff4dc');AU.sfx('page');if(++b.n>=2)wait(b,1)}}}},
 neo:{hp:50,up(b,dt,d,a,h){const P=G.P;b.tm-=dt;
  if(h<.55&&!b.once.s){b.once.s=1;bubble(b,0);spawn('gun',pickA(1))}
  if(b.act==='walk'){turn(b,a,dt,5);if(d>62)go(b,P.x,P.y,44,dt);if(b.tm<=0){const r=rnd();b.n=0;if(d<92&&r<.5){b.act='wind';b.tm=.7;b.ch=0;AU.sfx('grab')}else if(r<.75){b.act='aim';const A=a;b.a=a;tele({k:'line',x:b.x,y:b.y,a:A,w:9,r:220,d:.65,f(){AU.sfx('boom');G.shake=.2;for(let q=14;q<220;q+=9){const x=b.x+Math.cos(A)*q,y=b.y+Math.sin(A)*q;if(solid(x/T|0,y/T|0,'e'))break;if(q%2)FX('dust',x,y)}const c=Math.cos(A),n=Math.sin(A),dx=P.x-b.x,dy=P.y-b.y;if(dx*c+dy*n>0&&Math.abs(dx*n-dy*c)<11&&dx*c+dy*n<ray(b.x,b.y,c,n,220))hurt(1,'mỏ neo');wait(b,h<.5?.4:.9)}})}else{b.act='wave';b.tm=.2}}}
  else if(b.act==='wind'){turn(b,a,dt,3);if(b.tm<=0){b.act='swing';b.tm=h<.5?2.6:1.9;b.ch=b.a-1.2;b.cd2=0;AU.sfx('roll')}}
  else if(b.act==='swing'){b.ch+=dt*(h<.5?5.4:4.6);b.mv=.1;go(b,P.x,P.y,26,dt);b.a=b.ch;b.cd2-=dt;if(b.cd2<0){b.cd2=.3;AU.sfx('roll',.7)}const R=68,q=Math.abs(ang(b.ch,Math.atan2(P.y-b.y,P.x-b.x)));if(d<R+5&&d>8&&q<.26)hurt(1,'xích neo');G.chn={x:b.x,y:b.y,a:b.ch,r:R,t:G.t};if(b.tm<=0)wait(b,1.1)}
  else if(b.act==='wave'){if(b.tm<=0){b.tm=.5;for(let i=-3;i<=3;i++)foeShoot(b,a+i*.23+(b.n&1?.11:0),104,{c:'#8fe0ff',r:2.6,life:2.6});AU.sfx('splash',.4);if(++b.n>=(h<.5?4:3))wait(b,1)}}}},
 nam:{hp:60,up(b,dt,d,a,h){const P=G.P;b.tm-=dt;
  for(const[k,v]of[['j1',.72],['j2',.40]])if(h<v&&!b.once[k]){b.once[k]=1;P.jam=1;bubble(b,0);AU.sfx('dry');G.kh=1.6}if(G.kh>0&&(G.kh-=dt)<=0&&P.jam)ally(1);if(h<.85&&!b.once.s1){b.once.s1=1;bubble(b,1)}if(h<.55&&!b.once.s2){b.once.s2=1;bubble(b,2);for(let i=0;i<2;i++)spawn('gun',pickA(1))}if(h<.5&&!b.once.bm){b.once.bm=1;ally(0);const c=pickA(0);G.items.push({k:'heal',x:c[0],y:c[1]})}
  if(b.act==='walk'){b.face=1;turn(b,a,dt,9);const s=b.sd||1;if(d<60)mv(b,-Math.cos(a)*44*dt,-Math.sin(a)*44*dt);mv(b,-Math.sin(a)*48*dt*s,Math.cos(a)*48*dt*s)&&(b.sd=-s);b.mv=.1;
   if(b.tm<=0){const r=rnd();b.sd=rnd()<.5?1:-1;b.n=0;if(h<.7&&!b.once.f){b.once.f=1;b.act='burn'}else if(r<.36){b.act='smoke';b.tm=.3}else if(r<.6&&h<.7)b.act='burn';else{b.act='dash';b.tm=.24;b.ca=a+1.57*b.sd;AU.sfx('roll')}}}
  else if(b.act==='dash'){mv(b,Math.cos(b.ca)*215*dt,Math.sin(b.ca)*215*dt);b.mv=.1;if(b.tm<=0){b.act='tri';b.n=0;b.tm=.14}}
  else if(b.act==='tri'){turn(b,a,dt,12);if(b.tm<=0){b.tm=.15;foeShoot(b,a+rnd(-.04,.04),178,{c:'#fff4dc'});AU.sfx('pistol');b.mf=.05;if(++b.n>=(h<.35?5:3))wait(b,rnd(.5,.9))}}
  else if(b.act==='smoke'){b.vis=clamp(b.tm/.3,0,1);if(b.tm<=0){FX('puff',b.x,b.y,{c:'#d8cbb0'});b.act='gone';b.tm=h<.35?1:1.5;b.vis=0;AU.sfx('roll')}}
  else if(b.act==='gone'){b.vis=0;const A=P.a+3.14,x=P.x+Math.cos(A)*52,y=P.y+Math.sin(A)*46;if(!b.gp||b.tm>.4)b.gp=[x,y];go(b,b.gp[0],b.gp[1],100,dt);if((b.fs=(b.fs||0)-dt)<0){b.fs=.16;FX('foot',b.x,b.y,{a:b.a});AU.sfx('step',1.4)}
   if(b.tm<=0){b.vis=1;b.gp=null;b.a=a;b.act='amb';FX('puff',b.x,b.y,{c:'#fff4dc'});const A2=Math.atan2(P.y-b.y,P.x-b.x);b.bubA=1;AU.sfx('huh');tele({k:'cone',x:b.x,y:b.y,a:A2,w:.38,r:120,d:.42,f(){for(let i=-2;i<=2;i++)foeShoot(b,A2+i*.17,170,{c:'#fff4dc'});AU.sfx('pistol',1.6);if(h<.35)ringB(b,10,84,0,'#fff4dc');wait(b,.9)}})}}
  else if(b.act==='burn'){const n=h<.35?7:5;for(let i=0;i<n;i++){const x=P.x+(i?rnd(-70,70):0),y=P.y+(i?rnd(-46,46):0);if(!G.arena[id(x/T|0,y/T|0)])continue;tele({k:'circ',x,y,r:17,d:.75+i*.1,f(){G.gas.push({x,y,r:17,t:0,d:3.6,fire:1});AU.sfx('hit',.5);if(inC(x,y,16))hurt(1)}})}b.act='tri';b.n=0;b.tm=.7}}}
};
const ally=i=>{const n=G.npc;if(!n)return;n.sayT=2.4;n.say=BARK.khoi_b[i][0];n.talkT=1.6;AU.bark('khoi_b',i,0,n.x,n.y)};
const bubble=(b,i)=>{const L=BARK[b.t+'_b'];if(!L)return;G.bsay={b,s:L[i][0],t:2.8};AU.bark(b.t+'_b',i,0,b.x,b.y)};
function spawn(t,[x,y]){const F=FOE[t];const e={t,x,y,hp:F.hp,a:1.57,ha:null,rt:[[x,y]],ri:0,s:'combat',tm:0,det:1,cd:1.2,lost:0,lx:G.P.x,ly:G.P.y,stun:.7,bub:'!',bt:1,anim:0,mv:0,fl:0,sp:F.sp,min:1,mag:MAGE[t]||8,acc:0,cs:'',ct:0,vo:rnd(3)|0,no:G.E.length,kt:9};G.E.push(e);FX('puff',x,y,{c:'#fff4dc'})}
function startBoss(){const b=G.boss,P=G.P;if(P.shd)letGo('push');if(P.dis)unDis();G.fight=true;P.drag=null;G.B=[];G.nades=[];b.a=Math.atan2(P.y-b.y,P.x-b.x);P.a=P.fa=b.a+3.14;for(const e of G.E)if(!e.boss&&act(e)&&!e.min){e.s='patrol';e.det=0;e.wu=0;e.br=0}
 const gh=G.st.spot===0;AU.play('');G.cp=G.cp0||G.cp;(XM?(k,f)=>{bubble(b,0);f()}:bossTalk)('pre',()=>{b.mh=BOSS[b.t].hp*2.1*(DIFF[SV.diff].bk||1)*(XM&&XM.bhp?XM.bhp():1);b.hp=b.mh*(gh?.92:1);b.gd=0;b.fighting=1;b.s='boss';b.act='walk';b.tm=.8;AU.play(G.th===4&&!XM?'last':'boss');if(gh)toast(b.t==='ngan'||b.t==='dau'?'Không ai kịp báo cho cô ta. Mất cảnh giác!':'Không ai kịp báo cho hắn. Mất cảnh giác!',2.6)})}
function bossDown(b){b.hp=0;b.fighting=0;b.s='down';b.vis=1;G.won=true;G.B=[];G.tele=[];G.gas=[];G.shake=.5;G.slow=.8;AU.play('');AU.sfx('boom');G.nades=[];for(const e of G.E)if(e.min&&act(e)){e.s='ko';e.kt=0;e.fa=e.a}G.power=0;relit();G.wt=1.3}
function bossUp(b,dt){if(b.fl>0)b.fl-=dt;if(b.mf>0)b.mf-=dt;b.rc=Math.max(0,(b.rc||0)-dt*7);const bx=b.x,by=b.y;b.mv=Math.max(0,b.mv-dt);if(b.mv>0)b.anim+=dt*9;if(!b.fighting)return;if(b.stun>0){b.stun-=dt;return}const P=G.P;BOSS[b.t].up(b,dt,hyp(P.x-b.x,P.y-b.y),Math.atan2(P.y-b.y,P.x-b.x),b.hp/b.mh);b.bvx=(b.x-bx)/dt;b.bvy=(b.y-by)/dt
 // tiếp tế trong đấu trường
 ;b.am=(b.am??6)-dt;if(b.am<=0){b.am=6.5;const tot=P.guns.reduce((s,g)=>s+P.am[g][0]+P.am[g][1],0);if(tot<22&&G.items.filter(o=>o.k==='ammo'&&G.arena[id(o.x/T|0,o.y/T|0)]).length<2){const c=pickA(0);G.items.push({k:'ammo',x:c[0],y:c[1],sm:0})}}
 if(b.hp<b.mh*.5&&!b.once.heal&&P.hp<=2){b.once.heal=1;const c=pickA(0);G.items.push({k:'heal',x:c[0],y:c[1]})}}
function hazards(dt){for(const g of G.gas)if(!g.fx){g.fx=1}for(const t of G.tele){t.t+=dt;if(t.tr&&t.t<t.d-.28){t.x=t.tr.x;t.y=t.tr.y;t.a=Math.atan2(G.P.y-t.y,G.P.x-t.x)}if(t.t>=t.d&&!t.z){t.z=1;if(G.fight&&!G.won)t.f()}}G.tele=G.tele.filter(t=>!t.z);
 G.gas=G.gas.filter(g=>{g.t+=dt;if(g.t>.3&&g.t<g.d-.3&&inC(g.x,g.y,g.r-4))hurt(1,g.fire?'cháy':'khí độc');return g.t<g.d})}

function update(dt){if(G.cine&&(G.cine.t-=dt)<=0)G.cine=null;const P=G.P;G.t+=dt;moveTick(dt);if(G.npc)for(const k of['sayT','talkT'])if(G.npc[k]>0)G.npc[k]-=dt;if(!G.fight)G.st.time+=dt;for(const k of['shake','flash','red'])if(G[k]>0)G[k]-=dt;
 player(dt);if(MODE!=='play')return;moreTick(dt);if(!G||MODE!=='play')return;more3Tick(dt);const ed=dt*WK();bullets(ed);devices(dt);
 for(const e of G.E){if(e.boss)bossUp(e,ed);else if(!G.fight||e.min)foe(e,ed)}push();hazards(ed);
 squad(dt);chatStep(dt);if(G.bsay&&(G.bsay.t-=dt)<0)G.bsay=null;
 G.ctx=ctx();
 const lv=G.E.some(e=>e.s==='combat')?2:G.E.some(e=>e.s==='search'||e.s==='wake')?1:0;G.al=lv;if(!G.fight)AU.play(XM&&(G.won||XM.st===1)?'grief':lv===2||XM&&XM.song==='fight'?'fight':'sneak');
 const at=G.arena[id(P.x/T|0,P.y/T|0)];if(XM&&G.D.goal){}else if(at&&G.D.goal){if(!G.won&&hyp(G.mk.Z[0]-P.x,G.mk.Z[1]-P.y)<34){G.won=true;goalWon()}}else if(at&&!G.fight&&G.E.includes(G.boss)&&!(XM&&XM.hold&&XM.hold())){const d=G.doors.filter(d=>d.k==='gate').some(d=>hyp(d.x*T+8-P.x,d.y*T+8-P.y)<22);if(!d)startBoss()}
 const Y=G.mk.Y;if(Y&&!G.yd&&hyp(Y[0]-P.x,Y[1]-P.y)<34&&G.key){G.yd=1;checkpoint();G.cp0=G.cp}
 for(const h of G.D.hints||[]){if(G.seen[h[0]]||G.fight)continue;const m=h[0]==='@'?[P.x,P.y]:G.mk[h[0]];if(m&&hyp(m[0]-P.x,m[1]-P.y)<h[3]&&G.t>.6){G.seen[h[0]]=1;toast(TOUCH?h[1]:h[2],6.5)}}
 for(const v of G.D.voi||[]){if(G.voiD[v[2]])continue;const m=v[0]==='@'?[P.x,P.y]:G.mk[v[0]];if(G.t>1.2&&hyp(m[0]-P.x,m[1]-P.y)<v[1]){G.voiD[v[2]]=1;inLine(FT.dream[v[2]]);break}}
 if(G.npc&&G.npc.civ){const n=G.npc,d=hyp(n.x-P.x,n.y-P.y);if(d<44){n.a+=ang(n.a,Math.atan2(P.y-n.y,P.x-n.x))*Math.min(1,dt*4);if(!(n.sayT>0)&&!(n.wt>G.t)&&n.sn<2&&!G.al){n.wt=G.t+4.6;n.say=BARK[n.t+'_b'][n.sn][0];n.sayT=3.6;n.talkT=2.6;AU.bark(n.t+'_b',n.sn,0,n.x,n.y);n.sn++}}}
 if(G.won&&G.wt>0){G.wt-=dt;if(G.wt<=0)levelWon()}}
