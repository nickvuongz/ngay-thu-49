/* ===== BỘ DỰNG HÌNH: vật liệu chung, bản đồ ánh sáng đèn, hậu kỳ điện ảnh ===== */
const GFX={q:1,scale:1,w:1,h:1,film:0};
const U={ // biến dùng chung cho mọi vật liệu
 uLM:{value:null},uLD:{value:null},uLMs:{value:new THREE.Vector4(1,1,0,0)},uLMk:{value:0},
 uRim:{value:new THREE.Color('#5f7fb0')},uRimD:{value:new THREE.Vector3(-.4,.5,-.75).normalize()},uT:{value:0},
 uHole:{value:new THREE.Vector4(0,0,0,0)},uWet:{value:0},uFold:{value:null}};
/* L sáng: mỗi điểm trong màn tra 2 ảnh: uLM = màu và cường độ đèn, uLD = hướng tới đèn */
/* mặt vỡ như mặt nạ sơn mài: chỗ bị giẫm thì lõm vào, nứt thành mảnh, mảnh rụng thì lộ lõi đỏ, mép viền vàng. uNc: tâm đầu, uNd: hướng bị ép */
const NATV=`#include <begin_vertex>
if(uNat>0.){vec3 q9=position-uNc;float w9=(1.-smoothstep(.15,.215,length(q9*vec3(1.,.85,1.))))*smoothstep(-.145,-.075,q9.y);if(w9>0.){float t9=dot(q9,-uNd);vec3 ci=floor((position+3.)*27.),pr=q9+uNd*t9;float h9=fract(sin(dot(ci,vec3(12.98,78.23,37.71)))*43758.54);float f9=mix(.46,1.,smoothstep(-.1,.7,-uNd.z));transformed+=uNd*max(0.,t9+.025)*uNat*.66*w9*f9;transformed+=uNd*h9*.020*uNat*w9*smoothstep(-.01,.05,t9);transformed+=pr*.17*uNat*w9*smoothstep(-.10,.04,t9);transformed+=uNd*.042*uNat*w9*exp(-dot(pr,pr)*150.)*smoothstep(.0,.05,t9);}}`;
const NATF=`if(uFb>0.||uNat>0.){vec3 q9=vBP-uNc;float w9=1.-smoothstep(.118,.165,length(q9*vec3(1.,.80,1.)));if(w9>0.){float fr=smoothstep(-.03,.06,q9.z),hg=ty==2.||ty==6.?1.:0.,da=ty==1.||ty==3.||ty==4.||ty==5.?1.:0.;vec3 p9=vBP+3.;
 if(uNat>0.&&da>.5){vec3 g=p9*25.+vn3(p9*31.)*.55,gi=floor(g),gf=fract(g),bi=gi,b2=gi;float f1=9.,f2=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 o=vec3(float(x),float(y),float(z)),c=gi+o,r=o+vec3(h31(c+1.7),h31(c+5.1),h31(c+9.3))-gf;float d=dot(r,r);if(d<f1){f2=f1;b2=bi;f1=d;bi=c;}else if(d<f2){f2=d;b2=c;}}
  float e=sqrt(f2)-sqrt(f1),sd=smoothstep(-.05,.035,dot(q9,-uNd)),k=uNat*w9*sd,mi=step(h31(bi+21.),k*.60),m2=step(h31(b2+21.),k*.60),cr=(1.-smoothstep(.022,.045,e))*step(.05,k),gd=m2*(1.-mi)*(1.-smoothstep(.10,.135,e))*step(.05,k);
  if((ty==4.||ty==3.)&&mi>.5)skG=.3;vec3 core=mix(vec3(.30,.010,.012),vec3(.050,.002,.004),smoothstep(.0,.30,e)*.75+vn3(p9*46.)*.35);diffuseColor.rgb=mix(diffuseColor.rgb,core,mi);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.004,.006),cr*(1.-mi));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.47,.13),gd*.95);skG=max(skG,mi*.58);natN=min(.9,k*1.2);gd9=gd*.8;}
 if(uFb>0.){float n=vn3(p9*17.)*.60+vn3(vec3(p9.x*62.,p9.y*8.,p9.z*62.))*.40,ly=smoothstep(.10,-.10,q9.y)*.10+smoothstep(.03,.0,abs(q9.x+.012*sin(p9.y*70.)))*.14*smoothstep(.05,.0,q9.y),bv=n*.80+fr*.16+ly,th=1.10-uFb*.92,b9=smoothstep(th,th+.05,bv);vec3 cq=p9*58.,cj=floor(cq);float cd=length(fract(cq)-.5+(vec3(h31(cj+3.),h31(cj+7.),h31(cj+11.))-.5)*.5);b9=max(b9,step(1.-min(uFb,.6)*.34*(.3+fr),h31(cj))*smoothstep(.40,.26,cd));b9*=w9*(hg>.5?.72:ty==4.?0.:.96)*(1.-gd9);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.235,.008,.011),vec3(.060,.003,.005),smoothstep(th+.03,th+.30,bv)),b9);skG=max(skG,b9*.62*(1.-hg));}}}`;
function litMat(o={},k={}){const m=new THREE.MeshLambertMaterial({vertexColors:true,...(k.char&&GFX.q>0?{alphaToCoverage:true}:{}),...o});const A2=k.char&&GFX.q>0;const my={uFl:{value:0},uGl:{value:k.gloss??-1},uSpec:{value:k.spec??1},...(k.char?{uBl:{value:0},uBw:{value:new THREE.Vector4(0,1.1,0,9)},uFb:{value:0},uNat:{value:0},uNc:{value:new THREE.Vector3(0,1.5,0)},uNd:{value:new THREE.Vector3(0,0,-1)}}:{})};m.userData.u=my;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,my);
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
varying vec3 vWP;varying vec3 vWN;varying float vGl;${k.bp?'attribute vec3 bp;':''}${k.char?'attribute float gloss;attribute vec3 hdir;varying vec3 vHT;varying vec3 vBP;uniform float uNat;uniform vec3 uNc,uNd;':''}uniform float uGl;uniform float uT;`)
  .replace('#include <begin_vertex>',k.char&&!k.bp?NATV:'#include <begin_vertex>')
  .replace('#include <project_vertex>',(k.wind?`{vec4 w0=modelMatrix*(
#ifdef USE_INSTANCING
instanceMatrix*
#endif
vec4(0.,0.,0.,1.));float s=max(0.,position.y);transformed.x+=sin(uT*1.7+w0.x*2.1+w0.z*1.3)*.09*s*s*${k.wind.toFixed(2)};transformed.z+=cos(uT*1.3+w0.x*1.7)*.05*s*s;}`:'')+'\n#include <project_vertex>')
  .replace('#include <skinnormal_vertex>',k.char?`#include <skinnormal_vertex>
#ifdef USE_SKINNING
vHT=mat3(modelMatrix)*(skinMatrix*vec4(hdir,0.)).xyz;
#else
vHT=hdir;
#endif`:'#include <skinnormal_vertex>')
  .replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
q=modelMatrix*q;vWP=q.xyz;vec3 nn=objectNormal;
#ifdef USE_INSTANCING
nn=mat3(instanceMatrix)*nn;
#endif
vWN=normalize(mat3(modelMatrix)*nn);}
vGl=${k.char?'uGl>=0.?uGl:gloss;vBP='+(k.bp?'bp':'position'):'max(uGl,0.)'};`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWP;varying vec3 vWN;varying float vGl;
uniform sampler2D uLM,uLD;uniform vec4 uLMs;uniform float uLMk,uFl,uT,uSpec,uWet;uniform vec3 uRim,uRimD;uniform vec4 uHole;${k.char?`uniform sampler2D uFold;uniform float uBl,uFb,uNat;uniform vec4 uBw;uniform vec3 uNc,uNd;float natN=0.,gd9=0.;varying vec3 vBP;varying vec3 vHT;float h31(vec3 p){p=fract(p*.3183+vec3(.1,.2,.3));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float vn3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}float gToon=0.;float toonL(float d){return mix(clamp(d,0.,1.),.06+.80*smoothstep(-.10,.10,d),gToon);}float hs1(float n){return fract(sin(n*12.9898)*43758.5453);}float ign(){return fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));}`:''}`)
  .replace('#include <map_fragment>',k.char?`float ty=floor(vGl+.001),skG=vGl-ty,hr=.5,cvA=1.;
#ifdef USE_MAP
{vec4 tx=texture2D(map,vMapUv);float fh=texture2D(uFold,vMapUv).r;
if(ty<1.){if(tx.a<.5)discard;diffuseColor.rgb*=tx.rgb*mix(1.,.74+.52*fh,${(k.fold??1).toFixed(2)});}else if(ty==1.||ty==3.){diffuseColor.rgb*=tx.rgb;if(ty==1.)skG=vGl>1.3?.55:tx.a;}else if(ty>=5.){diffuseColor.rgb*=tx.rgb*(ty==5.&&skG<.4?1.138*1.138:1.);if(ty==6.){${A2?'if(tx.a<.04)discard;cvA=tx.a;':'if(tx.a<.45)discard;'}}}gToon=ty==1.||ty>=5.?1.:${(k.toon??.0).toFixed(2)};}
{float fw=fwidth(vMapUv.x);
if(ty==2.){float id=floor(vMapUv.x);hr=mix(hs1(id),.5,clamp(fw*.7-.25,0.,1.));float cut=.80+.22*hr;{float a=smoothstep(cut+.05,cut-.07,vMapUv.y);if(skG<.3&&skG>.2){float ff=clamp(fw*1.6-.3,0.,1.),c2=.10+.85*hs1(floor(vMapUv.x*2.7)+3.);a=mix(smoothstep(c2+.16,c2-.10,vMapUv.y),smoothstep(1.,.15,vMapUv.y),ff);}${A2?'if(a<.03)discard;cvA=a;':'if(a<ign())discard;'}}diffuseColor.rgb*=.70+.62*hr;}
else if(ty==4.){float low=step(4.5,vGl),uu=vMapUv.x*mix(30.,20.,low),h=hs1(floor(uu)),y=vMapUv.y/(.60+.40*h)*(1.+1.5*smoothstep(.25,.85,abs(dot(normalize(vNormal),normalize(vViewPosition))))),c=abs(fract(uu)-.5+(h-.5)*.5*vMapUv.y),wd=mix(.52,.05,clamp(y,0.,1.)),fq=fw*mix(30.,20.,low);float a=1.-smoothstep(wd-.03,wd+.06+fq*.6,c);a=max(a,(1.-smoothstep(.08,.30,vMapUv.y))*(1.-low));a*=step(y,1.)*(1.-low*.5);${A2?'if(a<.03)discard;cvA=a;':'if(a<.15+.7*ign())discard;'}diffuseColor.rgb=vec3(.035,.020,.018);}}
if(uBl>0.&&(ty<2.||ty==5.&&skG<.4)){/* máu loang từ đúng chỗ bị thương, chảy xuống nhiều hơn chảy lên */float wd9=length((vBP-uBw.xyz)*vec3(1.05,vBP.y<uBw.y?.56:1.55,1.)),ub=uBw.w>8.?uBl:uBl*(1.18*smoothstep(uBw.w,uBw.w*.30,wd9));if(ub>.02){vec3 q=vBP+3.;float n=vn3(q*6.)*.42+vn3(q*15.)*.30+vn3(q*37.)*.18+vn3(vec3(q.x*34.,q.y*6.,q.z*34.))*.16,hb=smoothstep(.35,1.15,vBP.y)*(1.-.55*smoothstep(1.42,1.5,vBP.y))*(.72+.28*smoothstep(-.02,.10,vBP.z));float th=1.02-ub*(ty==5.?.40:.60),bv=n*.86+hb*.34,bm=smoothstep(th,th+.07,bv)*.95;vec3 cq=q*44.,ci=floor(cq);float cr=h31(ci),cd=length(fract(cq)-.5+(vec3(h31(ci+3.),h31(ci+7.),h31(ci+11.))-.5)*.5);bm=max(bm,step(1.-ub*.16*(.4+hb),cr)*smoothstep(.36,.24,cd)*.92);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.150,.005,.008),vec3(.050,.003,.005),smoothstep(th+.03,th+.24,bv)),bm);skG=max(skG,bm*.40);}}
${NATF}
#endif`:'#include <map_fragment>')
  .replace('#include <lights_lambert_pars_fragment>',k.char?THREE.ShaderChunk.lights_lambert_pars_fragment.replace('saturate( dot( geometryNormal, directLight.direction ) )','toonL( dot( geometryNormal, directLight.direction ) )'):'#include <lights_lambert_pars_fragment>')
  .replace('#include <normal_fragment_maps>',k.char?`#include <normal_fragment_maps>
#ifdef USE_MAP
if(ty<1.){float h0=texture2D(uFold,vMapUv).r;vec2 dH=vec2(texture2D(uFold,vMapUv+dFdx(vMapUv)).r-h0,texture2D(uFold,vMapUv+dFdy(vMapUv)).r-h0)*${(.020*(k.fold??1)).toFixed(4)};vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;vec3 gd=sign(dt)*(dH.x*r1+dH.y*r2);normal=normalize(abs(dt)*normal-gd);}
else if(ty>=5.){vec3 fw9=normalize((viewMatrix*vec4(vHT,0.)).xyz+1e-5);normal=normalize(mix(normal,fw9,.42*smoothstep(-.1,.5,dot(normal,fw9))));}
else if(ty==2.){vec3 tv=normalize((viewMatrix*vec4(vHT,0.)).xyz+1e-5);normal=normalize(normal+cross(tv,normal)*(hr-.5)*.55);}
#endif
if(natN>0.){vec3 fn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));if(dot(fn,normal)<0.)fn=-fn;normal=normalize(mix(normal,fn,natN));}`:'#include <normal_fragment_maps>')
  .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
${k.lamp?`if(uHole.w>0.&&uHole.w<5.){vec2 d=vWP.xz-uHole.xz;float r=length(vec2(d.x*1.1,(d.y-1.15)*.9));float th=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(r<.95&&th>r*r*.9+.06)discard;}`:''}${k.hole?`if(uHole.w>0.){vec2 d=vWP.xz-uHole.xz;float z=d.y;if(z>.1&&z<2.6&&vWP.y>.12){float r=length(vec2(d.x,(z-1.)*.6))/uHole.w;float th=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(r<1.&&th>r*r*r+.02)discard;}}`:''}`)
  .replace('#include <opaque_fragment>',`
{vec3 N=inverseTransformDirection(normal,viewMatrix);vec3 Vv=normalize(cameraPosition-vWP);float nv=clamp(dot(N,Vv),0.,1.);float gl=${k.char?'skG':'vGl'};${k.char?'float isH=ty==2.?1.:0.,isS=ty==1.||ty>=5.?1.:0.;vec3 Th=normalize(vHT+1e-5);float hsh=(hr-.5)*.22;if(ty==4.||ty>=5.)gl=0.;':''}
#ifdef USE_MAP
${k.wet?'float pud=texture2D(map,vMapUv*.13+.37).g;float wt=uWet*smoothstep(.38,.62,pud);gl=max(gl,wt);diffuseColor.rgb*=1.-wt*.35;':''}
#endif
if(uLMk>0.){vec2 uv=(vWP.xz+N.xz*.34+uLMs.zw)*uLMs.xy;vec3 L=texture2D(uLM,uv).rgb;vec2 D=texture2D(uLD,uv).xy*2.-1.;L=L*(.3+.7*L)*3.1*uLMk;
 vec3 Ld=normalize(vec3(D.x*3.2,max(.25,2.3-vWP.y),D.y*3.2));float w=${k.char?'clamp(dot(N,Ld)*.52+.48,0.,1.);w*=w*.4+.6;w=mix(w,.34+.62*smoothstep(-.04,.22,dot(N,Ld)),gToon);':'clamp(dot(N,Ld)*.72+.28,0.,1.);'}L*=smoothstep(3.6,1.2,vWP.y);
 outgoingLight+=diffuseColor.rgb*L*w*.62;vec3 H=normalize(Ld+Vv);float sp=pow(clamp(dot(N,H),0.,1.),mix(10.,120.,gl))*gl*(.3+2.2*gl)*uSpec;${k.char?'if(isH>.5){float th=dot(Th,H);float a1=sqrt(max(0.,1.-(th+hsh)*(th+hsh))),a2=sqrt(max(0.,1.-(th+hsh-.14)*(th+hsh-.14)));outgoingLight+=L*w*(vec3(.9,.86,.8)*pow(a1,150.)*.075*(.5+hr)+diffuseColor.rgb*pow(a2,22.)*.95);sp=0.;}':''}outgoingLight+=L*sp*.5;}

#if NUM_DIR_LIGHTS > 0
${k.char?'{float nd=dot(normal,directionalLights[0].direction);float hw=nd*.5+.5;outgoingLight+=diffuseColor.rgb*mix(vec3(1.08,.96,.92)*.16,vec3(1.0,.78,.69)*.20,isS)*directionalLights[0].color*max(0.,hw*hw-max(nd,0.));}':''}
{vec3 Hv=normalize(directionalLights[0].direction+normalize(vViewPosition));float lm=dot(reflectedLight.directDiffuse,vec3(.4))/max(.02,dot(diffuseColor.rgb,vec3(.33)));${k.char?'if(isH>.5){vec3 Hw=inverseTransformDirection(Hv,viewMatrix);float th=dot(Th,Hw);float a1=sqrt(max(0.,1.-(th+hsh)*(th+hsh))),a2=sqrt(max(0.,1.-(th+hsh-.14)*(th+hsh-.14)));outgoingLight+=directionalLights[0].color*(.25+.75*clamp(lm*1.4,0.,1.))*clamp(dot(normal,directionalLights[0].direction)*.6+.5,0.,1.)*(vec3(.95,.88,.8)*pow(a1,170.)*.050*(.5+hr)+diffuseColor.rgb*pow(a2,24.)*.70);}else':''} outgoingLight+=directionalLights[0].color*pow(clamp(dot(normal,Hv),0.,1.),mix(9.,90.,gl))*gl*gl*.55*clamp(lm*1.6,0.,1.)*uSpec;}
#endif
float rm=(gl_FrontFacing?1.:0.)*pow(1.-nv,3.)*clamp(dot(N,uRimD)*.6+.5,0.,1.);outgoingLight+=uRim*rm*${k.char?'.62':'.12'}*(.45+gl);
${k.char?'if(ty==3.){float lu=clamp(dot(outgoingLight,vec3(.4))*2.2,.10,1.);outgoingLight*=1.-.55*smoothstep(.15,.75,normal.y);vec3 e1=normalize(vec3(.27,.40,1.)),e2=normalize(vec3(-.24,-.26,1.));outgoingLight+=vec3(1.,.97,.92)*(smoothstep(.978,.986,dot(normal,e1))*1.15+smoothstep(.9915,.9955,dot(normal,e2))*.55)*lu;}':''}
${k.char?'if(ty>4.5){/* mặt không bị cháy sáng: phần quá sáng nén lại */float mx=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(mx>.62)outgoingLight*=(.62+(mx-.62)*.34)/mx;}':''}
outgoingLight+=vec3(1.,.85,.7)*uFl;}
#include <opaque_fragment>
${A2?'gl_FragColor.a=cvA*diffuseColor.a;':''}`)};
 m.customProgramCacheKey=()=>'lit'+(k.char?A2?'C':'c':'')+(k.toon?'t'+k.toon:'')+(k.hole?'h':'')+(k.wind||'')+(k.wet?'w':'')+(k.lamp?'l':'')+(o.map?'m':'')+(k.fold!=null?'f'+k.fold:'')+(k.bp?'b':'');return m}

const FS=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const pass=(fr,u)=>new THREE.ShaderMaterial({vertexShader:FS,fragmentShader:'varying vec2 vUv;\n'+fr,uniforms:u,depthTest:false,depthWrite:false});
function initGfx(cv){const r=GFX.r=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',stencil:false});
 r.outputColorSpace=THREE.LinearSRGBColorSpace;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.setClearColor(0x05060a,1);r.info.autoReset=true;
 GFX.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));GFX.qs=new THREE.Scene();GFX.qs.add(GFX.quad);GFX.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);GFX.quad.frustumCulled=false;
 const T={value:null};
 GFX.mB=pass(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)-.5,float(i>>1)-.5)*px*2.;vec3 s=min(texture2D(t,vUv+o).rgb,vec3(9.));float l=max(s.r,max(s.g,s.b));c+=s*(th<=0.?1.:clamp((l-th)/max(l,.001),0.,1.));}gl_FragColor=vec4(c*.25,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},th:{value:.8}});
 GFX.mD=pass(`uniform sampler2D t,dt;uniform vec2 px;uniform float foc,nr,fr;void main(){vec4 c=vec4(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)-.5,float(i>>1)-.5)*px*2.;float z=nr*fr/(fr-texture2D(dt,vUv+o).x*(fr-nr));float k=clamp((abs(z-foc)-foc*.10)/(foc*.5+.3),.004,1.);c+=vec4(min(texture2D(t,vUv+o).rgb,vec3(9.))*k,k);}gl_FragColor=c*.25;}`,{t:{value:null},dt:{value:null},px:{value:new THREE.Vector2()},foc:{value:4},nr:{value:.1},fr:{value:80}});
 GFX.mG=pass(`uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,vUv)*.227;c+=(texture2D(t,vUv+d*1.385)+texture2D(t,vUv-d*1.385))*.316;c+=(texture2D(t,vUv+d*3.23)+texture2D(t,vUv-d*3.23))*.0703;gl_FragColor=c;}`,{t:{value:null},d:{value:new THREE.Vector2()}});
 /* bóng tiếp xúc: đo độ sâu quanh từng điểm, chỗ góc kẹt và dưới chân thì tối lại */
 GFX.mA=pass(`uniform sampler2D dt;uniform vec2 px;uniform float nr,fr,pf,time;float lz(vec2 u){float z=texture2D(dt,u).x;return nr*fr/(fr-z*(fr-nr));}
void main(){float z=lz(vUv);if(z>fr*.6){gl_FragColor=vec4(1.);return;}float zx=min(abs(lz(vUv+vec2(px.x,0.))-z),abs(z-lz(vUv-vec2(px.x,0.)))),zy=min(abs(lz(vUv+vec2(0.,px.y))-z),abs(z-lz(vUv-vec2(0.,px.y))));float sl=max(zx,zy),n=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))),a=0.;float R=min(.30*pf/z,60.);for(int i=0;i<10;i++){float f=(float(i)+.5)/10.,q=n*6.2832+float(i)*2.39996,r=max(1.6,R*sqrt(f));vec2 o=vec2(cos(q),sin(q))*r;float d=z-lz(vUv+o*px);float bias=.012+sl*r*.95;a+=smoothstep(bias,bias+.05,d)*smoothstep(.55,.12,d);}gl_FragColor=vec4(1.-a/10.);}`,{dt:{value:null},px:{value:new THREE.Vector2()},nr:{value:.1},fr:{value:80},pf:{value:400},time:{value:0}});
 GFX.mC=pass(`uniform sampler2D ao;uniform float aok,shp;uniform sampler2D t,b1,b2,db,dt;uniform float mem,bl,vg,gr,time,fade,dof,foc,nr,fr,ex,sat,red,asp,pix,desat,va;uniform vec2 px,vc;uniform vec3 lift,gain;
float ly(vec2 u){vec3 c=min(texture2D(t,u).rgb,vec3(1.4));return dot(c,vec3(.3,.59,.11));}
float lz(vec2 u){float z=texture2D(dt,u).x;return nr*fr/(fr-z*(fr-nr));}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=vUv;if(pix>0.){vec2 g=vec2(pix*asp,pix);u=(floor(u*g)+.5)/g;}
 vec2 q=u-.5;float r2=dot(q,q);vec3 c=texture2D(t,u).rgb;float ca=.0022*r2*(1.+red*3.);c.r=texture2D(t,u+q*ca*4.).r;c.b=texture2D(t,u-q*ca*4.).b;
 if(dof>0.){float z=lz(u);float k=clamp((abs(z-foc)-foc*.12)/(foc*.8+.4),0.,1.)*dof;vec4 bb=texture2D(db,u);c=mix(c,bb.rgb/max(bb.a,.001),smoothstep(0.,.75,k));}
 if(shp>0.&&pix<=0.&&dof<.05){vec3 m=(min(texture2D(t,u+vec2(px.x,0.)).rgb,vec3(2.))+min(texture2D(t,u-vec2(px.x,0.)).rgb,vec3(2.))+min(texture2D(t,u+vec2(0.,px.y)).rgb,vec3(2.))+min(texture2D(t,u-vec2(0.,px.y)).rgb,vec3(2.)))*.25;c=max(c+(min(c,vec3(2.))-m)*shp,c*.6);}
 if(aok>0.){float A=texture2D(ao,u).r;float lm=dot(c,vec3(.3,.59,.11));c*=mix(vec3(1.),mix(vec3(.16,.13,.22),vec3(1.),A),aok*(1.-smoothstep(.7,2.2,lm)));}
 c+=(texture2D(b1,u).rgb*.55+texture2D(b2,u).rgb*.75)*bl;c*=ex;c=aces(c);c=pow(c,vec3(1./2.2));
 {float y=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),.22);c+=mix(vec3(-.012,.004,.022),vec3(.020,.006,-.020),smoothstep(.12,.70,y))*(1.-abs(y*2.-1.)*.5);}
 c=lift*(1.-c)*.5+c*gain;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat*(1.-desat));c*=1.-vg*smoothstep(.12,.72,r2*1.5);c=mix(c,vec3(.55,.04,.03)*(l+.25),red*smoothstep(.05,.5,r2)*.9);
 if(pix>0.){vec2 g=floor(vUv*vec2(pix*asp,pix));float d=fract(dot(mod(g,2.),vec2(.5,.75)))-.375;c=floor(c*14.+d+.5)/14.;}
 if(mem>0.){float e=smoothstep(.10,.42,r2);c=mix(c,c*vec3(1.10,1.0,.84)+vec3(.05,.03,.0),mem*.7);c=mix(c,vec3(.93,.84,.70)*(.35+l*.6),e*mem*.42);}
 if(va>0.){/* khung hình nét vẽ: đen, đỏ son, vàng thếp */vec2 e=px*2.6;float y0=ly(u),g1=abs(ly(u+vec2(e.x,0.))-ly(u-vec2(e.x,0.)))+abs(ly(u+vec2(0.,e.y))-ly(u-vec2(0.,e.y)));vec2 p=(vUv-vc)*vec2(asp,1.);float an=atan(p.y,p.x),r=length(p),h=fract(sin(floor(an*30.)*12.9898)*43758.5453),ry=step(.62,h)*smoothstep(.20+.25*fract(h*7.3),.95,r);
  vec3 k=mix(vec3(.055,.018,.022),vec3(.74,.10,.08),smoothstep(.13,.17,y0));k=mix(k,vec3(.98,.80,.42),smoothstep(.50,.56,y0));k=mix(k,vec3(.98,.80,.42),smoothstep(.16,.30,g1)*.9);k=mix(k,vec3(.90,.16,.10),ry*.85);c=mix(c,k,va);}
 float n=fract(sin(dot(gl_FragCoord.xy+time*61.,vec2(12.9898,78.233)))*43758.5453)-.5;c+=n*gr;gl_FragColor=vec4(c*fade,1.);}`,
 {ao:{value:null},aok:{value:0},shp:{value:0},t:{value:null},b1:{value:null},b2:{value:null},db:{value:null},dt:{value:null},mem:{value:0},bl:{value:.9},vg:{value:.55},gr:{value:.022},time:{value:0},fade:{value:1},dof:{value:0},foc:{value:5},nr:{value:.1},fr:{value:80},ex:{value:1.05},sat:{value:1.08},red:{value:0},asp:{value:1},pix:{value:0},desat:{value:0},va:{value:0},vc:{value:new THREE.Vector2(.5,.5)},px:{value:new THREE.Vector2()},lift:{value:new THREE.Color(.02,.03,.06)},gain:{value:new THREE.Color(1.02,1,.97)}})}
function sizeGfx(w,h,dpr){const r=GFX.r;r.setPixelRatio(1);const s=Math.min(dpr,[1.1,1.6,2.2][GFX.q])*GFX.scale;const W=Math.max(2,Math.round(w*s)),H=Math.max(2,Math.round(h*s));if(GFX.w===W&&GFX.h===H)return;GFX.w=W;GFX.h=H;r.setSize(W,H,false);
 for(const k of['rt','b0','b1','b2','b3','d0','d1','a0','a1'])GFX[k]&&GFX[k].dispose();const o={type:THREE.HalfFloatType,magFilter:THREE.LinearFilter,minFilter:THREE.LinearFilter,depthBuffer:false};
 GFX.rt=new THREE.WebGLRenderTarget(W,H,{...o,depthBuffer:true,samples:GFX.q>0?4:0});GFX.rt.depthTexture=new THREE.DepthTexture(W,H);const m=(n,k)=>GFX[n]=new THREE.WebGLRenderTarget(Math.max(2,W/k|0),Math.max(2,H/k|0),o);m('b0',4);m('b1',4);m('b2',12);m('b3',12);m('d0',3);m('d1',3);if(GFX.q>0){m('a0',2);m('a1',2)}}
function qr(m,t){const r=GFX.r;GFX.quad.material=m;r.setRenderTarget(t);r.render(GFX.qs,GFX.qc)}
let renderFrame=function(sc,cam,o={}){const r=GFX.r,C=GFX.mC.uniforms,B=GFX.mB.uniforms,Gg=GFX.mG.uniforms;r.setRenderTarget(GFX.rt);r.clear();r.render(sc,cam);
 const bl=(a,b,n)=>{for(let i=0;i<n;i++){Gg.t.value=a.texture;Gg.d.value.set((1+i)/a.width,0);qr(GFX.mG,b);Gg.t.value=b.texture;Gg.d.value.set(0,(1+i)/a.height);qr(GFX.mG,a)}};
 B.t.value=GFX.rt.texture;B.px.value.set(1/GFX.w,1/GFX.h);B.th.value=.82;qr(GFX.mB,GFX.b0);bl(GFX.b0,GFX.b1,1);B.t.value=GFX.b0.texture;B.px.value.set(4/GFX.w,4/GFX.h);B.th.value=0;qr(GFX.mB,GFX.b2);bl(GFX.b2,GFX.b3,2);
 const ak=GFX.q>0&&!o.noao&&GFX.a0?1:0;if(ak){const A=GFX.mA.uniforms;A.dt.value=GFX.rt.depthTexture;A.px.value.set(1/GFX.w,1/GFX.h);A.nr.value=cam.near;A.fr.value=cam.far;A.pf.value=GFX.h/(2*Math.tan(cam.fov*Math.PI/360));qr(GFX.mA,GFX.a0);Gg.t.value=GFX.a0.texture;Gg.d.value.set(1/GFX.a0.width,0);qr(GFX.mG,GFX.a1);Gg.t.value=GFX.a1.texture;Gg.d.value.set(0,1/GFX.a0.height);qr(GFX.mG,GFX.a0);C.ao.value=GFX.a0.texture}C.aok.value=ak*.85;C.shp.value=GFX.q>0?.42:.25;C.px.value.set(1/GFX.w,1/GFX.h);
 C.bl.value=o.bl??(o.dof?.6:.9);C.mem.value=o.mem||0;C.dof.value=o.dof||0;if(o.dof){const D=GFX.mD.uniforms;D.t.value=GFX.rt.texture;D.dt.value=GFX.rt.depthTexture;D.px.value.set(1/GFX.w,1/GFX.h);D.foc.value=o.foc||4;D.nr.value=cam.near;D.fr.value=cam.far;qr(GFX.mD,GFX.d0);bl(GFX.d0,GFX.d1,2);C.db.value=GFX.d0.texture;C.dt.value=GFX.rt.depthTexture;C.foc.value=o.foc||4}
 C.t.value=GFX.rt.texture;C.b1.value=GFX.b0.texture;C.b2.value=GFX.b2.texture;C.nr.value=cam.near;C.fr.value=cam.far;C.time.value=(U.uT.value*7)%10;C.asp.value=GFX.w/GFX.h;C.red.value=o.red||0;C.fade.value=o.fade??1;C.desat.value=o.desat||0;C.pix.value=GFX.pixel?150:0;qr(GFX.mC,null)}
