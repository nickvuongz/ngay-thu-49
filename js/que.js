/* ===== XIN QUẺ TRƯỚC KHI ĐI ===== mỗi quẻ một điều được, một điều mất, dùng cho đúng một đêm. Không xin cũng được.
 Hai quẻ rút ra giữ nguyên tới khi qua đêm, nên rút lại không đổi */
const QUE={mua:['Quẻ Mưa','Mưa che tiếng guốc, súng ngại trời mưa.','Bước chân êm hẳn, chạy cũng khó nghe','Đạn ẩm, mỗi băng bớt một phần ba'],
 trang:['Quẻ Trăng','Trăng sáng nồi sôi, bóng dài hơn người.','Nồi nước sôi nhanh gần gấp đôi','Chúng nhìn ra bạn nhanh hơn'],
 gio:['Quẻ Gió','Nhẹ thì nhanh, nhẹ thì cũng dễ bay.','Chạy nhanh hơn hẳn','Bớt một nén nhang'],
 lua:['Quẻ Lửa','Lửa lớn đốt người, lửa lớn đốt tay.','Súng và đòn mạnh hơn một phần tư','Trúng một phát mất hai nén nhang'],
 bong:['Quẻ Bóng','Quen tối thì chói đèn.','Đứng chỗ tối gần như không ai thấy','Đứng dưới đèn thì lộ nhanh gấp rưỡi'],
 loc:['Quẻ Lộc','Tiền nhiều thì người giữ cũng nhiều công.','Cuối đêm được thêm bốn phần mười tiền','Lính nào cũng dai hơn một phần ba'],
 khach:['Quẻ Khách','Khách quen để lại món quà, dọn luôn mâm nhang.','Có món vũ khí lạ đặt sẵn gần cửa vào','Không có nén nhang nào để nhặt'],
 cho:['Quẻ Chó','Có bạn đi đường, có đứa hay sủa.','Có Mực đi theo giúp bạn cả đêm','Lâu lâu nó sủa, lính quanh đó nghe thấy'],
 lien:['Quẻ Liền','Tay này chưa xong, tay kia đã tới.','Nối đòn không tốn nhịp','Không làm chậm thời gian được']};
let QUE9=null;const quCo=k=>!!(QUE9&&G&&!XM&&QUE9.i===G.i&&QUE9.k===k);
function quRut(i){const q=SV.quR;if(q&&q.i===i)return q.k;const K=Object.keys(QUE).sort(()=>Math.random()-.5);SV.quR={i,k:K.slice(0,2)};save();return SV.quR.k}
function quXem(i){const k=quRut(i);AU.sfx('roll');panel(`<h2>Xin quẻ</h2><p>Lắc ống xăm, hai thẻ rơi ra. Lấy một, dùng cho đêm nay. Cuối đêm được thêm một ít tiền.</p><div class="its">${k.map(q=>`<button class="pk" id="q_${q}"><b>${QUE[q][0]}</b><span style="font-style:italic;opacity:.8">${QUE[q][1]}</span><span>Được: ${lc1(QUE[q][2])}.</span><i>${lc1(QUE[q][3])}.</i></button>`).join('')}</div><div class="menu">${btn('kq','Không lấy quẻ nào','alt')}</div>`,{...Object.fromEntries(k.map(q=>['q_'+q,()=>{QUE9={i,k:q};AU.sfx('cham');brief(i)}])),kq:()=>{QUE9=null;brief(i)}})}
{const b0=brief;brief=function(i){b0(i);if(LV[i].dream||SV.max<1&&i===0)return;if(QUE9&&QUE9.i!==i)QUE9=null;const o=$('df');if(!o)return;const d=document.createElement('div');d.className='opt';d.innerHTML=`<span>Quẻ đêm nay</span><button id="qx">${QUE9?QUE[QUE9.k][0]:'Xin quẻ'}</button>`;o.parentElement.after(d);if(QUE9){const p=document.createElement('p');p.className='qnote';p.textContent=`Được: ${lc1(QUE[QUE9.k][2])}. Mất: ${lc1(QUE[QUE9.k][3])}.`;d.after(p)}$('qx').onclick=()=>{AU.init();AU.sfx('ui');quXem(i)}}}
{const p0=perks;perks=function(){p0();if(!QUE9||XM)return;const k=QUE9.k;PK.gold=(PK.gold||1)*(k==='loc'?1.4:1.12);if(k==='mua'){PK.step=(PK.step||1)*.25;PK.magK=(PK.magK||1)*.67}else if(k==='trang'){PK.ulK=(PK.ulK||1)*1.8;PK.seen=(PK.seen||1)*1.35}else if(k==='gio'){PK.run=(PK.run||1)*1.18;PK.hp=(PK.hp||0)-1}else if(k==='lua')PK.dmg=(PK.dmg||1)*1.25;else if(k==='bong'){PK.dark=(PK.dark||1)*.45;PK.lit=(PK.lit||1)*1.5}}}
{const s0=start;start=function(i,cp){s0(i,cp);if(!G||XM||!QUE9||QUE9.i!==i)return;const k=QUE9.k,P=G.P;if(k==='loc')for(const e of G.E)if(!e.boss)e.hp*=1.33;if(k==='khach'){G.items=G.items.filter(o=>o.k!=='heal');if(!cp){const L=['kim','no','revol','matau'].filter(w=>!P.guns.includes(w)),w=L[Math.random()*L.length|0];if(w){let b=null;for(let r=26;r<70&&!b;r+=8)for(let a=0;a<12&&!b;a++){const x=P.x+Math.cos(a*.524)*r,y=P.y+Math.sin(a*.524)*r;if(!bad({x,y},x,y)&&los(P.x,P.y,x,y))b=[x,y]}if(b)G.items.push({k:'gun',w,x:b[0],y:b[1],n:GUN[w].mag*3})}}}
 if(k==='cho'){choAdd(P.x-10,P.y+8,{muc:1});G.quS=22}if(!cp)soon(1.6,()=>{if(MODE==='play')toast(QUE[k][0]+'. '+QUE[k][1],3.4)})}}
{const h0=hurt;hurt=function(n,w,b){return h0(quCo('lua')?n*2:n,w,b)}}
{const s0=slowKey;slowKey=function(){if(quCo('lien')){toast('Quẻ Liền: đêm nay không làm chậm thời gian được.',1.6);return}s0()}}
{const u0=more3Tick;more3Tick=function(dt){u0(dt);if(quCo('cho')&&G.quS!==undefined&&!G.fight){G.quS-=dt;if(G.quS<=0){G.quS=24+Math.random()*18;const c=(G.cho9||[]).find(q=>q.muc);if(c){AU.sfx('sua',.9);hear(c.x,c.y,86,'coin');FX('ring',c.x,c.y,{r:5,k:'coin'})}}}}}
{const e0=earn;earn=function(i,r,m){const g=e0(i,r,m);SV.quR=null;QUE9=null;return g}}
