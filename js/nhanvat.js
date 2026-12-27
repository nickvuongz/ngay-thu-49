/* ===== NHÂN VẬT CHƠI ĐƯỢC (khách sạn) =====  mỗi người một món đồ, một tuyệt chiêu, một tật */
const NV={
 lam:{n:'Lam',v:'Nấu mì, đòi nợ',d:'Món nào cũng dùng được. Tự chọn tuyệt chiêu và mang theo một phép.',pas:'Mỗi lượt được đổi lá bùa thêm một lần',guns:['pistol'],hp:0,tro:0,ul:null},
 khoi:{n:'Khôi',v:'Em trai Lam, rửa bát',d:'Vào cửa chỉ có mã tấu. Không cần đạn, lao vào là chém.',pas:'Hạ được một người thì lăn lại được ngay',guns:['matau'],hp:1,tro:30,ul:'song',run:1.08,look:()=>({...BOSSL.khoi,outfit:'da',c1:'#2b3f52',c2:'#1c1e26',acc:'khong'})},
 ngan:{n:'Madame Ngân',v:'Chủ vũ trường',d:'Kim tẩm thuốc, chân không tiếng, máu thì mỏng.',pas:'Ai đang ngấm thuốc mà trúng đòn thì nằm luôn',guns:['kim','pistol'],hp:-1,tro:55,ul:'mua',step:.45,look:()=>({...BOSSL.ngan})},
 trach:{n:'Trạch',v:'Người giữ chó',d:'Hoa cải, da dày, chân chậm. Không bao giờ đi một mình.',pas:'Mực đi theo, cứ vài giây lại quật ngã một người',guns:['shotgun'],hp:2,tro:80,ul:'muc',run:.93,look:()=>({...BOSSL.trach})}};
/* nhân vật đang dùng: chỉ đổi trong khách sạn kiểu mới */
const NVK=()=>typeof RG!=='undefined'&&RG&&RG.v===2&&(XM===MODES.ks||REP)&&NV[RG.nv]&&RG.nv!=='lam'?NV[RG.nv]:null;
const nvLook=()=>{const n=NVK();return n?n.look():null};
/* lời của từng người trong lượt chơi */
const nvSay=(k,p=1)=>{const n=RG&&RG.v===2&&RG.nv,L=n&&NVL[n]&&NVL[n][k];if(!L||Math.random()>p||ME.sp||ME.q.length)return 0;meSay([L[Math.random()*L.length|0][0],L[0][1],null,n],.12);return 1};
function nvQuip(k,p=1){if(!NVK())return false;if(G&&!(G.nvT>G.t)&&Math.random()<p*.7){const m=k==='tuyet'?'tuyet':/^mt|lia|dau2|soi/.test(k)?'giet':'';if(m&&nvSay(m))G.nvT=G.t+15}return true}
{const m0=meSay;meSay=function(l,w){if(l&&NVK()&&l[3]!==RG.nv&&MODE!=='panel')return;m0(l,w)};const b0=AU.bark;AU.bark=function(k,...a){if(NVK()&&(k==='lamhurt'||k==='lam_k')){if(k==='lamhurt'&&RG.nv!=='ngan')AU.sfx('huh',.9);if(RG.nv!=='ngan'||k==='lam_k')return}return b0.call(this,k,...a)}}
/* chỉ số */
{const p0=MODES.ks.perks;MODES.ks.perks=function(){p0.call(this);const n=NVK();if(!n)return;const o=(OUTFIT[SV.look.outfit]||{}).perk||{};/* đồ của Lam không tính cho người khác */if(o.run)PK.run=(PK.run||1)/o.run;PK.hp+=n.hp-(o.hp||0);if(n.run)PK.run=(PK.run||1)*n.run;if(n.step)PK.step*=n.step}}
/* tật riêng */
{const f0=fell;fell=function(e,k){f0(e,k);const n=NVK();if(n&&RG.nv==='khoi'&&G.P){G.P.rcd=0}}}
{const h0=hit;hit=function(e,d,b){if(NVK()&&RG.nv==='ngan'&&e.trung&&!e.boss&&b)d*=6;h0(e,d,b)}}
