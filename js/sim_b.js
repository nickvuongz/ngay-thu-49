/* ===== LÍNH GÁC =====  tuần tra -> nghi ngờ -> lục soát -> giao chiến. Khi giao chiến cả nhóm chia vai */
const act=e=>e.s!=='ko'&&e.s!=='dead'&&e.s!=='idle'&&e.s!=='bo';
const setA=(o,k,d)=>{o.act={k,t:0,d}};
const near1=(x,y,r,f)=>{let b=null,bd=r;for(const e of G.E){if(!act(e)||e.boss||e.t==='dog'||(f&&!f(e)))continue;const d=hyp(e.x-x,e.y-y);if(d<bd){bd=d;b=e}}return b};
function bark(e,k,force){if(!G||e.t==='dog'||e.t==='chin')return;if(e.t==='bve'&&!k.startsWith('bv_')){k={see:'bv_see',noise:'bv_noise',coin3:'bv_noise',clear:'bv_clear',giveup:'bv_clear'}[k];if(!k)return}const t=G.t;if(!force&&(t<(G.bkT||0)||(G.bk&&G.bk[k]>t)))return;G.bkT=t+(force?.5:1.3);(G.bk=G.bk||{})[k]=t+7;const n=BARK[k];if(!n)return;const i=Math.random()*n.length|0;e.sayT=2.1;e.say=n[i][0];if(typeof AU!=='undefined')AU.bark(k,i,e.vo,e.x,e.y)}
function hear(x,y,r,k){r*=(k==='shot'||k==='coin'||k==='boom')?1-(1-(G.D.noise||1))*.5:(G.D.noise||1);if(k!=='step'||!G.boss.fighting)FX('ring',x,y,{r:r/T*(k==='step'?.8:1),k});
 let first=1;const L=G.E.filter(e=>act(e)&&!e.boss&&e.s!=='combat'&&e.s!=='wake').map(e=>[hyp(e.x-x,e.y-y),e]).filter(([d,e])=>d<(los(x,y,e.x,e.y)?r:r*.76)).sort((a,b)=>a[0]-b[0]);
 for(const[d,e]of L){if(k==='shot'||k==='boom'){inv(e,x,y,true);if(first)bark(e,'shot')}
  else if(k==='coin'){e.cn=(e.cn||0)+1;if(e.cn>=3){const a=Math.atan2(G.P.y-y,G.P.x-x);inv(e,x+Math.cos(a)*48,y+Math.sin(a)*48,true);if(first)bark(e,'coin3',1)}else if(first){inv(e,x,y,false);bark(e,'noise')}else{e.a+=ang(e.a,Math.atan2(y-e.y,x-e.x))*.6;e.w0=undefined;e.tm=Math.min(e.tm,.4)}}
  else if(first||d<30){inv(e,x,y,false);if(first)bark(e,'noise')}first=0}}
function inv(e,x,y,hard){if(e.s==='patrol')AU.sfx(e.t==='dog'?'bark':'huh',.7);if(e.s==='wake'||e.s==='combat')return;e.ix=x+rnd(-7,7);e.iy=y+rnd(-7,7);if(e.s!=='search'||hard)e.s=hard?'search':'sus';e.tm=0;e.path=null;e.re=hard?.25:.5;e.arr=0;e.pt=null;e.bub='?';e.bt=1.1;if(hard)planSearch(x,y)}
function shout(x,y,r,hard=true){for(const e of G.E)if(act(e)&&!e.boss&&e.s!=='combat'&&hyp(e.x-x,e.y-y)<r)inv(e,x,y,hard)}
/* chia khu lục soát: ưu tiên bụi cỏ, rèm, góc khuất gần hướng chạy cuối cùng */
function planSearch(x,y){const q=G.sq,px=x+q.vx*(G.t-q.t<4?1.1:0),py=y+q.vy*(G.t-q.t<4?1.1:0),L=[];for(let b=-9;b<=9;b++)for(let a=-9;a<=9;a++){const X=(x/T|0)+a,Y=(y/T|0)+b;if(solid(X,Y,'e')||X<1||Y<1||X>=G.W-1||Y>=G.H-1)continue;const h=tileAt(X,Y)===HI;let cov=0;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const t=tileAt(X+u,Y+v);if(t===CR||t===LO||t===TR)cov=1}if(!h&&!cov&&hash2(X,Y)>.12)continue;if(G.arena[id(X,Y)])continue;const cx=X*T+8,cy=Y*T+9,d=hyp(cx-px,cy-py);if(d>150)continue;L.push({x:cx,y:cy,s:d*(h?.62:1)+rnd(26),h})}L.sort((a,b)=>a.s-b.s);const out=[];for(const p of L){if(out.every(o=>hyp(o.x-p.x,o.y-p.y)>30))out.push(p);if(out.length>16)break}q.pts=out;q.end=G.t+(DIFF[SV.diff].see>1?24:17)}
const hash2=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
function nextPt(e){const L=G.sq.pts;let b=-1,bs=1e9;for(let i=0;i<L.length;i++){const p=L[i],s=hyp(p.x-e.x,p.y-e.y)*.7+p.s*.6;if(s<bs){bs=s;b=i}}if(b<0)return null;return L.splice(b,1)[0]}
function toCombat(e){if(XM&&XM.spot&&XM.spot(e)===1){e.s='sus';e.det=.6;e.re=2;e.ix=G.P.x;e.iy=G.P.y;e.arr=0;e.bub='!';e.bt=1.2;return}if(e.rk&&!e.rkS){e.rkS=1;setTimeout(()=>{if(G&&act(e)){const i=Math.random()*2|0;e.say=BARK.rev[i][0];e.sayT=2.6;e.talkT=1.6;AU.bark('rev',i,e.vo,e.x,e.y)}},350)}const first=!G.E.some(o=>o.s==='combat'),q=G.sq;e.s='combat';e.det=1;e.lost=0;e.cs='';e.ct=0;e.cd=Math.max(e.cd,.5);e.acc=0;e.bub='!';e.bt=1;e.path=null;see(e);
 if(first){AU.sfx('alert');bark(e,meBark(e,'spot'),1);if(PK.ghost&&!e.gh&&e.t!=='dog'&&!e.boss){e.gh=1;e.stun=Math.max(e.stun,.95);e.cd=Math.max(e.cd,1.4)}if(!G.fight){G.st.spot++;G.slow=.75;if(G.t-q.call>22&&e.t!=='dog'&&!e.min){e.radio=2.8;q.call=G.t}}}else bark(e,'join');if(!G.fight)shout(G.P.x,G.P.y,150)}
const see=e=>{const q=G.sq,P=G.P;q.lx=P.x;q.ly=P.y;q.vx=P.vx;q.vy=P.vy;q.t=G.t;e.lost=0};
function canSee(e){const P=G.P,dx=P.x-e.x,dy=P.y-e.y,d=hyp(dx,dy),k=DIFF[SV.diff].see*(e.caut?1.12:1),A=Math.abs(ang(e.a,Math.atan2(dy,dx)));if(P.unseen>0||(PK.cho&&e.t==='dog'))return 0;let r=P.lit?(P.sneak?100:120)*(PK.lit||1):(P.sneak?42:76)*PK.dark;if(e.fl2&&A<.4&&!P.hid)r=Math.max(r,e.t==='bve'?112:104);
 if(P.hid)r=e.s==='combat'?34:e.s==='search'?22:13;else if(e.s==='combat')r=Math.max(r,134);
 r*=k;if(e.t==='dog'){const s=P.hid?24:48*k;if(d<s&&los(e.x,e.y,P.x,P.y))return[d,s]}
 if(d>r)return 0;const f=e.s==='combat'?1.25:e.s==='search'?.74:.62;if(A>f&&!(d<18&&!P.sneak))return 0;return los(P.x,P.y,e.x,e.y,P.sneak?26:0)?[d,r]:0}
const turn=(e,a,dt,s=6)=>{const d=ang(e.a,a);e.a+=clamp(d,-s*dt,s*dt)};
function follow(e,s,dt){ // đi theo e.path có sẵn
 if(!e.path||!e.path.length)return 1;while(e.path.length>1&&!e.keep&&clear(e,e.path[1][0],e.path[1][1]))e.path.shift();const[tx,ty]=e.path[0],d=hyp(tx-e.x,ty-e.y);if(d<4){e.path.shift();return e.path.length?0:1}const a=Math.atan2(ty-e.y,tx-e.x),v=Math.min(s*dt,d),ox=e.x,oy=e.y;mv(e,Math.cos(a)*v,Math.sin(a)*v);if(!e.face)turn(e,a,dt,8);e.mv=.12;e.va=a;e.vs=s;
 if(hyp(e.x-ox,e.y-oy)<v*.25){e.stk=(e.stk||0)+dt;if(e.stk>.4){e.stk=0;e.x+=clamp((e.x/T|0)*T+8-e.x,-2,2);e.y+=clamp((e.y/T|0)*T+9-e.y,-2,2);e.path=null;return 2}}else e.stk=0;return 0}
function go(e,x,y,s,dt){const d=hyp(x-e.x,y-e.y);if(d<4)return 1;if(clear(e,x,y)){e.path=[[x,y]];follow(e,s,dt);return hyp(x-e.x,y-e.y)<4?1:0}
 if(!e.path||hyp(e.qx-x,e.qy-y)>14||(e.rp-=dt)<0){e.path=bfs(e.x,e.y,x,y);e.keep=0;e.qx=x;e.qy=y;e.rp=1.3;if(!e.path)return 2;if(!e.path.length)return 1}
 const r=follow(e,s,dt);return r===1?(hyp(x-e.x,y-e.y)<12?1:2):r===2?0:0}
/* đường đi tránh tầm mắt người chơi: dùng cho mũi đánh vòng */
function sneakPath(x0,y0,x1,y1){const W=G.W,N=W*G.H,s=id(x0/T|0,y0/T|0),e=id(x1/T|0,y1/T|0),D=new Float32Array(N).fill(1e9),pv=new Int32Array(N).fill(-1),P=G.P,vis=new Int8Array(N);D[s]=0;const B=[[s]];for(let c=0,g=0;c<B.length&&g<9000;c++){const q=B[c];if(!q)continue;while(q.length){const n=q.pop();g++;if(D[n]<c-.99)continue;if(n===e){const r=[];for(let k=e;k!==s&&k>=0;k=pv[k])r.push([(k%W)*T+8,(k/W|0)*T+9]);return r.reverse()}const x=n%W,y=n/W|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=(y+b)*W+x+a;if(solid(x+a,y+b,'e'))continue;if(!vis[m]){const X=(x+a)*T+8,Y=(y+b)*T+9,d=hyp(X-P.x,Y-P.y);vis[m]=d<150&&los(P.x,P.y,X,Y)?2:1}const nd=D[n]+(vis[m]===2?6:1);if(nd<D[m]){D[m]=nd;pv[m]=n;(B[Math.floor(nd)]=B[Math.floor(nd)]||[]).push(m)}}}}return null}
/* chỗ nấp: ô khuất mắt người chơi, bên cạnh có ô ló ra bắn được; hoặc ngồi sau vật thấp */
function cover(e,dn=48,dx=140){const q=G.sq,px=q.lx,py=q.ly,ex=e.x/T|0,ey=e.y/T|0;let b=null,bs=1e9;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const x=ex+i,y=ey+j;if(solid(x,y,'e'))continue;const X=x*T+8,Y=y*T+9,d=hyp(X-px,Y-py);if(d<dn||d>dx)continue;let s=hyp(X-e.x,Y-e.y)+Math.abs(d-88)*.35+rnd(12);if(s>bs)continue;if(G.E.some(o=>o!==e&&act(o)&&(hyp(o.x-X,o.y-Y)<13||(o.cv&&hyp(o.cv.x-X,o.cv.y-Y)<13))))continue;
  if(!los(px,py,X,Y)){for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){if(solid(x+u,y+v,'e'))continue;const A=X+u*T,B=Y+v*T;if(los(px,py,A,B)){b={x:X,y:Y,px:X+u*13,py:Y+v*13};bs=s;break}}}
  else{const a=Math.atan2(py-Y,px-X),t=tileAt(Math.floor((X+Math.cos(a)*14)/T),Math.floor((Y+Math.sin(a)*14)/T));if(t===LO){b={x:X,y:Y,px:X,py:Y,low:1};bs=s-6}}}return b}
function flankSpot(e){const q=G.sq,P=G.P;let b=null,bs=1e9;const al=G.E.filter(o=>o!==e&&o.s==='combat').map(o=>Math.atan2(o.y-q.ly,o.x-q.lx)),me=Math.atan2(e.y-q.ly,e.x-q.lx);for(let i=0;i<12;i++){const a=i/12*6.283,r=62+rnd(34),X=q.lx+Math.cos(a)*r,Y=q.ly+Math.sin(a)*r,x=X/T|0,y=Y/T|0;if(solid(x,y,'e')||!los(q.lx,q.ly,X,Y))continue;let s=0;for(const z of al)s-=Math.min(1.9,Math.abs(ang(z,a)))*40;s+=Math.abs(ang(me,a))*12+rnd(20);if(s<bs){bs=s;b=[x*T+8,y*T+9]}}return b}
function squad(dt){const q=G.sq,L=G.E.filter(e=>e.s==='combat'&&!e.boss&&e.t!=='dog'),P=G.P;q.rt-=dt;q.nade-=dt;
 if(q.rt<=0&&L.length){q.rt=2.2;L.sort((a,b)=>hyp(a.x-P.x,a.y-P.y)-hyp(b.x-P.x,b.y-P.y));let sup=0,fl=0;for(const e of L){let r;if(e.t==='shot'||e.t==='armor')r='push';else if(L.length===1)r='solo';else if(!sup){r='sup';sup=1}else if(fl<2){r='flank';fl++}else r='sup';if(r!==e.role){e.role=r;e.cs='';if(r==='flank')bark(e,'flank')}}}
 // người chơi ngồi lì một chỗ: ném lựu đạn đuổi ra
 if(hyp(P.x-G.cax,P.y-G.cay)>40){G.cax=P.x;G.cay=P.y;G.camp=0}else if(L.length)G.camp+=dt;
 if(G.i>0&&!G.D.dream&&!arc()&&G.camp>3&&q.nade<=0&&!P.shd&&!G.fight&&G.t-q.t<4){const e=L.find(e=>e.t!=='shot'&&!(e.stun>0)&&hyp(e.x-P.x,e.y-P.y)>56&&hyp(e.x-P.x,e.y-P.y)<170);if(e){q.nade=9;G.camp=0;setA(e,'throw',.7);bark(e,'nade',1);G.nades.push({sx:e.x,sy:e.y,x:P.x+rnd(-8,8),y:P.y+rnd(-8,8),t:-.3,d:.75,f:.85})}}
 for(const n of G.nades){n.t+=dt;if(n.t>=n.d+n.f&&!n.z){n.z=1;boom(n.x,n.y,33)}}G.nades=G.nades.filter(n=>!n.z);
 // điểm danh: thiếu người thì cho người đi tìm
 if(!G.fight&&!L.length){G.miss-=dt;if(G.miss<=0){G.miss=20;const m=G.E.find(e=>(e.s==='ko'||e.s==='dead')&&!e.boss&&!e.found&&!e.ask&&e.t!=='dog');if(m){const e=near1(m.x,m.y,1e4,o=>o.s==='patrol');if(e){m.ask=1;bark(e,'roll',1);const p=m.rt[0];setTimeout(()=>{if(G&&e.s==='patrol')inv(e,p[0],p[1],false)},1500)}}}}}
function boom(x,y,r){AU.sfx('boom');G.shake=.4;FX('boom',x,y,{r:r/T});const P=G.P;if(hyp(P.x-x,P.y-y)<r&&los(x,y,P.x,P.y))hurt(1,'lựu đạn');for(const e of G.E)if(act(e)&&!e.boss&&hyp(e.x-x,e.y-y)<r&&los(x,y,e.x,e.y)){e.hp-=3;e.fl=.2;if(e.hp<=0){const a=Math.atan2(e.y-y,e.x-x);drop(e,a,{imp:[Math.cos(a)*4.6,4.4,Math.sin(a)*4.6]})}else e.stun=.8}hear(x,y,200,'boom')}
const foeShoot=(e,a,v,o={})=>{const k=DIFF[SV.diff].bul;G.B.push({x:e.x+Math.cos(a)*8,y:e.y+Math.sin(a)*8,vx:Math.cos(a)*v*k,vy:Math.sin(a)*v*k,own:'e',by:e,dmg:1,t:o.life||2.2,r:o.r||2,c:o.c||'#ffb050'})};
function fire(e){const v=hyp(e.x-G.P.x,e.y-G.P.y)<220?1:.4,sp=.13*(1-e.acc)+.03;e.acc=Math.min(1,e.acc+.25);e.mag--;e.mf=.06;e.rc=1;FX('muzzle',e.x,e.y,{a:e.a,s:e.t==='shot'?1.6:1});if(e.t==='shot'){AU.sfx('shotgun',.55*v);for(let i=-2;i<=2;i++)foeShoot(e,e.a+i*.15,150,{life:.8})}else{AU.sfx('enemy',v);foeShoot(e,e.a+rnd(-sp,sp),e.t==='armor'?165:150)}}
const aimAt=(e,l)=>{const q=G.sq,P=G.P,v=e.t==='armor'?165:150,see=e.lost<.05,x=see?P.x:q.lx,y=see?P.y:q.ly,d=hyp(x-e.x,y-e.y),k=see?DIFF[SV.diff].lead*d/v*(l??1):0;return Math.atan2(y+P.vy*k-e.y,x+P.vx*k-e.x)};

function foe(e,dt){const P=G.P,F=FOE[e.t],q=G.sq;for(const k of['fl','bt','sayT','mf','talkT'])if(e[k]>0)e[k]-=dt;e.rc=Math.max(0,(e.rc||0)-dt*7);e.mv=Math.max(0,e.mv-dt);e.kt+=dt;if(e.act&&(e.act.t+=dt)>e.act.d)e.act=null;e.cr=0;
 if(!act(e))return;if(e.stun>0){e.stun-=dt;e.radio=0;return}
 let v=canSee(e),sk=1;if(v&&XM&&XM.seeK&&e.s!=='combat'){sk=XM.seeK(e,v);if(!sk)v=0}if(v&&P.dis&&e.s!=='combat'){const q=disK(e,v);if(!q)v=0;else sk*=q}
 if(e.s!=='combat'){if(v){e.det+=dt*(.62+1.9*(1-v[0]/v[1]))*(P.sneak?.8:1)*DIFF[SV.diff].see*PK.seen*sk*(e.s==='search'?1.5:1);if(e.det>=1){toCombat(e);return}if(e.det>.42&&e.s==='patrol'){inv(e,P.x,P.y,false);bark(e,meBark(e,'see'));e.det=Math.max(e.det,.43)}else if(e.s==='sus'||e.s==='search'){e.ix=P.x;e.iy=P.y;if(e.det>.42)turn(e,Math.atan2(P.y-e.y,P.x-e.x),dt,5)}}else e.det=Math.max(0,e.det-dt*.22);
  if(e.s!=='wake'&&e.t!=='dog')for(const b of G.E){if(b.boss||b.hide||b.found||(b.s!=='ko'&&b.s!=='dead')||b===P.drag)continue;const d=hyp(b.x-e.x,b.y-e.y);if(tileAt(b.x/T|0,b.y/T|0)===HI||d>(lightAt(b.x,b.y)>.2||e.fl2?96:40))continue;if(Math.abs(ang(e.a,Math.atan2(b.y-e.y,b.x-e.x)))<.62&&los(e.x,e.y,b.x,b.y)){AU.sfx('alert',.7);G.st.alarm++;e.caut=1;if(b.s==='ko'){e.s='wake';e.wb=b;e.tm=0;e.path=null;e.bub='!';e.bt=1.2;bark(e,'ko',1)}else{b.found=1;inv(e,b.x,b.y,true);shout(b.x,b.y,150);e.bub='!';bark(e,'dead',1)}break}}}
 e.fl2=(e.s==='search'||e.s==='wake'||(e.s==='sus'&&e.arr))&&e.t!=='dog'&&lightAt(e.x,e.y)<.3||e.t==='bve'&&e.no%2===0;
 switch(e.s){
  case'patrol':{if(e.t==='dog'&&!PK.cho){ // chó lần theo mùi
     const age=G.D.noise<1?5:9;let b=null;for(const p of G.trail)if(G.t-p.t<age&&hyp(p.x-e.x,p.y-e.y)<27&&(!b||p.t>b.t))b=p;if(b&&!P.hid){e.s='track';e.tt=b.t;e.tm=0;e.bub='?';e.bt=1;AU.sfx('bark',.5);break}}
   if(e.hold)break;const[x,y]=e.rt[e.ri];const r=go(e,x,y,e.sp*(e.caut?1.18:1),dt);if(r){e.tm+=dt;const base=e.rt.length===1?e.ha??0:null;if(base!==null)turn(e,base+Math.sin(G.t*.7+e.x)*(e.caut?1:.55),dt,2);else{if(e.w0===undefined)e.w0=e.a;turn(e,e.w0+Math.sin(e.tm*2.6)*.8,dt,3);if(e.tm>(e.caut?1.2:1.9)){e.tm=0;e.w0=undefined;e.ri=(e.ri+1)%e.rt.length;e.path=null}}}break}
  case'track':{let b=null;for(const p of G.trail)if(p.t>e.tt&&(!b||p.t<b.t))b=p;e.tm+=dt;if(!b||e.tm>9){inv(e,e.x,e.y,false);break}if(go(e,b.x,b.y,62,dt)||hyp(b.x-e.x,b.y-e.y)<9)e.tt=b.t;break}
  case'sus':{if(e.re>0){e.re-=dt;turn(e,Math.atan2(e.iy-e.y,e.ix-e.x),dt,7);break}
   if(!e.arr){if(go(e,e.ix,e.iy,F.sp*1.35,dt)){e.arr=1;e.tm=0;e.w0=e.a}}else{e.tm+=dt;turn(e,e.w0+Math.sin(e.tm*2.4)*1.5,dt,4);if(e.tm>2.4){bark(e,'clear');calm(e)}}break}
  case'search':{if(e.re>0){e.re-=dt;turn(e,Math.atan2(e.iy-e.y,e.ix-e.x),dt,8);break}
   if(!e.arr){if(go(e,e.ix,e.iy,F.run*.82,dt)){e.arr=1;e.tm=0;e.w0=e.a}}else{e.tm+=dt;turn(e,e.w0+Math.sin(e.tm*3)*1.5,dt,5);if(e.pt?.h)e.poke=1;if(e.tm>1.05){e.poke=0;const p=G.t<q.end?nextPt(e):null;if(p){e.pt=p;e.ix=p.x;e.iy=p.y;e.arr=0;e.path=null;if(rnd()<.3)bark(e,'search')}else{bark(e,'giveup');e.caut=1;calm(e)}}}break}
  case'wake':{const b=e.wb;if(b.s!=='ko'){e.s='sus';inv(e,b.x,b.y,true);break}if(go(e,b.x,b.y,F.run*.9,dt)||hyp(b.x-e.x,b.y-e.y)<14){e.tm+=dt;e.cr=1;if(e.tm>1.6){b.s='patrol';b.det=0;b.kt=9;b.hp=Math.max(1,b.hp);b.caut=1;inv(b,b.x,b.y,true);e.s='sus';inv(e,b.x,b.y,true);bark(e,'woke',1);if(P.drag===b)P.drag=null}}break}
  case'combat':combat(e,dt,v,F)}
 if(e.s!=='combat')e.face=0}
const calm=e=>{e.s='patrol';e.det=0;e.tm=0;e.path=null;e.w0=undefined;e.role='';e.cv=null};
function combat(e,dt,v,F){const P=G.P,q=G.sq,d=hyp(P.x-e.x,P.y-e.y);if(v)see(e);else e.lost+=dt;const since=G.t-q.t,a=aimAt(e);
 if(e.radio>0){e.radio-=dt;if(e.radio<=0){q.call=G.t;bark(e,'radio',1);AU.sfx('radio');for(const o of G.E)if(act(o)&&!o.boss&&o.s!=='combat')inv(o,q.lx,q.ly,true)}}
 if(since>5.5){planSearch(q.lx,q.ly);bark(e,'lost');for(const o of G.E)if(o.s==='combat'&&!o.boss){o.s='search';o.ix=q.lx+rnd(-14,14);o.iy=q.ly+rnd(-14,14);o.arr=0;o.re=0;o.pt=null;o.path=null;o.det=.5;o.face=0;o.cv=null;o.wu=0;o.br=0}return}
 if(e.t==='chin'){const k=G.mk.r;e.face=0;if(!k||go(e,k[0],k[1],F.run,dt))e.cr=1;return}
 if(e.t==='dog'){if(v||since<1){if(d>13)go(e,P.x,P.y,F.run,dt);else turn(e,a,dt,9);e.cd-=dt;if(d<17&&e.cd<=0){e.cd=F.cd;setA(e,'bite',.35);AU.sfx('bark');hurt(1,'bị chó cắn',e)}}else go(e,q.lx,q.ly,F.run*.8,dt);return}
 e.cd-=dt;if(e.t==='dam'||e.t==='bve'||e.dis>0){if(since<3)unarmed(e,dt,v,d,a);else go(e,q.lx,q.ly,F.run*.8,dt);return}
 // đang siết cò
 if(e.wu>0){e.face=1;turn(e,a,dt,3.4);e.wu-=dt;if(e.wu<=0){e.br=e.t==='armor'?6:e.t==='shot'?1:2+(rnd()<.45);e.bg=0}return}
 if(e.br>0){e.face=1;e.bg-=dt;turn(e,a,dt,2.4);if(e.bg<=0){e.bg=e.t==='armor'?.1:.17;e.br--;fire(e);if(!e.br)e.cd=F.cd+rnd(.5)}return}
 if(e.mag<=0){if(!e.act||e.act.k!=='reload'){setA(e,'reload',1.7);bark(e,'reload')}e.cr=1;if(e.act.t>1.55)e.mag=MAGE[e.t];if(e.cv&&!e.cv.low)go(e,e.cv.x,e.cv.y,F.run,dt);return}
 const shootOk=v&&Math.abs(ang(e.a,a))<.28&&d<(e.t==='shot'?96:158);
 if(e.hp<=1&&F.hp>1&&!e.hurtOnce&&e.t!=='armor'){e.hurtOnce=1;bark(e,'hurt',1);e.cs='';e.role='solo'}
 e.ct-=dt;
 if(e.role==='push'){e.face=v?1:0;if(v)turn(e,a,dt,7);const w=e.t==='shot'?46:80;if(d>w||!v)go(e,v?P.x:q.lx,v?P.y:q.ly,F.run*(e.t==='shot'?1:.85),dt);else{const s=Math.sin(G.t*.9+e.no)>0?1:-1;mv(e,-Math.sin(a)*s*18*dt,Math.cos(a)*s*18*dt);e.mv=.1;e.va=a+1.57*s;e.vs=18}if(shootOk&&e.cd<=0)e.wu=e.t==='armor'?.5:.34;return}
 if(e.role==='flank'&&e.cs!=='open'){if(e.cs!=='go'||(e.ct<=0&&!v)){const s=flankSpot(e);e.path=s&&sneakPath(e.x,e.y,s[0],s[1]);e.keep=1;e.cs=e.path?'go':'open';e.ct=7;e.cv=null}
  if(e.cs==='go'){e.face=v&&d<70?1:0;if(e.face)turn(e,a,dt,7);const r=follow(e,F.run*1.12,dt);if(r===1||(v&&d<78)){e.cs='open';e.ct=3.5}else if(r===2)e.cs='';if(e.face&&shootOk&&e.cd<=0)e.wu=.3;return}}
 if(e.role==='flank'&&e.cs==='open'){if(v){e.face=1;turn(e,a,dt,8);const s=Math.sin(G.t*1.1+e.no)>0?1:-1;mv(e,-Math.sin(a)*s*26*dt+(d<44?-Math.cos(a)*30*dt:0),Math.cos(a)*s*26*dt+(d<44?-Math.sin(a)*30*dt:0));e.mv=.1;e.va=a+1.57*s;e.vs=26;if(shootOk&&e.cd<=0)e.wu=.3}else{e.face=0;go(e,q.lx,q.ly,F.run*.8,dt)}if(e.ct<=0)e.cs='';return}
 // bắn áp chế hoặc đánh một mình: nấp, ló, bắn, đổi chỗ
 if(!e.cv||(e.cs==='hide'&&!e.cv.low&&los(P.x,P.y,e.cv.x,e.cv.y)&&e.ct<0)){if(!(e.cw>G.t)){e.cw=G.t+.7;e.cv=cover(e)}e.cs=e.cv?'run':'free';e.n=0}
 if(e.cs==='free'||!e.cv){e.face=v?1:0;if(v){turn(e,a,dt,8);const s=Math.sin(G.t*.9+e.no)>0?1:-1;if(d>104)go(e,P.x,P.y,F.run*.8,dt);else{mv(e,-Math.sin(a)*s*22*dt-(d<40?Math.cos(a)*34*dt:0),Math.cos(a)*s*22*dt-(d<40?Math.sin(a)*34*dt:0));e.mv=.1;e.va=a+1.57*s;e.vs=22}if(shootOk&&e.cd<=0)e.wu=.32}else go(e,q.lx,q.ly,F.run*.85,dt);return}
 if(e.cs==='run'){e.face=0;const r=go(e,e.cv.x,e.cv.y,F.run*1.08,dt);if(r){e.cs='hide';e.ct=rnd(.35,.9);if(r===2)e.cv=null}else if(v&&d<60&&shootOk&&e.cd<=0){e.face=1;e.wu=.3}return}
 if(e.cs==='hide'){e.cr=1;e.face=1;turn(e,a,dt,7);if(e.ct<=0){e.cs='peek';e.ct=1.5}return}
 if(e.cs==='peek'){e.face=1;turn(e,a,dt,8);const at=e.cv.low||go(e,e.cv.px,e.cv.py,F.sp*1.7,dt);if(at){if(shootOk&&e.cd<=0){e.wu=.28;e.cs='back';e.ct=.2}else if(!v&&since<2.6&&e.role==='sup'&&e.cd<=0&&Math.abs(ang(e.a,a))<.2){e.wu=.25;e.cs='back';e.ct=.2;bark(e,'sup')}}if(e.ct<=0)e.cs='back';return}
 if(e.cs==='back'){e.face=1;turn(e,a,dt,7);if(e.cv.low||go(e,e.cv.x,e.cv.y,F.run*.9,dt)){e.cs='hide';e.ct=rnd(.5,1.2);if(++e.n>=3||d<40){e.cv=null;e.n=0}}}}
function push(){const E=G.E;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const a=E[i],b=E[j];if(!act(a)||!act(b))continue;const dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy);if(d<11&&d>.01){const k=(11-d)/2/d;mv(a,-dx*k,-dy*k);mv(b,dx*k,dy*k)}}}
/* kẻ từng hạ được Lam: thắng lại thì đòi được nợ */
function payBack(e){if(!e.rk)return;e.rk=0;SV.gold+=40;delete SV.rev[G.i];save();setTimeout(()=>G&&toast('Đòi lại được món nợ của '+e.gn+'. Thêm 40 đồng.',2.4),900)}
function drop(e,a,o={}){fell(e,1);payBack(e);e.s='dead';e.mv=0;e.kt=0;e.radio=0;e.act=null;e.fa=a??e.a+3.14;e.imp=o.imp;e.kd=o.kd||0;if(!o.quiet)blood(e.x,e.y,o.big?1.9:1.2,o.imp?Math.atan2(o.imp[2],o.imp[0]):a===undefined?undefined:a);const w=near1(e.x,e.y,170,o=>o!==e&&o.s==='combat');if(w)bark(w,'down');if(!e.boss){G.st.kills++;if(!arc()&&(rnd()<.7||G.P.am.pistol[1]<6))G.items.push({k:'ammo',x:e.x,y:e.y,sm:1})}}
function knock(e,a){fell(e,0);payBack(e);if(e.t==='dog')G.st.dog++;else if(PK.tip){SV.gold+=PK.tip;G.st.tip+=PK.tip}e.s='ko';e.mv=0;e.stun=0;e.det=0;e.kt=0;e.radio=0;e.act=null;e.fa=a??e.a+3.14;G.st.ko++}

/* lính tán gẫu: hai người đứng lại nói chuyện, nghe được khi lại gần. Bị động thì thôi ngay */
function chatStep(dt){if(!G.chat){G.chT=(G.chT??5)-dt;if(G.chT>0||G.fight||G.al)return;G.chT=1.2;const L=G.D.chat||[],n=G.chN||0;if(n>=L.length)return;const P=G.P,E=G.E.filter(e=>e.s==='patrol'&&!e.boss&&e.t!=='dog'&&!e.caut&&hyp(e.x-P.x,e.y-P.y)<215).sort((a,b)=>hyp(a.x-P.x,a.y-P.y)-hyp(b.x-P.x,b.y-P.y));if(!E.length)return;const a=E[0];let b=E.find(e=>e!==a&&hyp(e.x-a.x,e.y-a.y)<150&&los(a.x,a.y,e.x,e.y)),rad=0;if(!b){b=G.E.find(e=>e!==a&&e.s==='patrol'&&!e.boss&&e.t!=='dog');rad=1}if(!b)return;G.chat={n,a,b,i:-1,t:0,rad};G.chN=n+1}
 const c=G.chat,L=G.D.chat[c.n];if(c.a.s!=='patrol'||(!c.rad&&c.b.s!=='patrol')||G.fight||G.al){for(const e of[c.a,c.b])e.hold=0;G.chat=null;G.chT=9;AU.chatStop&&AU.chatStop();return}
 c.t-=dt;if(c.t<=0){c.i++;const l=L[c.i];if(!l){for(const e of[c.a,c.b])e.hold=0;G.chat=null;G.chT=14;return}const e=c.i&1?c.b:c.a,sp=c.rad?c.a:e;const id=`c${G.D.cid}_${c.n}_${c.i}`;c.t=(AU.chat?AU.chat(id,sp.x,sp.y,c.rad&&(c.i&1)):0)||Math.max(1.3,l[0].length*.062+.4);c.t+=.18;sp.sayT=c.t;sp.say=(c.rad&&c.i&1?'(bộ đàm) ':'')+l[0];sp.mood=l[1];sp.talkT=c.t-.15}
 for(const[e,o]of c.rad?[[c.a,null]]:[[c.a,c.b],[c.b,c.a]]){e.hold=1;if(o)turn(e,Math.atan2(o.y-e.y,o.x-e.x),dt,4)}}
