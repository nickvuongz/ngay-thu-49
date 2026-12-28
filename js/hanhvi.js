/* ===== CÁI GÌ GÂY RA THÌ ĐỨT ĐÚNG KIỂU ĐÓ =====
 Không bốc thăm nữa. Lưỡi đi qua đâu thì đứt ở đó, theo đúng mặt phẳng lưỡi quét. Đạn ghém lấy phần nằm trên đường đạn, gần họng súng nhất.
 Nổ lấy phần quay về phía tâm nổ, càng sát càng nhiều, văng ra xa tâm. Vật cùn, tay không, đạn nhỏ, điện thì không làm đứt gì.
 Mặt cắt vẫn là lõi sơn đỏ viền vàng như trước. */
const CHI9=['cangL','cangR','taL','taR','ongL','ongR','duiL','duiR','dau'],SIT9={dau:['neck','head',.30],taL:['uaL','faL',.52],taR:['uaR','faR',.52],cangL:['faL','haL',.40],cangR:['faR','haR',.40],duiL:['thL','shL',.62],duiR:['thR','shR',.62],ongL:['shL','ftL',.30],ongR:['shR','ftR',.30]};
const _h1=v3(),_h2=v3(),_h3=v3(),_h4=v3(),_h5=v3();
/* dựng lại dáng 3D nếu người này vừa ở ngoài khung */
function dangDung(e,h){if(!h.rag&&!h.fell&&!h.mvd&&!e.mv0&&Math.hypot(h.root.position.x-e.x/T,h.root.position.z-e.y/T)>.5){h.ry=YAW(e.a);h.root.position.set(e.x/T,0,e.y/T);h.root.rotation.set(0,h.ry,0)}h.root.updateMatrixWorld(true)}
/* mọi chỗ còn cắt được trên người này, toạ độ thật lúc này */
function choCat(e){const h=W3&&W3.hs.get(e);if(!h||h.dog||!h.skin||h.thai||e.thai)return null;dangDung(e,h);const o={};for(const k of CHI9){if(h.cuts){if(h.cuts[k])continue;let x=0;for(const z in h.cuts)if(CUTP[z].in&&CUTP[z].in.includes(k))x=1;if(x)continue}const[a,b,t]=SIT9[k];o[k]=h.B[a].getWorldPosition(v3()).lerp(h.B[b].getWorldPosition(_h1),t)}return o}
/* mặt cắt thật của phần k trên bộ xương lúc này: tâm và pháp tuyến ngoài thế giới */
function matCat(h,k){if(k==='doc'){h.root.updateMatrixWorld(true);return{p:h.B.neck.getWorldPosition(v3()).lerp(h.B.chest.getWorldPosition(_h1),.4),n:v3(1,0,0).transformDirection(h.B.chest.matrixWorld)}}const q=CUTP[k],J=h.D.J;if(!q)return null;let P,N;if(q.pn){[P,N]=q.pn(J,h.D);P=P.clone();N=N.clone().normalize()}else{const A=J(q.a),C=J(q.c);P=A.clone().lerp(C,q.t);N=v3().subVectors(C,A).normalize()}h.root.updateMatrixWorld(true);const B=h.B[q.b],bi=h.mesh.skeleton.bones.indexOf(B),M=new M4().multiplyMatrices(B.matrixWorld,new M4().multiplyMatrices(h.mesh.skeleton.boneInverses[bi],h.mesh.bindMatrix));return{p:P.applyMatrix4(M),n:N.transformDirection(M)}}
/* ---------- dẫn lưỡi: đúng lúc cắt thì lưỡi nằm đúng trên mặt cắt ---------- */
/* mỗi nhát: [mốc, phần bị cắt, hướng lưỡi đi (trái, lên, tới), {f: ép phẳng theo mặt cắt, s: tốc độ m/s, w: nạn nhân thứ mấy}] */
const LQ9={};
const LQD={matau:.36,phay:.17,knife:.10};
/* đặt bàn tay phải và lưỡi: p tâm mặt cắt, n pháp tuyến, V hướng lưỡi đi, tau giây so với lúc cắt */
function lqDat(h,p,n,V,tau,L,w,sp=7,f=1,bd=null){const S=h.S,sh=h.B.uaR.getWorldPosition(_h1),v=_h2.copy(V).addScaledVector(n,-V.dot(n)*f).normalize(),C=_h3.copy(p).addScaledVector(v,cl(sp*tau,-.62,.62)),Q=_h4.copy(sh);{/* tâm quay kéo về gần mặt cắt */const d=_h5.subVectors(sh,p).dot(n);Q.addScaledVector(n,-d*f)}
 const b=bd?_h5.copy(bd).addScaledVector(v,-bd.dot(v)):_h5.subVectors(C,Q);let l=b.length()||1;b.multiplyScalar(1/l);const e=v.clone().addScaledVector(b,-v.dot(b)).normalize(),y=e.negate(),x=v3().crossVectors(y,b).normalize(),q=S.lqQ||(S.lqQ=new Q4());q.setFromRotationMatrix(new M4().makeBasis(x,y,b));const g=C.clone().addScaledVector(b,-L),hq=q.clone().multiply(LQX),ha=g.sub(v3(0,-.055*h.D.s,.012).applyQuaternion(hq));S.lq={q,w};return ha}
/* cầm hai tay: tay trái nắm ngay dưới tay phải trên cùng một cán */
const lqH2=(h,ha)=>{const q=h.S.lq.q;return ha.clone().add(v3(.045,.0,-.095).applyQuaternion(q))};
const _yaw=(yaw,v,o=v3())=>o.set(Math.cos(yaw)*v[0]+Math.sin(yaw)*v[2],v[1],-Math.sin(yaw)*v[0]+Math.cos(yaw)*v[2]);
const lqW=t=>sm(-.17,-.05,t)*(1-sm(.05,.20,t));
{const m0=moveApply;moveApply=function(h,m,F,q,x,z,yaw,wd,mate,mate2,mir){const o=m0(h,m,F,q,x,z,yaw,wd,mate,mate2,mir);if(F!==m.A)return o;const L=LQ9[m.id];h.S.lq=null;if(!L)return o;const dur=m.t*(PK.take||1)*(h.lqK||1);if(h.lqM!==m||q<h.lqU){h.lqM=m;h.lqZ=[]}h.lqU=q;let bi=-1,bw=0;for(let i=0;i<L.length;i++){if(L[i][3]&&L[i][3].nq)continue;const t=(q-L[i][0])*dur,w=lqW(t);if(w>bw){bw=w;bi=i}}
  for(let i=0;i<L.length;i++){const[u,k,,O]=L[i],mt=O&&O.w?mate2:mate;if(q<u-.004&&mt&&!mt.rag){const c=matCat(mt,k);if(c){if(O&&O.mid){const c2=matCat(mt,O.mid);if(c2){c.p.lerp(c2.p,.5);c.n.set(Math.sin(yaw),0,Math.cos(yaw))}}if(O&&O.off)c.p.add(_yaw(yaw,O.off));h.lqZ[i]=c}}}
  if(bi<0||bw<.01)return o;const[u,k,V,O={}]=L[bi],c=h.lqZ[bi];if(!c)return o;const ha=lqDat(h,c.p,c.n,_yaw(yaw,V),(q-u)*dur,O.L||LQD[m.gun||'phay']||.17,bw,O.s,O.f??1,O.b?_yaw(yaw,O.b):null),S=h.S;{/* lưỡi đi qua rồi thì tay theo đà, không duỗi thẳng đơ */const sh=h.B.uaR.getWorldPosition(_h1),d=ha.distanceTo(sh),mx=(h.D.ua+h.D.fa)*((q-u)*dur>.03?.90:1.25);if(d>mx)ha.sub(sh).multiplyScalar(mx/d).add(sh)}const l9=O.h2?lqH2(h,ha):null;if(l9){const sl=h.B.uaL.getWorldPosition(_h2),dl=l9.distanceTo(sl),ml=(h.D.ua+h.D.fa)*.96;if(dl>ml)l9.sub(sl).multiplyScalar(ml/dl).add(sl)}S.pin={l:l9?[l9,bw]:S.pin?S.pin.l:null,r:[ha,bw]};return o}}
{const e0=endMove;endMove=function(h){if(h.mvd){h.S.lq=null;h.lqM=null}e0(h)}}
/* hướng văng suy ra từ hướng lưỡi */
const lqA=(a,V)=>a-Math.atan2(V[0],V[2]+.45);
/* ---------- bảng nhát cắt trong từng đòn ---------- */
/* k: phần bị cắt, "a/b" là không cắt được a (chưa bật Tất cả) thì cắt b; k0: chỉ rạch, không đứt */
const NHAT9={
 ph1:[[.300,'cangR',[.30,-1,.15],{f:.85,s:6}]],
 ph2:[[.240,'ongR',[1,.02,.12],{f:.35,s:6}]],
 ph3:[[.220,'taL',[1,-.05,.20],{s:6}],[.550,'dau/taL',[1,-.04,.10],{s:7}]],
 trado:[[.190,'cangR',[.35,-1,.15],{f:.85,s:6}]],
 mtau1:[[.495,'dau',[1,-.08,.10],{s:8}]],
 mtau2:[[.465,'cheoR',[.65,-.75,.05],{s:8,h2:1}]],
 mtau3:[[.462,'eo',[1,.05,.25],{s:8}]],
 mt5:[[.232,'cheoR',[.65,-.75,.05],{s:8,k0:1}],[.452,'cheoL/taL',[-.65,-.75,.05],{s:8}]],
 mt6:[[.205,'ongR',[1,.02,.10],{f:.3,s:7,k0:1}],[.600,'dau',[0,-1,.10],{f:1,s:8,h2:1,b:[.78,.05,.60],L:.44}]],
 mt7:[[.385,'dau',[1,-.02,.08],{s:9,w:0}],[.418,'dau',[1,-.02,.0],{s:9,w:1}]],
 mt_thot:[[.490,'cangR',[.10,-1,.10],{f:.9,s:5}]]};
function nhatVao(id,L){const m=MOVES.find(m=>m.id===id);if(!m)return;LQ9[id]=L.map(([u,k,V,O])=>[u,k.split('/')[0],V,O]);m.ev=m.ev.filter(v=>!/^(cat|catd|cat2)$/.test(v[1]));for(const[u,k,V,O]of L)if(!O.k0)m.ev.push([u,'cat9',k,V,O.fo||1,O.w||0]);m.ev.sort((a,b)=>a[0]-b[0])}
/* chặt cổ từ trên xuống thì đầu phải đang gục ra trước */{const m=MOVES.find(m=>m.id==='mt6');for(const[u,o]of m.V)if(u>=.44&&u<.62){o.dx=.75;o.cx=(o.cx||0)+.22;o.sx=Math.max(o.sx||0,.62)}}
for(const id in NHAT9)nhatVao(id,NHAT9[id]);
EVX.cat9=(q,e,v)=>{const o=v[5]?q.e2:e;if(!o)return;const a=lqA(q.a,v[3]);let ok=0;for(const k of v[2].split('/'))if(lia(o,k,a,v[4])){ok=1;break}o.wet=1;nang(1);if(ok){G.slow=Math.max(G.slow,.26);stain(.22);lens(.8)}else{bigHit(o.x/T,o.y/T,a,.6);spurt(o,/dau/.test(v[2])?'gay':'bung',1.2,.9);AU.sfx('dam')}AU.sfx('rach',.8)};
EVX.cat9=recWrap('x_cat9',EVX.cat9);

/* ---------- ĐẠN ---------- */
/* phần nằm trong chùm đạn ghém, tính từ họng súng: x, y chỗ đứng bắn, a hướng bắn */
const chi9=k=>k==='dau'?k:(k[0]==='t'||k[0]==='c'?'tay':'chan')+k.slice(-1);
function dutDan(e,x,y,a){const S=choCat(e);if(!S)return 0;const h=W3.hs.get(e),M=v3(x/T,1.2,y/T),C=h.B.chest.getWorldPosition(v3()).lerp(h.B.hips.getWorldPosition(_h1),.25),D=C.clone().sub(M),d=D.length()||1;D.multiplyScalar(1/d);ho(e,a,d<1.6?1.9:d<3.5?1.5:1.1);if(d<1.8)ho(e,a+3.14,1.45);if(d>4.7)return 0;
 const ar=e.t==='armor',rk=.12+.05*d,L=[];for(const k in S){if(ar&&!/^(cang|ong)/.test(k)||k==='dau'&&!LIAB())continue;const v=S[k].clone().sub(M),t=v.dot(D),p=v.addScaledVector(D,-t).length();/* ngoài chùm đạn, hoặc khuất sau thân */if(t<.1||p>rk+.12||t>d+.08&&p<.21)continue;L.push([p+(t-d)*.35,k])}L.sort((p,q)=>p[0]-q[0]);
 let c=0;if(d<.95&&!ar&&C.y>.95&&lia(e,'eo',a,1.5))c++;const n=d<1.35?2:d<3.3||L.length&&L[0][0]<rk*.5?1:0,co=new Set();for(const[,k]of L){if(c>=n)break;if(co.has(chi9(k)))continue;if(lia(e,k,a+rr(.25),1.5)){c++;co.add(chi9(k))}}
 if(c)G.slow=Math.max(G.slow,.2);return c}
/* viên đạn vừa giết người */
function dutTrung(e,b,a0){const w=b.w||'pistol',a=Math.atan2(b.vy,b.vx),P=G.P;if(e.s==='bo')return ho(e,a,.7);if(e.s!=='dead'||a0==='dead')return;
 if(w==='shotgun')return dutDan(e,P.x,P.y,a);
 if(w==='revol'){/* đạn to: lỗ vào nhỏ, lỗ ra lớn */ho(e,a,.8);ho(e,a+3.14,1.4);if(e.hp9==='H'&&hyp(e.x-P.x,e.y-P.y)<90&&typeof matNat==='function')matNat(e,.8,[Math.cos(a),.25,Math.sin(a)]);return}
 const k={pistol:.85,smg:.75,no:.7,dinh:.45}[w];if(k)ho(e,a,k)}
/* ---------- NỔ ---------- */
function dutNo(e,x,y,r,cu){const S=choCat(e);if(!S)return;const X=x/T,Z=y/T,Y=.28,f=1-hyp(e.x-x,e.y-y)/r,a=Math.atan2(e.y-y,e.x-x),ar=e.t==='armor';ho(e,a,1.3);
 if(!cu&&!ar&&f>.66&&thai(e,'bam',a,1.35,{cho:.01,tr:.02,tam:[X,Y,Z]}))return;
 const L=Object.keys(S).filter(k=>!(ar&&!/^(cang|ong)/.test(k)||k==='dau'&&!LIAB())).map(k=>[Math.hypot(S[k].x-X,S[k].y-Y,S[k].z-Z),k]).sort((p,q)=>p[0]-q[0]),n=ar||cu?1:f>.45?3:f>.18?2:1,co=new Set();let c=0;
 for(const[d,k]of L){if(c>=n)break;if(co.has(chi9(k)))continue;const s=S[k];if(lia(e,k,Math.atan2(s.z-Z,s.x-X),1.5+f*1.2)){c++;co.add(chi9(k))}}}
/* ---------- VẬT NẶNG RƠI TRÚNG ---------- */
/* thân nằm bên dưới, phần thò ra khỏi mép mới đứt */
function dutDe(e,o){const S=choCat(e);if(!S)return;const X=o.cx/T,Z=o.cy/T;let b=null,bd=.34;for(const k in S){if(k==='dau'||e.t==='armor'&&!/^(cang|ong)/.test(k))continue;const d=Math.hypot(S[k].x-X,S[k].z-Z);if(d>bd){bd=d;b=k}}if(b)lia(e,b,Math.atan2(S[b].z-Z,S[b].x-X),.7)}
/* ---------- LƯỠI DAO LÚC ĐÁNH THƯỜNG ---------- */
/* các vệt chém của tuyệt kỹ: [cao độ, độ nghiêng] */
const ULN9=[[[1.44,-.08],[1.14,.20],[.84,-.16],[.52,.10]],[[1.14,.75],[1.14,-.75],[1.46,.05],[.70,-.06]],[[1.20,1.5708],[1.36,.12],[.98,-.12],[.52,.08]],[[1.36,.55],[1.08,.55],[.78,.55],[.50,-.25]],[[1.25,1.25],[1.0,-.10],[1.44,.10],[.60,-.20]]];
const VN9=[[1,-.10,.10],[-1,-.10,.10],[.65,-.75,.05],[0,-1,.12]];
const sauLung=(e,a)=>Math.abs(ang(e.a,a))<1.57,benTay=(e,a,ph)=>ph===sauLung(e,a)?'R':'L';
/* nhát thứ n vào người này thì lưỡi đi qua đâu */
function kLuoi(e,a,n,D){const h=W3&&W3.hs.get(e);if(!h||h.dog||!h.skin)return null;const bn=benTay(e,a,n!==1),ar=e.t==='armor';if(D>30||ar||!LIAB())return(ar||D>30?'cang':'ta')+bn;/* đang nằm hay quỳ sát đất thì chỉ còn cổ là vừa tầm */if(h.B.chest.getWorldPosition(_h1).y<.75)return'dau';if(n===0)return'dau';if(n===1)return'eo';return G.P.dc9?'doc':sauLung(e,a)?'cheoL':'cheoR'}
/* vệt sáng nằm đúng cao độ và độ nghiêng của lưỡi */
const vetO=n=>{const q=G.P.lq9,k=q?q.k:'';return n===2?k==='doc'?[1.2,1.5708]:[1.2,-.6435]:n===0?[k==='dau'?1.44:1.26,-.10]:[k==='eo'?1.10:1.26,.10]};
function danLuoi(e,a,n){const P=G.P;P.lq9=null;if(n===2)P.dc9=!P.dc9;if(!e||e.t==='dog')return;const k=e.boss?(n===1?'eo':n===2?'cheoR':'dau'):kLuoi(e,a,n,Math.max(12,hyp(e.x-P.x,e.y-P.y)-30));if(k)P.lq9={e,k,n,a,t:0}}
function chemDut(e,a,n){const P=G.P,q=P.lq9&&P.lq9.e===e?P.lq9:null,k=q?q.k:kLuoi(e,a,n,hyp(e.x-P.x,e.y-P.y));if(!k)return;const V=VN9[k==='doc'?3:n],A=lqA(a,V);let ok=0;
 if(k==='doc')ok=thai(e,'mp',a,1,{pl:[[1.2,1.5708]],cho:.12,tr:.28})||lia(e,sauLung(e,a)?'cheoL':'cheoR',lqA(a,VN9[2]),1.1);else ok=lia(e,k,A,1.1);
 if(ok&&n<2&&/^(dau|eo)$/.test(k)){/* tay đang giơ ngang tầm lưỡi, đứng chắn trước thân thì cũng đứt */const S=choCat(e),y=k==='dau'?1.46:1.10;if(S)for(const s of n===0?[benTay(e,a,true),benTay(e,a,false)]:[benTay(e,a,false),benTay(e,a,true)]){const p=S['cang'+s];if(p&&Math.abs(p.y-y)<.10&&hyp(p.x*T-P.x,p.z*T-P.y)<hyp(e.x-P.x,e.y-P.y)-2){lia(e,'cang'+s,A,1.2);break}}}
 if(!ok)lia(e,'cang'+benTay(e,a,n!==1),A,1.2)}
/* tay và lưỡi bám theo người đang bị chém */
{const s0=syncHuman;syncHuman=function(o,h,dt,isP){const q=isP&&o.lq9;if(!q||REP){if(isP&&h.lqN){h.lqN=0;h.S.lq=null;h.S.pin=null}return s0(o,h,dt,isP)}
  q.t+=dt;const t0=q.n===2?.170:.108,tau=q.t-t0;if(o.mv0||!o.act||!/^ch/.test(o.act.k)||tau>.22||o.roll>0){o.lq9=null;h.lqN=0;h.S.lq=null;if(!o.mv0)h.S.pin=null;return s0(o,h,dt,isP)}
  const v=W3.hs.get(q.e);if(v&&!v.dog&&!v.thai&&!(v.cuts&&v.cuts[q.k])&&tau<.012){const yw=YAW(q.a);if(q.k==='doc'){v.root.updateMatrixWorld(true);q.c={p:v.B.neck.getWorldPosition(v3()).lerp(v.B.chest.getWorldPosition(_h1),.4),n:_yaw(yw,[1,0,0])}}else{const c=matCat(v,q.k);if(c)q.c=c}}
  if(q.c){h.root.updateMatrixWorld(true);const w=(q.n===2?sm(-.07,-.01,tau):sm(0,.07,q.t))*(1-sm(.05,.20,tau)),ha=lqDat(h,q.c.p,q.c.n,_yaw(YAW(q.a),VN9[q.k==='doc'?3:q.n]),tau,.36,w,8,1);/* với không tới thì thôi, không kéo giãn tay */const sh=h.B.uaR.getWorldPosition(_h1),d=ha.distanceTo(sh),L=(h.D.ua+h.D.fa)*.97;if(d>L)ha.sub(sh).multiplyScalar(L/d).add(sh);h.lqN=1;h.S.pin={l:q.n===2?[lqH2(h,ha),w]:null,r:[ha,w]}}
  return s0(o,h,dt,isP)}}

/* ---------- MÁU LOANG TỪ ĐÚNG CHỖ BỊ THƯƠNG ---------- */
/* trước đây trúng đâu thì áo cũng đỏ đều cả người */
const VT9={cohong:J=>[0,J(5).y,.07,.62],hong:J=>[0,J(5).y,.07,.62],gay:J=>[0,J(5).y,-.08,.60],mat:J=>[0,J(6).y+.02,.10,.42],mieng:J=>[0,J(6).y,.10,.36],dinh:J=>[0,J(6).y+.10,.04,.44],tai:J=>[-.09,J(6).y+.04,.0,.42],nguc:J=>[-.02,J(4).y,.13,.52],bung:J=>[-.02,J(2).y+.06,.13,.50],lungR:J=>[-.06,J(4).y-.04,-.13,.50],lung:J=>[-.06,J(4).y-.04,-.13,.50],goi:J=>[J(17).x,J(17).y,.05,.40],tay:J=>[J(13).x,J(13).y,.03,.34]};
function vetTh(e,at,k=1){const h=W3&&W3.hs.get(e);if(!h||h.dog||!h.D||!h.D.J)return;const f=VT9[at];if(!f)return;vetM(h,f(h.D.J),k)}
function vetM(h,p,k=1){const q=h.vt9b;if(!q){h.vt9b={x:p[0],y:p[1],z:p[2],s:.05,t:p[3]*k};return}/* thêm vết nữa: tâm dời về giữa, loang rộng ra */const d=Math.hypot(p[0]-q.x,p[1]-q.y,p[2]-q.z);if(d<.10){q.t=Math.min(1.15,q.t+.10*k);return}const w=p[3]*k/(p[3]*k+q.t);q.x=lp(q.x,p[0],w);q.y=lp(q.y,p[1],w);q.z=lp(q.z,p[2],w*.8);q.t=Math.min(1.35,Math.max(q.t,p[3]*k)+d*.55)}
function vetTick(dt){const W=W3;if(!W)return;for(const[o,h]of W.hs){if(h.dog||!h.mats||o===G.P||o.boss)continue;const q=h.vt9b;if(!q){if(h.blv>0){vetTh(o,o.fa!==undefined&&Math.abs(ang(o.a,o.fa))<1.57?'lung':'nguc',1)}continue}if(q.s<q.t){q.s=Math.min(q.t,q.s+dt*(q.t*1.9+.12));for(const m of h.mats)if(m.userData.u.uBw)m.userData.u.uBw.value.set(q.x,q.y,q.z,q.s)}}}
{const g0=gore2Tick;gore2Tick=function(dt){g0(dt);if(W3&&G)vetTick(dt)}}
{const s0=spurt;spurt=function(e,at,...a){vetTh(e,SPK[at]||'cohong',.9+.25*Math.min(1.4,a[1]||1));return s0(e,at,...a)}}
{const f=EVX.gm9;EVX.gm9=function(q,e,v){vetTh(e,'mat',.7+.5*v[2]);return f(q,e,v)}}
{const l0=lia;lia=function(e,k,a,f){const r=l0(e,k,a,f);if(r){const h=W3.hs.get(e),q=CUTP[k],J=h.D.J;if(q.pn){const p=q.pn(J,h.D)[0];vetM(h,[p.x,p.y,p.z,.95],1)}else{const p=J(q.a).clone().lerp(J(q.c),q.t);vetM(h,[p.x,p.y,p.z,k==='dau'?.85:.50],1)}}return r}}
{const h0=ho;ho=function(e,a,k,w){const r=h0(e,a,k,w);if(r)vetTh(e,w==='bung'||w==='bungl'?'bung':w==='lung'?'lung':Math.abs(ang(e.a,a))<1.57?'lung':'nguc',.6+.45*(k||1));return r}}
{const h0=hit;hit=function(e,d,b){if(b&&b.w&&!e.boss&&e.t!=='dog'&&GORE()){const a=Math.atan2(b.vy,b.vx),sau=Math.abs(ang(e.a,a))<1.57;vetTh(e,b.w==='matau'?(sau?'lung':'nguc'):sau?'lung':'nguc',b.w==='shotgun'?1.3:b.w==='smg'?.7:.8)}return h0(e,d,b)}}
/* ---------- đạn trong đòn kết liễu ---------- */
/* ổ quay kê sát: vỡ mặt, lỗ ra phía sau. Hoa cải kê ngực: lỗ to xuyên lưng; kê gối thì đứt đúng chân bị kê */
{const m=id=>MOVES.find(m=>m.id===id),r=m('rv1'),h=m('hoa'),h2=m('hoa2');
 if(r){r.ev=r.ev.filter(v=>v[1]!=='catd');r.ev.push([.576,'gm9',1],[.58,'phun',1.5,1.2,'dinh']);r.ev.sort((a,b)=>a[0]-b[0])}
 if(h){const u=(h.ev.find(v=>v[1]==='doang')||[.5])[0];h.ev.push([u+.005,'xuyen',1.9]);h.ev.sort((a,b)=>a[0]-b[0])}
 if(h2)for(const v of h2.ev)if(v[1]==='cat'&&v[2]==='duiR'){v[2]='duiL';v[3]=0}else if(v[1]==='cat')v[3]=0}
/* xuyên từ trước ra sau */
EVX.xuyen=recWrap('x_xuyen',function(q,e,v){e.wet=1;ho(e,q.a,v[2],'');ho(e,q.a+3.14,v[2]*.8,'');spurt(e,'nguc',1.2,1)});
/* nhát đâm, phát súng trong đòn: vết ở đúng phía bị đâm, bị bắn */
const VTS9={ban:'lung',guc:'gay',tuoc:'nguc',hoa:'nguc',mui:'mieng',xa1:'lung',le4:'tai',ch4k:'goi',duoi:'cohong'};
{const m0=moveTick;moveTick=function(dt){const q=G.P.mv0,k0=q?q.k:0;m0(dt);if(!q||q.m.env||!GORE())return;const ev=q.m.ev;for(let i=k0;i<q.k;i++){const n=ev[i]&&ev[i][1];if(n==='dam'||n==='pang'||n==='doang'||n==='nong9')vetTh(q.e,VTS9[q.m.id]||(n==='dam'&&ev[i+1]&&ev[i+1][1]==='phun'?SPK[ev[i+1][4]]:0)||(q.m.side==='sau'?'lung':'bung'),n==='doang'?1.5:.9)}}}
