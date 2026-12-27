/* ===== MÔ PHỎNG: màn chơi, va chạm, lính gác, người chơi, trùm. Đơn vị: 16 = một ô = một mét ===== */
const T=16,$=id=>document.getElementById(id);
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
let G=null,MODE='title',clock=0;
const LOOK0={streak:'#e9e4da',h:1.66,build:.4,leg:.55,sh:.5,waist:.4,hipw:.5,bust:.5,skin:'#f4cdb6',hair:'#1f1216',hairS:'ngan',eye:'#4a2a1c',eyeS:1,cant:.5,nose:.5,lipS:.5,jaw:.5,cheek:.5,lip:'#c4606a',liner:0,scar:0,outfit:'da',acc:'tang',c1:'',c2:''};
const SV={lv:0,max:0,mem:[0,0,0,0,0],best:Array(9).fill(0),kills:Array(9).fill(0),ko:Array(9).fill(0),diff:0,snd:1,ends:{},gold:0,own:{da:1},ups:{},look:{...LOOK0},gskin:'thep',gskins:{thep:1,den:1},q:-1,pix:0,sub:1,voice:1,rag:1,notes:{},paid:Array(9).fill(0),die:0,dieL:Array(9).fill(0),rev:{},ver:4};
const save=()=>{try{localStorage.setItem('ngay49',JSON.stringify(SV))}catch(e){}};
try{const o=JSON.parse(localStorage.getItem('ngay49')||'{}');Object.assign(SV,o);SV.look={...LOOK0,...(o.look||{})};if(!o.adult){/* gương mặt mới: ai còn để màu gốc cũ thì đổi theo */const k=SV.look;if(k.skin==='#f0c4a2')k.skin=LOOK0.skin;if(k.lip==='#b5494a')k.lip=LOOK0.lip}if(Object.keys(o).length&&o.ver!==4){/* bản lưu cũ 5 đêm: xếp lại theo 9 màn */const mp=[0,2,4,6,8],w=a=>{const r=Array(9).fill(0);(a||[]).forEach((v,i)=>{if(i<5)r[mp[i]]=v});return r};for(const k of['best','kills','ko','paid'])SV[k]=w(o[k]);SV.lv=mp[Math.min(4,o.lv||0)];SV.max=o.max>=5?9:mp[Math.min(4,o.max||0)];const N={};for(const k in o.notes||{}){const[a,b]=k.split('_');N[(mp[a]??a)+'_'+b]=1}SV.notes=N;SV.seenB={};SV.seenF={};SV.ver=4;SV.dieL=Array(9).fill(0);SV.rev={}}if(o.max>0&&o.gold===undefined)SV.gold=300*o.max}catch(e){}
const DIFF=[{n:'Báo thù',hp:5,see:1,bul:1,lead:.55},{n:'Kể chuyện',hp:8,see:.68,bul:.82,lead:.15},{n:'Ngày giỗ',hp:3,see:1.18,bul:1.12,lead:.85}];
const WL=1,WA=2,CR=3,LO=4,HI=6,TR=9;
const GUN={
 /* r1 = tầm chắc trúng, r2 = tầm xa nhất (16 = một mét); ngoài r1 sát thương giảm dần */
 pistol:{n:'Súng giảm thanh',mag:8,rate:.29,dmg:1,sp:.018,n0:1,r1:140,r2:220,noise:58,rel:1},
 shotgun:{n:'Hoa cải',mag:4,rate:.72,dmg:1,sp:.17,n0:7,r1:76,r2:128,noise:230,rel:1.6},
 smg:{n:'Tiểu liên',mag:26,rate:.085,dmg:.7,sp:.07,n0:1,r1:112,r2:200,noise:200,rel:1.4}};
const MAGE={gun:8,shot:4,armor:24};
/* nâng cấp ở căn cứ */
const UPS={noise:{n:'Ống giảm thanh dài',d:'Tiếng súng lục nhỏ đi 40%',g:'pistol',c:220},pmag:{n:'Băng đạn 12 viên',d:'Súng lục bắn 12 viên mới phải thay',g:'pistol',c:260},pdmg:{n:'Đạn nén',d:'Súng lục mạnh hơn 40%',g:'pistol',c:420},
 smag:{n:'Ống đạn 6 viên',d:'Hoa cải nạp được 6 viên',g:'shotgun',c:280},spel:{n:'Đạn ghém dày',d:'Thêm 3 viên bi mỗi phát',g:'shotgun',c:380},
 mmag:{n:'Hộp đạn 40 viên',d:'Tiểu liên bắn 40 viên mới phải thay',g:'smg',c:320},macc:{n:'Tay cầm trước',d:'Tiểu liên bớt giật một nửa',g:'smg',c:360},
 hp1:{n:'Nén nhang thứ sáu',d:'Chịu thêm được một phát đạn',g:'body',c:350},hp2:{n:'Nén nhang thứ bảy',d:'Chịu thêm một phát nữa',g:'body',c:700,need:'hp1'},shoe:{n:'Đế giày cao su',d:'Tiếng chân nhỏ đi 30%',g:'body',c:240},glove:{n:'Găng tay da',d:'Hạ gục nhanh gấp rưỡi',g:'body',c:300},ear:{n:'Tai thính',d:'Thấy bóng lính qua tường khi rón rén',g:'body',c:380}};
let PK={hp:0,coin:0,step:1,dark:1,drag:1,reload:1,take:1,seen:1,ghost:0,gold:1,tip:0};
function perks(){const p=(OUTFIT[SV.look.outfit]||{}).perk||{},u=SV.ups;PK={hp:(p.hp||0)+(u.hp1?1:0)+(u.hp2?1:0),coin:p.coin||0,step:(p.step||1)*(u.shoe?.7:1),dark:p.dark||1,drag:p.drag||1,reload:p.reload||1,take:(p.take||1)*(u.glove?.66:1),seen:p.seen||1,ghost:p.ghost||0,gold:p.gold||1,tip:p.tip||0};if(XM&&XM.perks)XM.perks()}
const mag=k=>k==='matau'?1:Math.max(1,Math.round(((k==='kim'&&SV.ups.vk1?15:GUN[k].mag)+(k==='pistol'&&SV.ups.pmag?4:k==='shotgun'&&SV.ups.smag?2:k==='smg'&&SV.ups.mmag?14:0))*(PK.magK||1)));
const FOE={gun:{hp:3,sp:29,run:56,cd:1},shot:{hp:4,sp:27,run:62,cd:1.5},armor:{hp:7,sp:24,run:44,cd:1.6},dog:{hp:2,sp:34,run:108,cd:1.1}};
const id=(x,y)=>y*G.W+x;
const tileAt=(x,y)=>x<0||y<0||x>=G.W||y>=G.H?WL:G.tiles[y*G.W+x];
const hyp=Math.hypot,ang=(a,b)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d};
/* cầu nối sang phần hình và tiếng (bỏ trống khi chạy thử không hình) */
const FX=(k,x,y,o)=>{if(typeof W3!=='undefined'&&W3)W3.fx(k,x/T,y/T,o||{})};
const blood=(x,y,n=1,a,self)=>FX('blood',x,y,{n,a,self});
const part2=(x,y,c,n,s=50)=>FX('spark',x,y,{c,n,s});
function solid(x,y,who){const t=tileAt(x,y);if(t===WL||t===WA||t===CR||t===LO||t===TR||t===8)return true;
 const d=G.dm[id(x,y)];if(!d)return false;
 if(d.k==='lock'||d.k==='khu')return true;if(d.k==='gate')return who!=='p'||(G.fight&&!G.won);return false}
function opq(x,y){const t=tileAt(x,y);if(t===WL||t===CR||t===TR)return true;const d=G.dm[id(x,y)];return!!d&&d.o<.5}
let hx=0,hy=0;
function ray(x0,y0,dx,dy,max,low=0){let tx=Math.floor(x0/T),ty=Math.floor(y0/T);const sx=dx>0?1:-1,sy=dy>0?1:-1,ax=Math.abs(dx)<1e-9?1e9:T/Math.abs(dx),ay=Math.abs(dy)<1e-9?1e9:T/Math.abs(dy);
 let mx=ax>1e8?1e9:(dx>0?(tx+1)*T-x0:x0-tx*T)/Math.abs(dx),my=ay>1e8?1e9:(dy>0?(ty+1)*T-y0:y0-ty*T)/Math.abs(dy),d=0;
 for(let i=0;i<80;i++){if(mx<my){d=mx;mx+=ax;tx+=sx}else{d=my;my+=ay;ty+=sy}if(d>=max)return max;if(opq(tx,ty)||(low&&d<low&&(tileAt(tx,ty)===LO||tileAt(tx,ty)===8))){hx=tx;hy=ty;return d}}return max}
const los=(x0,y0,x1,y1,low)=>{const d=hyp(x1-x0,y1-y0);return d<1||ray(x0,y0,(x1-x0)/d,(y1-y0)/d,d,low)>=d-.01};
const bad=(o,x,y)=>{const w=o.w||5,p=o.p?'p':'e';return solid(Math.floor((x-w)/T),Math.floor((y-4)/T),p)||solid(Math.floor((x+w)/T),Math.floor((y-4)/T),p)||solid(Math.floor((x-w)/T),Math.floor((y+3)/T),p)||solid(Math.floor((x+w)/T),Math.floor((y+3)/T),p)};
function mv(o,dx,dy){let hit=0;const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/4));dx/=n;dy/=n;
 for(let i=0;i<n;i++){if(!bad(o,o.x+dx,o.y))o.x+=dx;else hit|=1;if(!bad(o,o.x,o.y+dy))o.y+=dy;else hit|=2}return hit}
function clear(o,x1,y1){const d=hyp(x1-o.x,y1-o.y),n=Math.ceil(d/5);for(let i=1;i<=n;i++)if(bad(o,o.x+(x1-o.x)*i/n,o.y+(y1-o.y)*i/n))return false;return true}
function bfs(x0,y0,x1,y1,who='e'){const W=G.W,H=G.H,s=id(x0/T|0,y0/T|0),pv=new Int32Array(W*H).fill(-1);let gx=clamp(x1/T|0,0,W-1),gy=clamp(y1/T|0,0,H-1);
 /* đích nằm trong tường hay đồ vật: lấy ô kề bên nào tới được */let near=null;if(solid(gx,gy,who)){near=new Set();for(const[a,c]of[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]])if(!solid(gx+a,gy+c,who))near.add(id(gx+a,gy+c));if(!near.size)return null}
 let e=id(gx,gy);const q=[s];pv[s]=s;for(let h=0;h<q.length;h++){const c=q[h];if(near?near.has(c):c===e){e=c;break}const x=c%W,y=c/W|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+b)*W+x+a;if(pv[n]<0&&!solid(x+a,y+b,who)){pv[n]=c;q.push(n)}}}
 if(pv[e]<0)return null;const r=[];for(let c=e;c!==s;c=pv[c])r.push([(c%W)*T+8,(c/W|0)*T+9]);return r.reverse()}

/* họ đồ đạc của từng bối cảnh */
const TH3P=[0,1,2,3,4,5,6,7,4];
const GUARD=['Sơn','Trung','Phát','Hùng','Lộc','Đạt','Quý','Thắng','Bình','Cường'];
function load(i,cp){
 const D=LD(i),m=D.map,W=m[0].length,H=m.length;
 G={i,D,th:D.th,p:TH3P[D.th],W,H,t:0,tiles:new Uint8Array(W*H),kind:[],mk:{},dm:{},doors:[],lamps:[],items:[],E:[],cams:[],spots:[],B:[],parts:[],rings:[],tele:[],gas:[],hides:[],water:[],nades:[],mks:[],trail:[],trT:0,camp:0,cax:0,cay:0,miss:18,sq:{lx:0,ly:0,vx:0,vy:0,t:-99,rt:0,nade:5,pts:[],end:0,call:-99},key:false,power:0,slow:0,shake:0,flash:0,fight:false,won:false,alarm:0,dl:[],thr:[],fly:null,pw:0,frz:0,efg:null,cb:null,th3:D.skin?{...TH3[D.th],...D.skin}:TH3[D.th],st:{kills:0,ko:0,spot:0,time:0,mem:0,alarm:0,hit:0,sh0:0,cam:0,dog:0,tip:0},seen:cp?cp.seen:{},boss:null,gx:cp?.gx};
 let start=[2,2];const near=(x,y)=>{for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]]){const c=(m[y+b]||'')[x+a];if(c===':'||c==='_')return c}return'.'};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let c=m[y][x],k=y*W+x,t=0,fl=c;const X=x*T+8,Y=y*T+9;
  if(!'.:_'.includes(c))fl=near(x,y);
  if(c==='#')t=WL;else if(c==='~'){t=WA;G.water.push([x,y])}else if(c==='%')t=CR;else if(c==='=')t=LO;else if(c==='['){t=TR}else if(c==='"'){t=HI;G.hides.push([x,y])}
  else if('+/>'.includes(c)){const d={x,y,k:c==='+'?'n':c==='/'?'lock':'gate',o:0,v:m[y][x-1]==='#'||m[y][x+1]==='#'||'+>'.includes(m[y][x+1])||'+>'.includes(m[y][x-1])?0:1};if((m[y-1]||'')[x]==='#'&&(m[y+1]||'')[x]==='#')d.v=1;G.dm[k]=d;G.doors.push(d)}
  else if(c==='*')G.lamps.push({x:X,y:Y,on:1,fl:rnd(9)});
  else if(c==='&')G.items.push({k:'key',x:X,y:Y});else if(c==='$')G.items.push({k:'ammo',x:X,y:Y});else if(c==='!')G.items.push({k:'heal',x:X,y:Y});else if(c==='?')G.items.push({k:'mem',x:X,y:Y});
  else if(c==='@')start=[X,Y];else if(/[a-zA-Z0-9]/.test(c)||c>='\uE000')G.mk[c]=[X,Y];
  G.tiles[k]=t;G.kind[k]=fl===':'?'carpet':fl==='_'?'track':(D.mode||x>=(D.W0||1e9)||y>=(D.H0||1e9)?0:D.th===0&&y>=(D.wdy||26)||D.th===5&&y>=(D.wdy||28)||D.th===8&&y<8)?'shop':''}
 // đấu trường: loang từ vị trí trùm
 const Z=G.mk.Z,ar=G.arena=new Uint8Array(W*H),q=[(Z[1]/T|0)*W+(Z[0]/T|0)];ar[q[0]]=1;while(q.length){const c=q.pop();for(const n of[c+1,c-1,c+W,c-W]){const t=G.tiles[n];if(n<0||n>=W*H||ar[n]||G.dm[n]||t===WL||t===TR||t===WA)continue;ar[n]=1;q.push(n)}}
 if(D.th===4&&!D.mode)for(let k=0;k<W*H;k++)if(ar[k])G.kind[k]='shop';
 G.acells=[];for(let k=0;k<W*H;k++)if(ar[k]&&!G.tiles[k])G.acells.push([(k%W)*T+8,(k/W|0)*T+9]);
 const P=G.P={p:1,x:start[0],y:start[1],a:-1.57,hp:DIFF[SV.diff].hp+PK.hp,max:DIFF[SV.diff].hp+PK.hp,vx:0,vy:0,act:null,sneak:false,roll:0,rcd:0,inv:0,cd:0,rel:0,step:0,anim:0,mv:0,lit:0,hid:0,drag:null,busy:0,tail:[],guns:[...D.guns],gun:D.guns[0]||'',am:{pistol:[mag('pistol'),24],shotgun:[mag('shotgun'),8],smg:[mag('smg'),52]},coin:Math.max(1,D.coin+PK.coin),cmax:Math.max(1,D.coin+PK.coin),tmps:{},kk:0,unseen:0};
 if(D.mode&&D.goal)ar.fill(0);
 for(const[t,r,a]of D.foes){const F=FOE[t],pts=[...r].map(c=>G.mk[c]);G.E.push({t,x:pts[0][0],y:pts[0][1],hp:F.hp,a:a!==undefined?a*Math.PI/180:0,ha:a!==undefined?a*Math.PI/180:null,rt:pts,ri:0,s:'patrol',tm:rnd(1),det:0,cd:rnd(.6,1.2),lost:0,lx:0,ly:0,stun:0,bub:'',bt:0,anim:rnd(9),mv:0,fl:0,sp:F.sp,mag:MAGE[t]||8,acc:0,cs:'',ct:0,vo:G.E.length%3,no:G.E.length+1,kt:9})}
 for(const[c,a,s]of D.cams||[])G.cams.push({x:G.mk[c][0],y:G.mk[c][1]-6,a0:a*Math.PI/180,sw:s*Math.PI/180,a:a*Math.PI/180,det:0,on:1,cd:0});
 for(const[a,b,r]of D.spots||[])G.spots.push({a:G.mk[a],b:G.mk[b],r,x:0,y:0,p:rnd(6),det:0,cd:0});
 G.boss={boss:1,t:D.boss,x:Z[0],y:Z[1],hp:1,mh:1,a:1.57,s:'idle',tm:0,act:'walk',det:0,anim:0,mv:0,fl:0,stun:0,bub:'',bt:0,vis:1,once:{},rt:[Z],hpX:0};if(!D.goal)G.E.push(G.boss);else{G.boss.none=1;G.boss.vis=0}
 G.E.forEach((e,k)=>e.gn=GUARD[(k*3+i*5)%10]);
 {const rv=SV.rev&&SV.rev[i];if(rv&&!D.goal){const e=G.E.find(e=>e.gn===rv&&!e.boss&&e.t!=='dog');if(e){e.rk=1;e.hp+=2;e.sp*=1.1}}}
 for(const[x,y]of D.fires||[])G.gas.push({x:x*T+8,y:y*T+9,r:15,t:1,d:1e9,fire:1,st:1});
 if(D.npc){const q=G.mk[D.npc[1]];G.npc={npc:1,t:D.npc[0],x:q[0],y:q[1],a:D.npc[2]*Math.PI/180,hx:q[0],hy:q[1],civ:1,sn:0,s:'idle',bt:0,det:0,anim:0,mv:0,fl:0,act:null,vis:1}}
 if(cp){P.x=cp.x;P.y=cp.y;P.hp=Math.min(P.max,Math.max(cp.hp,SV.diff?6:3));P.am=JSON.parse(cp.am);P.am.pistol[1]=Math.max(P.am.pistol[1],16);P.coin=Math.max(2,cp.coin);G.key=cp.key;G.st={...cp.st};
  G.items=G.items.filter(o=>!cp.took.includes(o.x+','+o.y));G.took=[...cp.took];cp.foes.forEach((f,k)=>{if(f){const e=G.E[k];if(!e)return;e.s=f[0];e.x=f[1];e.y=f[2];e.found=f[3];e.kt=9}});
  G.doors.forEach((d,k)=>{if(cp.dr[k])d.k=cp.dr[k]});G.lamps.forEach((l,k)=>{l.on=cp.lp[k]});G.cams.forEach((c,k)=>{c.on=cp.cm[k]})}
 else G.took=[];
 (D.npos||[]).forEach(([x,y],n)=>{const o={k:'note',n,x:x*T+8,y:y*T+9};if(!G.took.includes(o.x+','+o.y))G.items.push(o)});
 lampGrid();relit();if(cp){G.yd=cp.yd;G.voiD=cp.voiD||{}}else G.voiD={};G.cp=cp||snap()}
function snap(){const P=G.P;return{x:P.x,y:P.y,hp:P.hp,am:JSON.stringify(P.am),coin:P.coin,key:G.key,st:{...G.st},took:[...G.took],foes:G.E.map(e=>e.s==='ko'||e.s==='dead'?[e.s,e.x,e.y,e.found]:0),dr:G.doors.map(d=>d.k),lp:G.lamps.map(l=>l.on),cm:G.cams.map(c=>c.on),seen:G.seen,yd:G.yd,voiD:{...(G.voiD||{})}}}
function checkpoint(){G.cp=snap();toast('Đã lưu',1.4)}


/* đèn: phần luật chơi chỉ cần biết ô nào sáng */
const LR=84;
function lampGrid(){for(const L of G.lamps){L.g={};const R=6,cx=L.x/T|0,cy=L.y/T|0;for(let y=cy-R;y<=cy+R;y++)for(let X=cx-R;X<=cx+R;X++){const a=X*T+8,b=y*T+8,D=hyp(a-L.x,(b-L.y)*1.12);if(X>=0&&y>=0&&X<G.W&&y<G.H&&D<LR&&los(L.x,L.y,a,b))L.g[y*G.W+X]=1-D/LR}}}
function relit(){const l=G.light=new Float32Array(G.W*G.H);if(G.power<=0)for(const L of G.lamps)if(L.on)for(const k in L.g)if(L.g[k]>l[k])l[k]=L.g[k];FX('relit',0,0)}
const lightAt=(x,y)=>G.light[id(x/T|0,y/T|0)]||0;
function breakLamp(L){if(!L.on)return;L.on=0;relit();AU.sfx('glass');FX('glass',L.x,L.y,{h:2.1});hear(L.x,L.y,62,'coin');const e=near1(L.x,L.y,150,o=>o.s==='sus');if(e)bark(e,'lamp')}
