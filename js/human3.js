/* ===== GHÉP XƯƠNG VÀ CHUYỂN ĐỘNG =====  h.S: trạng thái đặt từ ngoài; h.update(dt) tính dáng bằng IK hai khớp */
const _a=v3(),_b=v3(),_c=v3(),_d=v3(),_e=v3(),_f=v3(),_m=new M4(),_q=new Q4(),_q2=new Q4(),_q3=new Q4(),_eu=new THREE.Euler();
const _pm=new M4(),_pv=v3();
const PAR={hips:null,spine:'hips',chest:'spine',neck:'chest',head:'neck',uaL:'chest',faL:'uaL',haL:'faL',uaR:'chest',faR:'uaR',haR:'faR',thL:'hips',shL:'thL',ftL:'shL',thR:'hips',shR:'thR',ftR:'shR',sF1:'hips',sF2:'sF1',sB1:'hips',sB2:'sB1',pt1:'head',pt2:'pt1',pt3:'pt2',eyL:'head',eyR:'head'};
const KEYS=['hx','hy','hz','hrx','hry','hrz','sx','sy','sz','cx','cy','cz','dx','dy','dz','lx','ly','lz','rx','ry','rz','lpx','lpy','lpz','rpx','rpy','rpz','flx','fly','flz','flp','flw','frx','fry','frz','frp','frw','gw','rrx','rry'];
const Pz=o=>o;
/* dáng tĩnh. tay: [x trái+, y so với vai, z trước] theo mét */
const POSE={
 dung:{hrz:.035,hx:.012,cz:-.02,l:[.2,-.5,.05],r:[-.205,-.5,.03],fl:[.115,0,.05,0,.25],fr:[-.095,0,-.05,0,-.2]},
 dungnam:{l:[.27,-.52,.05],r:[-.27,-.52,.04],fl:[.13,0,.04,0,.25],fr:[-.13,0,-.03,0,-.25]},
 tuthe:{hy:-.02,l:[.2,-.44,.13],r:[-.21,-.45,.1],fl:[.12,0,.1,0,.1],fr:[-.12,0,-.11,0,-.5]},
 rinh:{hy:-.27,hz:-.03,hrx:.22,sx:.24,cx:.1,dx:-.42,l:[.15,-.3,.26],r:[-.16,-.32,.22],fl:[.13,0,.2,0,.12],fr:[-.13,0,-.2,.35,-.35]},
 quy:{hy:'knee',hrx:.02,sx:.2,cx:.12,dx:.25,l:[.2,-.5,.1],r:[-.2,-.5,.1],fl:[.1,.05,-.36,1.35,0],fr:[-.1,.05,-.36,1.35,0]},
 xin:{hy:'knee',hrx:.02,sx:.06,cx:.04,dx:.20,l:[.105,.235,-.055],r:[-.105,.235,-.055],lpx:1,lpy:-.35,lpz:.25,rpx:-1,rpy:-.35,rpz:.25,fl:[.1,.05,-.36,1.35,0],fr:[-.1,.05,-.36,1.35,0]},
 quymot:{hy:-.36,sx:.12,l:[.16,-.34,.24],r:[-.2,-.48,.06],fl:[.12,0,.28,0,.1],fr:[-.11,.05,-.3,1.2,0]},
 ngoi:{hy:-.44,sx:.05,l:[.12,-.4,.3],r:[-.12,-.4,.3],fl:[.1,0,.42,0,.08],fr:[-.1,0,.4,0,-.08]},
 cam:{l:[.035,-.275,.245],r:[-.045,-.255,.265],sx:.05,dx:.3,hl:[-.72,-.30,.35,-.25,.35,-.9],hr:[.72,-.42,.30,.30,.2,-.92],fl:[.1,0,.03,0,.2],fr:[-.1,0,-.03,0,-.2]},
 vai:{l:[.018,-.06,.25],r:[-.018,-.06,.25],sx:.08,cx:.08,dx:.32,fl:[.075,0,.0,0,.1],fr:[-.075,0,.0,0,-.1]},
 khoanh:{l:[-.045,-.265,.165],r:[.052,-.185,.195],lpx:.5,lpy:-.8,lpz:-.15,rpx:-.5,rpy:-.8,rpz:-.15,hl:[-.85,.2,-.5,-.45,0,-.9],hr:[.8,.28,-.5,-.4,0,-.9],fl:[.14,0,.05,0,.3],fr:[-.13,0,-.04,0,-.25]},
 chong:{l:[.208,-.380,.012],r:[-.208,-.380,.012],lpx:1,lpy:-.42,lpz:-.80,rpx:-1,rpy:-.42,rpz:-.80,hl:[-.42,-.42,.80,-.9,.05,-.4],hr:[.42,-.42,.80,.9,.05,-.4],fl:[.16,0,.05,0,.3],fr:[-.15,0,-.04,0,-.3]},
 cuon:{hy:-.5,sx:.75,cx:.45,dx:.7,l:[.12,-.4,.2],r:[-.12,-.4,.2],fl:[.08,.14,.16,.3,0],fr:[-.08,.14,.08,.3,0]},
 doi:{l:[.13,-.05,.42],r:[-.13,-.05,.42],cx:-.05},
 chi:{l:[.2,-.48,.05],r:[-.1,-.02,.5],cy:.25},
 oai:{hrz:.04,l:[.206,-.382,.016],r:[-.21,-.5,.06],lpx:1,lpy:-.42,lpz:-.80,hl:[-.42,-.42,.80,-.9,.05,-.4],hx:.03,fl:[.14,0,.06,0,.35],fr:[-.09,0,-.04,0,-.15],dz:.06}
};
const AIMP={pistol:{l:[.012,-.05,.4],r:[-.012,-.03,.43],hry:-.28,cy:.22,sx:.04,dx:-.02,fl:[.1,0,.16,0,.05],fr:[-.13,0,-.14,0,-.6]},
 long:{l:[-.030,-.085,.475],r:[.030,-.098,.300],hry:-.42,cy:-.12,sx:.07,dx:.05,dy:.50,dz:-.12,fl:[.09,0,.17,0,.0],fr:[-.14,0,-.16,0,-.7],rpx:-1,rpy:-.7}};
const HOLD={pistol:null,long:{l:[.1,-.2,.3],r:[-.12,-.36,.17]}};

const HCACHE=new Map();
/* trả lại một bộ hình; hết người dùng thì mới bỏ */
function ccBo(C){if(--C.n>0)return;C.gc.dispose();C.gs.dispose();C.tx.dispose();C.ts.dispose();if(C.ga){C.ga.dispose();C.ta.dispose()}C.skt&&C.skt.dispose();HCACHE.delete(C.ck)}
/* khung xương: trục -Y chạy dọc xương, trục X là trục gập */
const frameQ=(X,d,o=new Q4())=>{const y=d.clone().negate(),z=v3().crossVectors(X,y).normalize();return o.setFromRotationMatrix(new M4().makeBasis(X,y,z))};
const ta0=CC=>CC.ta;
/* nét mực quanh người: phồng lưới theo pháp tuyến, chỉ vẽ mặt sau */
const INK={};function inkMat(CC,map){const k=map?'m':'n',m=new THREE.MeshBasicMaterial({color:'#1a0c10',side:THREE.BackSide,...(map?{map,alphaTest:.5}:{})});m.userData.u={uNat:{value:0},uNc:{value:new THREE.Vector3(0,1.5,0)},uNd:{value:new THREE.Vector3(0,0,-1)}};m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float gloss;varying float vG9;uniform float uNat;uniform vec3 uNc,uNd;').replace('#include <begin_vertex>',NATV+'\nvG9=gloss;').replace('#include <project_vertex>',`#include <project_vertex>
{vec3 n9=normalize(normalMatrix*(skinMatrix*vec4(normal,0.)).xyz);float d9=clamp(-mvPosition.z,.3,9.);mvPosition.xyz+=n9*(.00075+.00058*d9)*step(gloss,5.5)*(gloss>=2.&&gloss<3.?0.:1.);gl_Position=projectionMatrix*mvPosition;}`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vG9;').replace('#include <map_fragment>',`float t9=floor(vG9+.001);if(t9>=2.&&t9<5.||vG9>5.5)discard;
#ifdef USE_MAP
if(t9<1.&&texture2D(map,vMapUv).a<.5)discard;
#endif
`).replace('#include <alphatest_fragment>','')};m.customProgramCacheKey=()=>'ink'+k;return m}
function makeHuman(L0,opt={}){const L={skin:'#e6b18a',hair:'#1c1014',eye:'#4a2a1c',outfit:'da',acc:'khong',...L0},O=OUTFIT[L.outfit]||OUTFIT.da;L.c1=L.c1||O.c1;L.c2=L.c2||O.c2;const lq=opt.lq?1:0;
 const ck=JSON.stringify(L)+lq;let CC=HCACHE.get(ck);if(!CC){const S=shapeOf(L),D=dimsOf(L,S);if(S.AH){const H0=headTab(L,S,D),q=new Set();for(let f=0;f<BD.treg.length;f++)if(BD.treg[f]===0)for(let k=0;k<3;k++)q.add(BD.rv[BD.tri[f*3+k]]);for(const b of q){const p=v3(S.P[b*3],S.P[b*3+1],S.P[b*3+2]),[a,e]=H0.ang(p);if(e<-.62||p.y<D.nk+.05*D.s)continue;const r=H0.sur(a,e);S.P[b*3]=r.x;S.P[b*3+1]=r.y;S.P[b*3+2]=r.z}}const G=clothGeo(L,O,S,D,lq),HT=headTab(L,S,D),X=buildHair(G,L,S,D,HT,lq);buildAcc(G,L,S,D,HT);while(G.h&&G.h.length<G.p.length)G.h.push(0);const gc=G.build();gc.setAttribute('hdir',new THREE.Float32BufferAttribute(G.h||new Array(G.p.length).fill(0),3));const gs=skinGeo(L,O,S,D,lq),ga=S.AH?afGeo(L,S,D,HT,G.Nk,lq):null,ta=ga?afTex(L,lq?(GFX.q>1?512:256):GFX.q>1||opt.hi?1024:512):null,tx=new THREE.CanvasTexture(atlas(L,O));tx.flipY=false;tx.anisotropy=4;tx.colorSpace=THREE.SRGBColorSpace;const ts=skinTex(L,ga?128:lq?(GFX.q>1?512:256):GFX.q>1?1024:opt.hi?1024:512);S.P=S.C=null;if(S.AH)S.AH=1;CC={ga,ta,eb:S.AH&&S.AH.eb,tail:X.tail,cl:G.cl,skt:G.cl&&O.skp?skTex(L,O):null,rb:G.band?bandDef(D.s,G.band,lq,O.hood,G.Tp,D,S.J(3).z):null,D,O,S,gc,gs,tx,ts,n:0,ck};HCACHE.set(ck,CC)}CC.n++;const{D,gc,gs,tx,ts}=CC,s=D.s,J=D.J;
 const T0=CC.tail?CC.tail[0]:v3(0,D.hd,-.1),TLn=CC.tail?CC.tail[1]:.3,wy=D.waist-.03*s,long=O.skirt?{aodai:.13,coat:.36,suon:.31}[O.skirt]*s:.5,my=lp(wy,long,.45);
 const B0={hips:v3(0,D.hip+.02*s,0),spine:J(2).clone().setX(0),chest:J(3).clone().setX(0),neck:J(5).clone(),head:J(6).clone(),sF1:v3(0,wy,D.wf*.7),sF2:v3(0,my,D.wf*.7),sB1:v3(0,wy,-.07),sB2:v3(0,my,-.07),pt1:T0.clone(),pt2:T0.clone().add(v3(0,-TLn/3,0)),pt3:T0.clone().add(v3(0,-TLn*2/3,0)),eyL:(CC.eb?CC.eb[0]:J(27)).clone(),eyR:(CC.eb?CC.eb[1]:J(29)).clone()},QB={};
 for(const[S1,a]of[['L',8],['R',12]]){B0['ua'+S1]=J(a);B0['fa'+S1]=J(a+1);B0['ha'+S1]=J(a+2);const d1=v3().subVectors(J(a+1),J(a)).normalize(),d2=v3().subVectors(J(a+2),J(a+1)).normalize(),X=v3().crossVectors(d1,d2).negate().normalize();QB['ua'+S1]=frameQ(X,d1);QB['fa'+S1]=frameQ(X,d2);QB['ha'+S1]=QB['fa'+S1].clone()}
 for(const[S1,a]of[['L',16],['R',20]]){B0['th'+S1]=J(a);B0['sh'+S1]=J(a+1);B0['ft'+S1]=J(a+2);const d1=v3().subVectors(J(a+1),J(a)).normalize(),d2=v3().subVectors(J(a+2),J(a+1)).normalize();QB['th'+S1]=frameQ(v3().crossVectors(v3(0,0,1),d1).normalize(),d1);QB['sh'+S1]=frameQ(v3().crossVectors(v3(0,0,1),d2).normalize(),d2)}
 const bo=BN.map(n=>{const b=new THREE.Bone();b.name=n;return b}),B={};BN.forEach((n,i)=>B[n]=bo[i]);const ID=new Q4();
 for(const n of BN){const p=PAR[n],q=B0[n].clone(),wq=QB[n]||ID;if(p){B[p].add(B[n]);const pi=(QB[p]||ID).clone().invert();q.sub(B0[p]).applyQuaternion(pi);B[n].quaternion.copy(pi).multiply(wq)}B[n].position.copy(q)}
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);body.add(B.hips);
 const mat=litMat({map:tx,side:THREE.DoubleSide,shadowSide:THREE.FrontSide},{char:1,toon:.42}),mats=litMat({map:ts,side:THREE.DoubleSide,shadowSide:THREE.FrontSide},{char:1}),mesh=new THREE.SkinnedMesh(gc,mat),skin=new THREE.SkinnedMesh(gs,mats),mata=CC.ga?litMat({map:CC.ta,side:THREE.DoubleSide,shadowSide:THREE.FrontSide},{char:1}):null,face=mata?new THREE.SkinnedMesh(CC.ga,mata):null;body.updateMatrixWorld(true);const sk=new THREE.Skeleton(bo);for(const m of face?[mesh,skin,face]:[mesh,skin]){m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;body.add(m)}body.updateMatrixWorld(true);mesh.bind(sk);skin.bind(sk);if(face)face.bind(sk);
 const OL=[];if(!lq&&GFX.q>0)for(const m of face?[mesh,skin,face]:[mesh,skin]){const o=new THREE.SkinnedMesh(m.geometry,inkMat(CC,m===face?ta0(CC):m===mesh?tx:null));o.frustumCulled=false;o.renderOrder=-1;body.add(o);o.bind(sk,m.bindMatrix);if(m.morphTargetInfluences)o.morphTargetInfluences=m.morphTargetInfluences;OL.push(o)}
 const h={ink:OL,L,D,O,B,B0,QB,root,body,mesh,skin,face,mat,mats:face?[mat,mats,mata]:[mat,mats],lq,tri:(gc.index.count+gs.index.count)/3,S:{v:0,dir:0,aim:0,gun:'pistol',crouch:0,pose:null,act:null,at:0,talk:0,emo:0,lookY:0,lookX:0,fall:0,fdir:1,armed:1,gx:0,gy:0},ph:Math.random(),t:Math.random()*9,cur:{},fx:new Float32Array(EXN.length),bl:0,bt:2,sx:0,sy:0,st:1,vy:0,lyaw:0,guns:{},ex:[]};
 for(const k of KEYS)h.cur[k]=0;Object.assign(h.cur,{lpx:.55,lpy:-.6,lpz:-.9,rpx:-.55,rpy:-.6,rpz:-.9});
 // vải bay: tà áo, khăn tang
 h.inv=sk.boneInverses;if(CC.cl){const m=litMat({map:CC.skt||tx,side:THREE.DoubleSide,shadowSide:THREE.DoubleSide},{char:1,fold:CC.skt?0:1});h.mats.push(m);clothAdd(h,CC.cl,m)}if(CC.rb){const m=litMat({map:tx,side:THREE.DoubleSide},{char:1});h.mats.push(m);clothAdd(h,CC.rb,m)}
 h.gp=new THREE.Group();root.add(h.gp);
 h.setGun=(k,sk,up)=>{const key=k+sk+JSON.stringify(up||0);if(h.gk===key)return;h.gk=key;h.gkk=k;h.gp.clear();if(!k)return;MGUN=MGUN||litMat({},{char:1});h.guns[key]=h.guns[key]||new THREE.Mesh(gunMesh(k,sk,up),MGUN);h.guns[key].castShadow=true;h.gp.add(h.guns[key])};
 h.addTo=sc=>{sc.add(root);h.ex.forEach(e=>sc.add(e));h.par=sc;return h};h.remove=()=>{root.removeFromParent();h.ex.forEach(e=>e.removeFromParent())};h.show=v=>{root.visible=v;h.ex.forEach(e=>e.visible=v)};
 h.cc=CC;h.dispose=()=>{h.remove();ccBo(CC);h.mats.forEach(m=>m.dispose());h.ink.forEach(o=>o.material.dispose());sk.dispose();h.ex.forEach(e=>e.geometry.dispose())};
 h.sh0={L:B.uaL.position.clone(),R:B.uaR.position.clone()};
 h.ao={dahoi:.040,lua:.045,xoe:.115,mua:.085,coat:.055,tang:.055,aodai:.015,suon:.032}[O.skirt]||(O.strap?.02:0);
 h.headPos=(o=v3())=>B.head.getWorldPosition(o).add(_f.set(0,.06*s,0));h.update=dt=>poseHuman(h,dt);h.snap=()=>{h.first=1;for(let i=0;i<30;i++)poseHuman(h,.05);if(h.clo)h.clo.forEach(c=>c.init=0)};return h}
/* sắc thái -> nét mặt */
const MOODF={tinh:{},dua:{smile:.42,browUp:.25,squint:.12},lanh:{browDn:.32,squint:.22,press:.12},gat:{browDn:.95,sneer:.35,squint:.25},lon:{browDn:.55,eyeWide:.25,browUp:.1},to:{browUp:.3},hoang:{browIn:.95,browUp:.4,eyeWide:.75,sad:.15},buon:{browIn:.9,sad:.5,blinkL:.10,blinkR:.10},met:{blinkL:.12,blinkR:.12,sad:.22,browIn:.35},yeu:{blinkL:.10,blinkR:.10,browIn:.65,sad:.2},nghi:{browDn:.40,squint:.38,browUp:.12},ngac:{browUp:.9,eyeWide:.65,browIn:.2},lung:{browIn:.55,smile:.28,press:.2,browUp:.2},am:{smile:.52,squint:.18,browIn:.2},tham:{browDn:.1}};
function faceHuman(h,dt){const S=h.S,F=h.fx,m=h.skin.morphTargetInfluences||(h.face&&h.face.morphTargetInfluences?(h.fm9=h.fm9||[]):null);h.bt-=dt;if(h.bt<0){h.bt=rndf(1.8,5.2)*(Math.random()<.15?.12:1);h.bq=.16}h.bq=Math.max(0,(h.bq||0)-dt);const bk=h.bq>0?Math.sin((1-h.bq/.16)*3.1416):0,shut=S.fall>.5||S.eyes?1:0;
 // mắt: nhìn mục tiêu, thỉnh thoảng liếc rất nhẹ
 h.st-=dt;if(h.st<0){h.st=rndf(.5,2.2);h.jx=rndf(-.055,.055);h.jy=rndf(-.03,.03)}const k9=1-Math.exp(-dt*26);h.sx+=((S.gx||0)+(h.jx||0)-h.sx)*k9;h.sy+=((S.gy||0)+(h.jy||0)-h.sy)*k9;for(const e of['eyL','eyR'])h.B[e].rotation.set(cl(h.sy,-.4,.4)*(h.face?.24:1),cl(h.sx,-.55,.55)*(h.face?.30:1),0);
 if(!m)return;const HS=h.hs||{},M=MOODF[S.mood]||(S.emo===2?MOODF.gat:S.emo===3?MOODF.buon:null)||{},tk=S.talk||0,V=S.vis,gn=S.armed&&GUNS3[S.gun]&&GUNS3[h.gkk]&&!S.fist&&!S.point&&!HS.fist&&!HS.point&&!HS.grip&&!(S.grip>0)?1:0,g=S.fist||S.point||HS.fist||HS.point||gn?0:(S.armed&&S.gun)?1:S.grip===true?1:S.grip||HS.grip||0;const set=(n,v,r=14)=>{const i=EXI[n];F[i]+=(v-F[i])*(1-Math.exp(-dt*r));m[i]=F[i]};
 const al=tk>.02?1+.25*Math.sin(h.t*2.3):1;for(const n of['browUp','browIn','browDn','sneer','squint','eyeWide'])set(n,(M[n]||0)*al+(n==='browDn'?.12:0),7);set('smile',Math.max(M.smile||0,S.smile?.55:0)*(1-tk*.4),6);set('sad',(M.sad||0)*(1-tk*.5),6);
 const o=V?V[0]*Math.min(1,.25+tk*2.2):cl(tk*1.5,0,.85);set('open',o*(h.D.m?.62:.50),24);set('wide',V?V[1]*Math.min(1,tk*2.5):tk*.25*(.5+.5*Math.sin(h.t*7)),20);set('round',V?V[2]*Math.min(1,tk*2.5):tk*.3*(.5-.5*Math.sin(h.t*7)),20);set('press',Math.max((M.press||0)*(1-tk),V?V[3]:0),22);
 for(const n of['blinkL','blinkR']){const i=EXI[n],b=Math.max(shut,bk,(M[n]||0)+(h.D.m?.06:.13)-(M.eyeWide||0)*.2,cl(h.sy*.6,0,h.D.m?.2:.15));F[i]=shut?F[i]+(1-F[i])*(1-Math.exp(-dt*8)):Math.max(b,F[i]-dt*9);m[i]=F[i]}
 const fi=S.fist||HS.fist||0,po=fi?0:S.point||HS.point||0;set('grip',g,12);set('fist',fi,18);set('point',po,14);set('trig',gn,16);set('sup',gn&&h.gkk==='pistol'?h.sw||0:0,18);set('fore',gn&&h.gkk!=='pistol'?h.sw||0:0,18);set('relax',cl(1-g-fi-po-(S.open||HS.open||0),0,1),10);if(h.face)afFace(h)}

function ik(h,S,isArm,tgt,pole,l1,l2){ // tgt, pole trong hệ của xương cha
 const u=h.B[(isArm?'ua':'th')+S],f=h.B[(isArm?'fa':'sh')+S];_a.subVectors(tgt,u.position);let d=_a.length();const mx=(l1+l2)*.9985;if(d>mx){_a.multiplyScalar(mx/d);d=mx}if(d<Math.abs(l1-l2)+.02){d=Math.abs(l1-l2)+.02}
 _b.copy(_a).normalize();const c=(l1*l1+d*d-l2*l2)/(2*l1*d),ca=cl(c,-1,1),sa=Math.sqrt(1-ca*ca);_c.copy(pole).addScaledVector(_b,-pole.dot(_b)).normalize();
 const d1=_d.copy(_b).multiplyScalar(ca).addScaledVector(_c,sa).normalize(),d2=_e.copy(_a).addScaledVector(d1,-l1).normalize();
 const X=_f.crossVectors(d1,d2);if(X.lengthSq()<1e-8)X.crossVectors(_c,d1).multiplyScalar(isArm?1:-1);X.normalize();if(isArm)X.negate();
 const mq=(dir,o)=>{const y=_c.copy(dir).negate(),z=_b.crossVectors(X,y).normalize();_m.makeBasis(X,y,z);return o.setFromRotationMatrix(_m)};mq(d1,_q);mq(d2,_q2);u.quaternion.copy(_q);f.quaternion.copy(_q.invert().multiply(_q2));return d2}

/* giơ tay cao thì cả bả vai nhấc lên và khép vào, như người thật */
/* nằm sát sàn: bàn tay và khuỷu tay không chìm xuống dưới mặt sàn */
const _s9a=v3(),_s9b=v3(),_s9c=v3(),_s9q=new Q4();
function tayDat(h,S,tg,pol,D,sat){if(!sat){armIK(h,S,tg,pol,D);return}const C=h.B.chest,B=h.B['ua'+S];C.getWorldQuaternion(_s9q);_s9b.set(0,1,0).applyQuaternion(_s9q.invert());_s9a.copy(tg).applyMatrix4(C.matrixWorld);if(_s9a.y<.05)tg.addScaledVector(_s9b,.05-_s9a.y);_s9c.copy(pol);for(let i=0;i<3;i++){pol.copy(_s9c).addScaledVector(_s9b,[0,1.1,4][i]);armIK(h,S,tg,pol,D);_s9a.set(0,-D.ua,0).applyQuaternion(B.quaternion).add(B.position).applyMatrix4(C.matrixWorld);if(_s9a.y>.045)break;if(h.ku9&&h.ku9[S])h.ku9[S].addScaledVector(_s9b,.35).normalize()}}
/* trong đòn: bàn tay không vọt quá tốc độ của người thật (tính trong hệ lồng ngực) */
function tayTran(h,S,L,R,dt){const T9=h.tt9||(h.tt9={L:null,R:null}),on=!!S.over;for(const[k,p]of[['L',L],['R',R]]){const q=T9[k];if(!q||!on||h.first){T9[k]=(q||v3()).copy(p);continue}const m=Math.max(.0015,dt*10.5),d=p.distanceTo(q);if(d>m&&d<1.4)p.sub(q).multiplyScalar(m/d).add(q);q.copy(p)}}
/* khuỷu tay xoay dần sang phía mới, không lật trong một khung */
const _k9a=v3(),_k9b=v3(),_k9c=v3();
function khuyuMem(h,S,tg,b,pol){const K=h.ku9||(h.ku9={}),p=K[S];_k9a.subVectors(tg,b);if(_k9a.lengthSq()<1e-6)return;_k9a.normalize();_k9b.copy(pol).addScaledVector(_k9a,-pol.dot(_k9a));if(_k9b.lengthSq()<1e-5)return;_k9b.normalize();if(!p||h.first){K[S]=_k9b.clone();return}_k9c.copy(p).addScaledVector(_k9a,-p.dot(_k9a));if(_k9c.lengthSq()<1e-4)_k9c.copy(_k9b);else{_k9c.normalize();const d=cl(_k9c.dot(_k9b),-1,1),an=Math.acos(d);if(an>.001){const st=Math.min(an,Math.max(an*(1-Math.exp(-(h.dt9||.016)*17)),(h.dt9||.016)*1.5));if(d<-.98){_k9b.crossVectors(_k9a,_k9c)}else _k9b.addScaledVector(_k9c,-d).normalize();_k9c.multiplyScalar(Math.cos(st)).addScaledVector(_k9b,Math.sin(st)).normalize()}}p.copy(_k9c);pol.copy(_k9c)}
function armIK(h,S,tg,pol,D){const B=h.B['ua'+S],b=h.sh0[S],q=S==='L'?1:-1;B.position.copy(b);khuyuMem(h,S,tg,b,pol);ik(h,S,1,tg,pol,D.ua,D.fa);const up=1-2*(B.quaternion.x**2+B.quaternion.z**2),fw=2*(B.quaternion.y*B.quaternion.z+B.quaternion.w*B.quaternion.x),e=sm(-.55,.75,-up);const ab=sm(.30,.62,Math.sqrt(Math.max(0,1-up*up)))*(1-e);if(e>.01||ab>.02||Math.abs(fw)>.3){/* dang tay vừa phải: bắp vai nở ra và nhô lên, vai không bị xệ thành đường dốc */B.position.set(b.x-q*.018*e*D.s+q*.011*ab*D.s,b.y+.034*e*D.s+.013*ab*D.s,b.z);ik(h,S,1,tg,pol,D.ua,D.fa)}}
/* bàn tay: d = [hướng ngón, hướng lòng bàn tay] trong hệ lồng ngực; phần xoắn chia cho cẳng tay để cổ tay không bị vặn */
const _hX=v3(),_hY=v3(),_hZ=v3(),_hM=new M4(),_hq=new Q4(),_hq2=new Q4(),_hB={},_hE={L:new Q4().setFromEuler(new THREE.Euler(-.12,0,-.1)),R:new Q4().setFromEuler(new THREE.Euler(-.12,0,.1))},_hT=new Q4(),_UY=v3(0,1,0);
for(const S of['L','R']){const q=S==='L'?1:-1,f=v3(-.25*q,-1,0).normalize(),n=v3(-q,.25,0).normalize();_hB[S]=new Q4().setFromRotationMatrix(new M4().makeBasis(f,n,v3().crossVectors(f,n))).invert()}
/* tay ôm súng: vị trí bàn tay so với súng đo sẵn bằng lưới tay thật (GRIPM). Súng gắn cứng vào tay phải, tay trái ôm ngoài tay phải hoặc đỡ ốp */
const GRQ={},GUNS3={pistol:1,shotgun:1,smg:1},FORE={shotgun:v3(0,.012,.235),smg:v3(0,.012,.185)};for(const k of['R','L','F']){const m=GRIPM[k];GRQ[k]={q:new Q4().setFromRotationMatrix(new M4().set(m[0],m[1],m[2],0,m[3],m[4],m[5],0,m[6],m[7],m[8],0,0,0,0,1)),t:v3(m[9],m[10],m[11])}}
const _gQ=new Q4(),_gC=new Q4(),_gR=new Q4(),_gL=new Q4(),_gH=new Q4(),_gp=v3(),_gl=v3(),_gE=new THREE.Euler(),_ZZ=v3(0,0,1);
function handDir(h,S,d,k,gq,gw=0){const H=h.hd||(h.hd={L:_hE.L.clone(),R:_hE.R.clone()}),c=H[S];let to=_hE[S];if(d){_hX.set(d[0],d[1],d[2]).normalize();_hY.set(d[3],d[4],d[5]);_hY.addScaledVector(_hX,-_hY.dot(_hX)).normalize();_hZ.crossVectors(_hX,_hY);_hq.setFromRotationMatrix(_hM.makeBasis(_hX,_hY,_hZ)).multiply(_hB[S]);_hq2.copy(h.B['ua'+S].quaternion).multiply(h.B['fa'+S].quaternion).invert();to=_hq2.multiply(_hq)}
 c.slerp(to,k);if(gw>.001){_hq2.copy(h.B['ua'+S].quaternion).multiply(h.B['fa'+S].quaternion).invert().multiply(gq);c.slerp(_hq2,gw)}let a=2*Math.atan2(c.y,c.w);if(a>Math.PI)a-=6.2832;if(a<-Math.PI)a+=6.2832;const tw=a*.6;if(Math.abs(tw)>.02){_hT.setFromAxisAngle(_UY,tw);h.B['fa'+S].quaternion.multiply(_hT);h.B['ha'+S].quaternion.copy(_hT.invert()).multiply(c)}else h.B['ha'+S].quaternion.copy(c)}
/* vào bước và dừng bước dần dần; lúc bắt đầu thì hai chân xuất phát từ chỗ đang đứng */
function daBuoc(h,m,dt){const a=h.mq9;if(a===undefined||h.first){return h.mq9=m}if(a<.03&&m>.03&&!h.dog){h.cb9=!h.cb9;h.ph=h.cb9?.31:.81}return h.mq9=a+(m-a)*(1-Math.exp(-dt*(m>a?15:11)))}
/* hướng bước: đổi hướng thì chân thu về rồi mới sang, đi ngang không bị lật tới lật lui */
const _HB={d:0,r:1,f:0,m:1,s:0};
function huongBuoc(h,D,m,dt){const o=_HB,sn=Math.sin(D),cn=Math.cos(D);o.f=0;let v=h.dv9;if(!v||h.first||m<.04){v=h.dv9=[sn,cn];h.rv9=Math.abs(ang(0,D))>1.7?-1:1;h.dr9=undefined}else{const k=1-Math.exp(-dt*12);v[0]+=(sn-v[0])*k;v[1]+=(cn-v[1])*k}let d=Math.atan2(v[0],v[1]),r=h.rv9;if(r>0?Math.abs(d)>2.0:Math.abs(d)<1.2){r=h.rv9=-r;o.f=1}if(r<0)d=d>0?d-Math.PI:d+Math.PI;o.d=d;o.r=r;o.m=Math.min(1,Math.hypot(v[0],v[1])*1.15);h.dr9=h.dr9===undefined?d:lp(h.dr9,d,1-Math.exp(-dt*11));o.s=h.dr9;return o}
const _ng=[0,0];
function nghiengDa(h,v,dir,dt){const g=h.ng9||(h.ng9={f:0,r:0,a:0,b:0,y:h.root.rotation.y}),f=v*Math.cos(dir),r=v*Math.sin(dir);if(h.first||dt<=0){g.f=f;g.r=r;g.y=h.root.rotation.y;g.a=g.b=0;_ng[0]=_ng[1]=0;return _ng}const yr=cl(ang(g.y,h.root.rotation.y)/dt,-9,9),af=cl((f-g.f)/dt,-26,26),ar=cl((r-g.r)/dt+yr*f,-26,26),k=1-Math.exp(-dt*9);g.f=f;g.r=r;g.y=h.root.rotation.y;g.a+=(af-g.a)*k;g.b+=(ar-g.b)*k;_ng[0]=cl(g.a*.017,-.20,.26);_ng[1]=cl(g.b*-.015,-.24,.24);return _ng}
function poseHuman(h,dt){const S=h.S,D=h.D,s=D.s,B=h.B,c=h.cur,K=D.m;h.t+=dt;h.dt9=dt;const t=h.t,v=S.v,run=sm(2.6,4.4,v),mv0=sm(.05,.5,v),mov=daBuoc(h,mv0,dt),as=(D.ua+D.fa)/.5;
 const lg=S.gun==='shotgun'||S.gun==='smg'||S.gun==='no',P={hx:0,hy:0,hz:0,hrx:0,hry:0,hrz:0,sx:0,sy:0,sz:0,cx:0,cy:0,cz:0,dx:0,dy:0,dz:0,lpx:.55,lpy:-.6,lpz:-.9,rpx:-.55,rpy:-.6,rpz:-.9,l:[0,0,0],r:[0,0,0],fl:[0,0,0,0,0],fr:[0,0,0,0,0]};
 const add=(o,w)=>{if(!o||w<=0)return;for(const k in P){let a=o[k];if(a===undefined){if(k[0]==='l'&&k.length===3||k[0]==='r'&&k.length===3)continue;a=typeof P[k]==='number'?0:null}if(a===null)continue;if(a==='knee')a=D.knee+.055*s-D.hip;if(Array.isArray(P[k])){for(let i=0;i<P[k].length;i++)P[k][i]=lp(P[k][i],a[i]??0,w)}else P[k]=lp(P[k],a,w)}};
 add(S.pose?POSE[S.pose]:S.alert?POSE.tuthe:K?POSE.dungnam:POSE.dung,1);
 if(!S.pose){add({hrz:0,hx:0,l:P.l,r:P.r,fl:[.085,0,0,0,.04],fr:[-.085,0,0,0,-.04],sx:.03+.1*run,cx:.05+.08*run,dx:-.05-.1*run},mov)}
 if(S.crouch>0){const kk={...POSE.rinh};if(mov>.1){kk.fl=[.1,0,0,0,.05];kk.fr=[-.1,0,0,0,-.05]}add(kk,S.crouch)}
 if(S.armed&&lg&&!S.pose)add({...P,...HOLD.long},.999);
 if(S.aim>0){const A=lg?AIMP.long:AIMP.pistol,o={...P,...A};if(mov>.1){o.fl=P.fl;o.fr=P.fr;o.hry=lg?-.2:0;o.cy=lg?-.34:-.04}if(S.crouch>0){o.hrx=P.hrx;o.sx=P.sx*.8;o.cx=-.06;o.dx=-.3;o.hy=P.hy}add(o,S.aim)}
 // bước chân
 const HB=huongBuoc(h,S.dir,mov,dt);let dir=HB.d,rev=HB.r;const Lc=lp(.72,1.05+v*.24,sm(.5,3,v))*s*(S.crouch>.5?.72:1);const st=lp(.62,.38,run);if(HB.f)h.ph=(st-h.ph+2)%1;h.ph=(h.ph+rev*v/Lc*dt+10)%1;const A=Math.min(.46*s,st*Lc/2)*mov*HB.m,fx=Math.sin(dir),fz=Math.cos(dir);
 const foot=(ph)=>{ph=(ph+1)%1;let z,y=0,p=0;if(ph<st){const q=ph/st;z=1-2*q;p=q<.16?-.32*(1-q/.16):q>.62?sm(.62,1,q)*.85:0}else{const q=(ph-st)/(1-st);z=-1+2*(q*q*(3-2*q));y=Math.sin(q*3.1416)**1.2*lp(.075,.2,run)*(q<.5?1.15:1);p=q<.6?lp(.85,.1+run*.5,q/.6):lp(.1+run*.5,-.32,(q-.6)/.4)}return[z*A,y*mov*s,p*mov*(rev>0?1:.4)]};
 const fL=foot(h.ph),fR=foot(h.ph+.5),w2=h.ph*6.2832;
 if(mov>0){P.hy+=mov*(-.018-.03*run+Math.cos(w2*2+(run>.5?2.4:.6))*lp(.016,.034,run))*s;P.hrz+=mov*Math.cos(w2-.6)*.045*(K?.6:1.15);P.hry+=mov*Math.sin(w2+1.57)*-.12+HB.s*.55*mov;P.cy+=mov*Math.sin(w2+1.57)*.15*(S.aim?.2:1)-HB.s*.55*mov;P.hx+=mov*Math.cos(w2-.6)*-.016;
  if(!S.aim&&!S.pose&&!(S.armed&&lg)){const a=Math.sin(w2+1.57),am=lp(.17,.23,run)*mov*(1-S.crouch*.6),bx=S.crouch?P.l[1]:lp(-.48,-.3,run);P.l=[lp(P.l[0],.2-run*.03,mov),lp(P.l[1],bx-a*.05*run,mov),lp(P.l[2],.05+run*.1-a*am,mov)];P.r=[lp(P.r[0],-.2+run*.03,mov),lp(P.r[1],bx+a*.05*run,mov),lp(P.r[2],.05+run*.1+a*am,mov)]}}
 else{const yr=Math.abs(ang(h.lyaw??h.root.rotation.y,h.root.rotation.y))/Math.max(dt,.004);h.tw=lp(h.tw||0,h.first||S.crouch>.5||S.over?0:cl((yr-.5)/1.6,0,1),1-Math.exp(-dt*9));if(h.tw>.02){/* xoay tại chỗ thì nhấc chân bước theo, không trượt */h.tp=((h.tp||0)+dt*(1.5+Math.min(yr,5)*.25))%1;const lf=q=>{q=(q+1)%1;const y=q<.5?Math.sin(q*6.2832):0;return[0,y*.055*h.tw*s,y*.35*h.tw]};[fL[1],fL[2]]=lf(h.tp).slice(1);[fR[1],fR[2]]=lf(h.tp+.5).slice(1);P.hy-=.012*h.tw*s;P.hx+=Math.sin(h.tp*6.2832)*-.010*h.tw}const b=Math.sin(t*1.5);P.cx+=b*.012;P.l[1]+=b*.004;P.r[1]+=b*.004;P.hx+=Math.sin(t*.43)*.006;P.dy+=Math.sin(t*.37)*.05*(S.pose?.3:1)}
 /* thân nghiêng theo đà: vọt đi thì chúi, phanh thì ngửa, quẹo thì đổ người vào trong */
 if(!S.over&&!h.dog){const g9=nghiengDa(h,v,S.dir,dt),k9=1-.55*(S.aim||0);P.sx+=g9[0]*.55*k9;P.hrx+=g9[0]*.45*k9;P.dx-=g9[0]*.6*k9;P.hrz+=g9[1]*.6*k9;P.cz+=g9[1]*.5*k9;P.dz-=g9[1]*.7*k9;P.hx-=g9[1]*.10*k9}
 // hành động ngắn
 const q=S.at;let rate=S.pose?6:13;
 switch(S.act){
  case'take':{const a=sm(0,.28,q),b=sm(.34,.7,q),e=sm(.85,1,q);P.l=[lp(P.l[0],-.1,a),lp(lp(P.l[1],.02,a),-.36,b),lp(lp(P.l[2],.34,a),.24,b)];P.r=[lp(P.r[0],.03,a),lp(lp(P.r[1],.05,a),-.3,b),lp(lp(P.r[2],.36,a),.26,b)];P.sx+=.1*a+.2*b;P.hy-=.16*b*(1-e);P.cy+=.3*a-.5*b;P.fl=[.12,0,.24*a,0,.1];P.fr=[-.12,0,-.18*a,.4*a,-.4];rate=22;break}
  case'choke':{const a=sm(.12,.35,q);P.l=[lp(.2,.05,a),lp(-.4,.05,a),lp(.1,.17,a)];P.r=[lp(-.2,-.05,a),lp(-.4,.04,a),lp(.1,.17,a)];P.dx=-.55*a;P.sx=-.22*a;P.cx=-.15*a;P.hy-=.1*a;rate=20;break}
  case'melee':if((S.mk||0)%3===2){const a=sm(0,.28,q),b=sm(.28,.48,q),e=sm(.6,1,q);P.fr=[-.06,lp(.42*a,.92,b)*(1-e),lp(.32*a,.78,b)*(1-e)-.12*e,-.2,-.2];P.hrx-=.22*b*(1-e);P.sx-=.18*b*(1-e);P.l=[.24,-.25,.22];P.r=[-.24,-.25,.18];rate=34;break}else if((S.mk||0)%3===1){const a=sm(0,.25,q),b=sm(.25,.5,q);P.l=[lp(lp(P.l[0],.38,a),-.10,b),lp(lp(P.l[1],-.02,a),-.02,b),lp(lp(P.l[2],.04,a),.40,b)];P.r=[-.10,-.12,.20];P.cy+=.5*a-1.05*b;P.hry+=.2*a-.35*b;P.sx+=.12*b;P.fl=[.1,0,.2*b,0,.1];rate=32;break}{const a=sm(0,.25,q),b=sm(.25,.55,q);P.r=[lp(lp(P.r[0],-.36,a),.22,b),lp(lp(P.r[1],.1,a),-.1,b),lp(lp(P.r[2],.02,a),.42,b)];P.cy+=-.55*a+1.15*b;P.hry+=-.2*a+.4*b;P.sx+=.18*b;P.fl=[.1,0,.24*b+.04,0,.1];P.fr=[-.12,0,-.2*b,.4*b,-.4];rate=30;break}
  case'uong':{const b=Math.sin(Math.min(1,q*1.15)*3.1416*2)**2;P.l=[lp(.16,.03,b),lp(-.24,.13,b),lp(.30,.20,b)];P.hrx=-.10*b;break}
  case'lam':{const z=Math.sin(t*4.2),w=sm(0,.1,q)*(1-sm(.92,1,q));P.r=[lp(P.r[0],-.11+.05*z,w),lp(P.r[1],-.12+.04*Math.cos(t*3.3),w),lp(P.r[2],.38,w)];P.l=[lp(P.l[0],.11+.05*z,w),lp(P.l[1],-.14-.04*Math.cos(t*3.9),w),lp(P.l[2],.36,w)];P.dx+=.22*w;P.sx+=.10*w;break}
  case'ngap':{const w=Math.sin(q*3.1416);P.l=[lp(.18,.02,w),lp(-.30,.12,w),lp(.20,.17,w)];P.dx-=.35*w;P.cx-=.08*w;break}
  case'omb':{const w=sm(0,.15,q);P.l=[lp(.2,.0,w),lp(-.35,-.26,w),lp(.15,.17,w)];P.r=[lp(-.2,-.02,w),lp(-.35,-.24,w),lp(.15,.19,w)];P.sx+=.48*w+.05*Math.sin(q*40)*w;P.dx+=.3*w;P.hy-=.10*w;break}
  case'reload':{const k=Math.sin(q*3.1416),z=q<.5?sm(.05,.4,q):1-sm(.55,.85,q);P.r=lg?[-.09,-.2,.2]:[-.05,-.16,.33];P.l=[lp(.0,.14,z),lp(-.14,-.46,z),lp(.32,.1,z)];P.dx+=.25*k;break}
  case'ch1':{const a=sm(0,.22,q),b=sm(.20,.44,q),e=sm(.70,1,q);P.r=[lp(lp(P.r[0],-.46,a),.32,b),lp(lp(P.r[1],.20,a),.06,b),lp(lp(P.r[2],-.06,a),.32,b)];P.l=[lp(.20,.30,b),-.18,lp(.24,-.08,b)];P.cy+=(-.62*a+1.30*b)*(1-e);P.hry+=(-.20*a+.44*b)*(1-e);P.sx+=.16*b*(1-e);P.hy-=.06*b*(1-e);P.rpx=-1;P.rpy=.1;P.rpz=-.5;P.fl=[.12,0,.30*b*(1-e)+.04,0,.12];P.fr=[-.13,.01,-.24*b*(1-e),.45*b,-.4];rate=44;break}
  case'ch2':{const a=sm(0,.20,q),b=sm(.18,.42,q),e=sm(.70,1,q);P.r=[lp(lp(P.r[0],.28,a),-.46,b),lp(lp(P.r[1],.16,a),.02,b),lp(lp(P.r[2],.24,a),.20,b)];P.l=[lp(.20,.24,b),-.14,lp(.30,.06,b)];P.cy+=(.52*a-1.10*b)*(1-e);P.hry+=(.16*a-.36*b)*(1-e);P.sx+=.12*b*(1-e);P.hy-=.05*b*(1-e);P.rpx=-1;P.rpy=.1;P.rpz=-.3;P.fl=[.13,.01,-.10*b*(1-e),.2*b,.2];P.fr=[-.12,0,.24*b*(1-e),0,-.15];rate=44;break}
  case'ch3':{const a=sm(0,.30,q),b=sm(.28,.46,q),e=sm(.76,1,q);P.r=[lp(lp(P.r[0],-.09,a),.0,b),lp(lp(P.r[1],.60,a),-.16,b),lp(lp(P.r[2],-.08,a),.50,b)];P.l=[lp(lp(P.l[0],.05,a),.06,b),lp(lp(P.l[1],.55,a),-.17,b),lp(lp(P.l[2],-.05,a),.44,b)];P.cx+=(-.18*a+.34*b)*(1-e);P.sx+=(-.10*a+.48*b)*(1-e);P.hy+=(.03*a-.20*b)*(1-e);P.rpx=-1;P.rpy=.5;P.rpz=-.2;P.lpx=1;P.lpy=.5;P.lpz=-.2;P.fl=[.13,0,.32*b*(1-e),0,.15];P.fr=[-.14,.02,-.26*b*(1-e),.6*b,-.4];rate=46;break}
  case'throw':{const a=sm(0,.4,q),b=sm(.42,.7,q);P.r=[lp(lp(P.r[0],-.3,a),-.05,b),lp(lp(P.r[1],.2,a),.02,b),lp(lp(P.r[2],-.16,a),.5,b)];P.cy+=-.5*a+.9*b;rate=24;break}
  case'hit':{const k=Math.sin(q*3.1416);P.sx-=.3*k;P.dx-=.2*k;P.hy-=.05*k;P.cy+=.3*k;rate=26;break}
  case'stun':{const k=Math.sin(t*5);P.sx=.35;P.dx=.4;P.dz=k*.2;P.l=[.1,-.1,.24];P.r=[-.2,-.5,.1];P.hx=k*.03;break}}
 if(S.talk>0||S.gest){const a=Math.sin(t*1.9)*.5+.5,b=Math.sin(t*1.33+2)*.5+.5;P.dx+=Math.sin(t*3.1)*.045+(S.talk||0)*-.05;P.dz+=Math.sin(t*1.7)*.05;P.dy+=Math.sin(t*1.1)*.07;if(S.gest&&!S.aim){const k=S.gest*(.35+.65*a);P.l=[lp(P.l[0],.16,k),lp(P.l[1],-.2+b*.07,k),lp(P.l[2],.3,k)];if(!(S.armed&&lg)&&S.gest>1){const j=.7*b;P.r=[lp(P.r[0],-.17,j),lp(P.r[1],-.22,j),lp(P.r[2],.28,j)]}}}
 P.dy+=S.lookY;P.dx+=S.lookX;P.hs=S.pose&&POSE[S.pose].hs||null;P.hl=S.pose&&POSE[S.pose].hl||null;P.hr=S.pose&&POSE[S.pose].hr||null;if(S.over)Object.assign(P,typeof S.over==='function'?S.over(P,t):S.over);
 if(mov>0&&!S.aim){const f=q=>.055*mov*run*sm(.12,-.06,q[2]);P.l=[P.l[0]+f(P.l),P.l[1],P.l[2]];P.r=[P.r[0]-f(P.r),P.r[1],P.r[2]]}
 if(h.ao){const f=q=>h.ao*sm(-.20,-.40,q[1])*(1-sm(.16,.3,Math.abs(q[2])));P.l=[P.l[0]+f(P.l),P.l[1],P.l[2]];P.r=[P.r[0]-f(P.r),P.r[1],P.r[2]]}
 h.hs=P.hs||null;P.lx=P.l[0]*as;P.ly=P.l[1]*as;P.lz=P.l[2]*as;P.rx=P.r[0]*as;P.ry=P.r[1]*as;P.rz=P.r[2]*as;[P.flx,P.fly,P.flz,P.flp,P.flw]=P.fl;[P.frx,P.fry,P.frz,P.frp,P.frw]=P.fr;P.gw=S.gwo??S.aim;P.rrx=0;P.rry=0;
 const k=h.first?1:1-Math.exp(-dt*(S.rate||rate)),k2=h.first?1:1-Math.exp(-dt*(S.frate||22));
 /* đổi dáng đứng: đi theo thời gian cố định, bàn tay vòng ra ngoài và ra trước nên không đi xuyên người */
 const pk=(S.pose||'')+(S.aim>.5?'a':'')+(S.armed&&lg?'l':'');if(h.pk!==pk){if(h.pk!==undefined&&!h.first&&mov<.05&&!S.act&&(S.pose||h.pp)&&!S.over){h.c0={...c};h.cu=0;h.cd=S.pose&&h.pp?.62:.5}h.pk=pk;h.pp=S.pose}
 const tr=h.c0&&(h.cu+=dt/h.cd)<1&&mov<.05&&!S.act&&!S.over;if(tr){const u=h.cu,e=u*u*u*(u*(u*6-15)+10),w=Math.sin(u*3.1416);for(const n of KEYS)if(P[n]!==undefined)c[n]=lp(h.c0[n]??P[n],P[n],e);const far=q=>Math.min(1,Math.hypot(P[q+'x']-(h.c0[q+'x']??0),P[q+'y']-(h.c0[q+'y']??0),P[q+'z']-(h.c0[q+'z']??0))/.22);const wl=w*far('l'),wr=w*far('r');c.lx+=.11*wl;c.lz+=.09*wl;c.rx-=.11*wr;c.rz+=.09*wr;c.lpx+=.5*wl;c.rpx-=.5*wr}else h.c0=null;
 if(!tr)for(const n of KEYS){if(P[n]===undefined)continue;c[n]+=(P[n]-c[n])*(n[0]==='f'?k2:mov>.5&&(n==='lz'||n==='rz')?Math.max(k,.5):k)}h.first=0;
 // đặt xương thân
 const E=(b,x,y,z)=>b.quaternion.setFromEuler(_eu.set(x,y,z,'YXZ'));B.hips.position.set(c.hx,D.hip+.02*s+c.hy,c.hz);E(B.hips,c.hrx,c.hry,c.hrz);E(B.spine,c.sx-c.hrx*.2,c.sy,c.sz-c.hrz*.8);E(B.chest,c.cx,c.cy,c.cz);E(B.neck,c.dx*.4,c.dy*.4,c.dz*.4);E(B.head,c.dx*.6,c.dy*.6,c.dz*.6);
 // tay
 const sy=B.uaL.position.y,pol=v3(),tg=v3();const pn=S.pin;if(pn){h.root.updateMatrixWorld(true);_pm.copy(B.chest.matrixWorld).invert()}
 const gun=S.armed&&GUNS3[S.gun]&&h.gp.children.length&&!S.fall,tR=v3(c.rx,sy+c.ry,c.rz);let gR=0,gL=0;tg.set(c.lx,sy+c.ly,c.lz);
 {const w=gun?(lg?(S.act&&S.act!=='hit'||S.over||pn&&pn.l?0:1):S.act||S.over||pn&&pn.l?0:S.aim):0,k9=h.sw===undefined||S.rate>50?1:1-Math.exp(-dt*(w>(h.sw||0)?16:26));h.sw=(h.sw||0)+(w-(h.sw||0))*k9;if(!gun)h.sw=0;gL=h.sw;gR=gun?lg?1:sm(.15,.9,c.gw):0}
 if(pn&&pn.r)tR.lerp(_pv.copy(pn.r[0]).applyMatrix4(_pm),pn.r[1]);
 if(gR>.001||gL>.001){const gs=D.gs||1,F=lg?FORE[S.gun]:null,G=lg?GRQ.F:GRQ.L;_gC.copy(B.hips.quaternion).multiply(B.spine.quaternion).multiply(B.chest.quaternion).invert();_gQ.setFromEuler(_gE.set(-(S.rc||0)*.35+(S.gpit||0),0,0));_gQ.premultiply(_gC);
  if(lg&&c.gw<.99){_gl.copy(tg).sub(tR).normalize();_gH.setFromUnitVectors(_ZZ,_gl);_gH.slerp(_gQ,sm(.1,.95,c.gw));_gQ.copy(_gH)}
  _gR.copy(_gQ).multiply(GRQ.R.q);_gL.copy(_gQ).multiply(G.q);
  // tay trái đi theo súng
  _gp.copy(GRQ.R.t).multiplyScalar(-gs).applyQuaternion(_gQ).add(tR);_gl.copy(G.t);if(F)_gl.add(F);_gl.multiplyScalar(gs).applyQuaternion(_gQ).add(_gp);if(gL>.001)tg.lerp(_gl,gL)}
 if(pn&&pn.l)tg.lerp(_pv.copy(pn.l[0]).applyMatrix4(_pm),pn.l[1]);tayTran(h,S,tg,tR,dt);const sat=S.over&&(Math.abs(h.root.rotation.x)>.5||c.hy<-.42*D.hip);if(sat)B.chest.updateWorldMatrix(true,false);pol.set(c.lpx,c.lpy,c.lpz);tayDat(h,'L',tg,pol,D,sat);pol.set(c.rpx,c.rpy,c.rpz);tayDat(h,'R',tR,pol,D,sat);
 handDir(h,'L',P.hl,k,_gL,gL);handDir(h,'R',P.hr,k,_gR,gR);
 // chân
 _q3.copy(B.hips.quaternion).invert();for(const S1 of['L','R']){const f=S1==='L'?fL:fR,ox=c[S1==='L'?'flx':'frx'],oy=c[S1==='L'?'fly':'fry'],oz=c[S1==='L'?'flz':'frz'],pt=c[S1==='L'?'flp':'frp']+f[2],yw=c[S1==='L'?'flw':'frw']+HB.s*.7*mov;
  tg.set(ox*s+fx*f[0],D.ank+oy*s+(S1==='L'?S.gl||0:S.gr||0)+f[1]+Math.max(0,Math.sin(Math.abs(pt)))*.06*s,oz*s+fz*f[0]).sub(B.hips.position);const kx9=tg.x-(S1==='L'?.09:-.09)*s,ky9=tg.y,kz9=tg.z;tg.applyQuaternion(_q3);if(S.over||S.act==='melee'&&(S.mk||0)%3===2){/* đá cao, xoay người: gối gập theo hướng đùi, không lật ngược */const l=Math.hypot(kx9,ky9,kz9)||1;pol.set((S1==='L'?.16:-.16)+yw*.3,kz9/l,Math.max(.12,-ky9/l))}else pol.set((S1==='L'?.16:-.16)+fx*.3+yw*.3,0,1);pol.applyQuaternion(_q3);ik(h,S1,0,tg,pol,D.l1,D.l2);if(sat){/* đầu gối không chìm xuống sàn */B.hips.updateWorldMatrix(true,false);const th9=B['th'+S1];_s9a.set(0,-D.l1,0).applyQuaternion(th9.quaternion).add(th9.position).applyMatrix4(B.hips.matrixWorld);const kg=h.kg9||(h.kg9={L:0,R:0});kg[S1]+=(sm(.005,-.07,_s9a.y)*2.4-kg[S1])*(1-Math.exp(-dt*14));if(kg[S1]>.02){B.hips.getWorldQuaternion(_s9q);_s9b.set(0,1,0).applyQuaternion(_s9q.invert());pol.normalize().addScaledVector(_s9b,kg[S1]);ik(h,S1,0,tg,pol,D.l1,D.l2)}}else if(h.kg9)h.kg9.L=h.kg9.R=0;
  const th=B['th'+S1],sh=B['sh'+S1];_q.copy(B.hips.quaternion).multiply(th.quaternion).multiply(sh.quaternion).invert();_q2.setFromEuler(_eu.set(pt,yw,0,'YXZ'));B['ft'+S1].quaternion.copy(_q.multiply(_q2))}
 // vạt áo, đuôi tóc
 {const dy=ang(h.lyaw||0,h.root.rotation.y)/Math.max(dt,.001);h.lyaw=h.root.rotation.y;const kk=1-Math.exp(-dt*7);h.tx=lp(h.tx||0,-v*.13-c.dx*.8,kk);h.tz=lp(h.tz||0,cl(dy*.05,-.7,.7)+mov*Math.sin(w2)*.12,kk);B.pt1.rotation.set(-h.tx*.6+Math.sin(t*2)*.02,0,h.tz);B.pt2.rotation.set(-h.tx*.3+Math.sin(t*2-.8)*.03,0,h.tz*.6);B.pt3.rotation.set(-h.tx*.2+Math.sin(t*2-1.6)*.04,0,h.tz*.5)}
 // ngã
 const f=S.fall;h.body.rotation.x=f?-S.fdir*1.5708*(f*f*(3-2*f)):0;h.body.position.y=f?Math.sin(f*3.1416)*.02+.1*f*s:0;h.body.position.z=f?S.fdir*.25*f:0;if(f>.02){const k=f;for(const S1 of['L','R']){const q=S1==='L'?1:-1;tg.set(q*(.32+.1*k),sy-.1-.25*(1-k)+(q>0?.18:-.22)*k,-S.fdir*.02);pol.set(q,-.4,-.4);ik(h,S1,1,tg,pol,D.ua,D.fa);B['th'+S1].quaternion.setFromEuler(_eu.set(-.12*k*(q>0?1:2.2),0,q*.14*k));B['sh'+S1].quaternion.setFromEuler(_eu.set(.25*k*(q>0?1:2.4),0,0));B['ft'+S1].quaternion.setFromEuler(_eu.set(.55*k,q*.4*k,0))}E(B.head,-.05*k,.55*k,0)}
 h.root.updateMatrixWorld(true);
 // súng gắn cứng trong tay phải; vật cầm khác (dao, đũa, muôi) vẫn theo lòng bàn tay
 if(S.lq&&S.lq.w>.01&&h.gp.children.length&&!f){/* bàn tay xoay theo hướng lưỡi, nhưng cổ tay không vặn quá tầm */const q=S.lq;_q.copy(q.q).multiply(LQX);B.haR.getWorldQuaternion(_q2);const an=_q2.angleTo(_q);_q2.slerp(_q,Math.min(1,1.05/Math.max(an,.001))*q.w);B.faR.getWorldQuaternion(_q3).invert();B.haR.quaternion.copy(_q3).multiply(_q2);B.haR.updateWorldMatrix(false,true)}
 if(h.gp.children.length){h.gp.visible=!!S.armed&&!f;const gs=D.gs||1;B.haR.getWorldPosition(_a);B.haR.getWorldQuaternion(_q);_m.copy(h.root.matrixWorld).invert();const rq=_q2.copy(h.root.getWorldQuaternion(_q3)).invert();
  if(GUNS3[S.gun]&&h.gk&&GUNS3[h.gkk]){_q.multiply(_q3.copy(GRQ.R.q).invert());_b.copy(GRQ.R.t).multiplyScalar(-gs).applyQuaternion(_q).add(_a);h.gp.position.copy(_b).applyMatrix4(_m);h.gp.quaternion.copy(rq).multiply(_q);h.gp.scale.setScalar(gs)}
  else{_b.set(0,-.055*s,.012).applyQuaternion(_q).add(_a);h.gp.position.copy(_b).applyMatrix4(_m);h.gp.scale.setScalar(1);_q3.copy(rq).multiply(_q);_q3.multiply(_q.setFromEuler(_eu.set(1.25,0,0)));_q.setFromEuler(_eu.set(-(S.rc||0)*.35+(S.gpit||0),0,0));h.gp.quaternion.copy(_q3).slerp(_q,sm(.2,.95,c.gw));if(S.lq&&S.lq.w>.01){_q3.copy(rq).multiply(S.lq.q);h.gp.quaternion.slerp(_q3,S.lq.w)}}}
 for(const q of h.mats){const u=q.userData.u;u.uFl.value=Math.max(0,(u.uFl.value||0)-dt*4)}faceHuman(h,dt);
 clothTick(h,dt)}
const LQX=new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.25,0,0));
const rndf=(a,b)=>a+Math.random()*(b-a);
/* ảnh hoạ tiết riêng cho tà áo */
function skTex(L,O){const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');O.skp(x,512,512,L);const t=new THREE.CanvasTexture(c);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
if(typeof ang==='undefined')globalThis.ang=(a,b)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d};
