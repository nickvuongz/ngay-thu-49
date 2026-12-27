/* ===== NHÂN VẬT 3D: lưới da có xương, dựng hoàn toàn bằng code =====
   makeHuman(look) -> đối tượng có .root (THREE.Group), .set(pose), .update(dt).  1 đơn vị = 1 mét, mặt nhìn về +Z. */
const V3=THREE.Vector3,Q4=THREE.Quaternion,M4=THREE.Matrix4;
const v3=(x=0,y=0,z=0)=>new V3(x,y,z);
const cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const hrgb=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
const mixc=(a,b,t)=>{a=hrgb(a);b=hrgb(b);return'#'+a.map((v,i)=>Math.round((v+(b[i]-v)*t)*255).toString(16).padStart(2,'0')).join('')};
const lin=c=>c.map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
const BN=['hips','spine','chest','neck','head','uaL','faL','haL','uaR','faR','haR','thL','shL','ftL','thR','shR','ftR','sF1','sF2','sB1','sB2','pt1','pt2','pt3'];
BN.push('eyL','eyR');const BI={};BN.forEach((n,i)=>BI[n]=i);
const AT=1024,REG={torso:[24,0,592,640],arms:[680,0,320,480],legs:[24,656,592,352],pat:[664,500,250,110],white:[960,960]};
class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[];this.bi=[];this.bw=[];this.g=[]}
 get count(){return this.p.length/3}
 vert(p,n,u,c,w,g){this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.u.push(u[0],u[1]);this.c.push(c[0],c[1],c[2]);const a=w.slice().sort((x,y)=>y[1]-x[1]).slice(0,4);let s=a.reduce((q,b)=>q+b[1],0)||1;for(let k=0;k<4;k++){this.bi.push(a[k]?BI[a[k][0]]:0);this.bw.push(a[k]?a[k][1]/s:0)}this.g.push(g)}
 /* loft: dãy vòng cắt ngang -> mặt trơn. ring:{o:tâm,x:trục ngang,z:trục trước,rx,rf,rb,e:độ vuông,w:trọng số,c:màu,v,g:bóng} */
 loft(R,o={}){const N=o.n||16,base=this.count,M=R.length,P=[],reg=o.reg,arc=o.arc||[0,Math.PI*2],full=!o.arc,col=N+1;
  for(let j=0;j<M;j++){const r=R[j],X=r.x||v3(1,0,0),Z=r.z||v3(0,0,1),e=2/(r.e||2);for(let i=0;i<=N;i++){const a=arc[0]+(arc[1]-arc[0])*i/N-Math.PI/2,ca=Math.cos(a),sa=Math.sin(a);const kx=Math.sign(ca)*Math.abs(ca)**e*r.rx,rz=(sa>0?r.rf:r.rb??r.rf),kz=Math.sign(sa)*Math.abs(sa)**e*rz;const q=r.o.clone().addScaledVector(X,kx).addScaledVector(Z,kz);if(o.disp)o.disp(q,i/N,j/(M-1),a,r);P.push(q)}}
  const at=(j,i)=>P[j*col+i],t1=v3(),t2=v3(),nn=v3();
  for(let j=0;j<M;j++){const r=R[j];for(let i=0;i<=N;i++){const iL=full?(i===0?N-1:i-1):Math.max(0,i-1),iR=full?(i===N?1:i+1):Math.min(N,i+1);t1.subVectors(at(j,iR),at(j,iL));t2.subVectors(at(Math.min(M-1,j+1),i),at(Math.max(0,j-1),i));nn.crossVectors(t1,t2);if(nn.lengthSq()<1e-14)nn.copy(at(j,i)).sub(r.o);nn.normalize();if(o.flip)nn.negate();
    const u=i/N,v=r.v??j/(M-1);const uv=reg?[(REG[reg][0]+REG[reg][2]*(.01+.98*u))/AT,(REG[reg][1]+REG[reg][3]*(.01+.98*v))/AT]:[(REG.white[0]+10)/AT,(REG.white[1]+10)/AT];
    let c=r.c||o.c||[1,1,1];if(o.ao)c=c.map(q=>q*o.ao(at(j,i),u,v));this.vert(at(j,i),nn,uv,c,typeof r.w==='function'?r.w(u,at(j,i)):r.w,r.g??o.g??.2)}}
  for(let j=0;j<M-1;j++)for(let i=0;i<N;i++){const a=base+j*col+i,b=a+1,c=a+col,d=c+1;if(o.flip)this.i.push(a,c,b,b,c,d);else this.i.push(a,b,c,b,d,c)}
  if(o.cap0!==undefined||o.cap)this._cap(R[0],P.slice(0,col),true,o);if(o.cap1!==undefined||o.cap)this._cap(R[M-1],P.slice((M-1)*col),false,o);return this}
 _cap(r,ps,first,o){const b=this.count,c=v3();ps.forEach(p=>c.add(p));c.multiplyScalar(1/ps.length);const n=v3().crossVectors(v3().subVectors(ps[1],ps[0]),v3().subVectors(ps[ps.length>>1],ps[0])).normalize();if(!first)n.negate();n.negate();if(first)n.negate();const uv=[(REG.white[0]+10)/AT,(REG.white[1]+10)/AT],cc=r.c||o.c||[1,1,1],w=typeof r.w==='function'?r.w(.5,c):r.w;
  const nn=v3().subVectors(c,o._in||c);this.vert(c,n,uv,cc,w,r.g??o.g??.2);ps.forEach(p=>this.vert(p,n,uv,cc,w,r.g??o.g??.2));for(let i=0;i<ps.length-1;i++)first?this.i.push(b,b+2+i,b+1+i):this.i.push(b,b+1+i,b+2+i)}
 /* hộp vát cạnh nhẹ */
 box(cx,cy,cz,w,h,d,c,wt,g=.3,rot){const X=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],uv=[(REG.white[0]+10)/AT,(REG.white[1]+10)/AT];for(const n of X){const b=this.count,N=v3(...n),U=n[1]?v3(1,0,0):v3(0,1,0),W=v3().crossVectors(N,U);for(const[s,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=v3(N.x*w/2,N.y*h/2,N.z*d/2).add(v3(U.x*w/2*s,U.y*h/2*s,U.z*d/2*s)).add(v3(W.x*w/2*t,W.y*h/2*t,W.z*d/2*t));const nn=N.clone();if(rot){q.applyEuler(rot);nn.applyEuler(rot)}q.x+=cx;q.y+=cy;q.z+=cz;this.vert(q,nn,uv,c,wt,g)}this.i.push(b,b+1,b+2,b,b+2,b+3)}return this}
 /* dải tóc: ống dẹt thuôn đầu theo đường cong */
 strand(pts,wd,th,c0,c1,w,g=.55,n=6){const R=[],M=pts.length;for(let j=0;j<M;j++){const a=pts[Math.max(0,j-1)],b=pts[Math.min(M-1,j+1)],d=v3().subVectors(b,a).normalize(),out=(pts[j].out||v3(0,0,1)).clone();out.addScaledVector(d,-out.dot(d)).normalize();const X=v3().crossVectors(d,out).normalize(),t=j/(M-1);const k=wd(t);R.push({o:pts[j],x:X,z:out,rx:k,rf:th*Math.min(1,k*22),rb:th*.6*Math.min(1,k*22),w:typeof w==='function'?w(t):w,c:c0.map((v,i)=>lp(v,c1[i],t)),g})}const b=this.count;this.loft(R,{n,flip:true});const col=n+1;for(let j=0;j<M;j++){const o=R[j].z;for(let i=0;i<col;i++){const k=(b+j*col+i)*3;let x=this.n[k]*.42+o.x*.58,y=this.n[k+1]*.42+o.y*.58,z=this.n[k+2]*.42+o.z*.58;const l=Math.hypot(x,y,z)||1;this.n[k]=x/l;this.n[k+1]=y/l;this.n[k+2]=z/l}}return this}
 build(){const g=new THREE.BufferGeometry(),f=(a,n)=>new THREE.Float32BufferAttribute(a,n);g.setAttribute('position',f(this.p,3));g.setAttribute('normal',f(this.n,3));g.setAttribute('uv',f(this.u,2));g.setAttribute('color',f(this.c,3));g.setAttribute('gloss',f(this.g,1));g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(this.bi,4));g.setAttribute('skinWeight',f(this.bw,4));g.setIndex(this.i);return g}}

/* --- vẽ vải lên một tấm 1024: thân, tay, quần (hình nếp nhăn lấy từ bản đồ độ cao chung) --- */
function atlas(L,O){const c=document.createElement('canvas');c.width=c.height=AT;const x0=c.getContext('2d');x0.fillStyle=L.c2;x0.fillRect(0,0,AT,AT);x0.fillStyle=L.c1;x0.fillRect(0,0,AT,648);x0.fillStyle='#fff';x0.fillRect(920,920,104,104);
 const R=(k,f)=>{const[a,b,w,h]=REG[k],q=document.createElement('canvas');q.width=w;q.height=h;x=q.getContext('2d');if(k!=='pat')x.drawImage(c,a,b,w,h,0,0,w,h);f(w,h);x0.clearRect(a-22,b,w+(k==='pat'?30:k==='arms'?46:84),h);const mg=k==='pat'?8:k==='arms'?24:62;x0.drawImage(q,0,0,mg,h,a+w,b,mg,h);x0.drawImage(q,w-22,0,22,h,a-22,b,22,h);x0.drawImage(q,a,b);if(k!=='pat'){x0.drawImage(q,0,h-3,w,2,a-20,b+h-1,w+40,8);if(b>8)x0.drawImage(q,0,1,w,2,a-20,b-7,w+40,8)}};
 let x=x0;const blob=(X,Y,rx,ry,col,al)=>{x.save();x.translate(X,Y);x.scale(1,ry/rx);const g=x.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,col);g.addColorStop(1,col+'00');x.globalAlpha=al;x.fillStyle=g;x.fillRect(-rx,-rx,rx*2,rx*2);x.restore()};
 const px=new Proxy({},{get:(_,k)=>{const v=x[k];return typeof v==='function'?v.bind(x):v},set:(_,k,v)=>{x[k]=v;return true}});
 O.paint&&O.paint(px,R,blob,L);
 R('pat',(w,h)=>{const a=L.pat1||'#f1ebdd',b=L.pat2||'#26222b';x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;x.globalAlpha=.55;for(let i=0;i<w;i+=20)x.fillRect(i,0,10,h);for(let i=0;i<h;i+=20)x.fillRect(0,i,w,10);x.globalAlpha=1});return c}
/* nếp vải: vệt sáng tối mềm */
function folds(x,w,h,n,al,seed=1){let s=seed*9301;const r=()=>(s=(s*9301+49297)%233280)/233280;x.save();for(let i=0;i<n*5;i++){x.globalAlpha=al*.22*r();x.fillStyle=i&1?'#000':'#fff';const a=r()*w,b=r()*h;x.beginPath();x.ellipse(a,b,6+r()*46,3+r()*20,r()*3,0,7);x.fill()}x.restore()}
