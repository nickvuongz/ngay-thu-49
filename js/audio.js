/* ===== ÂM THANH: chiptune tổng hợp bằng Web Audio ===== */
const AU={c:null,on:true,song:null,want:'',step:0,next:0,
 init(){if(this.c){if(this.c.state==='suspended')this.c.resume();if(!this.np&&this.c.state==='running'&&SV.voice){this.np=1;setTimeout(()=>this.file('noi').catch(()=>{}),1200)}return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  try{const c=this.c=new A();this.m=c.createGain();this.m.gain.value=this.on?.5:0;const cp=this.cp=c.createDynamicsCompressor();this.bus={};for(const k of['all','mu','vo','fx','am'])this.bus[k]=c.createGain();this.lp=c.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=20000;this.lp.Q.value=.4;this.m.connect(this.lp);this.lp.connect(cp);cp.connect(this.bus.all);this.bus.all.connect(c.destination);
   /* tiếng vang của nơi đang đứng */this.er=c.createConvolver();this.es=c.createGain();this.es.gain.value=.12;this.es.connect(this.er);this.er.connect(this.lp);this.ab=c.createGain();this.ab.gain.value=0;this.ab.connect(this.bus.am);this.bus.am.connect(this.lp);
   this.mu=c.createGain();this.mu.gain.value=.5;this.mu.connect(this.bus.mu);this.bus.mu.connect(this.m);this.fx=c.createGain();this.fx.gain.value=.9;this.fx.connect(this.bus.fx);this.bus.fx.connect(this.m);this.bus.fx.connect(this.es);
   const d=c.createDelay(1),g=c.createGain();d.delayTime.value=.27;g.gain.value=.34;d.connect(g);g.connect(d);g.connect(this.mu);this.ec=d;
   const n=c.sampleRate,b=this.nz=c.createBuffer(1,n,n),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
   const pw=k=>{const N=24,re=new Float32Array(N),im=new Float32Array(N);for(let i=1;i<N;i++)im[i]=2/(i*Math.PI)*Math.sin(i*Math.PI*k);return c.createPeriodicWave(im,re)};this.p25=pw(.25);this.p12=pw(.125);
   this.vo=c.createGain();this.vo.gain.value=1.5;this.an=c.createAnalyser();this.an.fftSize=512;this.vo.connect(this.an);this.vo.connect(this.bus.vo);this.bus.vo.connect(cp);this.bk=c.createGain();this.bk.gain.value=.95;{const q=this.bus.bk=c.createGain();this.bk.connect(q);q.connect(this.lp);q.connect(this.es)}this.vols(1);this.vb=new Float32Array(512);
   this.rv=c.createConvolver();{const L=c.sampleRate*1.8|0,q=c.createBuffer(2,L,c.sampleRate);for(let k=0;k<2;k++){const d=q.getChannelData(k);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**2.6}this.rv.buffer=q}this.rg=c.createGain();this.rg.gain.value=.3;this.rv.connect(this.rg);this.rg.connect(this.mu);
   this.file('linh');
   setInterval(()=>{this.tick();this.ambTick()},50)}catch(e){this.c=null}},
 /* âm lượng: mỗi kênh một thanh kéo 0 tới 1, mức gốc là .8. Đêm khuya = nén chặt, tiếng to nhỏ lại, tiếng nhỏ to lên */
 vols(now){const c=this.c;if(!c||!this.bus)return;const V=SV.vol||{},g=k=>Math.pow((V[k]??.8)/.8,1.8),S=(n,v)=>now?n.gain.value=v:n.gain.setTargetAtTime(v,c.currentTime,.03);S(this.bus.all,g('all'));/* hệ số gốc: lời thoại đứng trước, súng ngang lời, nhạc và nền lùi sau */S(this.bus.mu,g('mu')*1.1);S(this.bus.fx,g('fx')*1.85);S(this.bus.am,g('am')*.13);S(this.bus.vo,g('vo')*2.2);S(this.bus.bk,g('vo')*2.0);const n=SV.night;this.cp.threshold.value=n?-38:-20;this.cp.ratio.value=n?9:3.5;this.cp.knee.value=n?12:18;this.cp.attack.value=.004;this.cp.release.value=n?.32:.16},
 duck(){return SV.noduck?this.mv||.5:.20},
 /* phòng: [độ dài vang, độ sáng, lượng vang] */
 room(d,br,k){const c=this.c;if(!c)return;const L=c.sampleRate*d|0,q=c.createBuffer(2,L,c.sampleRate);for(let h=0;h<2;h++){const a=q.getChannelData(h);let z=0;for(let i=0;i<L;i++){const n=Math.random()*2-1;z+=(n-z)*br;a[i]=z*(1-i/L)**3*(i<c.sampleRate*.012?i/(c.sampleRate*.012):1)}for(const[t,v]of[[.017,.5],[.031,.35],[.047,.3]]){const j=(t+h*.004)*c.sampleRate|0;if(j<L)a[j]+=v}}this.er.buffer=q;this.es.gain.setTargetAtTime(k,c.currentTime,.1)},
 /* ===== NỀN ÂM THANH từng nơi ===== lớp chạy liên tục + tiếng lẻ ngẫu nhiên */
 amb(k){if(this.ak===k)return;this.ak=k;this.aw=k;if(!this.c)return;this.ambStop();if(k===''||k===undefined)return;const c=this.c,t=c.currentTime,g=this.ag=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+2.2);g.connect(this.ab);this.ab.gain.value=this.on?.42:0;const N=this.an2=[];
  const loop=(ty,f,q,v,lf,ld,pan=0)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),a=c.createGain();s.buffer=this.nz4||(this.nz4=(()=>{const n=c.sampleRate*4|0,B=c.createBuffer(1,n,c.sampleRate),d=B.getChannelData(0);let z=0;for(let i=0;i<n;i++){z=z*.96+(Math.random()*2-1)*.3;d[i]=z}for(let i=0;i<4000;i++){const w=i/4000;d[i]=d[i]*w+d[n-4000+i]*(1-w)}return B})());s.loop=true;s.loopEnd=4-4000/c.sampleRate;b.type=ty;b.frequency.value=f;b.Q.value=q;a.gain.value=v;s.connect(b);b.connect(a);let out=a;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;a.connect(p);out=p}out.connect(g);if(lf){const o=c.createOscillator(),m=c.createGain();o.frequency.value=lf;m.gain.value=v*ld;o.connect(m);m.connect(a.gain);o.start(t+Math.random());N.push(o)}s.start(t,Math.random()*3);N.push(s);return{b,a}},
   tone=(f,v,ty='sine')=>{const o=c.createOscillator(),a=c.createGain();o.type=ty;o.frequency.value=f;a.gain.value=v;o.connect(a);a.connect(g);o.start(t);N.push(o);return a};
  this.club=null;this.ev=[];const sea=(v=1)=>{loop('lowpass',420,.3,.85*v,.11,.55,-.35);loop('lowpass',700,.3,.5*v,.083,.7,.4);loop('bandpass',2400,.6,.10*v,.13,.9)},wind=(v=1)=>{loop('bandpass',360,1.4,.55*v,.07,.8,.3);loop('bandpass',720,2.2,.22*v,.05,.9,-.4)},hum=(v=1)=>{tone(100,.020*v);tone(200,.012*v);tone(400,.004*v,'square')};
  const E=(p,f)=>this.ev.push([p,f]);
  const drip=()=>{const f=900+Math.random()*900;this.aosc(f,.07,.10,{to:f*1.6})},horn=()=>{this.aosc(92,2.6,.22,{w:'sawtooth',lp:260,a:.5});this.aosc(138,2.6,.12,{w:'sawtooth',lp:260,a:.5})},gull=()=>{for(let i=0;i<3;i++)this.aosc(1500+Math.random()*300,.16,.035,{to:900,d:i*.24})},dog=()=>{for(let i=0;i<2+Math.random()*2;i++)this.aosc(300,.09,.05,{w:'sawtooth',to:150,d:i*.3,lp:900})},creak=()=>this.aosc(120+Math.random()*60,.9,.05,{w:'sawtooth',to:90,lp:500,a:.3}),clank=()=>{for(const f of[430,910,1430])this.aosc(f*(1+Math.random()*.03),1.1,.035,{})};
  if(k==='bien'||k===0){sea(k===0?.52:.7);wind(.6);E(1/26,horn);E(1/15,gull);E(1/12,creak);this.room(1.9,.45,k===0?.20:.05)}
  else if(k===1){this.room(1.1,.35,.14);const f=c.createBiquadFilter(),a=c.createGain();f.type='lowpass';f.frequency.value=220;a.gain.value=.9;f.connect(a);a.connect(g);this.club={f,a,nx:t+.1,i:0};loop('bandpass',900,.8,.10,.2,.4)}
  else if(k===2){hum(1.4);loop('lowpass',240,.4,.35,.05,.3);E(1/4.5,drip);E(1/18,()=>{for(let i=0;i<9;i++)this.aosc(240,.03,.02,{w:'square',d:i*.21,lp:1400})});E(1/22,clank);this.room(1.7,.75,.26)}
  else if(k===3){wind(.8);E(1/9,dog);E(1/20,clank);E(1/40,()=>{this.aosc(311,1.6,.05,{w:'triangle',a:.2});this.aosc(370,1.6,.05,{w:'triangle',a:.2})});this.room(.7,.3,.06)}
  else if(k===4){loop('lowpass',300,.4,.3,.06,.4);loop('bandpass',1500,.7,.05,3.1,.5);E(1/7,()=>{for(let i=0;i<4;i++)this.aosc(2300+Math.random()*400,.02,.03,{d:i*.09})});E(1/14,creak);this.room(.9,.4,.12)}
  else if(k===5){sea(.45);loop('bandpass',1800,.5,.06,.3,.4);E(1/3,drip);E(1/16,gull);E(1/9,()=>this.anoise(.25,.10,900));E(1/28,horn);this.room(1.3,.65,.20)}
  else if(k===6){hum(2.2);loop('lowpass',260,.4,.22,.05,.3);E(1,()=>{this.tk=!this.tk;this.aosc(this.tk?2100:1700,.018,.05,{w:'square',lp:3000})});E(1/3.2,()=>{const n=4+Math.random()*10|0;for(let i=0;i<n;i++)this.anoise(.018,.07,2600,i*(.09+Math.random()*.05))});E(1/13,()=>{this.aosc(1980,.9,.03,{});this.aosc(2640,.9,.02,{})});E(1/25,()=>{for(let r=0;r<2;r++)for(let i=0;i<14;i++)this.aosc(i&1?860:1040,.04,.018,{w:'square',d:r*1.6+i*.045,lp:2200})});this.room(.6,.4,.14)}
  else if(k===7){sea(.62);wind(.5);tone(46,.06);tone(69,.03);loop('lowpass',120,.8,.24,.9,.3);E(1/8,creak);E(1/11,clank);E(1/32,horn);E(1/14,gull);this.room(.9,.5,.12)}
  else if(k===8){loop('lowpass',260,.5,.75,.4,.35);loop('bandpass',900,.6,.17,1.7,.5);E(14,()=>this.anoise(.012+Math.random()*.03,.10+Math.random()*.12,3000+Math.random()*3000));E(1/5,creak);E(1/9,()=>{this.anoise(.6,.35,500);this.aosc(60,.5,.25,{to:34})});this.room(1.5,.3,.22)}},
 ambStop(){const g=this.ag;if(g){const t=this.c.currentTime,N=this.an2||[];g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(.0001,t,.35);setTimeout(()=>{for(const n of N)try{n.stop()}catch(e){}g.disconnect()},1600)}this.ag=null;this.ev=[];this.club=null},
 aosc(f,d,v,o={}){const c=this.c,t=c.currentTime+(o.d||0),s=c.createOscillator(),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;if(!this.ag)return;s.type=o.w||'sine';s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.006));g.gain.exponentialRampToValueAtTime(.0004,t+d);let q=s;if(o.lp){const l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=o.lp;s.connect(l);q=l}q.connect(g);if(p){p.pan.value=Math.random()*1.4-.7;g.connect(p);p.connect(this.ag);p.connect(this.es)}else g.connect(this.ag);s.start(t);s.stop(t+d+.05)},
 anoise(d,v,f,dl=0){const c=this.c,t=c.currentTime+dl;if(!this.ag)return;const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;s.buffer=this.nz;b.type='bandpass';b.frequency.value=f;b.Q.value=.8;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+d);s.connect(b);b.connect(g);if(p){p.pan.value=Math.random()*1.6-.8;g.connect(p);p.connect(this.ag)}else g.connect(this.ag);s.start(t,Math.random()*.6,d+.03)},
 ambTick(){const c=this.c;if(!c||c.state!=='running')return;if(this.aw!==undefined&&this.aw!==''&&!this.ag&&this.ak===this.aw){this.ak=null;this.amb(this.aw)}if(!this.ag)return;for(const[p,f]of this.ev)if(p>=1?(this.etk=(this.etk||0)+.05)>=1&&p===1?(this.etk=0,1):p>1&&Math.random()<p*.05:Math.random()<p*.05)f();
  const q=this.club;if(q){const Z=G&&G.D&&G.P?Math.hypot(G.P.x/16-21,G.P.y/16-19):20,k=clamp(1-Z/22,0,1);q.f.frequency.setTargetAtTime(170+k*k*5200,c.currentTime,.2);q.a.gain.setTargetAtTime(.55+k*.6,c.currentTime,.2);const sp=60/122/4;while(q.nx<c.currentTime+.16){const t=q.nx,i=q.i++&15,O=(f,d,v,to,w='sine')=>{const s=c.createOscillator(),g=c.createGain();s.type=w;s.frequency.setValueAtTime(f,t);if(to)s.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(g);g.connect(q.f);s.start(t);s.stop(t+d+.02)};if(i%4===0)O(140,.16,.9,44);if([2,3,6,10,11,14].includes(i))O([55,55,65,49][(q.i>>6)&3],sp*1.4,.35,0,'sawtooth');if(i===4||i===12){const s=c.createBufferSource(),g=c.createGain();s.buffer=this.nz;g.gain.setValueAtTime(.28,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(g);g.connect(q.f);s.start(t,.1,.14)}if(i%8===0&&(q.i>>5)&1)for(const n of[0,3,7])O(220*2**((n+[0,0,3,-2][(q.i>>6)&3])/12),sp*7,.07,0,'triangle');q.nx+=sp}}},
 /* tai ù khi trúng đạn, tiếng đục khi gần chết */
 env(o,dt){if(!this.c)return;this.hz=o.hit?Math.min(this.hz||1,.0):Math.min(1,(this.hz??1)+dt*.8);const f=o.dead?500:Math.min(lp(700,20000,this.hz**2),o.low?3200:20000,o.dream?7000:20000);if(Math.abs((this.lf||0)-f)>80){this.lf=f;this.lp.frequency.setTargetAtTime(f,this.c.currentTime,.08)}},
 /* bước chân theo mặt sàn */
 foot(k,v=1,pan=0){const c=this.c;if(!c||!this.on)return;const t=c.currentTime,g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;g.gain.value=1;if(p){p.pan.value=clamp(pan,-.85,.85);g.connect(p);p.connect(this.fx)}else g.connect(this.fx);const N=(d,a,f,ty='bandpass',q=.9,dl=0)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),h=c.createGain();s.buffer=this.nz;b.type=ty;b.frequency.value=f*(.9+Math.random()*.2);b.Q.value=q;h.gain.setValueAtTime(a*v,t+dl);h.gain.exponentialRampToValueAtTime(.0006,t+dl+d);s.connect(b);b.connect(h);h.connect(g);s.start(t+dl,Math.random()*.6,d+.02)},O=(f,d,a,to)=>{const s=c.createOscillator(),h=c.createGain();s.type='sine';s.frequency.setValueAtTime(f*(.94+Math.random()*.12),t);if(to)s.frequency.exponentialRampToValueAtTime(to,t+d);h.gain.setValueAtTime(a*v,t);h.gain.exponentialRampToValueAtTime(.0006,t+d);s.connect(h);h.connect(g);s.start(t);s.stop(t+d+.02)};
  switch(k){case'wood':O(150,.09,.16,80);N(.05,.13,700);break;case'metal':O(310,.22,.05);O(742,.16,.025);N(.04,.12,1500);O(95,.07,.12,60);break;case'tile':N(.02,.16,2600);O(170,.05,.10,90);break;case'carpet':N(.07,.10,320,'lowpass',.4);break;case'gravel':N(.05,.16,2300,'bandpass',.5);N(.06,.10,3600,'bandpass',.5,.03);break;case'wet':N(.09,.14,1500,'bandpass',.6);N(.05,.10,3800,'highpass',.4,.03);O(130,.05,.08,70);break;default:N(.04,.13,900);O(120,.06,.12,65)}setTimeout(()=>g.disconnect(),700)},
 stepAt(x,y,v){const P=G&&G.P;if(!P||!this.c)return;this.foot(surf(x,y),v*(los(x,y,P.x,P.y)?1:.5),(x-P.x)/130)},
 set(on){this.on=on;if(this.c){this.m.gain.setTargetAtTime(on?.5:0,this.c.currentTime,.03);this.ab.gain.setTargetAtTime(on?.42:0,this.c.currentTime,.05)}},
 B:{},F:{},file(n){return this.F[n]||(this.F[n]=fetch('vo/'+n+'.mp3',{cache:'no-cache'}).then(r=>r.ok?r.arrayBuffer():null).catch(()=>{delete this.F[n];return null}))},
 buf(n){if(!this.c)return Promise.resolve(null);if(this.B[n])return this.B[n];const p=typeof VPK!=='undefined'&&VPK[n];return this.B[n]=this.file(p?p[0]:n).then(a=>a?this.c.decodeAudioData(p?a.slice(p[1],p[1]+p[2]):a.slice(0)):(delete this.B[n],null)).catch(()=>null)},
 /* đọc một câu thoại, trả về thời lượng; done gọi khi đọc xong */
 say(w,t,done){this.stopSay();this.vt0=-1;this.vm=(typeof VMO!=='undefined'&&VMO[vid(w,t)])||'';const n=vid(w,t),k=this.sk=(this.sk||0)+1,est=Math.max(1.4,t.length*.066+.5);if(!this.c||!this.on||!SV.voice||this.c.state!=='running'){this.sayEnd=clock+est;return est}this.sayEnd=clock+60;setTimeout(()=>{if(k===this.sk&&!this.cs&&this.sayEnd>clock+40)this.sayEnd=clock+est},3500);this.buf(n).then(b=>{if(k!==this.sk)return;if(!b){this.sayEnd=clock+est;return}const s=this.c.createBufferSource();s.buffer=b;s.connect(this.vo);const rs=this.c.createGain();rs.gain.value=.16;s.connect(rs);rs.connect(this.rv);s.start();this.vt0=this.c.currentTime+.02;this.cs=s;this.sayEnd=clock+b.duration;this.mu.gain.setTargetAtTime(this.duck(),this.c.currentTime,.12);s.onended=()=>{if(this.cs===s){this.cs=null;this.mu.gain.setTargetAtTime(this.mv||.5,this.c.currentTime,.4)}}});return est},
 stopSay(){this.sk=(this.sk||0)+1;if(this.cs){try{this.cs.stop()}catch(e){}this.cs=null;this.mu.gain.setTargetAtTime(this.mv||.5,this.c.currentTime,.2)}},
 pre(L){for(const[w,t]of L)if(t)this.buf(vid(w,t))},
 level(){if(!this.cs)return 0;this.an.getFloatTimeDomainData(this.vb);let s=0;for(let i=0;i<512;i++)s+=this.vb[i]**2;return Math.min(1,Math.sqrt(s/512)*5.2)},
 /* dáng miệng đang nói: [mở, bè, tròn, mím] */
 vis(){if(this.vt0<0||!this.cs||!this.vm)return null;const t=(this.c.currentTime-this.vt0)*50+1.5,s=this.vm;let c='.',n='.',tn=0,tc=0;for(let i=0;i<s.length;i+=3){const q=parseInt(s.substr(i+1,2),36);if(q<=t){c=s[i];tc=q}else{n=s[i];tn=q;break}}const M={a:[.95,.15,0,0],e:[.55,.45,0,0],i:[.28,.75,0,0],o:[.62,0,.65,0],u:[.25,0,1,0],m:[.0,0,.1,.85],'.':[0,0,0,0]},A=M[c]||M.a,B=M[n]||M['.'],k=tn>t?Math.max(0,1-(tn-t)/2.2):0;return A.map((v,i)=>v+(B[i]-v)*k*.6)},
 node(id,x,y,vol,o={}){const c=this.c;return this.buf(id).then(b=>{if(!b)return null;const P=G&&G.P;if(!P)return null;const s=c.createBufferSource(),q=c.createGain(),f=c.createBiquadFilter(),p=c.createStereoPanner?c.createStereoPanner():null,d=Math.hypot(x-P.x,y-P.y),v=Math.max(0,1-d/(o.r||330));s.buffer=b;f.type=o.rad?'bandpass':'lowpass';f.frequency.value=o.rad?1700:o.full?14000:lp(2200,11000,v)*(los(x,y,P.x,P.y)?1:.45);if(o.rad)f.Q.value=.7;q.gain.value=vol*(o.full?1:v);s.connect(f);f.connect(q);if(p){p.pan.value=clamp((x-P.x)/170,-.8,.8);q.connect(p);p.connect(this.bk)}else q.connect(this.bk);const r=c.createGain();r.gain.value=.30*(o.full?.5:v);q.connect(r);r.connect(this.rv);s.start();return s})},
 ok(){return this.c&&this.on&&SV.voice&&this.c.state==='running'},
 bark(k,i,g,x,y){if(!this.ok())return;const f=k.endsWith('_b')||k==='lam_k',f2=f||/^(bv_|tiec)/.test(k),P=G&&G.P;if(!P)return;if(!f&&Math.hypot(x-P.x,y-P.y)>318)return;this.node(f2?k+i:`b${g}_${k}${i}`,x,y,f?1.35:1.2,{full:f})},
 chat(id,x,y,rad){const d=typeof VDU!=='undefined'&&VDU[id]||0;if(!this.ok())return d;const k=this.ck=(this.ck||0)+1;this.node(id,x,y,1.35,{r:290,rad}).then(s=>{if(s){if(k!==this.ck)s.stop();else this.chn=s}});return d},
 chatStop(){this.ck=(this.ck||0)+1;try{this.chn&&this.chn.stop()}catch(e){}this.chn=null},
 pluck(f,t,v,d=1.5){const c=this.c;for(const[h,a,q]of[[1,1,1],[2,.45,.7],[3,.26,.45],[4.01,.12,.3]]){const s=c.createOscillator(),g=c.createGain();s.type=h===1?'triangle':'sine';s.frequency.setValueAtTime(f*h*1.012,t);s.frequency.exponentialRampToValueAtTime(f*h,t+.05);s.frequency.setTargetAtTime(f*h*1.006,t+.22,.05);s.frequency.setTargetAtTime(f*h,t+.34,.06);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*a,t+.004);g.gain.exponentialRampToValueAtTime(.0005,t+d*q);s.connect(g);g.connect(this.mu);g.connect(this.rv);s.start(t);s.stop(t+d*q+.05)}this.noise(t,.02,v*.5,5000,{mu:1})},
 pad(ns,t,d,v){const c=this.c,f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.setValueAtTime(380,t);f.frequency.linearRampToValueAtTime(950,t+d*.5);f.frequency.linearRampToValueAtTime(420,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.linearRampToValueAtTime(.0001,t+d*1.12);f.connect(g);g.connect(this.mu);g.connect(this.rv);for(const n of ns)for(const k of[-5,5]){const s=c.createOscillator();s.type='sawtooth';s.frequency.value=440*2**((n-69)/12);s.detune.value=k;s.connect(f);s.start(t);s.stop(t+d*1.15)}},
 osc(f,t,d,v,o={}){const c=this.c;if(!c)return;const s=c.createOscillator(),g=c.createGain();if(o.w==='p25'||o.w==='p12')s.setPeriodicWave(this[o.w]);else s.type=o.w||'square';
  s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+d);
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.004));g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(g);g.connect(o.mu?this.mu:this.fx);if(o.echo)g.connect(this.ec);s.start(t);s.stop(t+d+.02)},
 noise(t,d,v,f=3000,o={}){const c=this.c;if(!c)return;const s=c.createBufferSource(),g=c.createGain(),q=c.createBiquadFilter();s.buffer=this.nz;q.type=o.ty||'lowpass';q.frequency.setValueAtTime(f,t);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(q);q.connect(g);g.connect(o.mu?this.mu:this.fx);s.start(t,Math.random()*.5,d+.05)},
 play(n){if(this.want===n)return;this.want=n;this.song=SONG[n]||null;this.step=0;if(this.c)this.next=this.c.currentTime+.06},
 tick(){const c=this.c,s=this.song;if(!c||!s||c.state!=='running')return;if(this.next<c.currentTime-.3)this.next=c.currentTime+.05;
  while(this.next<c.currentTime+.16){const sp=60/s.bpm/4/(this.tp9||1),t=this.next,i=this.step,bar=(i>>4)%s.ch.length,k=i&15,R=s.root+s.ch[bar],F=n=>440*2**((n-69)/12);
   const g=(a)=>{if(!a)return'.';const r=a[bar%a.length].split(' ');return r[k]};
   let n=g(s.bass);if(n!=='.')this.osc(F(R+ +n),t,sp*(s.bl||1.7),s.bv||.3,{w:'triangle',mu:1});
   n=g(s.lead);if(n!=='.')this.osc(F(s.root+24+ +n),t,sp*(s.ll||3),s.lv||.09,{w:'p25',mu:1,echo:1,a:.01});
   n=g(s.arp);if(n!=='.')this.osc(F(R+24+ +n),t,sp*.9,s.av||.05,{w:'p12',mu:1});
   n=g(s.plk);if(n!=='.')this.pluck(F(s.root+24+ +n),t,s.pv||.12,s.pd||1.7);if(s.pads&&k===0)this.pad(s.pads[bar%s.pads.length].map(q=>s.root+12+q),t,sp*16,s.pdv||.05);
   n=g(s.dr);if(n==='k'){this.osc(130,t,.12,.42,{w:'sine',to:42,mu:1})}else if(n==='s'){this.noise(t,.11,.22,5200,{mu:1});this.osc(190,t,.06,.12,{w:'triangle',to:120,mu:1})}else if(n==='h')this.noise(t,.03,.07,7000,{ty:'highpass',mu:1});else if(n==='t')this.osc(95,t,.18,.22,{w:'sine',to:60,mu:1});
   this.step++;this.next+=sp}},
 sfx(n,v=1){const c=this.c;if(!c||!this.on)return;const t=c.currentTime;
  switch(n){
   /* súng: tiếng nổ gắt + thân + dội ngực + cơ khí + đuôi vang */
   case'pistol':{const p=.94+Math.random()*.12;this.noise(t,.016,.42*v,5200*p,{ty:'highpass'});this.noise(t,.10,.52*v,2300*p,{to:320,ty:'bandpass'});this.osc(210*p,t,.11,.40*v,{w:'sine',to:52});this.noise(t+.052,.022,.12*v,3800,{ty:'bandpass'});this.noise(t+.02,.30,.07*v,900,{to:200});break}
   case'shotgun':{const p=.95+Math.random()*.1;this.noise(t,.022,.7*v,4200*p,{ty:'highpass'});this.noise(t,.26,.95*v,3600*p,{to:220});this.osc(150*p,t,.26,.75*v,{w:'sine',to:34});this.osc(74,t+.01,.34,.4*v,{w:'triangle',to:28});this.noise(t+.05,.75,.13*v,700,{to:140});this.noise(t+.34,.03,.20*v,2600,{ty:'bandpass'});this.noise(t+.46,.035,.22*v,1900,{ty:'bandpass'});break}
   case'smg':{const p=.93+Math.random()*.14;this.noise(t,.012,.40*v,5600*p,{ty:'highpass'});this.noise(t,.075,.56*v,3200*p,{to:480});this.osc(190*p,t,.075,.36*v,{w:'sine',to:60});this.noise(t+.02,.22,.06*v,800,{to:200});break}
   case'enemy':{const p=.86+Math.random()*.12;this.noise(t,.018,.34*v,4600*p,{ty:'highpass'});this.noise(t,.14,.46*v,2700*p,{to:300});this.osc(165*p,t,.12,.34*v,{w:'sine',to:46});this.noise(t+.03,.4,.07*v,700,{to:160});break}
   case'hit':{const p=.9+Math.random()*.2;this.noise(t,.05,.42*v,1500*p,{to:380,ty:'bandpass'});this.osc(170*p,t,.09,.30*v,{w:'sine',to:58});this.noise(t+.012,.12,.24*v,620*p,{to:240});this.noise(t+.05,.07,.12*v,2400,{to:900,ty:'bandpass'});break}
   /* máu me: rạch, giẫm, phun */
   case'dich':/* tường đá trượt */this.noise(t,1.5*v,.55,260,{to:120});this.noise(t+.02,1.4*v,.16,900,{to:420,ty:'bandpass'});this.osc(41,t,1.5*v,.5,{w:'sine',a:.2,to:36});for(let i=0;i<9;i++)this.noise(t+i*.15*v+Math.random()*.05,.05,.16,700+Math.random()*900,{ty:'bandpass'});this.osc(52,t+1.42*v,.22,.7,{w:'sine',to:30});break;
    case'ep':this.noise(t,.75,.26*v,520,{to:1500,ty:'bandpass'});this.osc(70,t,.8,.22*v,{w:'sawtooth',a:.1,to:128});this.osc(141,t+.05,.7,.07*v,{w:'square',a:.15,to:190});this.noise(t+.72,.16,.24*v,5200,{ty:'bandpass'});break;
    case'hoi':this.noise(t,.55*v,.22*v,5200,{ty:'bandpass',to:3800});break;
    case'ting':this.osc(1318,t,.9,.20*v,{w:'sine'});this.osc(2637,t,.4,.06*v,{w:'sine'});this.osc(1046,t+.22,1.0,.18*v,{w:'sine'});break;
    case'dan':for(const[f,g]of[[98,.30],[104,.24],[139,.20],[147,.2],[220,.13],[233,.13],[311,.09],[554,.06]]){this.osc(f*(1+(Math.random()-.5)*.01),t+Math.random()*.012,1.5,g*v*.7,{w:'triangle'});this.osc(f*2,t,.5,g*v*.14,{w:'sine'})}this.noise(t,.05,.34*v,700);this.osc(60,t,.14,.4*v,{w:'sine',to:40});break;
    case'gat':this.noise(t,.03,.35*v,2600,{ty:'bandpass'});this.osc(420,t,.05,.14*v,{w:'square',to:180});this.osc(90,t+.05,.12,.4*v,{w:'sine',to:50});break;
    case'nang':this.osc(62,t,.34,.85*v,{w:'sine',to:28});this.osc(118,t,.09,.40*v,{w:'triangle',to:40});this.noise(t,.03,.30*v,900,{to:200});this.noise(t+.02,.30,.20*v,240,{to:90});break;
   case'chat':this.noise(t,.05,.50*v,3800,{to:900,ty:'bandpass'});this.osc(150,t,.13,.55*v,{w:'sine',to:42});for(let i=0;i<4;i++)this.noise(t+.006+i*.012,.02,(.34-.06*i)*v,1700+Math.random()*2200,{ty:'bandpass'});this.noise(t+.05,.24,.34*v,620,{to:180});break;
   case'manh':{const f=1500+Math.random()*1800;this.osc(f,t,.05,.07*v,{w:'triangle',to:f*.8});this.noise(t,.02,.10*v,4200,{ty:'bandpass'});break}
   case'dien':for(let i=0;i<9;i++){const z=t+i*.045+Math.random()*.03;this.noise(z,.03,(.34-.02*i)*v,2600+Math.random()*4200,{ty:'bandpass'})}this.osc(100,t,.62,.22*v,{w:'sawtooth',to:92});this.osc(50,t,.7,.26*v,{w:'square',to:47});break;
   case'xeo':this.noise(t,1.1,.30*v,5200,{to:2600,ty:'bandpass'});this.noise(t+.04,.8,.20*v,8200,{to:5200,ty:'highpass'});break;
   case'cua':this.osc(420,t,.9,.13*v,{w:'sawtooth',to:300});this.osc(437,t,.9,.10*v,{w:'sawtooth',to:318});this.noise(t,.9,.26*v,3400,{to:2300,ty:'bandpass'});break;
   case'lo':this.noise(t,.75,.52*v,420,{to:1400});this.noise(t+.05,.6,.22*v,2200,{to:900,ty:'bandpass'});this.osc(60,t,.6,.30*v,{w:'sine',to:38});break;
   case'xich':for(let i=0;i<7;i++){const f=1900+Math.random()*2100;this.osc(f,t+i*.05+Math.random()*.02,.05,.06*v,{w:'square',to:f*.9})}break;
   case'sua':this.noise(t,.5,.34*v,700,{to:1900,ty:'bandpass'});for(let i=0;i<6;i++)this.osc(300+Math.random()*500,t+.08+i*.06,.07,.09*v,{w:'sine',to:900});break;
   case'rach':this.noise(t,.13,.42*v,2600,{to:7600,ty:'bandpass'});this.noise(t+.03,.20,.34*v,900,{to:320});this.osc(3100,t,.09,.05*v,{w:'sine',to:4700});for(let i=0;i<5;i++)this.noise(t+.16+i*.17+Math.random()*.05,.10,(.17-.026*i)*v,520+Math.random()*300,{to:210,ty:'bandpass'});break;
   case'giam':this.osc(104,t,.20,.72*v,{w:'sine',to:34});this.noise(t,.05,.55*v,1100,{to:300});for(let i=0;i<6;i++)this.noise(t+.008+i*.013+Math.random()*.01,.018,(.30-.03*i)*v,1500+Math.random()*1900,{ty:'bandpass'});this.noise(t+.03,.26,.34*v,560,{to:180});this.noise(t+.12,.16,.12*v,1300,{to:500,ty:'bandpass'});break;
   case'cham':this.osc(520,t,.7,.16*v,{w:'sine',to:62});this.noise(t,.7,.16*v,2600,{to:180});this.osc(48,t+.05,.8,.4*v,{w:'sine',to:36});break;
   case'nhanh':this.osc(70,t,.34,.18*v,{w:'sine',to:420});this.noise(t,.32,.14*v,300,{to:4200,ty:'bandpass'});break;
   case'ko':this.osc(220,t,.08,.25*v,{w:'triangle',to:70});this.noise(t+.03,.09,.3*v,900);this.osc(90,t+.12,.14,.24*v,{w:'sine',to:45});break;
   case'hurt':this.osc(330,t,.22,.22,{to:70});this.noise(t,.16,.4,1800,{to:300});break;
   case'alert':[784,1175,1568].forEach((f,i)=>this.osc(f,t+i*.055,.16,.16,{w:'p25',echo:1}));break;
   case'huh':this.osc(420,t,.09,.12*v,{w:'p25',to:520});this.osc(560,t+.1,.12,.12*v,{w:'p25',to:700});break;
   case'coin':[2100,2800,2350].forEach((f,i)=>this.osc(f,t+i*.07,.12,.09,{w:'p12',echo:1}));break;
   case'glass':for(let i=0;i<5;i++)this.osc(1800+Math.random()*2600,t+i*.03,.12,.07,{w:'p12'});this.noise(t,.2,.24,8000,{ty:'highpass'});break;
   case'door':this.noise(t,.12,.14*v,700);this.osc(110,t,.09,.08*v,{w:'triangle',to:80});break;
   case'pick':[660,990].forEach((f,i)=>this.osc(f,t+i*.06,.1,.13,{w:'p25'}));break;
   case'key':[523,659,784,1047].forEach((f,i)=>this.osc(f,t+i*.07,.18,.12,{w:'p25',echo:1}));break;
   case'mem':[587,698,880,1175,1397].forEach((f,i)=>this.osc(f,t+i*.12,.5,.1,{w:'triangle',echo:1}));break;
   case'reload':this.noise(t,.03,.2,3000);this.noise(t+.14,.04,.24,2200);break;
   case'dry':this.noise(t,.02,.2,2000);break;
   case'roll':this.noise(t,.18,.14,900,{to:300});break;
   case'step':if(G&&G.P&&G.kind)this.foot(surf(G.P.x,G.P.y),v,0);else this.foot('stone',v,0);break;
   case'power':this.osc(240,t,.7,.2,{w:'sawtooth',to:28});this.noise(t,.1,.3,3000);break;
   case'bark':this.osc(300,t,.09,.2*v,{w:'sawtooth',to:150});this.osc(280,t+.14,.09,.2*v,{w:'sawtooth',to:130});break;
   case'boom':this.noise(t,.5,.6,900,{to:80});this.osc(80,t,.5,.4,{w:'sine',to:28});break;
   case'die':[440,370,311,233,155].forEach((f,i)=>this.osc(f,t+i*.16,.34,.15,{w:'p25',echo:1}));break;
   case'win':[294,349,440,587,698,880].forEach((f,i)=>this.osc(f,t+i*.1,.5,.13,{w:'p25',echo:1}));break;
   case'cut':this.noise(t,.22,.34,6000,{to:900,ty:'bandpass'});this.osc(90,t+.2,.4,.3,{w:'sine',to:40});break;
   case'grab':this.noise(t,.14,.22,900,{to:300});this.osc(140,t+.05,.1,.12,{w:'triangle',to:80});break;
   case'radio':this.noise(t,.5,.12,2400,{ty:'bandpass'});[1100,1400].forEach((f,i)=>this.osc(f,t+i*.09,.07,.07,{w:'square'}));break;
   case'thunder':this.noise(t,2.6,.6,420,{to:60});this.osc(52,t,2,.3,{w:'sine',to:26});break;
   case'fireb':this.noise(t,3.2,.34,900,{to:240});break;
   case'splash':this.noise(t,1,.5,1600,{to:240});this.osc(110,t,.5,.2,{w:'sine',to:40});break;
   case'kinh':this.osc(1950,t,.10,.16,{w:'sine',to:1700});this.osc(3120,t,.07,.07,{w:'sine',to:2800});this.osc(420,t,.05,.22,{w:'triangle',to:240});break;case'heart':this.osc(58,t,.16,.6,{w:'sine',to:38});this.osc(52,t+.24,.18,.45,{w:'sine',to:34});break;
   case'whoosh':this.noise(t,.7,.26,300,{to:2400,ty:'bandpass'});break;
   case'buy':[660,880,1320].forEach((f,i)=>this.pluck(f,t+i*.07,.12,.7));break;
   case'talk':this.osc(180+Math.random()*50*v,t,.025,.035,{w:'square'});break;
   case'reng':for(let r=0;r<2;r++)for(let i=0;i<14;i++){const q=t+r*.62+i*.034;this.osc(i&1?1180:940,q,.05,.085*v,{w:'triangle',echo:1});this.osc(i&1?2950:2350,q,.035,.035*v,{w:'sine'})}break;
   case'keng':[1180,1764,2630,3950,5210].forEach((f,i)=>this.osc(f*(1+Math.random()*.004),t,[1.1,.8,.6,.35,.2][i],[.20,.13,.10,.06,.04][i]*v,{w:'sine',echo:1}));this.noise(t,.03,.4*v,6000);this.osc(150,t,.1,.25*v,{w:'triangle',to:70});break;
   case'thud':this.noise(t,.07,.55*v,700,{to:160});this.osc(120,t,.13,.42*v,{w:'sine',to:48});this.noise(t,.02,.25*v,4200);break;
   case'chup':this.noise(t,.018,.42,6400,{to:3000});this.noise(t+.075,.022,.34,4600,{to:1800});this.osc(1900,t+.02,.05,.05,{w:'square',to:1300});break;case'rac':this.noise(t,.03,.5,5200,{to:1500});this.noise(t+.045,.05,.42,3000,{to:700});this.osc(170,t+.05,.09,.22,{w:'triangle',to:60});break;
   case'dam':this.noise(t,.045,.22*v,5200,{to:2600,ty:'bandpass'});this.noise(t+.012,.13,.46*v,980,{to:260,ty:'bandpass'});this.osc(118,t+.01,.13,.42*v,{w:'sine',to:48});this.noise(t+.10,.14,.20*v,520,{to:210});break;
   case'page':this.noise(t,.16,.20,2600,{to:6400,ty:'bandpass'});this.noise(t+.12,.10,.12,5200,{to:2400,ty:'bandpass'});break;
   case'ui':this.osc(520,t,.05,.1,{w:'p25'});break}}
};
const SONG={
 title:{bpm:72,root:38,ch:[0,0,-4,-2],bv:.2,bl:7,pv:.13,pd:2.4,pdv:.055,
  bass:['0 . . . . . . . . . . . . . . .'],pads:[[0,7,15],[0,7,12],[-4,3,12],[-2,5,14]],
  plk:['12 . . . 15 . 12 . 10 . . . 7 . . .','5 . . . 7 . 10 . 7 . . . . . 3 .','12 . . . 15 . 17 . 19 . . . 17 . 15 .','12 . . . 10 . 7 . 5 . 3 . 0 . . .']},
 film:{bpm:58,root:38,ch:[0,-4,-7,-2],bv:.16,bl:9,pv:.1,pd:2.8,pdv:.065,bass:['0 . . . . . . . . . . . . . . .'],pads:[[0,7,15],[-4,3,12],[-7,5,12],[-2,5,10]],plk:['. . . . 12 . . . . . 15 . . . . .','10 . . . . . 7 . . . . . . . . .','. . . . 5 . . . 7 . . . . . . .','3 . . . . . 0 . . . . . . . . .']},
 grief:{bpm:104,root:38,ch:[0,0,1,-2],bv:.26,bl:3,pdv:.085,bass:['0 . . . . . 0 . . . . . . . . .'],pads:[[0,3,7],[0,3,8],[1,5,8],[-2,3,7]],dr:['t . . . . . t . . . . . . . . .']},
 base:{bpm:84,root:41,ch:[0,-3,-5,2],bv:.2,bl:4,pv:.1,pd:1.8,pdv:.045,bass:['0 . . . . . 7 . 0 . . . 5 . . .'],pads:[[0,4,9],[-3,4,9],[-5,2,9],[2,5,9]],plk:['12 . 9 . 7 . . . 4 . 7 . 9 . . .','9 . . 7 4 . . . 2 . 4 . 7 . . .','7 . 4 . 2 . . . 0 . 2 . 4 . . .','9 . 12 . 14 . . . 12 . 9 . 7 . . .']},
 sneak:{bpm:92,root:38,ch:[0,0,3,-2],bv:.3,bl:1.6,pv:.06,pd:1.6,pdv:.03,
  bass:['0 . . 0 . . . 0 . . 3 . . . -2 .','0 . . 0 . . . 0 . . 5 . 3 . . .'],pads:[[0,7],[0,7],[3,10],[-2,5]],
  plk:['. . . . . . . . . . . . . . . .','. . . . 12 . . . 10 . . . 7 . . .','. . . . . . . . . . . . . . . .','. . . . 5 . . . 7 . 3 . . . . .'],
  dr:['t . . . h . . . . . t . h . . .']},
 fight:{bpm:150,root:38,ch:[0,0,3,-2],bv:.33,bl:1.1,ll:1.6,lv:.06,av:.032,pdv:.03,pads:[[0,7,12],[0,7,15],[3,10,15],[-2,5,10]],
  bass:['0 0 12 0 0 12 0 0 0 0 12 0 10 0 7 0'],
  lead:['12 . . 15 . . 12 . 10 . 12 . 7 . . .','12 . . 15 . . 17 . 19 . 17 . 15 . 12 .'],
  arp:['0 3 7 12 7 3 0 3 7 12 7 3 0 3 7 10'],
  dr:['k . h . s . h k . k h . s . h h']},
 boss:{bpm:164,root:36,ch:[0,1,0,-2],bv:.34,bl:1.1,ll:1.8,lv:.065,av:.03,pdv:.04,pads:[[0,7,12],[1,8,13],[0,7,15],[-2,5,10]],
  bass:['0 . 0 12 . 0 0 . 0 . 0 12 . 0 13 12'],
  lead:['12 . 13 . 12 . . 7 . . 8 . 7 . 5 .','12 . 13 . 15 . . 17 . . 19 . 20 . 19 .','7 . 8 . 7 . . 5 . . 3 . 5 . 0 .','10 . . . 8 . . . 7 . . . 5 . 3 .'],
  arp:['0 7 12 7 0 7 12 7 1 7 13 7 1 7 13 7'],
  dr:['k . h k s . h . k k h . s . s h']},
 last:{bpm:126,root:38,ch:[0,-4,3,-2],bv:.32,bl:1.4,pv:.14,pd:1.4,av:.03,pdv:.055,pads:[[0,7,15],[-4,3,12],[3,10,15],[-2,5,14]],
  bass:['0 . 0 0 7 . 0 . 0 . 0 0 7 . 12 .'],
  plk:['12 . . . 15 . 12 . 10 . . . 7 . . .','5 . . . 7 . 10 . 7 . . . . . . .','12 . . . 15 . 17 . 19 . . . 17 . 15 .','12 . . . 10 . 7 . 5 . 3 . 0 . . .'],
  arp:['0 7 12 15 12 7 0 7 12 15 12 7 0 7 12 7'],
  dr:['k . h . s . h . k k h . s . h k']}
};
/* mặt sàn dưới chân */
function surf(x,y){if(!G)return'stone';const k=G.kind[id(x/T|0,y/T|0)]||'';if(k==='shop')return'wood';if(k==='carpet')return G.th===1?'tile':'carpet';if(k==='track')return'gravel';return['stone','tile','tile','gravel','wood','wet','wood','metal','wood'][G.th]||'stone'}
