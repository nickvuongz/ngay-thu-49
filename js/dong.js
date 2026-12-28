/* ===== MÁY CHẠY ĐỘNG TÁC =====
 1. Dáng đi qua các khung liền mạch (đường cong đơn điệu), chỉ gãy vận tốc đúng lúc đòn chạm
 2. Bàn tay bám và buông mềm, hai chân bám đất rồi bước thật chứ không trượt
 3. Lam chạy vào thế rồi mới ra đòn; đòn chạm xong thì đi tiếp hoặc nối việc khác được ngay
 4. Thời gian chạy đủ tốc độ, chỉ chùng lại ngay trước và sau cú chạm */
const D9SKIP={sfx:1,huh:1,xeo:1,toi:1},D9PIN={pl:'wl',pr:'wr'};
const d9I=m=>m.i9||(m.i9=[...new Set((m.ev||[]).filter(e=>!D9SKIP[e[1]]).map(e=>e[0]))].sort((a,b)=>a-b));
const d9L=m=>{const I=d9I(m);return I.length?I[I.length-1]:.5};
/* ---------- đường cong ---------- */
const CV9=new WeakMap;
function cvMake(F,m,vic){const T=F.map(f=>f[0]),n=T.length,I=m?d9I(m):[],C={n,T,k:{},pin:{},g:F.map(f=>f[1].g??null)};
 const imp=T.map(t=>I.some(i=>Math.abs(i-t)<(vic?.045:.03))),K=new Set();for(const f of F)for(const k in f[1])K.add(k);
 const line=(V,rt)=>{const d=[],a=new Array(n).fill(0),b=new Array(n).fill(0);for(let i=0;i<n-1;i++)d.push((V[i+1]-V[i])/Math.max(.004,T[i+1]-T[i]));
  for(let i=1;i<n-1;i++){const p=d[i-1],q=d[i];if(p*q>0){const h0=T[i]-T[i-1],h1=T[i+1]-T[i],w1=2*h1+h0,w2=h1+2*h0;a[i]=b[i]=(w1+w2)/(w1/p+w2/q)}}
  for(let i=0;i<n;i++)if(imp[i]&&!rt){if(!vic&&i>0&&Math.abs(d[i-1])>.6)a[i]=d[i-1]*2.1;if(vic&&i<n-1&&Math.abs(d[i])>.4)b[i]=d[i]*2.3}return{V,a,b}};
 for(const k of K){if(k==='g'||k==='pl'||k==='pr')continue;const v0=F.map(f=>f[1][k]);if(v0.some(Array.isArray)){const L=Math.max(...v0.map(v=>Array.isArray(v)?v.length:0));C.k[k]=[];for(let j=0;j<L;j++)C.k[k].push(line(v0.map(v=>Array.isArray(v)?v[j]??0:0)));C.k[k].arr=1}
  else{C.k[k]=[line(v0.map(v=>typeof v==='number'?v:typeof v==='string'&&/^-?W/.test(v)?+v.replace(/^-?W/,'')||0:0),k==='pz'||k==='px'||k==='yaw')];if(v0.includes('knee'))C.k.hk9=[line(v0.map(v=>v==='knee'?1:0))];if(v0.some(v=>typeof v==='string'&&/^-?W/.test(v)))C.k.pw9=[line(v0.map(v=>typeof v==='string'?v[0]==='W'?1:v[0]==='-'?-1:0:0),1)]}}
 /* tay bám: hết tên điểm bám thì sức bám phải tắt dần, không buông trong một khung */
 for(const p in D9PIN){const N=F.map(f=>f[1][p]||null),w=F.map((f,i)=>N[i]?+f[1][D9PIN[p]]||0:0);if(w.some(x=>x>0)){C.pin[p]={N,w}}}return C}
const cvOf=(F,m)=>{let c=CV9.get(F);if(!c){c=cvMake(F,m,m&&F!==m.A);CV9.set(F,c)}return c};
const hm9=(L,i,u,h)=>{const u2=u*u,u3=u2*u;return L.V[i]*(2*u3-3*u2+1)+L.a0*(u3-2*u2+u)*h+L.V[i+1]*(-2*u3+3*u2)+L.b0*(u3-u2)*h};
function cvSeg(C,q){const T=C.T;let i=0;while(i<C.n-2&&q>T[i+1])i++;const h=Math.max(.004,(T[i+1]??T[i]+.01)-T[i]);return[i,cl((q-T[i])/h,0,1),h]}
function cvGet(C,q,lag=0){const o={},[i,u,h]=cvSeg(C,q),[i2,u2,h2]=lag?cvSeg(C,Math.max(0,q-lag)):[i,u,h],one=C.n<2;
 for(const k in C.k){const L=C.k[k],hd=k==='dx'||k==='dy'||k==='dz',I=hd?i2:i,U=hd?u2:u,H=hd?h2:h,ev=l=>{if(one)return l.V[0];l.a0=l.b[I];l.b0=l.a[I+1];return hm9(l,I,U,H)};o[k]=L.arr?L.map(ev):ev(L[0])}
 o.g=one?C.g[0]:u>.02?C.g[i+1]:C.g[i];const e=u*u*(3-2*u);o.pin={};for(const p in C.pin){const{N,w}=C.pin[p],a=N[i],b=one?a:N[i+1],wa=w[i],wb=one?wa:w[i+1],W=lp(wa,wb,e);if(W<=.01)continue;o.pin[p]=a&&b&&a!==b&&wa>.05&&wb>.05?[a,b,e,W]:[b&&(wb>.05||!a)?b:a||b,null,0,W]}return o}
moveAt=(F,q)=>{const o=cvGet(cvOf(F,null),q);if(o.hk9!==undefined){const w=o.hk9;o.hy=[w<.999?o.hy/(1-w):0,null,w];delete o.hk9}delete o.pin;return o};
/* ---------- chân bám đất ---------- */
let DT9=1/60;const _g9=v3(),_h9=v3();
function chanInit(h){const f=h.ch9={L:{},R:{}};h.root.updateMatrixWorld(true);for(const s of['L','R']){h.B['ft'+s].getWorldPosition(_g9);Object.assign(f[s],{x:_g9.x,z:_g9.z,w:h.ry||0,sw:-1,on:1,lx:_g9.x,lz:_g9.z})}}
function chanBam(h,o,yaw,free){const f=h.ch9,s=h.D.s,R=h.root.position,c=Math.cos(yaw),n=Math.sin(yaw),dt=DT9;const L=[['L',o.fl],['R',o.fr]];
 for(const[S,a]of L){const q=f[S],p=f[S==='L'?'R':'L'],dx=R.x+(a[0]*c+a[2]*n)*s,dz=R.z+(-a[0]*n+a[2]*c)*s,dw=yaw+(a[4]||0);
  if(free||a[1]>.035){q.on=0;q.sw=-1;q.x=dx;q.z=dz;q.w=dw;q.up=a[1];continue}
  if(!q.on){q.on=1;q.x=dx;q.z=dz;q.w=dw}
  let er=Math.hypot(dx-q.x,dz-q.z);const ew=Math.abs(ang(q.w,dw));
  if(q.sw<0&&(er>.10||ew>.45)&&(p.sw<0||p.sw>.72||er>.30)){q.sw=0;q.sx=q.x;q.sz=q.z;q.s0=q.w;q.er=er}
  let up=0,pt=0;if(q.sw>=0){q.sw+=dt/(er>.34?.105:.15);const u=Math.min(1,q.sw),e=u*u*(3-2*u);q.x=lp(q.sx,dx,e);q.z=lp(q.sz,dz,e);q.w=q.s0+ang(q.s0,dw)*e;up=Math.sin(u*3.1416)*(.035+Math.min(.075,q.er*.2));pt=u<.5?.5*Math.sin(u*6.28):-.14*Math.sin((u-.5)*6.28);if(u>=1)q.sw=-1}
  else if(er>.36){const k=.36/er;q.x=dx+(q.x-dx)*k;q.z=dz+(q.z-dz)*k}
  const X=q.x-R.x,Z=q.z-R.z;a[0]=(X*c-Z*n)/s;a[2]=(X*n+Z*c)/s;a[1]=Math.max(0,a[1])+up/s;a[3]=(a[3]||0)+pt;a[4]=ang(yaw,q.w)}}
/* tay với không tới thì cả người nhích lại gần, không để bàn tay nắm vào chỗ trống */
const _r9a=v3(),_r9b=v3();
function voiTay(h,mate){const v=h.vt9||(h.vt9=v3()),dt=DT9,pn=mate&&h.S.pin;let n=0;_r9b.set(0,0,0);if(h.mvT<.02)v.set(0,0,0);if(pn&&h.mvT>.03)for(const[k,s]of[['l','L'],['r','R']]){const p=pn[k];if(!p||p[1]<.35)continue;h.B['ua'+s].getWorldPosition(_r9a);_r9a.subVectors(p[0],_r9a);const L=(h.D.ua+h.D.fa)*.975,d=_r9a.length();n++;if(d>L)_r9b.addScaledVector(_r9a,(d-L)/d*p[1])}
 if(n){_r9b.multiplyScalar(1/n);{/* chủ yếu nhích tới, ít nhích ngang */const y9=h.ry||0,fx=Math.sin(y9),fz=Math.cos(y9),f=_r9b.x*fx+_r9b.z*fz,l=(_r9b.x*fz-_r9b.z*fx)*.3;_r9b.x=fx*f+fz*l;_r9b.z=fz*f-fx*l}v.addScaledVector(_r9b,1-Math.exp(-dt*22));if(_r9b.lengthSq()<1e-5)v.multiplyScalar(Math.exp(-dt*4.5))}else v.multiplyScalar(Math.exp(-dt*11));
 if(mate&&(v.x||v.z)){/* nhích tới thì nhích, nhưng không lấn vào người kia */let m=9,ax=0,az=0;for(const[i,j,r]of[['chest','chest',.25],['hips','hips',.24],['head','head',.27],['chest','head',.26],['head','chest',.26],['hips','chest',.24]]){h.B[i].getWorldPosition(_r9a);mate.B[j].getWorldPosition(_r9b);const dy=_r9b.y-_r9a.y,x=_r9b.x-_r9a.x,z=_r9b.z-_r9a.z,d=Math.sqrt(x*x+z*z+dy*dy)-r;if(d<m){m=d;ax=x;az=z}}const l=Math.hypot(ax,az);if(m<.03&&l>.01){ax/=l;az/=l;const w=v.x*ax+v.z*az;if(w>0){const k=w*Math.min(1,dt*26)*sm(.03,-.02,m);v.x-=ax*k;v.z-=az*k}}}
 const r=Math.hypot(v.x,v.z);if(r>.20){v.x*=.20/r;v.z*=.20/r}v.y=cl(v.y,-.14,.05);h.root.position.x+=v.x;h.root.position.z+=v.z;h.vtY=v.y}
/* ---------- đưa người vào dáng ---------- */
function moveApplyM(h,m,F,q,x,z,yaw,wallD,mate,mate2,mir){const D=h.D,S=h.S,vic=F!==m.A,C=cvOf(F,m);if(h.mvK!==F){h.mvK=F;h.mvT=0;h.mvQ=q;chanInit(h);for(const s of['L','R']){const f=h.ch9[s];if(Math.hypot(f.x-x,f.z-z)>1.1)f.on=0}}else h.mvT+=DT9;
 const dur=m.t*(PK.take||1),o=cvGet(C,q,(vic?.045:.02)/dur);S.gpit=o.gp||0;if(vic&&m.vung9)m.vung9(o,q,h.mvT);
 const W=Math.max(0,wallD-.24),pz=(o.pz||0)+(o.pw9||0)*W,px=(o.px||0)*(mir||1),fx=Math.sin(yaw),fz=Math.cos(yaw),ty=yaw+(o.yaw||0);
 h.root.position.set(x+fx*pz+fz*px,o.py||0,z+fz*pz-fx*px);h.root.rotation.set(0,0,0);h.root.rotation.order='YXZ';h.root.rotation.y=ty;h.root.rotation.x=o.rx||0;h.root.rotation.z=(o.rz||0)*(mir||1);h.ry=ty;
 if(!vic){if(m.kv9)h.vtY=0;else voiTay(h,mate)}
 chanBam(h,o,ty,Math.abs(o.rx||0)>.14||Math.abs(o.rz||0)>.14||(o.py||0)>.04);
 S.v=0;S.aim=0;S.crouch=0;S.act=null;S.fall=0;S.rate=lp(11,70,sm(.02,.20,h.mvT));S.frate=lp(16,120,sm(.02,.16,h.mvT));S.pose=null;const kn=D.knee+.055*D.s-D.hip;
 const SK={px:1,pz:1,py:1,yaw:1,rx:1,rz:1,g:1,gp:1,pin:1,hk9:1,pw9:1,wl:1,wr:1};
 S.over=P=>{for(const k in o){if(SK[k])continue;const v=o[k];if(k==='hy')P.hy=v+(o.hk9||0)*kn+(vic?0:h.vtY||0);else P[k]=Array.isArray(v)?v.slice():v}if(mir<0){P.dz*=-1;P.cz*=-1}return P};S.pin=null;
 if(mate){const g=p=>{const q=o.pin[p];if(!q)return null;const a=gripPt(mate,q[0],v3(),mate2);if(q[1])a.lerp(gripPt(mate,q[1],v3(),mate2),q[2]);return[a,Math.min(1,q[3])*sm(0,.10,h.mvT)]},l=g('pl'),r=g('pr');if(l||r)S.pin={l,r}}
 return o}
moveApply=moveApplyM;
{const e0=endMove;endMove=function(h){if(h.mvd){h.S.frate=0;h.mvK=null}e0(h)}}
/* ---------- chạy vào thế, ra khỏi thế ---------- */
{const s0=syncHuman;syncHuman=function(o,h,dt,isP){DT9=Math.max(1e-4,dt);
 if(isP&&o.mv0&&o.mv0.t<0){const q=o.mv0,x=o.x,y=o.y;if(q.ax===undefined){q.ax=h.root.position.x*T;q.ay=h.root.position.z*T;q.at=q.t}const u=1-q.t/q.at,e=u*(1.35-.35*u);o.mv0=null;o.x=lp(q.ax,x,e);o.y=lp(q.ay,y,e);s0(o,h,dt,isP);o.x=x;o.y=y;o.mv0=q;return}
 if(isP&&o.o9&&!o.mv0){const w=o.o9;w.t+=dt;const k=1-sm(0,w.d,w.t);if(k<=0)o.o9=null;else{const x=o.x,y=o.y;o.x+=w.x*k;o.y+=w.y*k;s0(o,h,dt,isP);o.x=x;o.y=y;return}}
 s0(o,h,dt,isP)}}
{const a0=doAct;doAct=function(k){const P=G&&G.P,m0=P&&P.mv0;a0(k);if(!G||!P)return;const q=P.mv0;if(q&&q!==m0&&q.e2&&q.e2.mv0&&W3){/* hai người đứng bên nào thì giữ nguyên bên đó */const a=W3.hs.get(q.e),b=W3.hs.get(q.e2);if(a&&b){const s=(b.root.position.x-a.root.position.x)*Math.sin(q.a)-(b.root.position.z-a.root.position.z)*Math.cos(q.a);if(s*(Math.sign(q.m.V[0][1].px||1))>.02){const x=q.e;q.e=q.e2;q.e2=x;q.e.mv0.i=0;q.e2.mv0.i=1}}}
 if(q&&q!==m0&&q.e&&P.fx!==undefined){const d=hyp(P.x-P.fx,P.y-P.fy)/T,ap=d>.38?Math.min(.20,(d-.30)/7):0;P.mx=P.my=0;if(ap>.02){q.t=-ap;P.busy+=ap;P.inv+=ap;q.e.kt=-ap;if(q.e2)q.e2.kt=-ap;if(G.cine)G.cine.t+=ap}}}}
/* đòn đã chạm xong và người kia đã buông: đẩy cần, bấm nút là đi tiếp */
const BF9={k:null,t:0};
function mvCut(q){if(q.t<0)return false;const m=q.m,L=Math.max(d9L(m)*q.d+.15,(m.end?m.end[0]:.92)*q.d+.03);if(q.t<L||q.t<q.d*.5)return false;return hyp(IN.x,IN.y)>.35||IN.fire||!!(BF9.k&&clock-BF9.t<.7)}
function mvOut(q){const P=G.P,o=cvGet(cvOf(q.m.A,q.m),cl(q.t/q.d,0,1)),W=Math.max(0,q.wd-.24),z=(o.pz||0)+(o.pw9||0)*W,x=o.px||0,c=Math.cos(q.a),n=Math.sin(q.a);mv(P,(c*z+n*x)*T,(n*z-c*x)*T);P.a=P.fa=q.a-(o.yaw||0);P.mx=P.my=0;P.mv0=null;if(q.t<q.d){P.busy=0;if(G.cine)G.cine.t=Math.min(G.cine.t,.12)}
 const h=W3&&W3.hs.get(P);if(h&&h.mvd){const dx=h.root.position.x*T-P.x,dy=h.root.position.z*T-P.y,d=hyp(dx,dy);if(d>.4&&d<24)P.o9={x:dx,y:dy,t:0,d:.16+d*.014}}P.ra9=.55}
/* lấy đà, hãm đà: hết cảnh đứng phắt lại hay vọt đi trong một khung */
function diMuot(P,tx,ty,dt){if(P.mv0||P.hd){P.mx=P.my=0;return}let x=P.mx||0,y=P.my||0;const v0=hyp(x,y),v1=hyp(tx,ty),k=1-Math.exp(-dt*(P.sneak||P.drag?22:v1>=v0-2?15:18));x+=(tx-x)*k;y+=(ty-y)*k;if(!v1&&hyp(x,y)<5)x=y=0;P.mx=x;P.my=y;if(x||y)mv(P,x*dt,y*dt)}
{const r0=roll;roll=function(){const P=G.P,b=P.roll;r0();if(!(b>0)&&P.roll>0){P.mx=Math.cos(P.ra)*104;P.my=Math.sin(P.ra)*104}}}
/* ---------- nhịp thời gian ---------- */
function nhipDo(dt){const P=G.P,q=P&&P.mv0;let s=1;if(G.slow>0)s=.3;else if(q){s=G.al===2?1.22:1.08;const t=d9L(q.m)*q.d;if(q.t>t-.075&&q.t<t+.01)s=.40}else if(G.cine)s=hyp(IN.x,IN.y)>.3?1:.66;const a=G.nd9??1;return G.nd9=a+(s-a)*(1-Math.exp(-dt*(s<a?34:20)))}
/* ---------- nhớ lệnh bấm sớm ---------- */
{const nho=(k,f)=>{BF9.k=k;BF9.t=clock;BF9.f=f},ban=()=>{const P=G&&G.P;return P&&MODE==='play'&&(P.mv0||P.busy>.02)&&P.hp>0};
 const a0=doAct,k0=kick,r0=roll;doAct=function(k){if(ban()&&!G.ctx){nho('act',()=>{if(G.ctx)doAct(k)});return}a0(k)};kick=function(){if(ban()&&G.P.mv0){nho('kick',()=>kick());return}k0()};roll=function(){if(ban()&&G.P.mv0){nho('roll',()=>roll());return}r0()};
 const m0=more3Tick;more3Tick=function(dt){m0(dt);if(BF9.k){const P=G.P;if(clock-BF9.t>.7||MODE!=='play'){BF9.k=null}else if(!P.mv0&&!(P.busy>0)&&!(P.roll>0)){const f=BF9.f;BF9.k=null;f()}}}}
/* ---------- đẩy vào tường: xa thì chạy lâu hơn, không vọt ---------- */
const d9W=m=>{if(m.w9!==undefined)return m.w9;const F=m.A;let r=null;for(let i=0;i<F.length-1;i++)if(F[i][1].pz!=='W'&&F[i+1][1].pz==='W'){r=[F[i][0],F[i+1][0]];break}return m.w9=r};
{const m0=moveTick;moveTick=function(dt){const P=G.P,q=P.mv0;if(!q)return m0(dt);if(q.wr===undefined){q.wr=1;const w=!q.m.env&&d9W(q.m),W=Math.max(0,q.wd-.24);if(w&&W>.05){const t=(w[1]-w[0])*q.d,need=W/4.6;if(need>t){q.wr=t/need;q.wa=w[0]*q.d;q.wb=w[1]*q.d;const x=need-t;P.busy+=x;P.inv+=x;if(G.cine)G.cine.t+=x}}}
 const k=q.wr<1&&q.t>=q.wa&&q.t<q.wb?q.wr:1;m0(dt*k);for(const e of[q.e,q.e2])if(e&&e.mv0&&!q.m.env)e.kt=q.t}}
/* người bị đánh vào dáng trước, tay Lam bám theo sau: tay không trễ một nhịp */
let FR9=0;{const s0=syncHuman;syncHuman=function(o,h,dt,isP){if(isP){FR9++;const q=o.mv0;if(q&&q.t>=0&&!q.m.env)for(const e of[q.e,q.e2]){const k=e&&W3.hs.get(e);if(k&&!k.dog&&!k.rag&&!k.fell&&(e.s==='ko'||e.s==='dead')){s0(e,k,dt,false);e.fr9=FR9}}}else if(o.fr9===FR9&&FR9)return;s0(o,h,dt,isP)}}
/* ---------- né xác ---------- người kia đổ về phía mình thì lách ra; đứng yên trên người ai thì bước xuống */
const SEG9=[[2,1],[1,0],[0,11],[0,12],[11,13],[12,14],[3,5],[4,6],[5,7],[6,8],[3,4]];
/* điểm gần nhất trên một cái xác tính trên mặt sàn: [khoảng cách, hướng x, hướng z, độ cao] */
function xacGan(r,x,z,cao){const p=r.p;let b=null,bd=9;for(const[i,j]of SEG9){const A=p[i],B=p[j];if(Math.min(A.y,B.y)>cao)continue;const dx=B.x-A.x,dz=B.z-A.z,l=dx*dx+dz*dz||1e-6,t=cl(((x-A.x)*dx+(z-A.z)*dz)/l,0,1),X=x-A.x-dx*t,Z=z-A.z-dz*t,d=Math.hypot(X,Z);if(d<bd){bd=d;b=[d,X,Z,A.y+(B.y-A.y)*t+RR[i]*.7]}}return b}
function neXac(dt){const P=G.P,W=W3;if(!W||P.hp<=0||P.roll>0||P.shd||P.drag||P.hd)return;const q=P.mv0,di=hyp(IN.x,IN.y)>.15;if(!q&&(di||P.act))return;if(q&&(q.t<0||q.m.env||q.m.side==='bo'))return;const h=W.hs.get(P);if(!h)return;const hx=h.root.position.x,hz=h.root.position.z;let X=0,Z=0,n=0;
 for(const e of G.E){if(e.hide||!(e.s==='ko'||e.s==='dead')||Math.abs(e.x-P.x)>40||Math.abs(e.y-P.y)>40)continue;const k=W.hs.get(e),r=k&&k.rag;if(!r)continue;const need=q?.27:.24;for(const s of[-.09,.09]){const c=Math.cos(h.ry||0),m=Math.sin(h.ry||0),b=xacGan(r,hx+c*s,hz-m*s,q?1.1:.42);if(b&&b[0]<need){let l=Math.hypot(b[1],b[2]);if(l<.02){b[1]=-Math.sin(h.ry||0);b[2]=-Math.cos(h.ry||0);l=1}const f=(need-b[0])/need;X+=b[1]/l*f;Z+=b[2]/l*f;n++}}}
 if(!n){return}const l=Math.hypot(X,Z);if(l<.02)return;const v=(q?1.9:1.35)*Math.min(1,.45+l),dx=X/l*v*dt*T,dy=Z/l*v*dt*T;if(q){const x=P.x,y=P.y;mv(P,dx,dy);q.x+=P.x-x;q.y+=P.y-y}else if(!bad(P,P.x+dx*2,P.y+dy*2)){P.ne9=.2;mv(P,dx,dy)}}
{const m0=more3Tick;more3Tick=function(dt){m0(dt);neXac(dt)}}
/* chân bước lên xác thì nhấc theo bề dày của xác, không lún vào trong */
function chanXac(h){const P=G.P,o=h.gx9||(h.gx9=[0,0]);let l=0,r=0;for(const e of G.E){if(e.hide||!(e.s==='ko'||e.s==='dead')||Math.abs(e.x-P.x)>34||Math.abs(e.y-P.y)>34)continue;const k=W3.hs.get(e),g=k&&k.rag;if(!g)continue;h.B.ftL.getWorldPosition(_g9);h.B.ftR.getWorldPosition(_h9);const a=xacGan(g,_g9.x,_g9.z,.34),b=xacGan(g,_h9.x,_h9.z,.34);if(a&&a[0]<.13)l=Math.max(l,Math.min(.24,a[3]));if(b&&b[0]<.13)r=Math.max(r,Math.min(.24,b[3]))}o[0]=l;o[1]=r}
{const s0=syncHuman;syncHuman=function(o,h,dt,isP){if(isP&&!o.mv0&&G.E){if(W3)chanXac(h);const k=1-Math.exp(-dt*18);h.S.gl=lp(h.S.gl||0,h.gx9[0],k);h.S.gr=lp(h.S.gr||0,h.gx9[1],k)}else if(isP){h.S.gl=lp(h.S.gl||0,0,.2);h.S.gr=lp(h.S.gr||0,0,.2)}s0(o,h,dt,isP)}}
/* lăn: lưng, vai, chân lúc nào cũng có chỗ chạm sàn, không lơ lửng */
const LS9=[['head',.13],['chest',.15],['hips',.14],['shL',.06],['shR',.06],['ftL',.07],['ftR',.07],['faL',.05],['faR',.05]];
function lanSat(h){let m=9;for(const[n,r]of LS9){const y=h.B[n].getWorldPosition(_g9).y-r*h.D.s;if(y<m)m=y}h.body.position.y-=m-.01;h.root.updateMatrixWorld(true)}
