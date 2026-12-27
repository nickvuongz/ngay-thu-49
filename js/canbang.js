/* ===== CÂN LẠI TRÒ CHƠI =====  tiền khó kiếm hơn và có chỗ tiêu, càng mạnh thì lính càng gắt, thêm một mức khó trên cùng */
Object.assign(DIFF[0],{tay:2,w:1,ne:.22,hpk:1,bk:1,hoi:16});Object.assign(DIFF[1],{tay:1,w:1.35,ne:0,hpk:.85,bk:.62,hoi:6});Object.assign(DIFF[2],{tay:3,w:.82,ne:.40,hpk:1.25,bk:1.28,hoi:28});
DIFF.push({n:'Không ai về',hp:3,see:1.3,bul:1.24,lead:1,tay:4,w:.66,ne:.58,hpk:1.5,bk:1.6,hoi:45});
/* sức của người chơi, 0 tới 1: đếm đồ đã nâng và chiêu đã học */
const UY=()=>{const u=Object.keys(UPS).filter(k=>SV.ups[k]).length/Object.keys(UPS).length,o=typeof SKS==='function'?Object.keys(SKFIX().own||{}).filter(k=>SKFIX().own[k]&&SKT[k]).reduce((a,k)=>a+SKT[k][2],0)/40:0;return Math.min(1,u*.6+o*.55)},UYK=()=>UY()*[.6,0,1,1.4][SV.diff];
/* ---------- giá ---------- */
const g10=(v,k=10)=>Math.max(k,Math.round(v/k)*k);
for(const k in UPS)UPS[k].c=g10(UPS[k].c*1.75);for(const k in OUTFIT)if(OUTFIT[k].cost)OUTFIT[k].cost=g10(OUTFIT[k].cost*1.45);for(const k in GSK)if(GSK[k][1]>0)GSK[k][1]=g10(GSK[k][1]*1.7);
for(const a of ACH)a[3]=g10(a[3]*.35);SDG.forEach((s,i)=>s[1]=[40,70,110,170,280][i]||s[1]);for(const k of KEO)if(k)k[1]=g10(k[1]*.45,5);
/* tiền mỗi đêm: lần đầu được nhiều, chơi lại thì ít dần */
const LUONG=[150,170,190,210,230,250,280,100,360];
earn=function(i,r,m){const f=!((SV.paid[i]||0)&1),l=SV.lap=SV.lap||{},n=f?LUONG[i]||150:(LUONG[i]||150)*Math.max(.08,.26-.05*(l[i]||0)),mm=m&&!((SV.paid[i]||0)&2)?60:0;if(!f)l[i]=(l[i]||0)+1;SV.paid[i]=(SV.paid[i]||0)|1|(m?2:0);const g=g10((n+mm)*(PK.gold||1));SV.gold+=g;return g};
/* chú Tư cộng lại sổ: bản lưu cũ đang thừa tiền thì trừ bớt, một lần */
if(!SV.eco12){const o=SV.gold|0;SV.eco12=o>500?[o,500+Math.round((o-500)*.3/10)*10]:1;if(SV.eco12!==1)SV.gold=SV.eco12[1];SV.eco12b=SV.eco12!==1?1:0}
/* ---------- túi đồ mang theo ---------- */
const TUI={pb:['Phong bì','Đưa cho cảnh sát tham, khỏi mặc cả',60,3],dan:['Hộp đạn','Vào đêm với nhiều đạn hơn',35,3],bm:['Ổ bánh mì','Còn một nén nhang thì tự lấy ra ăn, hồi hai nén',45,2],giap:['Áo độn giấy','Chặn hai phát đạn đầu tiên',90,1]};
const TU=()=>SV.tui||(SV.tui={});let TUIX=null;
{const t0=tabs;tabs=function(){t0();if(BS.tab!=='up')return;const h=`<h3>Mang theo đêm sau</h3><div class="its">${Object.entries(TUI).map(([k,[n,d,c,m]])=>{const q=TU()[k]||0;return`<div class="it"><b>${n} <i class="sl9">${q}/${m}</i></b><span>${d}</span>${q>=m?'<em>Đầy túi</em>':`<button class="mini${SV.gold<c?' no':''}" data-tui="${k}">${money(c)} đồng</button>`}</div>`}).join('')}</div><h3>Nâng cấp giữ mãi</h3>`;$('bpan').insertAdjacentHTML('afterbegin',h);$('bpan').querySelectorAll('[data-tui]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.tui,c=TUI[k][2],P=$('bpan'),sc=P.scrollTop;AU.init();if(SV.gold<c){toast('Chưa đủ tiền. Còn thiếu '+money(c-SV.gold)+' đồng.',2);AU.sfx('dry');return}SV.gold-=c;TU()[k]=(TU()[k]||0)+1;AU.sfx('buy');save();tabs();P.scrollTop=sc})}}
{const s=document.createElement('style');s.textContent='.sl9{font-style:normal;color:var(--vang);margin-left:4px}';document.head.append(s)}
{const l0=load;load=function(i,cp){l0(i,cp);if(REP||!G||!G.P||G.D.dream)return;const P=G.P;/* khách sạn, đấu trùm, bài hằng ngày không dùng túi */if(XM===MODES.ks||XM&&XM.noT||XM&&XM.arc||typeof MODES.tru!=='undefined'&&XM===MODES.tru){return}
 const key=i+'|'+(XM?XM.name:'');if(!cp&&(!TUIX||TUIX.key!==key)){const t=TU();TUIX={key,dan:t.dan||0,giap:t.giap||0,bm:t.bm||0};t.dan=t.giap=t.bm=0;save()}if(!TUIX||TUIX.key!==key)return;
 if(!cp){P.am.pistol[1]+=20*TUIX.dan;P.am.shotgun[1]+=5*TUIX.dan;P.am.smg[1]+=36*TUIX.dan;for(const k of['revol','no'])if(P.am[k])P.am[k][1]+=4*TUIX.dan}P.giay9=cp&&cp.giay9!==undefined?cp.giay9:TUIX.giap*2;P.bm9=cp&&cp.bm9!==undefined?cp.bm9:TUIX.bm;if(G.cp){G.cp.giay9=P.giay9;G.cp.bm9=P.bm9;if(!cp)G.cp.am=JSON.stringify(P.am)}}}
{const s0=snap;snap=function(){const s=s0();if(G&&G.P){s.giay9=G.P.giay9||0;s.bm9=G.P.bm9||0}return s}}
{const o0=openBase;openBase=function(){TUIX=null;o0();if(SV.eco12b&&MODE==='base'){SV.eco12b=0;save();soon9(1.2,()=>{toast(`Chú Tư cộng lại sổ: hồi trước cộng thừa cho cháu nhiều quá. Từ ${money(SV.eco12[0])} còn ${money(SV.eco12[1])} đồng.`,6);meSay(['Kế toán mà cộng nhầm à?|Có lợi cho ai thì hiểu.','nghi','khoanh'],.8);ME.bt=6})}}}
const soon9=(t,f)=>setTimeout(()=>MODE==='base'&&f(),t*1000);
/* áo độn giấy, bánh mì tự ăn */
{const h0=hurt;hurt=function(n,why,by){const P=G.P;if(P.giay9>0&&!(P.inv>0||P.roll>0||P.hp<=0||G.god||G.won)&&!(P.par>0&&by&&by.x!==undefined&&hyp(by.x-P.x,by.y-P.y)<36)){P.giay9--;P.inv=.7;AU.sfx('page',1.4);AU.sfx('thud');FX('puff',P.x,P.y,{c:'#f3e6c4'});G.shake=Math.max(G.shake,.14);toast(P.giay9?'Áo giấy đỡ được một phát. Còn một lớp.':'Áo giấy rách rồi.',1.4);return false}return h0(n,why,by)}}
{const u0=update;update=function(dt){const g=G;u0(dt);if(G!==g||!G||REP||MODE!=='play')return;const P=G.P;if(P.bm9>0&&P.hp===1&&P.hp<P.max&&!(P.inv>.05)&&!(P.busy>0)&&(P.bmt=(P.bmt||0)+dt)>1.1){P.bmt=0;P.bm9--;P.hp=Math.min(P.max,P.hp+2);AU.sfx('pick');FX('heal',P.x,P.y);toast('Cắn vội ổ bánh mì. Hồi hai nén nhang.',1.8)}else if(P.hp!==1)P.bmt=0}}
/* ---------- lính theo sức người chơi ---------- */
{const l0=load;load=function(i,cp){l0(i,cp);if(!G||REP||G.D.dream||XM&&(XM.arc||XM.noT))return;const d=DIFF[SV.diff],k=d.hpk*(1+.65*UYK());for(const e of G.E)if(!e.boss&&e.t!=='bve'&&e.t!=='chin'&&!(e.s==='dead'||e.s==='ko')){e.hp*=e.t==='dog'?Math.min(1.5,k):k;if(!e.ha&&e.sp)e.sp*=1+.10*UYK()}}}
{const s0=spawn;spawn=function(t,c){s0(t,c);const e=G.E[G.E.length-1];if(e&&!e.boss)e.hp*=DIFF[SV.diff].hpk*(1+.5*UYK())}}
/* trần sức mạnh: cộng dồn tới đâu cũng không quá mức này */
{const p0=perks;perks=function(){p0();const rg=typeof RG!=='undefined'&&RG&&XM===MODES.ks;PK.take=Math.max(PK.take,rg?.5:.58);if(PK.dmg)PK.dmg=Math.min(PK.dmg,rg?2.6:1.9);if(PK.run)PK.run=Math.min(PK.run,rg?1.45:1.3)}}
/* bị đạp hoài thì biết đường gồng: cú thứ hai trong bảy giây chỉ làm loạng choạng, không rơi súng */
{const s0=shove;shove=function(e,a,st,door){const gong=e.da9>G.t&&e.s==='combat'&&!door&&!(G.P.shd)&&SV.diff!==1;s0(e,a,gong?Math.min(st,.55):st,door);if(gong){e.stun=Math.min(e.stun,.55);if(e.dis>0){e.dis=0;if(G.fly&&!(G.fly.t>0))G.fly=null}if(e.kv){e.kv[0]*=.45;e.kv[1]*=.45}}e.da9=G.t+7}}
