/* ===== LÀM NÓNG CẢNH =====
 Khung đầu tiên của mỗi cảnh vẽ thử mọi thứ một lần (kể cả thứ đang ở ngoài khung hình, và vài vật mẫu của thứ chưa xảy ra: mảnh sơn, mặt cắt, vụ nổ)
 để máy dựng sẵn bộ đổ bóng lúc màn che còn đang kéo, khỏi khựng giữa trận */
const AMX=[];/* mỗi mục: hàm trả về vật mẫu (Object3D) gắn tạm vào cảnh */
function amNong(s,c){const r=GFX.r;if(!r)return;const F=[],V=[],G9=new Set,T9=[];if(W3&&s===W3.sc)for(const f of AMX){try{const o=f();if(o){for(const q of[].concat(o)){q.position.set(W3.cx||0,-3,W3.cz||0);s.add(q);T9.push(q)}}}catch(e){console.warn('am',e)}}
 s.traverse(o=>{if(o.isLight)for(let q=o;q;q=q.parent)G9.add(q)});
 s.traverse(o=>{if(o.isLight||G9.has(o)&&o!==s)return;if(o.frustumCulled){o.frustumCulled=false;F.push(o)}if(!o.visible){o.visible=true;V.push(o)}});
 try{r.setRenderTarget(GFX.rt);if(r.shadowMap)r.shadowMap.needsUpdate=true;r.render(s,c)}finally{for(const o of F)o.frustumCulled=true;for(const o of V)o.visible=false;for(const o of T9)o.removeFromParent();if(r.shadowMap)r.shadowMap.needsUpdate=true}}
{const r0=renderFrame;renderFrame=function(s,c,o){if(s&&s.userData&&!s.userData.am9){s.userData.am9=1;try{amNong(s,c)}catch(e){console.warn('amNong',e)}}r0(s,c,o)}}
/* vật mẫu giữ sống mãi để bộ đổ bóng không bị bỏ đi rồi dựng lại */
let AMK=null;
AMX.push(()=>{const h=W3.P;if(!h||!h.mats)return null;if(AMK&&AMK.q===GFX.q)return AMK.L;const L=[],g=new THREE.PlaneGeometry(.1,.1),n=g.attributes.position.count,A=(k,s,f)=>g.setAttribute(k,new THREE.Float32BufferAttribute(Array.from({length:n*s},f),s));A('color',3,()=>1);A('gloss',1,()=>.3);A('hdir',3,(_,i)=>i%3===2?1:0);A('bp',3,()=>1);
 const ad=(m,c)=>{const q=new THREE.Mesh(g,m);q.castShadow=!!c;q.receiveShadow=!!c;L.push(q)};
 for(const[m,t]of[[h.mats[0],.42],[h.mats[1]],[h.mats[2]]])if(m)ad(litMat({map:m.map,side:THREE.DoubleSide},{char:1,bp:1,...(t?{toon:t}:{})}),1);
 ad(lacq());ad(lacq(),1);for(const c of[0,1]){const q=new THREE.InstancedMesh(g,c?litMat({side:THREE.DoubleSide},{gloss:.6}):lacq(),1);q.setMatrixAt(0,new M4());q.castShadow=true;L.push(q)}if(typeof manhMau==='function')L.push(manhMau());AMK={q:GFX.q,L};return L});
AMX.push(()=>[W3.dm1,W3.dm2,W3.dm3].filter(Boolean).map(m=>new THREE.Mesh(new THREE.PlaneGeometry(.1,.1),m)));
AMX.push(()=>{W3.fx('ring',-900,-900,{r:1,k:'shot'});return null});
