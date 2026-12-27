/* ===== XÁC VÀ THẾ GIỚI =====  nổ hất tung xác đang nằm, người bay trúng người khác thì cả hai cùng đổ, đập tường để lại vệt */
function ragNo(x,y,r,f=5){if(!W3||!SV.rag)return;const X=x/T,Z=y/T,R=r/T;for(const[o,h]of W3.hs){const q=h.rag;if(!q||q.pin||o.hide||q.t<.12)continue;const p=q.p,d=Math.hypot(p[0].x-X,p[0].z-Z);if(d>R)continue;const k=f*(1-d/R*.7),l=d||1;for(let i=0;i<16;i++){const u=(p[i].x-X)/l,v=(p[i].z-Z)/l,w=.7+Math.random()*.6;q.o[i].x-=u*k*w/120;q.o[i].z-=v*k*w/120;q.o[i].y-=k*.75*w/120}q.sl=0;q.done=0;q.qt=0;q.t=.2;q.tg9=1;q.wh9=0}}
{const b0=boom;boom=function(x,y,r){b0(x,y,r);ragNo(x,y,r*1.1,5.2)};const b1=boom9;boom9=function(x,y,r){b1(x,y,r);ragNo(x,y,r*1.1,3.6)}}
/* đạn vào đâu thì đổ kiểu đó: bất ngờ là vào đầu, còn lại tuỳ phát */
{const h0=hit;hit=function(e,d,b){if(e.s!=='dead'&&b&&b.w&&!e.boss){const cm=e.s==='patrol'||e.s==='sus'&&e.det<.6,k=Math.random();e.hp9=b.w==='matau'?'C':cm?'H':'';e.om9=!cm&&b.w!=='shotgun'&&k<.30?'bung':!cm&&k<.40?'co':''}h0(e,d,b)}}
let BW9=0;
function rag2Tick(dt){const W=W3;if(!W||!G||REP||SV.rag===0)return;for(const[o,h]of W.hs){const r=h.rag;if(!r||r.sl||r.pin||o===G.P||r.t>1.6)continue;const p=r.p,q=r.o,vx=(p[1].x-q[1].x)*120,vz=(p[1].z-q[1].z)*120,v=Math.hypot(vx,vz);
  if(!r.wh9&&r.hw){r.wh9=1;const w=typeof wallAt==='function'?wallAt(p[1].x,p[1].z,Math.atan2(o.imp?o.imp[2]:vz,o.imp?o.imp[0]:vx),.75):null;if(w){FX('dust',w.x*T,w.z*T);if(o.s==='dead'&&GORE()&&W.bl){W.bl.put(w.x+(w.n[0]?0:rr(.1)),clamp(p[1].y,.5,1.6),w.z+(w.n[1]?0:rr(.1)),.85,0,7,{n:w.n,a:.85})}G.shake=Math.max(G.shake,.06)}}
  /* bay trúng người đang đứng: hắn cũng loạng choạng */
  if(v>2.5&&r.t<1.1&&p[1].y>.25)for(const e of G.E){if(e===o||!act(e)||e.boss||e.t==='dog'||r.bw&&r.bw.has(e))continue;const d=Math.hypot(e.x/T-p[1].x,e.y/T-p[1].z);if(d>.62)continue;(r.bw=r.bw||new Set()).add(e);const a=Math.atan2(vz,vx),ar=e.t==='armor';if(ar||!nga9(e,a,1.9,1.1)){e.stun=Math.max(e.stun||0,.7);setA(e,'hit',.4);mv(e,Math.cos(a)*4,Math.sin(a)*4)}AU.sfx('ko',.8);AU.sfx('thud');for(let i=0;i<16;i++){r.o[i].x+=vx*.45/120;r.o[i].z+=vz*.45/120}if(e.s==='patrol'){e.det=Math.max(e.det||0,.6);inv(e,p[0].x*T,p[0].z*T,true)}BW9++;if(BW9===1||BW9%6===0)toast(BW9===1?'Người này ngã trúng người kia. Tiện thật.':'Lại đổ dây chuyền',1.4);break}}}
{const g0=gore2Tick;gore2Tick=function(dt){g0(dt);rag2Tick(dt)}}
{const r0=repEv;repEv=function(k,a,q){r0(k,a,q);if(k==='fx'&&a[0]==='boom'&&!q&&REP)ragNo(a[1],a[2],(a[3]&&a[3].r||2)*T*1.1,5)}}

/* ---------- bị quật ngã mà còn sống: nằm một nhịp rồi lồm cồm bò dậy ---------- */
RKS.push('ng9');
function nga9(e,a,f=2.4,t=1.5,up=.7){if(!act(e)||e.boss||e.t==='dog'||SV.rag===0||e.ng9>0||e.mv0||e.hide||G.P.shd&&G.P.shd.e===e||XM&&XM.noT)return 0;e.ng9=t;e.imp=[Math.cos(a)*f,up,Math.sin(a)*f];e.hp9='';e.om9='';e.act=null;e.mv=0;e.wu=0;e.br=0;e.ng=0;e.stun=Math.max(e.stun||0,t+.95);e.radio=0;AU.sfx('thud');return 1}
{const s0=syncHuman;syncHuman=function(o,h,dt,isP){if(isP||h.dog||o.s==='bo')return s0(o,h,dt,isP);
  if(act(o)&&o.ng9>0){if(!h.rag){const im=v3(...(o.imp||[0,.3,0]));if(!h.mvd){h.root.position.set(o.x/T,0,o.y/T);h.root.rotation.set(0,h.ry??YAW(o.a),0);h.root.updateMatrixWorld(true)}h.S.over=null;h.S.pin=null;h.mvd=0;h.S.act=null;if(!ragStart(h,ragVel(o,im,0),{ko:1,tone:.40,tung:im.y>2.4||im.length()>7})){o.ng9=0;return s0(o,h,dt,isP)}h.rag.ng=1}
   const x=o.x,y=o.y;ragUpdate(h,dt,o);const p=h.rag.p[0];o.x=x;o.y=y;if(!REP)mv(o,p.x*T-x,p.z*T-y);o.a=Math.atan2(h.rag.p[2].z-p.z,h.rag.p[2].x-p.x);h.px=undefined;return}
  if(h.rag&&h.rag.ng&&!act(o)){/* chết hẳn khi đang nằm */h.rag.ng=0;const i=o.imp||[0,0,0];if(o.kt<.1){const p=h.rag.p[1];ragDay(p.x,p.y,p.z,{x:i[0]*1.6,y:Math.max(1.2,i[1]),z:i[2]*1.6},.6)}}
  const g0=h.gu,t0=g0&&g0.t;s0(o,h,dt,isP);if(g0&&h.gu===g0&&g0.t===t0)guStep(h,dt)}}
{const g0=gore2Tick;gore2Tick=function(dt){g0(dt);if(REP||!G)return;for(const e of G.E)if(e.ng9>0){if(!act(e)){e.ng9=0;continue}e.ng9-=dt;e.mv=0;e.stun=Math.max(e.stun,e.ng9+.9)}}}
/* nổ mà chưa chết, đạn ghém tầm gần, cú đấm thứ ba: ngã lăn */
{const b0=boom;boom=function(x,y,r){b0(x,y,r);for(const e of G.E)if(act(e)&&!e.boss&&e.t!=='dog'&&hyp(e.x-x,e.y-y)<r*1.05&&los(x,y,e.x,e.y))nga9(e,Math.atan2(e.y-y,e.x-x),4.2,1.9,3.0)};
 const h0=hit;hit=function(e,d,b){h0(e,d,b);if(b&&act(e)&&!e.boss&&e.t!=='armor'&&(b.w==='shotgun'&&hyp(e.x-G.P.x,e.y-G.P.y)<74||b.w==='revol'&&Math.random()<.4))nga9(e,Math.atan2(b.vy,b.vx),b.w==='shotgun'?4.4:2.6,1.4,.9)}}
/* người đang nằm: đánh ngất bằng một cú đá, hoặc kết liễu dưới đất */
const ng9At=()=>{const P=G.P;let b=null,bd=30;for(const e of G.E)if(e.ng9>0&&act(e)){const d=hyp(e.x-P.x,e.y-P.y);if(d<bd&&los(P.x,P.y,e.x,e.y)){bd=d;b=e}}return b};
{const c0=ctx;ctx=function(){const c=c0(),P=G.P;if(P.busy>0||XM&&XM.noT||P.shd||P.drag)return c;if(c&&c.e&&c.e.ng9>0&&(c.k==='take'||c.k==='melee')||!c||c.k==='drag'){const e=ng9At();if(e)return{k:'nga',e,l:'Đánh ngất',l2:G.D.dream?null:'Kết liễu'};if(c&&c.e&&c.e.ng9>0)return null}return c}}
{const d0=doAct;doAct=function(kill){const c=G.ctx,P=G.P;if(!c||c.k!=='nga')return d0(kill);const e=c.e;if(P.roll>0||!act(e))return;const a=Math.atan2(e.y-P.y,e.x-P.x);
  if(kill){const h=W3&&W3.hs.get(e);if(h&&h.rag){const p=h.rag.p;e.a=Math.atan2(p[2].z-p[0].z,p[2].x-p[0].x);h.ry=YAW(e.a);ragStop(h);h.root.position.set(e.x/T,0,e.y/T);h.gu.p.y=Math.max(.1,h.gu.p.y)}e.ng9=0;e.s='bo';e.mv=0;e.act=null;e.stun=0;e.bo={t:.62,d:9,a:e.a,p:0};return execBo(e)}
  P.a=P.fa=a;P.busy=.42;P.act=null;P.inv=Math.max(P.inv,.42);setA(P,'melee',.46);P.mk=(P.mk||0)+1;const g=G;soon(.17,()=>{if(G!==g||!act(e))return;AU.sfx('ko',1.1);AU.sfx('thud');const h=W3&&W3.hs.get(e);knock(e,a);e.imp=[Math.cos(a)*1.6,.9,Math.sin(a)*1.6];if(h&&h.rag){h.rag.ng=0;const p=h.rag.p[2];ragDay(p.x,p.y,p.z,{x:Math.cos(a)*3.4,y:1.6,z:Math.sin(a)*3.4},.55)}G.shake=Math.max(G.shake,.08);typeof diem==='function'&&diem('ko',e)})}}
