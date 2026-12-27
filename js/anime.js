/* ===== ĐẦU ANIME ===== lưới gốc CC0 của VRoid Project, nắn lại cho ra người lớn rồi gắn vào thân, cổ, tóc sẵn có */
const AIM={};let AFX=null;const afr=(o,T)=>new T(AFX,o[0],o[1]);
const AFL=['blinkL','blinkR','browIn','browDn','eyeWide','A','smile','sad'];
const AFM=['blinkL','blinkR','browUp','browIn','browDn','eyeWide','squint','joy','A','I','U','E','O','smile','sneer','sad'];
function loadAnime(){AFX=Uint8Array.from(atob(AFB),c=>c.charCodeAt(0)).buffer;return Promise.all(['af_F.jpg','af_M.jpg','ln_F.png','ln_M.png'].map(n=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{AIM[n.slice(0,4)]=i;ok()};i.onerror=no;i.src='lib/'+n})))}
const anOn=L=>L.real?0:1;
/* thông số khuôn mặt: mắt cao/rộng, mặt dài, hàm, cằm, má. Thanh kéo ở căn cứ cộng thêm vào đây */
function afShape(L){const m=L.male?1:0,o=L.old||L.wrinkle>.5?1:0,A={eh:m?(o?.58:.72):(o?.56:.73),ew:m?.95:(o?.90:.98),ey:0,fl:m?1.13:1.19,jaw:m?1.05:.98,chin:m?1.28:1.05,ck:0,nz:m?.0038:.0036,tilt:m?.04:.10,mw:m?1:.94,sc:m?.985:.965,by:0,up:0,...(L.af||{})};
 const d=(k,z)=>(L[k]??z)-z;A.eh*=1+d('eyeS',1)*1.5;A.ew*=1+d('eyeS',1)*.7;A.tilt+=d('cant',.5)*.22;A.nz+=d('nose',.5)*.006;A.jaw*=1+d('jaw',.5)*.16;A.ck+=d('cheek',.5)*.09;A.mw*=1+d('lipS',.5)*.3;return A}
/* nắn một điểm trong hệ đầu gốc (y = 0 ở khớp đầu, mặt nhìn +z) */
function afWarp(A,p,ty){let[x,y,z]=p;if(ty===1&&z>.055)z-=.0045;const q=x>0?1:-1,ax=Math.abs(x),EX=.0405,EY=.0580,fz=sm(.030,.060,z);
 if(ty<7&&fz>0){const dx=(ax-EX)/.036,dy=(y-EY)/.034,w=(1-sm(.72,1.18,Math.hypot(dx,dy)))*fz;if(w>0){y=EY+(y-EY)*lp(1,A.eh,w)+(ax-EX)*A.tilt*w+A.ey*w;x=q*(EX+(ax-EX)*lp(1,A.ew,w))}
  else if(y>EY+.02&&y<.13)y+=(A.eh-1)*.019*(1-sm(EY+.03,EY+.075,y))*fz+A.by*(1-sm(EY+.06,EY+.09,y))*fz}
 if(ty<7&&fz>0){const w=Math.exp(-((x/.011)**2)-((y-.030)/.020)**2)*fz;z+=A.nz*w;const wm=Math.exp(-((x/.030)**2)-((y-.003)/.014)**2)*fz;x*=lp(1,A.mw,wm)}
 const y0=.034,lo=y<y0?1:0,wf=sm(-.045,.035,z);if(lo)y=y0+(y-y0)*lp(1,A.fl,wf);
 const t=sm(.045,-.020,y);if(ty<7||y>-.03){x*=1+(A.jaw-1)*t*sm(-.03,.03,z);x*=1+(A.chin-1)*sm(.026,-.034,y)*wf;x*=1+A.ck*Math.exp(-(((y-.022)/.032)**2))*sm(-.02,.04,z)}
 return[x,y,z]}
/* đặt đầu lên thân; trả về đỉnh trong hệ người, kèm mốc cho tóc và phụ kiện */
function afFit(L,P,J,s){const b=AFI[L.male?'M':'F'],A=afShape(L),n=b.n,q=afr(b.p,Int16Array),T=afr(b.t,Uint8Array),S0=.25/32767,k=(L.male?1.00:1.0)*s*A.sc*(L.hs||1),H=[J[18],J[19],J[20]],oy=((L.male?-.026:-.034)+A.up)*s,oz=(L.male?-.002:-.002)*s,put=(p,ty)=>{const r=afWarp(A,p,ty);return[H[0]+r[0]*k,H[1]+oy+r[1]*k,H[2]+oz+r[2]*k]},V=new Float32Array(n*3);
 for(let i=0;i<n;i++){const r=put([q[i*3]*S0,q[i*3+1]*S0,q[i*3+2]*S0],T[i]);V[i*3]=r[0];V[i*3+1]=r[1];V[i*3+2]=r[2]}
 const eb=[b.eL,b.eR].map(e=>{const r=put(e,6);return v3(r[0],r[1],r[2])});for(const[j,e]of[[27,b.eL],[29,b.eR]]){const r=put([e[0]>0?.0405:-.0405,.058,.088],6);for(let a=0;a<3;a++)J[j*3+a]=r[a]}
 {const r=put([0,-.033,.080],0);J[25*3]=0;J[25*3+1]=r[1];J[25*3+2]=r[2];J[26*3+1]-=(L.male?.012:.020)*s}
 return{b,V,T,k,A,eb,put,n,ix:afr(b.i,Uint16Array)}}
/* toạ độ trong tờ vẽ chung 1024 */
const AFR=[[0,0,.625,.625],[.625,0,.375,.25],[.625,.25,.375,.1875],[.625,.625,.375,.125],[.625,.75,.375,.125],[.625,.875,.375,.0938],[0,.625,.625,.3125],[.80,.53,0,0]];
const HCOV={ngan:1,lob:1,dai:1,song:1};
function afGeo(L,S,D,HT,Nk,lq){const F=S.AH,b=F.b,n=F.n,V=F.V,T=F.T,s=D.s,no=new Float32Array(n*3),nn=afr(b.nr,Int8Array),uv=afr(b.u,Uint16Array),u=new Float32Array(n*2),c=new Float32Array(n*3),gl=new Float32Array(n),si=new Uint16Array(n*4),sw=new Float32Array(n*4),hB=BI.head,nB=BI.neck,m=L.male,bald=L.hairS==='troc',hc=lin(hrgb(L.hair)),sk=lin(hrgb(L.skin)),kt=hc.map((v,i)=>v*(bald?1:.8)/Math.max(.02,sk[i])),y5=D.nk,rec=L.rec||0;
 for(let i=0;i<n;i++){const ty=T[i],R=AFR[ty];let x=V[i*3],y=V[i*3+1],z=V[i*3+2];u[i*2]=R[0]+R[2]*uv[i*2]/65535;u[i*2+1]=R[1]+R[3]*uv[i*2+1]/65535;let C=[1,1,1];
  if(HCOV[L.hairS||'ngan']&&ty===0){/* tóc phủ tai: ép vành tai sát đầu để không lòi qua tóc */const[a,e]=HT.ang(v3(x,y,z)),lm=HT.rad(a,e)*Math.cos(e)*Math.abs(Math.sin(a))+.0010*s;if(Math.abs(x)>lm&&Math.abs(Math.sin(a))>.5&&z<.05*s){x=Math.sign(x)*lm;V[i*3]=x}}
  if(ty===7){{const d=.016*s*sm(y5+.040*s,y5+.008*s,y);y-=d;V[i*3+1]=y}const yo=(m?-.018:-.017)*s,w=sm(y5+.072*s+yo,y5+.034*s+yo,y);if(w>0){const zc=Nk.z(y),th=Math.atan2(x,z-zc),r=Math.hypot(x,z-zc),r2=lp(r,Math.min(Nk.r(th,y),r+lp(.09,m?.017:.022,sm(.1,.6,Math.cos(th)))*s)+(m?.0009:.0017)*s-.0046*s*(m?sm(y5+.030*s+yo,y5+.016*s+yo,y):sm(y5-.014*s,y5-.030*s,y)),w);x=Math.sin(th)*r2;z=zc+Math.cos(th)*r2;V[i*3]=x;V[i*3+2]=z}}
  if(ty===0||ty===7){const p=v3(x,y,z),[a,e]=HT.ang(p);if(e>.25||Math.abs(x)<=HT.rad(a,e)*Math.cos(e)*Math.abs(Math.sin(a))+.007*s){const d=(e-HLN(a,m,rec))/.15,k=sm(-.04,.60,d)*(bald?0:1);if(k>.004)C=C.map((v,q)=>v*lp(1,kt[q],k))}}
  if(ty===7){/* cổ của đầu và cổ của thân cùng một màu da ở chỗ giáp */const k=sm(y5+(m?.055:.060)*s,y5+(m?.014:.018)*s,y);C=C.map((v,q)=>v*lp(1,[1.335,1.36,1.345][q],k))}
  if(HCOV[L.hairS||'ngan']&&(ty===7||ty===0)){/* gáy nằm trong bóng tóc */const k=sm(y5+.022*s,y5+.070*s,y)*sm(.020*s,-.030*s,z-Nk.z(y))*.9;if(k>.01)C=C.map((v,q)=>v*lp(1,kt[q]*.7,k))}
  no[i*3]=nn[i*3]/127;no[i*3+1]=nn[i*3+1]/127;no[i*3+2]=nn[i*3+2]/127;c.set(C,i*3);gl[i]=ty===0||ty===7?5.02:ty===1||ty===2?5.6:6.02;
  if(ty===6){si[i*4]=BI[x>0?'eyL':'eyR'];sw[i*4]=1}else{const w=ty===7?sm(y5+.075*s,y5+.012*s,y):0,wc=ty===7?sm(y5+.020*s,y5-.012*s,y)*.7:0;si[i*4]=hB;sw[i*4]=1-w;si[i*4+1]=nB;sw[i*4+1]=w*(1-wc);si[i*4+2]=BI.chest;sw[i*4+2]=w*wc}}
 const g=mkAttr(new THREE.BufferGeometry(),{position:[V,3],normal:[no,3],uv:[u,2],color:[c,3],gloss:[gl,1],hdir:[Float32Array.from({length:n*3},(_,i)=>i%3===2?1:0),3],skinIndex:[si,4],skinWeight:[sw,4]});g.setIndex(new THREE.BufferAttribute(new Uint16Array(F.ix),1));
 /* lính cũng chớp mắt, nhắm mắt, có nét mặt: chỉ giữ vài dáng chính cho nhẹ */{const FM=lq?AFL:AFM;g.userData.afm=FM;const P0=afr(b.p,Int16Array),S0=.25/32767,MP=[];for(const nm of FM){const[ms,a,d]=b.m[nm],I=afr(a,Uint16Array),X=afr(d,Int16Array),o=new Float32Array(n*3);for(let j=0;j<I.length;j++){const i=I[j],p=[P0[i*3]*S0,P0[i*3+1]*S0,P0[i*3+2]*S0],r0=F.put(p,T[i]),r1=F.put([p[0]+X[j*3]*ms,p[1]+X[j*3+1]*ms,p[2]+X[j*3+2]*ms],T[i]);for(let z=0;z<3;z++)o[i*3+z]=r1[z]-r0[z]}MP.push(new THREE.BufferAttribute(o,3))}g.morphAttributes.position=MP;g.morphTargetsRelative=true}
 return g}
/* tờ vẽ mặt: da, má, môi, nếp nhăn, râu, mống mắt, viền mắt, mi, mày */
function afTex(L,S){const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true}),k=S/1024,m=L.male,sx=m?'M':'F',old=L.old||0,wr=L.wrinkle||0;x.scale(k,k);x.drawImage(AIM['af_'+sx],0,0,1024,640);
 // nhuộm da: ảnh gốc là hệ số nhân, 224 = giữ nguyên màu
 {const f=[L.skin].map(h=>hrgb(h).map(v=>Math.min(1,v)))[0];x.globalCompositeOperation='multiply';const cs='rgb('+f.map(v=>Math.round(Math.min(255,v*255*1.0))).join()+')';x.fillStyle=cs;x.fillRect(0,0,640,640);x.fillRect(640,448,384,192);x.globalCompositeOperation='source-over'}
 const sp=(u,v,ru,rv,col,a,rot=0)=>{x.save();x.translate(u*640,v*640);x.rotate(rot);x.scale(ru*640,rv*640);const q=x.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,col);q.addColorStop(.5,col.slice(0,7)+'90');q.addColorStop(1,col.slice(0,7)+'00');x.globalAlpha=a;x.fillStyle=q;x.fillRect(-1,-1,2,2);x.restore()},dk=mixc(L.skin,'#8a3a30',.55),ln=(P,w,a,col)=>{x.globalAlpha=a;x.strokeStyle=col||dk;x.lineWidth=w;x.lineCap='round';x.beginPath();P.forEach(([u,v],i)=>i?x.quadraticCurveTo(P[i-1][2]!==undefined?P[i-1][2]*640:(P[i-1][0]+u)/2*640,P[i-1][3]!==undefined?P[i-1][3]*640:(P[i-1][1]+v)/2*640,u*640,v*640):x.moveTo(u*640,v*640));x.stroke();x.globalAlpha=1};
 for(const q of[-1,1]){const U=u=>.5+q*u;
  if(!m||L.blush)sp(U(.215),.655,.085,.040,'#ff6a5a',(L.blush??.5)*.42);
  if(L.shadow)sp(U(.165),.520,.090,.030,L.shadow,.62);if(L.liner){sp(U(.225),.548,.045,.018,'#2a1418',.55*Math.min(1,L.liner))}
  if(old||wr){const w=Math.max(old*.8,wr);ln([[U(.090),.690],[U(.135),.790,]],3.2,.50*w);ln([[U(.105),.600],[U(.200),.602]],2.2,.42*w);ln([[U(.120),.616],[U(.190),.620]],1.8,.30*w);for(let i=0;i<3;i++)ln([[U(.262),.555+i*.012],[U(.292),.545+i*.022]],1.8,.40*w);ln([[U(.020),.505],[U(.026),.475]],2.2,.40*w);ln([[U(.06),.840],[U(.085),.865]],2,.28*w)}}
 if(old||wr){const w=Math.max(old*.8,wr);for(let i=0;i<3;i++)ln([[.36,.40-i*.035,.5,.385-i*.035],[.64,.40-i*.035]],2.4,.30*w)}
 if(m&&(L.beard||0)>0){const h=mixc(L.hair,L.skin,.35),b=L.beard;for(const q of[-1,1]){sp(.5+q*.16,.86,.15,.10,h,.34*b);sp(.5+q*.05,.715,.055,.022,h,.40*b)}sp(.5,.845,.13,.055,h,.52*b)}
 if(L.must){x.fillStyle=mixc(L.hair,'#120a08',.3);x.globalAlpha=.95;for(const q of[-1,1]){x.beginPath();x.moveTo(.5*640+q*2,.722*640);x.bezierCurveTo((.5+q*.05)*640,.700*640,(.5+q*.10)*640,.722*640,(.5+q*.135)*640,.752*640);x.bezierCurveTo((.5+q*.09)*640,.744*640,(.5+q*.05)*640,.742*640,.5*640+q*2,.737*640);x.fill()}x.globalAlpha=1}
 // môi: nữ có màu, nam chỉ một nét
 {const col=L.lip||(m?mixc(L.skin,'#a04a40',.5):'#c4606a'),a=(m?.16:.62)*(L.lipA??1);sp(.5,.7605,m?.055:.052,.0095,col,a);sp(.5,.7755,.038,.0105,col,a);if(!m){ln([[.462,.7645],[.5,.7665,],[.538,.7645]],2.6,.72,mixc(col,'#3a0c14',.55));sp(.5,.7775,.011,.0028,'#ffffff',.30)}}
 if(L.scar)ln([[.660,.40],[.672,.62]],3.4,.75,'#b0443c');
 x.globalAlpha=1;
 // mắt
 {const ey=L.eye||'#4a2a1c',X0=[.25,.75],rx=.113*640,ry=.26*320*(m?.96:1),cy=640+160;for(const X of X0){const cx=X*640;x.save();x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.clip();const g=x.createLinearGradient(0,cy-ry,0,cy+ry);g.addColorStop(0,mixc(ey,'#050204',.86));g.addColorStop(.38,mixc(ey,'#050204',.50));g.addColorStop(.66,ey);g.addColorStop(1,mixc(ey,'#ffd9a0',.58));x.fillStyle=g;x.fillRect(cx-rx,cy-ry,rx*2,ry*2);
  const g2=x.createRadialGradient(cx,cy+ry*.62,2,cx,cy+ry*.62,rx*.85);g2.addColorStop(0,mixc(ey,'#fff0cc',.70)+'e0');g2.addColorStop(1,mixc(ey,'#fff0cc',.60)+'00');x.fillStyle=g2;x.fillRect(cx-rx,cy-ry,rx*2,ry*2);
  for(let i=0;i<26;i++){const a=i/26*6.283;x.globalAlpha=.16;x.strokeStyle=i%2?mixc(ey,'#ffe0b0',.6):'#000000';x.lineWidth=2;x.beginPath();x.moveTo(cx+Math.cos(a)*rx*.42,cy+Math.sin(a)*ry*.40);x.lineTo(cx+Math.cos(a)*rx*.86,cy+Math.sin(a)*ry*.86);x.stroke()}x.globalAlpha=1;
  x.fillStyle='#0a0406';x.beginPath();x.ellipse(cx,cy+ry*.02,rx*.36,ry*.40,0,0,7);x.fill();x.strokeStyle=mixc(ey,'#060204',.88);x.lineWidth=9;x.beginPath();x.ellipse(cx,cy,rx-3,ry-3,0,0,7);x.stroke();
  x.fillStyle='rgba(8,2,6,.42)';x.fillRect(cx-rx,cy-ry,rx*2,ry*.46);x.fillStyle='#fffdf6';x.beginPath();x.ellipse(cx-rx*.34,cy-ry*.36,rx*.25,ry*.20,-.5,0,7);x.fill();x.globalAlpha=.85;x.beginPath();x.ellipse(cx+rx*.36,cy+ry*.40,rx*.12,ry*.10,0,0,7);x.fill();x.globalAlpha=1;x.restore()}}
 // nét mắt, mi, mày: lấy độ đục từ ảnh rồi nhuộm
 {const I=AIM['ln_'+sx],t=document.createElement('canvas');t.width=384;t.height=128;const y=t.getContext('2d',{willReadFrequently:true});y.drawImage(I,0,0,384,128);const D0=y.getImageData(0,0,384,128),lash=hrgb(old?mixc(L.hair,'#5a4a44',.4):mixc(L.hair,'#120a0c',.72)),brow=hrgb(L.brow||mixc(L.hair,'#1a0f0e',m?.30:.34)),dr=(ch,col,Y,H,gn,off)=>{const O=y.createImageData(384,128);for(let i=0;i<D0.data.length;i+=4){O.data[i]=col[0]*255;O.data[i+1]=col[1]*255;O.data[i+2]=col[2]*255;O.data[i+3]=Math.min(255,D0.data[i+ch]*gn)}y.putImageData(O,0,0);x.clearRect(640,Y,384,H);for(const o of off||[0])x.drawImage(t,0,0,384,128,640,Y+o,384,H)};dr(0,lash,640,128,1.15);if(!m)dr(1,lash,768,128,1.1);else x.clearRect(640,768,384,128);dr(2,brow,896,96,(m?1.4:1.2)*(L.browA??1),m?[-6,-3,0,3]:[-1.5,1])}
 const tx=new THREE.CanvasTexture(c);tx.flipY=false;tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;tx.generateMipmaps=true;tx.minFilter=THREE.LinearMipmapLinearFilter;return tx}
/* nét mặt: đổi từ thang nét mặt chung sang lưới anime */
function afFace(h){const m=h.face&&h.face.morphTargetInfluences;if(!m)return;const F=h.fx,g=n=>F[EXI[n]],base=h.D.m?.06:.13,op=cl(g('open')/(h.D.m?.62:.50),0,1),pr=g('press'),jy=cl((g('smile')-.40)*1.6,0,.45),bl=i=>cl((g(i)-base)/(1-base),0,1)*(1-jy*.6),V={blinkL:bl('blinkL'),blinkR:bl('blinkR'),browUp:g('browUp'),browIn:g('browIn'),browDn:Math.max(0,g('browDn')-.08),eyeWide:g('eyeWide')*.8,squint:g('squint')*.9,joy:jy,A:op*.72*(1-pr*.7),I:g('wide')*.45*(1-pr*.5),U:0,E:0,O:g('round')*.62*(1-pr*.5),smile:g('smile')*(1-op*.4),sneer:g('sneer')*.8*(1-op*.5),sad:g('sad')*.8};(h.face.geometry.userData.afm||AFM).forEach((n,i)=>m[i]=V[n]||0)}
