/* ===== LÍNH GÁC =====  tuần tra -> nghi ngờ -> lục soát -> giao chiến. Khi giao chiến cả nhóm chia vai */
const act=e=>e.s!=='ko'&&e.s!=='dead'&&e.s!=='idle'&&e.s!=='bo';
const setA=(o,k,d)=>{o.act={k,t:0,d}};
/* đồng đội đứng chắn giữa đường đạn */
const lane=(e,a,D)=>{const c=Math.cos(a),n=Math.sin(a);for(const o of G.E){if(o===e||!act(o)||o.boss)continue;const dx=o.x-e.x,dy=o.y-e.y,t=dx*c+dy*n;if(t>2&&t<D+4&&Math.abs(dx*n-dy*c)<9.5)return o}return null};
/* các hướng thoáng quanh một người: để nhìn vào khoảng trống, không nhìn vào tường */
const looks=e=>{const L=[];for(let i=0;i<14;i++){const a=i/14*6.2832;L.push([a,ray(e.x,e.y,Math.cos(a),Math.sin(a),130)])}L.sort((p,q)=>q[1]-p[1]);const o=[];for(const[a,d]of L){if(d<30&&o.length)break;if(o.every(b=>Math.abs(ang(a,b))>.95))o.push(a);if(o.length>2)break}return o.sort((a,b)=>Math.abs(ang(e.a,a))-Math.abs(ang(e.a,b)))};
/* đảo mắt lần lượt qua các hướng thoáng; xong một vòng thì trả về 1 */
function ngo(e,dt,hold,s=4.2){if(!e.lk){e.lk=looks(e);e.li=0;e.lt=0}e.lt+=dt;const a=e.lk[Math.min(e.li,e.lk.length-1)];turn(e,a+Math.sin(e.lt*2.1)*.16,dt,s);if(Math.abs(ang(e.a,a))<.3&&e.lt>hold){e.li++;e.lt=0}return e.li>=e.lk.length}
const near1=(x,y,r,f)=>{let b=null,bd=r;for(const e of G.E){if(!act(e)||e.boss||e.s==='sur'||e.t==='dog'||(f&&!f(e)))continue;const d=hyp(e.x-x,e.y-y);if(d<bd){bd=d;b=e}}return b};
function bark(e,k,force){if(!G||e.t==='dog'||e.t==='chin')return;if(e.t==='bve'&&!k.startsWith('bv_')){k={see:'bv_see',noise:'bv_noise',coin3:'bv_noise',clear:'bv_clear',giveup:'bv_clear'}[k];if(!k)return}const t=G.t;if(!force&&(t<(G.bkT||0)||(G.bk&&G.bk[k]>t)))return;G.bkT=t+(force?.5:1.3);(G.bk=G.bk||{})[k]=t+7;const n=BARK[k];if(!n)return;const i=Math.random()*n.length|0;e.sayT=2.1;e.say=n[i][0];if(typeof AU!=='undefined')AU.bark(k,i,e.vo,e.x,e.y)}
function hear(x,y,r,k){r*=(k==='shot'||k==='coin'||k==='boom')?1-(1-(G.D.noise||1))*.5:(G.D.noise||1);if(k!=='step'||!G.boss.fighting)FX('ring',x,y,{r:r/T*(k==='step'?.8:1),k});
 let first=1;const L=G.E.filter(e=>act(e)&&!e.boss&&e.s!=='combat'&&e.s!=='wake'&&e.s!=='sur'&&e.s!=='flee').map(e=>[hyp(e.x-x,e.y-y),e]).filter(([d,e])=>d<(los(x,y,e.x,e.y)?r:r*.76)).sort((a,b)=>a[0]-b[0]);
 for(const[d,e]of L){if(k==='shot'||k==='boom'){inv(e,x,y,true);if(first)bark(e,'shot')}
  else if(k==='coin'){e.cn=(e.cn||0)+1;if(e.cn>=3){const a=Math.atan2(G.P.y-y,G.P.x-x);inv(e,x+Math.cos(a)*48,y+Math.sin(a)*48,true);if(first)bark(e,'coin3',1)}else if(first){inv(e,x,y,false);bark(e,'noise')}else if(first===0&&L[0][1].cn>=2&&!L[0][1].pr&&hyp(e.x-L[0][1].x,e.y-L[0][1].y)<110&&e.s==='patrol'){L[0][1].pr=1;inv(e,x,y,false);e.re=.9;e.off=18}else{e.a+=ang(e.a,Math.atan2(y-e.y,x-e.x))*.6;e.w0=undefined;e.tm=Math.min(e.tm,.4)}}
  else if(first||d<30){inv(e,x,y,false);if(first)bark(e,'noise')}first=0}}
function inv(e,x,y,hard){if(e.s==='sur'||e.s==='flee')return;e.lk=null;if(e.s==='patrol')AU.sfx(e.t==='dog'?'bark':'huh',.7);if(e.s==='wake'||e.s==='combat')return;e.trk=0;e.ix=x+rnd(-7,7);e.iy=y+rnd(-7,7);if(e.s!=='search'||hard)e.s=hard?'search':'sus';e.tm=0;e.path=null;e.re=hard?.25:.5;e.arr=0;e.pt=null;e.bub='?';e.bt=1.1;if(hard)planSearch(x,y)}
function shout(x,y,r,hard=true){for(const e of G.E)if(act(e)&&!e.boss&&e.s!=='combat'&&e.s!=='sur'&&hyp(e.x-x,e.y-y)<r)inv(e,x,y,hard)}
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
 if(!e.path||!e.path.length)return 1;while(e.path.length>1&&!e.keep&&clear(e,e.path[1][0],e.path[1][1]))e.path.shift();const[tx,ty]=e.path[0],d=hyp(tx-e.x,ty-e.y);if(d<4){e.path.shift();return e.path.length?0:1}
 let a=Math.atan2(ty-e.y,tx-e.x);const q0=Math.abs(ang(e.a,a));e.sv=G.t-(e.svT||-9)>.2?s*.35:e.sv+(s-e.sv)*Math.min(1,dt*7);e.svT=G.t;let v=e.sv*(e.face?1:s<44&&q0>1.15?.12:clamp(1.28-q0*.55,.3,1));v=Math.min(v*dt,d);
 // có người đi ngược chiều hay đứng chắn: lách qua một bên, hẹp quá thì nhường
 if(d>9)for(const o of G.E){if(o===e||!act(o))continue;const dx=o.x-e.x,dy=o.y-e.y,r=hyp(dx,dy);if(r>19||r<.01||Math.abs(ang(a,Math.atan2(dy,dx)))>.75)continue;const sd=dx*Math.sin(a)-dy*Math.cos(a)>=0?1:-1;let ok=0;for(const k of[sd,-sd]){const b=a+k*.95;if(!bad(e,e.x+Math.cos(b)*7,e.y+Math.sin(b)*7)){a=b;ok=1;break}}if(!ok)e.pas=o.pas=G.t+.9;break}
 const ox=e.x,oy=e.y;mv(e,Math.cos(a)*v,Math.sin(a)*v);if(!e.face)turn(e,a,dt,8);e.mv=.12;e.va=a;e.vs=v/dt;
 if(hyp(e.x-ox,e.y-oy)<v*.25){e.stk=(e.stk||0)+dt;if(e.stk>.3){e.stk=0;e.pas=G.t+.8;e.x+=clamp((e.x/T|0)*T+8-e.x,-2,2);e.y+=clamp((e.y/T|0)*T+9-e.y,-2,2);e.path=null;return 2}}else e.stk=0;return 0}
function go(e,x,y,s,dt){const d=hyp(x-e.x,y-e.y);if(d<4)return 1;if(clear(e,x,y)){e.path=[[x,y]];follow(e,s,dt);return hyp(x-e.x,y-e.y)<4?1:0}
 if(!e.path||hyp(e.qx-x,e.qy-y)>14||(e.rp-=dt)<0){e.path=bfs(e.x,e.y,x,y);e.keep=0;e.qx=x;e.qy=y;e.rp=1.3;if(!e.path)return 2;if(!e.path.length)return 1}
 const r=follow(e,s,dt);return r===1?(hyp(x-e.x,y-e.y)<12?1:2):r===2?0:0}
/* đường đi tránh tầm mắt người chơi: dùng cho mũi đánh vòng */
function sneakPath(x0,y0,x1,y1){const W=G.W,N=W*G.H,s=id(x0/T|0,y0/T|0),e=id(x1/T|0,y1/T|0),D=new Float32Array(N).fill(1e9),pv=new Int32Array(N).fill(-1),P=G.P,vis=new Int8Array(N);D[s]=0;const B=[[s]];for(let c=0,g=0;c<B.length&&g<9000;c++){const q=B[c];if(!q)continue;while(q.length){const n=q.pop();g++;if(D[n]<c-.99)continue;if(n===e){const r=[];for(let k=e;k!==s&&k>=0;k=pv[k])r.push([(k%W)*T+8,(k/W|0)*T+9]);return r.reverse()}const x=n%W,y=n/W|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=(y+b)*W+x+a;if(solid(x+a,y+b,'e'))continue;if(!vis[m]){const X=(x+a)*T+8,Y=(y+b)*T+9,d=hyp(X-P.x,Y-P.y);vis[m]=d<150&&los(P.x,P.y,X,Y)?2:1}const nd=D[n]+(vis[m]===2?6:1);if(nd<D[m]){D[m]=nd;pv[m]=n;(B[Math.floor(nd)]=B[Math.floor(nd)]||[]).push(m)}}}}return null}
/* chỗ nấp: ô khuất mắt người chơi, bên cạnh có ô ló ra bắn được; hoặc ngồi sau vật thấp */
/* loang quanh một người: ô nào tới được, xa bao nhiêu bước */
function flood(e,R=8){const W=G.W,s=id(e.x/T|0,e.y/T|0),D=new Map([[s,0]]),q=[s];for(let h=0;h<q.length;h++){const c=q[h],n=D.get(c);if(n>=R)continue;const x=c%W,y=c/W|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=c+a+b*W;if(!D.has(m)&&!solid(x+a,y+b,'e')){D.set(m,n+1);q.push(m)}}}return D}
function cover(e,dn=48,dx=140){const FD=flood(e,8);const q=G.sq,px=q.lx,py=q.ly,ex=e.x/T|0,ey=e.y/T|0;let b=null,bs=1e9;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const x=ex+i,y=ey+j;const st=FD.get(id(x,y));if(st===undefined)continue;const X=x*T+8,Y=y*T+9,d=hyp(X-px,Y-py);if(d<dn||d>dx)continue;let s=st*13+Math.abs(d-88)*.35+rnd(10);/* đừng chạy ngang mặt nó để tới chỗ nấp */const mx=(X+e.x)/2,my=(Y+e.y)/2;if(hyp(mx-px,my-py)<38)s+=70;if(s>bs)continue;if(G.E.some(o=>o!==e&&act(o)&&(hyp(o.x-X,o.y-Y)<13||(o.cv&&hyp(o.cv.x-X,o.cv.y-Y)<13))))continue;
  if(!los(px,py,X,Y)){for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){if(solid(x+u,y+v,'e'))continue;const A=X+u*T,B=Y+v*T;if(los(px,py,A,B)){b={x:X,y:Y,px:X+u*13,py:Y+v*13};bs=s;break}}}
  else{const a=Math.atan2(py-Y,px-X),t=tileAt(Math.floor((X+Math.cos(a)*14)/T),Math.floor((Y+Math.sin(a)*14)/T));if(t===LO){b={x:X,y:Y,px:X,py:Y,low:1};bs=s-6}}}return b}
function flankSpot(e){const q=G.sq,P=G.P;let b=null,bs=1e9;const al=G.E.filter(o=>o!==e&&o.s==='combat').map(o=>o.fs&&o.role==='flank'?Math.atan2(o.fs[1]-q.ly,o.fs[0]-q.lx):Math.atan2(o.y-q.ly,o.x-q.lx)),me=Math.atan2(e.y-q.ly,e.x-q.lx);for(let i=0;i<12;i++){const a=i/12*6.283,r=62+rnd(34),X=q.lx+Math.cos(a)*r,Y=q.ly+Math.sin(a)*r,x=X/T|0,y=Y/T|0;if(solid(x,y,'e')||!los(q.lx,q.ly,X,Y))continue;let s=0;for(const z of al)s-=Math.min(1.9,Math.abs(ang(z,a)))*40;s+=Math.abs(ang(me,a))*12+rnd(20);if(s<bs){bs=s;b=[x*T+8,y*T+9]}}return b}
function squad(dt){const q=G.sq,L=G.E.filter(e=>e.s==='combat'&&!e.boss&&e.t!=='dog'),P=G.P;q.rt-=dt;q.nade-=dt;
 // vai giữ vài giây rồi mới đổi, không đổi qua đổi lại giữa đường
 if(q.rt<=0&&L.length){q.rt=.9;const solo=L.length===1,K=L.filter(e=>e.role&&e.roT>G.t&&(e.role==='push'||(solo?e.role==='solo':e.role!=='solo')));let sup=K.filter(e=>e.role==='sup').length,fl=K.filter(e=>e.role==='flank').length;
  for(const e of L.filter(e=>!K.includes(e)).sort((a,b)=>hyp(a.x-P.x,a.y-P.y)-hyp(b.x-P.x,b.y-P.y))){let r;if(e.t==='shot'||e.t==='armor')r='push';else if(solo)r='solo';else if(!sup)r='sup';else if(fl<Math.min(2,L.length>>1))r='flank';else r='sup';if(r==='sup')sup++;else if(r==='flank')fl++;e.roT=G.t+rnd(4,7);if(r!==e.role){e.role=r;e.cs='';e.cv=null;e.fs=null;if(r==='flank')bark(e,'flank')}}
  // thấy đối phương đang thay đạn: một người áp sát ngay
  if(L.length>1&&P.rel>.35&&!(q.rush>G.t)){const e=L.find(e=>e.t==='gun'&&!(e.stun>0)&&!(e.dis>0)&&e.mag>1&&hyp(e.x-P.x,e.y-P.y)<150&&hyp(e.x-P.x,e.y-P.y)>50);if(e){q.rush=G.t+7;e.rush=G.t+2.4;e.cv=null;e.cs='';bark(e,'don',1)}}}
 // vệt máu khi kéo người đã chết
 {const d=P.drag;if(d&&d.s==='dead'){const m=G.mks[G.mks.length-1];if(!m||hyp(m.x-d.x,m.y-d.y)>24)mark9(d.x,d.y)}}
 // người chơi ngồi lì một chỗ: ném lựu đạn đuổi ra
 if(hyp(P.x-G.cax,P.y-G.cay)>40){G.cax=P.x;G.cay=P.y;G.camp=0}else if(L.length)G.camp+=dt;
 if(G.i>0&&!G.D.dream&&!arc()&&G.camp>3&&q.nade<=0&&!P.shd&&!G.fight&&G.t-q.t<4){const e=L.find(e=>e.t!=='shot'&&!(e.stun>0)&&!(e.rush>G.t)&&!L.some(o=>o!==e&&hyp(o.x-P.x,o.y-P.y)<42)&&hyp(e.x-P.x,e.y-P.y)>56&&hyp(e.x-P.x,e.y-P.y)<170);if(e){q.nade=9;G.camp=0;setA(e,'throw',.7);bark(e,'nade',1);G.nades.push({sx:e.x,sy:e.y,x:P.x+rnd(-8,8),y:P.y+rnd(-8,8),t:-.3,d:.75,f:.85})}}
 for(const n of G.nades){n.t+=dt;if(n.t>=n.d+n.f&&!n.z){n.z=1;boom(n.x,n.y,33)}}G.nades=G.nades.filter(n=>!n.z);
 // điểm danh: thiếu người thì cho người đi tìm
 if(!G.fight&&!L.length){G.miss-=dt;if(G.miss<=0){G.miss=20;const m=G.E.find(e=>(e.s==='ko'||e.s==='dead')&&!e.boss&&!e.found&&!e.ask&&e.t!=='dog');if(m){const e=near1(m.x,m.y,1e4,o=>o.s==='patrol');if(e){m.ask=1;bark(e,'roll',1);const p=m.rt[0];setTimeout(()=>{if(G&&e.s==='patrol')inv(e,p[0],p[1],false)},1500)}}}}}
const mark9=(x,y)=>{G.mks.push({x,y});if(G.mks.length>90)G.mks.shift()};
function boom(x,y,r){AU.sfx('boom');G.shake=.4;FX('boom',x,y,{r:r/T});const P=G.P;if(hyp(P.x-x,P.y-y)<r&&los(x,y,P.x,P.y))hurt(1,'lựu đạn');for(const e of G.E)if(act(e)&&!e.boss&&hyp(e.x-x,e.y-y)<r&&los(x,y,e.x,e.y)){e.hp-=3;e.fl=.2;if(e.hp<=0){const a=Math.atan2(e.y-y,e.x-x);drop(e,a,{imp:[Math.cos(a)*4.6,4.4,Math.sin(a)*4.6]})}else e.stun=.8}hear(x,y,200,'boom')}
const foeShoot=(e,a,v,o={})=>{const k=DIFF[SV.diff].bul;G.B.push({x:e.x+Math.cos(a)*8,y:e.y+Math.sin(a)*8,vx:Math.cos(a)*v*k,vy:Math.sin(a)*v*k,own:'e',by:e,dmg:1,t:o.life||2.2,r:o.r||2,c:o.c||'#ffb050'})};
function fire(e){const v=hyp(e.x-G.P.x,e.y-G.P.y)<220?1:.4,sp=.13*(1-e.acc)+.03;e.acc=Math.min(1,e.acc+.25);e.mag--;e.mf=.06;e.rc=1;FX('muzzle',e.x,e.y,{a:e.a,s:e.t==='shot'?1.6:1});if(e.t==='shot'){AU.sfx('shotgun',.55*v);for(let i=-2;i<=2;i++)foeShoot(e,e.a+i*.15,150,{life:.8})}else{AU.sfx('enemy',v);foeShoot(e,e.a+rnd(-sp,sp),e.t==='armor'?165:150)}}
const aimAt=(e,l)=>{const q=G.sq,P=G.P,v=e.t==='armor'?165:150,see=e.lost<.05,x=see?P.x:q.lx,y=see?P.y:q.ly,d=hyp(x-e.x,y-e.y),k=see?DIFF[SV.diff].lead*d/v*(l??1):0;return Math.atan2(y+P.vy*k-e.y,x+P.vx*k-e.x)};

function foe(e,dt){const P=G.P,F=FOE[e.t],q=G.sq;for(const k of['fl','bt','sayT','mf','talkT'])if(e[k]>0)e[k]-=dt;e.rc=Math.max(0,(e.rc||0)-dt*7);e.mv=Math.max(0,e.mv-dt);e.kt+=dt;if(e.act&&(e.act.t+=dt)>e.act.d)e.act=null;e.cr=0;
 if(!act(e))return;if(e.stun>0){e.stun-=dt;e.radio=0;return}
 if(e.s==='sur'){e.det=0;e.cr=0;const d=hyp(P.x-e.x,P.y-e.y);if(d<150&&los(e.x,e.y,P.x,P.y))turn(e,Math.atan2(P.y-e.y,P.x-e.x),dt,3);return}
 let v=canSee(e),sk=1;if(v&&XM&&XM.seeK&&e.s!=='combat'){sk=XM.seeK(e,v);if(!sk)v=0}if(v&&P.dis&&e.s!=='combat'){const q=disK(e,v);if(!q)v=0;else sk*=q}
 if(e.s!=='combat'&&e.s!=='flee'){if(v){e.det+=dt*(.62+1.9*(1-v[0]/v[1]))*(P.sneak?.8:1)*DIFF[SV.diff].see*PK.seen*sk*(e.s==='search'?1.5:1);if(e.det>=1){toCombat(e);return}if(e.det>.42&&e.s==='patrol'){inv(e,P.x,P.y,false);bark(e,meBark(e,'see'));e.det=Math.max(e.det,.43)}else if(e.s==='sus'||e.s==='search'){e.ix=P.x;e.iy=P.y;if(e.det>.42)turn(e,Math.atan2(P.y-e.y,P.x-e.x),dt,5)}}else e.det=Math.max(0,e.det-dt*.22);
  if(e.s!=='wake'&&e.t!=='dog')for(const b of G.E){if(b.boss||b.hide||b.found||(b.s!=='ko'&&b.s!=='dead')||b===P.drag)continue;const d=hyp(b.x-e.x,b.y-e.y);if(tileAt(b.x/T|0,b.y/T|0)===HI||d>(lightAt(b.x,b.y)>.2||e.fl2?96:40))continue;if(Math.abs(ang(e.a,Math.atan2(b.y-e.y,b.x-e.x)))<.62&&los(e.x,e.y,b.x,b.y)){if(b.s==='ko'&&G.E.some(o=>o!==e&&o.s==='wake'&&o.wb===b))continue;if(b.tn){/* trông như tai nạn, ngủ gật: không báo động */b.found=1;inv(e,b.x,b.y,false);if(b.s==='ko'){e.s='wake';e.wb=b;e.tm=0;e.path=null}e.bub='?';e.bt=1.2;bark(e,b.s==='ko'?'ko':'tainan',1);break}AU.sfx('alert',.7);G.st.alarm++;e.caut=1;if(b.s==='ko'){for(const o of G.E)if(o!==e&&act(o)&&!o.boss&&o.s==='patrol'&&hyp(o.x-b.x,o.y-b.y)<120)inv(o,b.x,b.y,true);e.s='wake';e.wb=b;e.tm=0;e.path=null;e.bub='!';e.bt=1.2;bark(e,'ko',1)}else{b.found=1;inv(e,b.x,b.y,true);shout(b.x,b.y,150);e.bub='!';bark(e,'dead',1);for(const o of G.E)if(!o.boss&&hyp(o.x-b.x,o.y-b.y)<260)o.caut=1}break}}
  // thấy vết máu mà không thấy ai: lần theo
  if(e.t!=='dog'&&(e.s==='patrol'||e.s==='sus')&&!e.trk&&(e.mkT=(e.mkT??rnd(.3))-dt)<=0){e.mkT=.25;for(const m of G.mks){if(m.f)continue;const d=hyp(m.x-e.x,m.y-e.y);if(d<(lightAt(m.x,m.y)>.2||e.fl2?84:34)&&Math.abs(ang(e.a,Math.atan2(m.y-e.y,m.x-e.x)))<.6&&los(e.x,e.y,m.x,m.y)){m.f=1;inv(e,m.x,m.y,false);e.trk=1;e.caut=1;bark(e,'mau',1);break}}}}
 e.fl2=(e.s==='search'||e.s==='wake'||(e.s==='sus'&&e.arr))&&e.t!=='dog'&&lightAt(e.x,e.y)<.3||e.t==='bve'&&e.no%2===0;
 switch(e.s){
  case'patrol':{if(e.t==='dog'&&!PK.cho){ // chó lần theo mùi
     const age=G.D.noise<1?5:9;let b=null;for(const p of G.trail)if(G.t-p.t<age&&hyp(p.x-e.x,p.y-e.y)<27&&(!b||p.t>b.t))b=p;if(b&&!P.hid){e.s='track';e.tt=b.t;e.tm=0;e.bub='?';e.bt=1;AU.sfx('bark',.5);break}}
   if(e.hold)break;const[x,y]=e.rt[e.ri];const r=go(e,x,y,e.sp*(e.caut?1.18:1),dt);if(r){e.tm+=dt;const base=e.rt.length===1?e.ha??0:null;if(base!==null)turn(e,base+Math.sin(G.t*.7+e.x)*(e.caut?1:.55),dt,2);else{const fin=ngo(e,dt,e.caut?.45:.8,2.8);if(fin||e.tm>4){e.tm=0;e.lk=null;e.ri=(e.ri+1)%e.rt.length;e.path=null}}}else e.lk=null;break}
  case'track':{let b=null;for(const p of G.trail)if(p.t>e.tt&&(!b||p.t<b.t))b=p;e.tm+=dt;if(!b||e.tm>9){inv(e,e.x,e.y,false);break}if(go(e,b.x,b.y,62,dt)||hyp(b.x-e.x,b.y-e.y)<9)e.tt=b.t;break}
  case'sus':{if(e.re>0){e.re-=dt;turn(e,Math.atan2(e.iy-e.y,e.ix-e.x),dt,7);break}
   if(!e.arr){if(go(e,e.ix,e.iy,F.sp*1.35,dt)||(e.off&&hyp(e.ix-e.x,e.iy-e.y)<e.off)){e.arr=1;e.tm=0;e.lk=null;e.off=0;
     // lần theo vệt máu: tìm vết kế tiếp gần nhất
     if(e.trk){let b=null,bd=54;for(const m of G.mks){if(m.f)continue;const d=hyp(m.x-e.x,m.y-e.y);if(d<bd&&los(e.x,e.y,m.x,m.y)){bd=d;b=m}}if(b){b.f=1;for(const m of G.mks)if(hyp(m.x-b.x,m.y-b.y)<14)m.f=1;e.ix=b.x;e.iy=b.y;e.arr=0;e.path=null;e.trk=2;break}if(e.trk===2){/* hết vệt: có người bị giấu quanh đây thì lục ra */const h=G.E.find(o=>o.hide&&hyp(o.x-e.x,o.y-e.y)<40);if(h&&typeof unHide==='function')unHide(h);inv(e,e.x,e.y,true);shout(e.x,e.y,120);break}}}}
   else{e.tm+=dt;if(ngo(e,dt,.7,4.4)||e.tm>4){e.lk=null;bark(e,'clear');calm(e)}}break}
  case'search':{if(e.re>0){e.re-=dt;turn(e,Math.atan2(e.iy-e.y,e.ix-e.x),dt,8);break}
   if(!e.arr){const r=go(e,e.ix,e.iy,F.run*.82,dt);if(r){e.arr=1;e.tm=r===2?9:0;e.lk=null}}else{e.tm+=dt;const fin=ngo(e,dt,.34,6);if(e.pt?.h)e.poke=1;if(fin&&e.tm>.5||e.tm>2.2){e.poke=0;e.lk=null;const p=G.t<q.end?nextPt(e):null;if(p){e.pt=p;e.ix=p.x;e.iy=p.y;e.arr=0;e.path=null;if(rnd()<.3)bark(e,'search')}else{bark(e,'giveup');e.caut=1;calm(e)}}}break}
  case'flee':{e.face=0;e.fT-=dt;const o=e.al9;if(!o||!act(o)||o.s==='combat'||e.fT<0){e.s='search';e.det=.5;toCombat(e);break}if(go(e,o.x,o.y,F.run*1.12,dt)||hyp(o.x-e.x,o.y-e.y)<34){bark(e,'spot',1);e.s='search';e.hurtOnce=1;shout(e.x,e.y,150);inv(o,q.lx,q.ly,true);toCombat(e)}break}
  case'wake':{const b=e.wb;if(b.s!=='ko'){e.s='sus';inv(e,b.x,b.y,true);break}if(go(e,b.x,b.y,F.run*.9,dt)||hyp(b.x-e.x,b.y-e.y)<14){e.tm+=dt;e.cr=1;if(e.tm>1.6){b.s='patrol';b.det=0;b.kt=9;b.hp=Math.max(1,b.hp);b.caut=1;inv(b,b.x,b.y,true);e.s='sus';inv(e,b.x,b.y,true);bark(e,'woke',1);if(P.drag===b)P.drag=null}}break}
  case'combat':combat(e,dt,v,F)}
 if(e.s!=='combat')e.face=0}
const calm=e=>{e.trk=0;e.lk=null;e.pr=0;e.s='patrol';e.det=0;e.tm=0;e.path=null;e.w0=undefined;e.role='';e.cv=null};
function combat(e,dt,v,F){const P=G.P,q=G.sq,d=hyp(P.x-e.x,P.y-e.y);if(v)see(e);else e.lost+=dt;const since=G.t-q.t,a=aimAt(e);
 if(e.radio>0){e.radio-=dt;if(e.radio<=0){q.call=G.t;bark(e,'radio',1);AU.sfx('radio');for(const o of G.E)if(act(o)&&!o.boss&&o.s!=='combat')inv(o,q.lx,q.ly,true)}}
 if(since>5.5){planSearch(q.lx,q.ly);bark(e,'lost');for(const o of G.E)if(o.s==='combat'&&!o.boss){o.s='search';o.ix=q.lx+rnd(-14,14);o.iy=q.ly+rnd(-14,14);o.arr=0;o.re=0;o.pt=null;o.path=null;o.det=.5;o.face=0;o.cv=null;o.wu=0;o.br=0}return}
 if(e.t==='chin'){const k=G.mk.r;e.face=0;if(!k||go(e,k[0],k[1],F.run,dt))e.cr=1;return}
 if(e.t==='dog'){if(v||since<1){if(d>13)go(e,P.x,P.y,F.run,dt);else turn(e,a,dt,9);e.cd-=dt;if(d<17&&e.cd<=0){e.cd=F.cd;setA(e,'bite',.35);AU.sfx('bark');hurt(1,'bị chó cắn',e)}}else go(e,q.lx,q.ly,F.run*.8,dt);return}
 e.cd2=e.cd2||0;e.cd-=dt;if(e.t==='dam'||e.t==='bve'||e.dis>0){if(since<3)unarmed(e,dt,v,d,a);else go(e,q.lx,q.ly,F.run*.8,dt);return}
 // đang siết cò
 if(e.wu>0){e.face=1;turn(e,a,dt,3.4);e.wu-=dt;if(e.wu<=0){e.br=e.t==='armor'?6:e.t==='shot'?1:2+(rnd()<.45);e.bg=0}return}
 if(e.br>0){e.face=1;e.bg-=dt;turn(e,a,dt,2.4);if(e.bg<=0&&lane(e,e.a,d)){e.br=0;e.cd=.35;return}if(e.bg<=0){e.bg=e.t==='armor'?.1:.17;e.br--;fire(e);if(!e.br)e.cd=F.cd+rnd(.5)}return}
 if(e.mag<=0){if(!e.act||e.act.k!=='reload'){setA(e,'reload',1.7);bark(e,'reload')}e.cr=1;if(e.act.t>1.55)e.mag=MAGE[e.t];if(e.cv&&!e.cv.low)go(e,e.cv.x,e.cv.y,F.run,dt);return}
 if(v&&e.cd2<=0&&d<20&&e.t!=='armor'&&!(P.roll>0)){/* sát mặt thì nện báng súng */e.cd2=1.9;setA(e,'melee',.62);e.face=1;AU.sfx('grab',.7);soon(.30,()=>{if(!G||!act(e)||e.stun>0)return;if(hyp(P.x-e.x,P.y-e.y)<24&&!(P.roll>0)){if(P.par>0){e.stun=1.3;part2(e.x,e.y,'#fff0b0',8);AU.sfx('thud');return}if(hurt(1,'báng súng',e)){const b=Math.atan2(P.y-e.y,P.x-e.x);mv(P,Math.cos(b)*7,Math.sin(b)*7)}}})}
 e.cd2-=dt;if(e.act&&e.act.k==='melee'){e.face=1;turn(e,a,dt,6);return}
 if(e.hp<=1&&F.hp>1&&!e.hurtOnce&&e.t!=='armor'){e.hurtOnce=1;bark(e,'hurt',1);e.cs='';e.cv=null;const n=G.E.filter(o=>o.s==='combat'&&!o.boss&&o.t!=='dog').length;
  if(n===1&&!e.min&&d>40){/* còn một mình: chạy đi gọi người */let o=null,bd=330;for(const k of G.E)if(k!==e&&act(k)&&!k.boss&&k.t!=='dog'&&k.s!=='combat'&&k.s!=='sur'){const r=hyp(k.x-e.x,k.y-e.y);if(r<bd){bd=r;o=k}}if(o){e.s='flee';e.al9=o;e.fT=8;e.path=null;e.face=0;bark(e,'chay',1);return}}}
 // hết đồng đội, bị dồn sát: có người buông súng
 if(v&&d<96&&!e.sq9&&e.t==='gun'&&canSur()&&(e.hp<=1||G.st.kills+G.st.ko>=4)&&!G.E.some(o=>o!==e&&o.s==='combat'&&!o.boss)){e.sq9=1;if(rnd()<(e.hp<=1?.6:.22)){giveUp(e);return}}
 e.ct-=dt;const RG=e.t==='shot'?96:158;
 /* bóp cò: chờ tới lượt, không bắn qua lưng đồng đội */
 const trig=w=>{if(!v||e.cd>0||Math.abs(ang(e.a,a))>.28||d>RG)return 0;if(lane(e,a,d))return 0;let n=0;for(const o of G.E)if(o!==e&&!o.boss&&(o.wu>0||o.br>0))n++;if(n>=(DIFF[SV.diff].tay||2)){e.cd=.18;return 0}e.wu=w*(DIFF[SV.diff].w||1);return 1};
 /* đi ngang trong lúc ngắm: đụng tường thì đổi chiều, có người chắn thì lách ra */
 const side=(sp,back)=>{e.face=1;turn(e,a,dt,8);if(!e.sd)e.sd=e.no%2?1:-1;e.sT=(e.sT??rnd(1,2.4))-dt;const o=lane(e,a,d),see1=k=>{const x=e.x-Math.sin(a)*k*9,y=e.y+Math.cos(a)*k*9;return!bad(e,x,y)&&los(q.lx,q.ly,x,y)};if(o&&!(e.sL>G.t)){e.sL=G.t+.8;const k=(o.x-e.x)*Math.sin(a)-(o.y-e.y)*Math.cos(a);e.sd=k>=0?1:-1;e.sT=1.2}else if(e.sT<=0){e.sT=rnd(1.3,3);e.sd*=-1}
  /* bước nữa là khuất mất nó hay đụng tường: đổi chiều, kẹt cả hai bên thì đứng ngắm */if(!see1(e.sd)){if(see1(-e.sd)&&!(e.sQ>G.t)){e.sd*=-1;e.sQ=G.t+.6;e.sT=rnd(1.2,2.4)}else sp=0}
  const bk=back&&d<back?30:0,ox=e.x,oy=e.y;mv(e,(-Math.sin(a)*e.sd*sp-Math.cos(a)*bk)*dt,(Math.cos(a)*e.sd*sp-Math.sin(a)*bk)*dt);const w=hyp(e.x-ox,e.y-oy)/dt;if(w>6){e.mv=.1;e.va=Math.atan2(e.y-oy,e.x-ox);e.vs=w}};
 /* vừa khuất chưa tới nửa giây thì vẫn giữ góc ngắm */const vv=v||e.lost<.5;
 /* mất dấu: mỗi người ngó một ngách khác nhau quanh chỗ thấy lần cuối */
 const seek=()=>{e.face=0;if(!e.sk9||e.skT<G.t){e.skT=G.t+3.5;const w=q.vx*q.vx+q.vy*q.vy>400?1:0,cx=q.lx+q.vx*w*.8,cy=q.ly+q.vy*w*.8;let b=null,bs=1e9;for(let i=0;i<14;i++){const r=i?rnd(14,78):0,z=rnd(6.283),X=cx+Math.cos(z)*r,Y=cy+Math.sin(z)*r,x=X/T|0,y=Y/T|0;if(solid(x,y,'e')||G.arena[id(x,y)])continue;const de=hyp(X-e.x,Y-e.y);let s=r*.4+de*.25+rnd(14)+(los(e.x,e.y,X,Y)?26:0)+(de<26?70:0);for(const o of G.E)if(o!==e&&o.sk9&&o.s==='combat')s+=Math.max(0,46-hyp(o.sk9[0]-X,o.sk9[1]-Y));if(s<bs){bs=s;b=[x*T+8,y*T+9]}}e.sk9=b||[q.lx,q.ly];e.lk=null}
  if(go(e,e.sk9[0],e.sk9[1],F.run*.86,dt)){if(ngo(e,dt,.22,8))e.skT=0}};
 if(v)e.sk9=null;
 if(e.rush>G.t){e.face=v&&d<74?1:0;if(e.face)turn(e,a,dt,8);if(d>30)go(e,vv?P.x:q.lx,vv?P.y:q.ly,F.run*1.1,dt);else side(22,0);if(d<84)trig(.24);return}
 if(e.role==='push'){const w=e.t==='shot'?46:80;if(!vv)seek();else if(d>w){e.face=1;turn(e,a,dt,7);go(e,P.x,P.y,F.run*(e.t==='shot'?1:.85),dt)}else side(20,e.t==='shot'?0:30);trig(e.t==='armor'?.5:.34);return}
 if(e.role==='flank'&&e.cs!=='open'){if(e.cs!=='go'||(e.ct<=0&&!v)){const s=e.fs=flankSpot(e);e.path=s&&sneakPath(e.x,e.y,s[0],s[1]);e.keep=1;e.cs=e.path&&e.path.length<26?'go':'open';e.ct=7;e.cv=null}
  if(e.cs==='go'){e.face=v&&d<70?1:0;if(e.face)turn(e,a,dt,7);const r=follow(e,F.run*1.12,dt);if(r===1||(v&&d<78)){e.cs='open';e.ct=3.5}else if(r===2)e.cs='';if(e.face)trig(.3);return}}
 if(e.role==='flank'&&e.cs==='open'){if(vv){side(26,44);trig(.3)}else seek();if(e.ct<=0)e.cs='';return}
 // bắn áp chế hoặc đánh một mình: nấp, ló, bắn, đổi chỗ
 if(!e.cv||(e.cs==='hide'&&!e.cv.low&&los(P.x,P.y,e.cv.x,e.cv.y)&&e.ct<0)){if(!(e.cw>G.t)){e.cw=G.t+.7;e.cv=cover(e)}e.cs=e.cv?'run':'free';e.n=0}
 if(e.cv&&!['run','hide','peek','back'].includes(e.cs))e.cs='run';
 if(e.cs==='free'||!e.cv){if(vv){if(d>104){e.face=1;turn(e,a,dt,8);go(e,P.x,P.y,F.run*.8,dt)}else side(22,40);trig(.32)}else seek();return}
 if(e.cs==='run'){e.face=v&&d<60?1:0;if(e.face)turn(e,a,dt,8);const r=go(e,e.cv.x,e.cv.y,F.run*1.08,dt);if(r){e.cs='hide';e.ct=rnd(.35,.9);if(r===2){e.cv=null;e.cw=G.t+.4}}else if(e.face)trig(.3);return}
 if(e.cs==='hide'){e.cr=1;e.face=1;turn(e,a,dt,7);if(e.ct<=0){e.cs='peek';e.ct=1.5}return}
 if(e.cs==='peek'){e.face=1;turn(e,a,dt,8);const at=e.cv.low||go(e,e.cv.px,e.cv.py,F.sp*1.7,dt);if(at){if(trig(.28)){e.cs='back';e.ct=.2}else if(!v&&since<2.6&&e.role==='sup'&&e.cd<=0&&Math.abs(ang(e.a,a))<.2&&!lane(e,a,hyp(q.lx-e.x,q.ly-e.y))){e.wu=.25;e.cs='back';e.ct=.2;bark(e,'sup')}}if(e.ct<=0)e.cs='back';return}
 if(e.cs==='back'){e.face=1;turn(e,a,dt,7);if(e.cv.low||go(e,e.cv.x,e.cv.y,F.run*.9,dt)){e.cs='hide';e.ct=rnd(.5,1.2);if(++e.n>=(v?3:2)||d<40){e.cv=null;e.n=0}}}}
/* buông súng xin tha: chỉ ở màn thường, không ở màn phải hạ hết */
const canSur=()=>!G.fight&&!G.D.dream&&(!XM||XM===MODES.ks&&['tim','len'].includes(G.D.rule));
function giveUp(e){e.s='sur';e.wu=e.br=0;e.radio=0;e.act=null;e.face=0;e.mv=0;e.path=null;e.role='';e.cv=null;e.bub='';e.det=0;e.dis=0;G.st.sur=(G.st.sur||0)+1;bark(e,'xin',1);if(!arc())G.items.push({k:'ammo',x:e.x+Math.cos(e.a)*9,y:e.y+Math.sin(e.a)*9,sm:1});const h=typeof W3!=='undefined'&&W3&&W3.hs.get(e);if(h&&!h.dog)dropGun(h,v3(Math.cos(e.a)*.8,.4,Math.sin(e.a)*.8));soon(1.2,()=>aside('xin',{w:.4}))}
function push(){const E=G.E;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const a=E[i],b=E[j];if(!act(a)||!act(b))continue;const R=a.pas>G.t&&b.pas>G.t?8:11,dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy);if(d<R&&d>.01){const k=(R-d)/2/d;mv(a,-dx*k,-dy*k);mv(b,dx*k,dy*k)}}}
/* kẻ từng hạ được Lam: thắng lại thì đòi được nợ */
function payBack(e){if(!e.rk)return;e.rk=0;SV.gold+=20;delete SV.rev[G.i];save();setTimeout(()=>G&&toast('Đòi lại được món nợ của '+e.gn+'. Thêm 20 đồng.',2.4),900)}
function drop(e,a,o={}){fell(e,1);payBack(e);e.s='dead';e.mv=0;e.kt=0;e.radio=0;e.act=null;e.fa=a??e.a+3.14;e.imp=o.imp;e.kd=o.kd||0;if(!e.boss&&e.t!=='dog')mark9(e.x,e.y);if(!o.quiet)blood(e.x,e.y,o.big?1.9:1.2,o.imp?Math.atan2(o.imp[2],o.imp[0]):a===undefined?undefined:a);const w=near1(e.x,e.y,170,o=>o!==e&&o.s==='combat');if(w)bark(w,'down');if(!e.boss){G.st.kills++;if(!arc()&&(rnd()<.7||G.P.am.pistol[1]<6))G.items.push({k:'ammo',x:e.x,y:e.y,sm:1})}}
function knock(e,a){fell(e,0);payBack(e);if(e.t==='dog')G.st.dog++;else if(PK.tip){SV.gold+=PK.tip;G.st.tip+=PK.tip}e.s='ko';e.mv=0;e.stun=0;e.det=0;e.kt=0;e.radio=0;e.act=null;e.fa=a??e.a+3.14;G.st.ko++}

/* lính tán gẫu: hai người đứng lại nói chuyện, nghe được khi lại gần. Bị động thì thôi ngay */
function chatStep(dt){if(!G.chat){G.chT=(G.chT??5)-dt;if(G.chT>0||G.fight||G.al)return;G.chT=1.2;const L=G.D.chat||[],n=G.chN||0;if(n>=L.length)return;const P=G.P,E=G.E.filter(e=>e.s==='patrol'&&!e.boss&&e.t!=='dog'&&!e.caut&&hyp(e.x-P.x,e.y-P.y)<215).sort((a,b)=>hyp(a.x-P.x,a.y-P.y)-hyp(b.x-P.x,b.y-P.y));if(!E.length)return;const a=E[0];let b=E.find(e=>e!==a&&hyp(e.x-a.x,e.y-a.y)<150&&los(a.x,a.y,e.x,e.y)),rad=0;if(!b){b=G.E.find(e=>e!==a&&e.s==='patrol'&&!e.boss&&e.t!=='dog');rad=1}if(!b)return;G.chat={n,a,b,i:-1,t:0,rad};G.chN=n+1}
 const c=G.chat,L=G.D.chat[c.n];if(c.a.s!=='patrol'||(!c.rad&&c.b.s!=='patrol')||G.fight||G.al){for(const e of[c.a,c.b])e.hold=0;G.chat=null;G.chT=9;AU.chatStop&&AU.chatStop();return}
 c.t-=dt;if(c.t<=0){c.i++;const l=L[c.i];if(!l){for(const e of[c.a,c.b])e.hold=0;G.chat=null;G.chT=14;return}const e=c.i&1?c.b:c.a,sp=c.rad?c.a:e;const id=`c${G.D.cid}_${c.n}_${c.i}`;c.t=(AU.chat?AU.chat(id,sp.x,sp.y,c.rad&&(c.i&1)):0)||Math.max(1.3,l[0].length*.062+.4);c.t+=.18;sp.sayT=c.t;sp.say=(c.rad&&c.i&1?'(bộ đàm) ':'')+l[0];sp.mood=l[1];sp.talkT=c.t-.15}
 for(const[e,o]of c.rad?[[c.a,null]]:[[c.a,c.b],[c.b,c.a]]){e.hold=1;if(o)turn(e,Math.atan2(o.y-e.y,o.x-e.x),dt,4)}}
