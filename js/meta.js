/* ===== LAM BIẾT CÓ BẠN Ở ĐÓ =====
 Đứng yên một lúc thì Lam tự làm việc riêng, lâu hơn thì quay ra nói chuyện với người chơi. Chạm bất kỳ nút nào là quay lại chơi ngay. */
const ME={idle:0,k:0,on:0,ph:'',t:0,a:0,g:null,gt:0,fid:0,n:0,cd:0,q:[],sp:0,txt:'',wt:0,dr:0,sn:[],rl:[],al:0,sub:0,ti:0,bi:0,bt:0,tk:0,hx:0,hy:0};
const mt=()=>SV.mt||(SV.mt={n:{},skip:0,last:0});
/* cử chỉ: trả về phần dáng thay cho dáng đứng, t = giây kể từ lúc bắt đầu */
const wn=(t,a,b,e=.35)=>sm(a,a+e,t)*(1-sm(b-e,b,t));
const GEST={
 im:()=>({}),
 go:t=>{const k=wn(t,0,2.1),h=t>.35&&t<1.35?Math.max(0,Math.sin((t-.35)*18.8)):0;return{r:[lp(-.2,-.05,k),lp(-.5,.02,k),lp(.04,.37+.05*h,k)],rpx:-.7,rpy:-.9,sx:.10*k,cx:.05*k,l:[lp(.2,.206,k),lp(-.5,-.382,k),lp(.05,.016,k)],lpx:1,lpy:-.42,lpz:-.80,hs:{fist:sm(.25,.6,k)},hr:k>.3?[.10,.55,.85,.30,-.8,.5]:null}},
 chong:t=>({...POSE.chong,hrz:.05,hx:.02,fl:[.15,0,.07,0,.32],fr:[-.10,0,-.02,0,-.2],dz:.07}),
 khoanh:t=>({...POSE.khoanh,hrz:.04,hx:.018,fl:[.13,0,.06,0,.32],fr:[-.10,0,-.03,0,-.2]}),
 nghieng:t=>{const k=sm(0,.5,t);return{l:[.06,-.385,-.165],r:[-.05,-.375,-.185],lpx:.8,lpy:-.2,lpz:-.6,rpx:-.8,rpy:-.2,rpz:-.6,dz:.26*k,cz:.07*k,sx:.04*k,hrz:.05*k,fl:[.09,0,.06,0,.15],fr:[-.09,0,-.03,0,-.15],hl:[-.85,-.4,-.05,.0,.1,-1],hr:[.85,-.4,-.05,0,.1,-1]}},
 vay:t=>{const k=wn(t,0,2.2),w=Math.sin(t*11)*k;return{r:[lp(-.2,-.235,k)+.045*w,lp(-.5,.10,k),lp(.03,.20,k)],rpx:lp(-.55,-.5,k),rpy:-1,rpz:-.25,dz:-.10*k,hs:{open:k},hr:k>.25?[.10+.38*w,.98,.05,.05,0,1]:null}},
 vuon:t=>{const k=wn(t,.1,2.6,.6);return{l:[lp(.2,.030,k),lp(-.5,-.02,k),lp(.04,.47,k)],r:[lp(-.2,-.030,k),lp(-.5,-.035,k),lp(.04,.475,k)],lpx:.8,lpy:-.5,lpz:-.2,rpx:-.8,rpy:-.5,rpz:-.2,sx:.16*k,cx:.16*k,dx:-.06*k,hz:-.05*k,cz:.05*Math.sin(t*2.2)*k,hl:k>.3?[-.98,.10,.12,0,-.1,1]:null,hr:k>.3?[.98,.16,.12,0,-.1,1]:null}},
 thi:t=>{const k=sm(0,.35,t);return{r:[lp(-.2,-.012,k),lp(-.5,.088,k),lp(.04,.200,k)],rpx:-.75,rpy:-.9,rpz:.05,sx:.10*k,cx:.06*k,hy:-.03*k,dz:.05*k,dx:.04*k,l:[.206,-.382,.016],lpx:1,lpy:-.42,lpz:-.80,hl:POSE.chong.hl,hs:{point:k},hr:k>.4?[.06,.97,-.16,.80,0,-.60]:null}},
 nghe:t=>{const k=wn(t,0,3.4);return{r:[lp(-.2,-.185,k),lp(-.5,.145,k),lp(.04,.06,k)],rpx:-1,rpy:-.75,rpz:.15,dz:-.20*k,cz:-.05*k,dy:.10*k,hr:k>.3?[.22,.95,-.12,.35,.05,.93]:null}},
 mui:t=>{const k=wn(t,0,3.2);return{r:[lp(-.2,-.030,k),lp(-.5,.030,k),lp(.04,.205,k)],rpx:-.75,rpy:-.95,rpz:.05,dx:.10*k,sx:.04*k,dz:.06*k,l:[lp(.2,-.02,k),lp(-.5,-.235,k),lp(.05,.175,k)],hl:k>.3?[-.8,.15,-.4,-.3,.2,-.9]:null,hs:{point:k*.55},hr:k>.3?[.22,.90,-.30,.55,.15,-.80]:null}},
 khan:t=>{const k=wn(t,0,2.0,.4),j=Math.sin(t*9)*.012*k;return{l:[lp(.2,.165,k),lp(-.5,.185+j,k),lp(.04,.085,k)],r:[lp(-.2,-.165,k),lp(-.5,.185-j,k),lp(.04,.085,k)],lpx:.9,lpy:-.8,lpz:.15,rpx:-.9,rpy:-.8,rpz:.15,dx:.14*k,cx:.04*k,hl:k>.3?[-.20,.95,-.18,-.95,-.1,-.25]:null,hr:k>.3?[.20,.95,-.18,.95,-.1,-.25]:null}},
 phui:t=>{const k=wn(t,0,1.3,.22),s=Math.sin(t*17)*.035;return{l:[lp(.2,.030,k),lp(-.5,-.235+s,k),lp(.04,.27,k)],r:[lp(-.2,-.040,k),lp(-.5,-.225-s,k),lp(.04,.275,k)],dx:.25*k,hs:{open:k*.6},hl:k>.2?[-.35,.35,.85,-.9,-.1,-.3]:null,hr:k>.2?[.35,.35,.85,.9,-.1,-.3]:null}},
 nhin:t=>{const k=wn(t,0,3.2,.5);return{dy:.65*Math.sin(t*1.9)*k,cy:.18*Math.sin(t*1.9)*k}},
 xom:t=>{const k=sm(0,.8,t);return{hy:-.50*k,sx:.34*k,cx:.10*k,dx:-.32*k,l:[lp(.2,.09,k),lp(-.5,-.30,k),lp(.04,.30,k)],r:[lp(-.2,-.09,k),lp(-.5,-.30,k),lp(.04,.30,k)],fl:[.15,.03,.10,.45,.45],fr:[-.15,.03,.08,.45,-.45]}}
};
const FIDG=['khan','nhin','vuon','phui','khoanh','chong'];
/* lấy câu ít dùng nhất trong nhóm */
function mePick(k,rand){const L=META[k],n=mt().n;let b=0,bs=1e9;L.forEach((_,i)=>{const s=(n[k+i]||0)*10+(rand?Math.random()*8:i*.1);if(s<bs){bs=s;b=i}});n[k+b]=(n[k+b]||0)+1;return L[b]}
/* nói một câu với người chơi: phụ đề riêng, không có tên người nói */
function meSay(l,wait=0){if(!l)return;ME.q.push([l,clock+wait]);}
function meTalk(){if(ME.sp&&(clock>AU.sayEnd+.45||AU.sayT!==ME.txt)){ME.sp=0;$('me').classList.remove('on')}
 const q=ME.q[0];if(!q||ME.sp||clock<q[1]||loading||FM||TK||PAN||['dead','wait','film','talk'].includes(MODE))return;if(AU.cs&&clock<AU.sayEnd)return;ME.q.shift();const l=q[0];ME.sp=1;AU.sayT=ME.txt=l[0];AU.say(l[3]||'lam',l[0]);$('me').textContent=l[0];enSub($('me'),l[3]||'lam',l[0]);$('me').classList.add('on');$('hint').hidden=true;hT=0;ME.lm=l[1];if(l[2]&&GEST[l[2]]){ME.g=l[2];ME.gt=0}}
function meHush(){ME.q.length=0;if(ME.sp){ME.sp=0;AU.stopSay();$('me').classList.remove('on')}}
/* câu xen ngang lúc đang chơi, không dừng, không đổi máy quay */
function aside(k,o={}){if(!G||clock<ME.cd&&!o.f||G.al>0||G.fight||G.D.dream&&!o.f)return false;const once=o.once;if(once){const s=G.meS=G.meS||{};if(s[k])return false;s[k]=1}ME.cd=clock+22;meSay(o.i!==undefined?META[k][o.i]:mePick(k),o.w||0);return true}
const meLive=()=>{const P=G.P;return!!(Math.abs(IN.x)>.12||Math.abs(IN.y)>.12||IN.fire||IN.coin||js||P.busy>0||P.roll>0||P.act||P.rel>0||P.drag||G.cine||P.ex>0)};
/* chọn hướng quay mặt có chỗ đặt máy */
function meSpot(){const P=G.P,free=(y)=>{const dx=Math.sin(y),dy=Math.cos(y);if(ray(P.x,P.y,dx,dy,40)<34)return 0;for(const r of[9,17,25])if(solid((P.x+dx*r)/T|0,(P.y+dy*r)/T|0,'p'))return 0;return 1};for(const y of[.25,-.25,.7,-.7,1.2,-1.2,1.8,-1.8,2.5,-2.5,3.1])if(free(y))return y;return null}
function meStart(){const y=meSpot(),P=G.P;ME.on=1;ME.n++;ME.t=0;ME.a=y;ME.side=Math.random()<.5?-1:1;ME.saidAt=-1;ME.cnt=0;ME.flat=y===null}
function meEnd(){if(!ME.on)return;ME.on=0;ME.g=null;ME.idle=0;ME.fid=0;meHush();calmT=0}
/* gọi mỗi khung khi đang chơi, trước khi đặt dáng */
function mePlay(dt){const P=G.P;ME.gt+=dt;
 // gọi người chơi khi có chuyện buồn cười
 if(MODE==='play'){const m=hyp(IN.x,IN.y);if(m>.7&&!P.sneak&&!(P.busy>0)&&!P.mv0){const v=hyp(P.x-ME.hx,P.y-ME.hy);ME.wt=v<.12?ME.wt+dt:Math.max(0,ME.wt-dt*3);if(ME.wt>2.4){ME.wt=-6;aside('tuong')}}else ME.wt=Math.max(0,ME.wt-dt);ME.hx=P.x;ME.hy=P.y;
  if(P.sneak!==ME.sk){ME.sk=P.sneak;ME.sn=ME.sn.filter(t=>clock-t<3.2);ME.sn.push(clock);if(ME.sn.length>6){ME.sn=[];aside('ngoi')}}
  const rl=P.roll>0;if(rl&&!ME.rr){ME.rl=ME.rl.filter(t=>clock-t<6.5);ME.rl.push(clock);if(ME.rl.length>4){ME.rl=[];aside('lan')}}ME.rr=rl;
  const A=P.am[P.gun],f=IN.fire&&A&&!A[0]&&!A[1];if(f&&!ME.ff){if(++ME.dr>3){ME.dr=0;aside('can')}}ME.ff=f;
  if(ME.al>0&&G.al===0&&!G.fight&&P.hp>0)aside('thoat',{once:1,w:1.2});ME.al=G.al;
  if(P.coin===0&&ME.co>0)aside('xu',{once:1,w:1});ME.co=P.coin}
 // đứng yên
 const det=G.E.reduce((a,e)=>Math.max(a,!e.boss&&act(e)?e.det:0),0),safe=MODE==='play'&&!G.fight&&G.al===0&&P.hp>0&&det<.10&&!G.won,mv=!TOUCH&&(Math.abs(MX-(ME.mx||0))+Math.abs(MY-(ME.my||0))>5);ME.mx=MX;ME.my=MY;const live=meLive()||mv||P.sneak!==ME.sk2||P.gun!==ME.gn;ME.sk2=P.sneak;ME.gn=P.gun;
 if(live||!safe){if(ME.on)meEnd();else if(live&&ME.sp&&ME.pv)meHush();ME.idle=0;ME.fid=0;ME.pv=0;if(!ME.sp)ME.g=null}else ME.idle+=dt;
 if(!ME.on&&ME.idle>5.5&&ME.idle<11&&!ME.fid&&!P.sneak){ME.fid=1;ME.g=FIDG[(ME.fi=(ME.fi||0)+1)%FIDG.length];ME.gt=0}
 if(!ME.on&&ME.idle>11.5&&!ME.sp){meStart();ME.pv=1}
 if(ME.on){ME.t+=dt;if(ME.saidAt<0&&ME.t>.9||ME.saidAt>=0&&!ME.sp&&!ME.q.length&&clock>ME.saidAt+9.5&&ME.cnt<4){const near=G.E.some(e=>!e.boss&&act(e)&&e.t!=='dog'&&hyp(e.x-P.x,e.y-P.y)<95),i=G.i,S=G.meS=G.meS||{};let l;if(G.D.dream)l=S.noi?null:META.noi[7];else if(near&&!S.gan){S.gan=1;l=mePick('gan')}else if(!S.noi)l=META.noi[i]||mePick('idle',1);else if(P.lit&&!S.den){S.den=1;l=META.den[0]}else l=mePick('idle',1);S.noi=1;ME.cnt++;ME.saidAt=clock;if(l){meSay(l);meTalk();const d=setInterval(()=>{if(!ME.on||!ME.sp){clearInterval(d);ME.saidAt=clock}},200)}}
  if(!ME.sp&&ME.gt>3.8&&ME.g&&ME.g!=='xom'){ME.g=ME.cnt>=3?'xom':ME.gt>7?FIDG[Math.random()*FIDG.length|0]:'im';if(ME.g!=='im')ME.gt=0}
  if(ME.g==='go'&&ME.sp)for(const k of[.43,.77,1.10])if(ME.gt>=k&&ME.gt-dt<k){AU.sfx('kinh');meRing()}}
 ME.k=lp(ME.k,ME.on&&!ME.flat&&ME.t>.05?1:0,1-Math.exp(-dt*(ME.on?2.6:7)));if(ME.k<.004)ME.k=0;document.body.classList.toggle('melive',ME.k>.25)}
/* gõ lên mặt kính màn hình */
function meRing(){const e=$('mering');e.style.animation='none';void e.offsetWidth;e.style.animation='mr .7s ease-out'}
/* sau khi đặt dáng: nhìn vào máy quay, mấp máy môi */
function meFace(h,cam){const S=h.S;if(ME.sp){S.talk=AU.level();S.vis=AU.vis();S.mood=ME.lm||'dua'}else if(ME.on){S.talk=0;S.vis=null;S.mood='tinh'}if(cam&&ME.k>.3)gaze(h,cam.position)}
/* máy quay bay từ trên cao xuống trước mặt */
function meCam(){const W=W3,k=ME.k;if(k<=0||ME.a===null)return 0;const c=W.cam,e=k*k*(3-2*k),P=G.P,h=W.P,H=h.headPos(v3()),tall=GFX.h>GFX.w,D=tall?1.42:1.62,y=ME.a+.16*ME.side+Math.sin(clock*.35)*.05,p=v3(H.x+Math.sin(y)*D,H.y-.03,H.z+Math.cos(y)*D),q0=c.quaternion.clone(),p0=c.position.clone(),f0=c.fov;c.position.copy(p);c.lookAt(H.x+(tall?0:.16*ME.side*Math.cos(y)),H.y-(tall?.20:.10),H.z-(tall?0:.16*ME.side*Math.sin(y)));const q1=c.quaternion.clone();c.position.lerpVectors(p0,p,e);c.position.y+=Math.sin(e*3.1416)*.35;c.quaternion.slerpQuaternions(q0,q1,e);c.fov=lp(f0,vfov(34),e);c.updateProjectionMatrix();W.hero.intensity=lp(W.hero.intensity,3.4,e);W.hero.color.set('#ffe4cc');W.hero.position.set(H.x+Math.sin(y+.7)*1.3,H.y+.55,H.z+Math.cos(y+.7)*1.3);if(e>.4){for(const m of W.cones)m.visible=false;W.rg.visible=false;W.al.visible=false;for(const o of ovs)o.el.hidden=true;$('ret').hidden=true}if(e>.6)U.uHole.value.w=0;return e}

/* ----- màn hình chính: đứng ngắm lâu thì Lam quay lại ----- */
function meTitle(dt,c){const h=ST&&ST.A.lam;if(!h)return;ME.ti+=dt;if(ME.ti>9&&!ME.on){ME.on=2;ME.t=0;ME.cnt=0;ME.saidAt=-9}if(ME.on===2){ME.t+=dt;ME.gt+=dt;if(ME.t>1.5&&!ME.sp&&!ME.q.length&&ME.cnt<3&&clock>ME.saidAt+4.5){meSay([...META.nen[ME.cnt],ME.cnt===1?'im':'chong']);ME.cnt++;ME.saidAt=clock+2.5}if(ME.cnt>=3&&!ME.sp&&ME.t>24)meTitleEnd()}
 ME.k=lp(ME.k,ME.on===2?1:0,1-Math.exp(-dt*(ME.on?1.5:4)));const k=ME.k,e=k*k*(3-2*k);h.root.rotation.y=Math.PI*(1-sm(.05,.75,k));h.S.over=ME.on===2&&ME.g?P=>GEST[ME.g](ME.gt):null;if(ME.sp){h.S.talk=AU.level();h.S.vis=AU.vis();h.S.mood=ME.lm}else{h.S.talk=0;h.S.vis=null}if(e>.01){const H=h.headPos(v3()),tall=GFX.h>GFX.w,q0=c.quaternion.clone(),p0=c.position.clone(),p=v3(H.x+.28,H.y+.02,H.z+(tall?1.9:1.8));c.position.copy(p);c.lookAt(H.x+(tall?0:-.42),H.y-(tall?.18:.08),H.z);const q1=c.quaternion.clone();c.position.lerpVectors(p0,p,e);c.quaternion.slerpQuaternions(q0,q1,e);c.fov=lp(c.fov,tall?46:34,e);c.updateProjectionMatrix();if(k>.4)gaze(h,c.position);ST.fill.intensity=2.2*e;ST.fill.color.set('#ffd2ae');ST.fill.position.copy(c.position).add(v3(.5,.35,0))}else ST.fill.intensity=0;document.body.classList.toggle('metitle',k>.3)}
function meTitleEnd(){if(ME.on===2){ME.on=0;meHush();ME.g=null}ME.ti=0}
addEventListener('pointerdown',()=>{if(MODE==='title')meTitleEnd();ME.bi=0},true);addEventListener('keydown',()=>{if(MODE==='title')meTitleEnd();ME.bi=0},true);

/* ----- căn cứ: chọc vào Lam thì Lam trả lời ----- */
function mePoke(){if(!BS||ME.sp)return;const n=BS.pk=(BS.pk||0)+1,l=META.cham[Math.min(META.cham.length-1,n-1)];meSay(l);ME.bt=4.5;if(n>=META.cham.length)BS.pk=0}
function meBase(dt,h,c){ME.gt+=dt;ME.bt=Math.max(0,ME.bt-dt);ME.bi+=dt;if(ME.bi>17&&!ME.sp&&!BS.ch){BS.ch=1;meSay(META.chon[0]);ME.bt=5}
 const tk=ME.sp;h.S.talk=tk?AU.level():0;h.S.vis=tk?AU.vis():null;h.S.mood=tk?ME.lm:'';h.S.over=ME.g&&(tk||ME.gt<3.6)&&BS.tab!=='gun'?P=>GEST[ME.g](ME.gt):null;if(!tk&&ME.gt>3.8)ME.g=null;if(tk||ME.bt>0)gaze(h,c.position);else h.S.gx=h.S.gy=0}
/* lời chào khi về căn cứ: tuỳ giờ giấc và bạn vắng mặt bao lâu */
function meHello(){const m=mt(),now=Date.now(),d=(now-(m.last||now))/36e5,hr=new Date().getHours();let l=null;if(!ME.hi){ME.hi=1;if(d>96)l=META.lau[1];else if(d>18)l=META.lau[0];else if(hr<4&&m.kh!==new Date().toDateString()){m.kh=new Date().toDateString();l=META.khuya[0]}else if(hr>=5&&hr<8&&m.sg!==new Date().toDateString()){m.sg=new Date().toDateString();l=META.sang[0]}}if(!l&&ME.bo){l=META.bo[ME.bo>1?1:0];ME.bo=0}m.last=now;save();if(l){meSay(l,1.2);ME.bt=6}}
/* bỏ qua phim nhiều lần thì Lam dỗi */
function meSkip(){const m=mt();m.skip=(m.skip||0)+1;if(m.skip===2)ME.bo=1;else if(m.skip===6)ME.bo=2}
/* bộ đồ lạ thì lính cũng nói câu lạ */
const meBark=(e,k)=>{const o=SV.look.outfit,b='v_'+o;if(!BARK[b]||e.t==='dog')return k;const s=G.meS=G.meS||{},n=s[b]||0;if(n>1||(o==='tang')!==(k==='spot'))return k;s[b]=n+1;return b};
