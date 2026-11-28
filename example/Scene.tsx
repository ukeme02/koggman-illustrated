import React from 'react';
import {Actor, C, Defs, Hand, Plant, RoomCamera, clamp, ease, mix, palm, type ActorPose} from '../runtime/Art';
import {Actor as ViewActor} from '../runtime/Actor';
import {KitDefs,Foreground} from '../runtime/what-if/kit';
import {SetDefs,LightVeil,Glow,Dust,WallTexture,RoomCorners,SkyView} from '../runtime/what-if/light';
import {Tabletop} from '../runtime/what-if/furnish';

// A 2D illustrated set drawn through one pinhole projection. No generated plates,
// skewed character parents, new rig, or independently guessed furniture corners.
export type V3 = [number,number,number];
export type V2 = [number,number];
export const CAMERA={x:960,horizon:390,eye:1.42,focal:1300};
const VisibleWorld=React.createContext({x0:0,x1:1920,y0:0,y1:1080});
export const P=([x,y,z]:V3):V2=>[CAMERA.x+CAMERA.focal*x/z,CAMERA.horizon+CAMERA.focal*(CAMERA.eye-y)/z];
const pts=(v:V3[])=>v.map(p=>P(p).map(n=>n.toFixed(3)).join(',')).join(' ');
export const STAGE={desk:{x0:-.28,x1:2.9,z0:4.18,z1:5.55,h:.79},hero:{x:-.80,z:4.5},helper:{x:-2.72,z:6.0},cabinet:{x0:-2.2,x1:-.95,z0:5.9,z1:6.55,h:1.02}};
const txt=(x:number,y:number,t:React.ReactNode,size=24,color=C.cream)=><text x={x} y={y} textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize={size} fill={color}>{t}</text>;
function Face({v,fill,stroke=C.ink,sw=3,opacity=1}:{v:V3[];fill:string;stroke?:string;sw?:number;opacity?:number}){return <polygon points={pts(v)} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" opacity={opacity}/>}
function Line({a,b,color=C.ink,sw=2,opacity=1}:{a:V3;b:V3;color?:string;sw?:number;opacity?:number}){const clip=React.useContext(VisibleWorld),u=P(a),v=P(b),d=Math.hypot(v[0]-u[0],v[1]-u[1]);if(d<.00001||Math.max(u[0],v[0])+sw<clip.x0||Math.min(u[0],v[0])-sw>clip.x1||Math.max(u[1],v[1])+sw<clip.y0||Math.min(u[1],v[1])-sw>clip.y1)return null;const dx=-(v[1]-u[1])/d*sw/2,dy=(v[0]-u[0])/d*sw/2;return <polygon points={[[u[0]+dx,u[1]+dy],[v[0]+dx,v[1]+dy],[v[0]-dx,v[1]-dy],[u[0]-dx,u[1]-dy]].map(p=>p.join(',')).join(' ')} fill={color} opacity={opacity}/>}
export function Box({x0,x1,y0=0,y1,z0,z1,front='#426A73',top='#73928F',side='#264A57',outline=3}:{x0:number;x1:number;y0?:number;y1:number;z0:number;z1:number;front?:string;top?:string;side?:string;outline?:number}){
 const a:V3=[x0,y0,z0],b:V3=[x1,y0,z0],c:V3=[x1,y1,z0],d:V3=[x0,y1,z0];
 const sx=(x0+x1)>0?x0:x1;
 return <g data-projection="shared-horizon"><Face v={[[sx,y0,z0],[sx,y0,z1],[sx,y1,z1],[sx,y1,z0]]} fill={side} sw={outline}/><Face v={[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]]} fill={top} sw={outline}/><Face v={[a,b,c,d]} fill={front} sw={outline}/></g>;
}
function GroundShadow({x,z,w=.6,d=.3,alpha=.2}:{x:number;z:number;w?:number;d?:number;alpha?:number}){const points=Array.from({length:24},(_,i)=>{const a=i/24*Math.PI*2;return [x+Math.cos(a)*w,.006,z+Math.sin(a)*d] as V3});return <Face v={points} fill="#08252F" stroke="none" opacity={alpha}/>}
export function Card({s=1,match=false,f=0}:{s?:number;match?:boolean;f?:number}){const add=ease(f,310,339);return <g transform={`scale(${s})`}><rect x="-32" y="-41" width="64" height="82" rx="5" fill={C.cream} stroke={C.ink} strokeWidth="3"/><path d="M-10 -25H18M-10 -12H10M-10 1H18" stroke="#739194" strokeWidth="4" strokeLinecap="round"/><rect x="-23" y="-31" width="9" height="10" fill="#5D96A6"/><rect x="-23" y="-18" width="9" height="10" fill={C.teal}/><rect x="-23" y="-5" width="9" height="10" fill={C.red} opacity={add}/>{match?<path d="M-10 21L-1 30L18 10" stroke={C.teal} strokeWidth="6" fill="none"/>:<path d="M-10 17L11 32M11 17L-10 32" stroke={C.red} strokeWidth="5"/>}</g>}
export function Folder({s=1}:{s?:number}){return <g transform={`scale(${s})`}><path d="M-42 -18V-35H-6L5 -23H45V33H-42Z" fill={C.red} stroke={C.ink} strokeWidth="3"/><path d="M-42 -14H45V33H-42Z" fill="#DE9674" stroke={C.ink} strokeWidth="3"/><rect x="-23" y="-4" width="46" height="22" rx="3" fill={C.cream}/><path d="M-12 6H13" stroke="#476B70" strokeWidth="3"/></g>}
const poseAt=(x:number,z:number,f:number,extra:Partial<ActorPose>={}):ActorPose=>{const [px,py]=P([x,0,z]);return {x:px,y:py,s:CAMERA.focal/z*.0044,t:f,yaw:.32,armL:{a:8,b:-6},armR:{a:8,b:-6},legL:{a:0,b:0},legR:{a:0,b:0},mood:'focus',look:4,...extra};};
export function heroPose(f:number):ActorPose{
 const tap=(a:number)=>ease(f,a-5,a)*(1-ease(f,a+2,a+8));
 const press=tap(28)+tap(44)+tap(105)+tap(312);
 const react=ease(f,65,75)*(1-ease(f,180,200));
 const receive=ease(f,215,229),settle=ease(f,248,260);
 return poseAt(STAGE.hero.x,STAGE.hero.z,f,{yaw:.32,armR:{a:mix(77,75,press),b:mix(-28,-25,press)},armL:{a:mix(mix(8,34,react),41,receive),b:mix(mix(-6,70,react),118,receive)},head:mix(mix(0,-7,react),3,settle),tilt:0,mood:f>352?'happy':f>65&&f<200?'concern':'focus',look:f>180&&f<330?-4:5});
}
export function helperPose(f:number):ActorPose{const lift=ease(f,210,226),check=ease(f,254,265)*(1-ease(f,284,294)),offer=ease(f,300,320);return poseAt(STAGE.helper.x,STAGE.helper.z,f,{armR:{a:mix(8,41,lift)-check*13,b:mix(-6,118,lift)-check*22},armL:{a:mix(8,38,offer),b:mix(-6,62,offer)},head:mix(-3,4,ease(f,225,240))-check*9,shirt:'#C7A878',mood:f>352?'happy':'focus',look:f>250&&f<290?-2:4});}
// Fixed mouse contact is chosen from the known FK pose, then placed on the desk.
// This positions the prop; it does not solve or replace the fixed-bone rig.
const contact=(()=>{const p=heroPose(28),v=palm(p,'right'),py=v[1]+15*(p.s??1);const z=CAMERA.focal*(CAMERA.eye-STAGE.desk.h)/(py-CAMERA.horizon);return {x:(v[0]-CAMERA.x)*z/CAMERA.focal,z,pixel:[v[0],py] as V2};})();
export const CONTACT=contact;
function Room({f}:{f:number}){
 return <g data-room="perspective-corrected-original-office">
 <rect x="-3000" y="-2000" width="8000" height="5000" fill="#173744"/>
 <Face v={[[-4.9,3.3,10.4],[4.9,3.3,10.4],[4.9,0,10.4],[-4.9,0,10.4]]} fill="#2D4A56"/>
 <WallTexture rect={[347,155,1225,413]}/><RoomCorners x0={347} x1={1572} y0={155} y1={568}/>
 <Face v={[[-4.9,3.3,2.6],[-4.9,3.3,10.4],[-4.9,0,10.4],[-4.9,0,2.6]]} fill="#1B3F4D"/>
 <Face v={[[4.9,3.3,10.4],[4.9,3.3,2.6],[4.9,0,2.6],[4.9,0,10.4]]} fill="#183946"/>
 <Face v={[[-4.9,0,2.5],[4.9,0,2.5],[4.9,0,10.4],[-4.9,0,10.4]]} fill="url(#pc-floor)"/>
 {Array.from({length:23},(_,i)=><Line key={'floor-x'+i} a={[-5+i*.46,.002,2.5]} b={[-5+i*.46,.002,10.4]} color="#75543E" sw={1.5} opacity={.42}/>)}
 {Array.from({length:18},(_,i)=>{const z=2.6+i*.48;return <Line key={'floor-z'+i} a={[-4.9,.002,z]} b={[4.9,.002,z]} color="#805B43" sw={1.6} opacity={.35}/>})}
 {Array.from({length:65},(_,i)=>{const z=3+(i*1.31)%7.2,x=-4.5+(i*.713)%9;return <Line key={'grain'+i} a={[x,.004,z]} b={[x+.16+(i%4)*.09,.004,z]} color={i%2?'#E5BC86':'#8F6647'} sw={.8} opacity={.3}/>})}
 <Line a={[-4.9,.045,10.38]} b={[4.9,.045,10.38]} color="#9B9274" sw={8}/>
 <Line a={[-4.88,.045,2.8]} b={[-4.88,.045,10.38]} color="#51717A" sw={9}/>
 <Line a={[4.88,.045,2.8]} b={[4.88,.045,10.38]} color="#51717A" sw={9}/>
 <SkyView id="actual-kit-window" clip="M979 222H1332V462H979Z" box={{x:979,y:222,w:353,h:240}} t={f} sun={{x:1090,y:449}} sunR={27}/>
 <Face v={[[.15,.85,10.32],[2.95,.85,10.32],[2.95,2.75,10.32],[.15,2.75,10.32]]} fill="none" sw={9}/>
 <Line a={[1.55,.85,10.28]} b={[1.55,2.75,10.28]} sw={7}/><Line a={[.15,1.72,10.28]} b={[2.95,1.72,10.28]} sw={7}/>
 <Box x0={-.05} x1={3.1} y0={.8} y1={.86} z0={10.05} z1={10.4} front="#C29A6D" top="#D6B480"/>
 {[-.08,3.0].map((x,i)=><g key={'curtain'+i}><Face v={[[x,2.86,10.25],[x+.28,2.86,10.25],[x+.32,.34,10.25],[x-.04,.34,10.25]]} fill="#233E4C" sw={1}/><Line a={[x+(i?0:.27),2.82,10.23]} b={[x+(i?0:.3),.39,10.23]} color="#DAAF7D" sw={2.5} opacity={.6}/></g>)}
 {/* Back-wall cabinet: every shelf shares the same projection as the floor. */}
 <Box x0={-4.2} x1={-2.65} y1={2.45} z0={8.4} z1={9.15} front="#143542" side="#21434F" top="#6F8A83"/>
 {[.16,.72,1.28,1.84,2.4].map((h,i)=><Box key={i} x0={-4.22} x1={-2.63} y0={h} y1={h+.055} z0={8.33} z1={9.2} front="#B18B61" top="#D4AF7D" side="#806046" outline={2}/>)}
 {Array.from({length:21},(_,i)=>{const row=Math.floor(i/7),col=i%7;return <Box key={i} x0={-4.08+col*.2} x1={-3.95+col*.2} y0={.78+row*.56} y1={1.11+row*.56+(i%3)*.045} z0={8.38} z1={8.74} front={['#AFAE8A','#739F9C','#B5876D','#D0AE73'][i%4]} top="#D0C298" side="#476C73" outline={1.3}/>})}
 {/* A flat wall print and clock belong to the rear wall plane. */}
 <Face v={[[3.48,1.17,10.3],[4.5,1.17,10.3],[4.5,2.42,10.3],[3.48,2.42,10.3]]} fill="#9B7958" sw={4}/>
 <Face v={[[3.57,1.25,10.28],[4.42,1.25,10.28],[4.42,2.34,10.28],[3.57,2.34,10.28]]} fill="#D6D2AE" sw={1}/>
 <Face v={[[3.62,1.3,10.27],[4.36,1.3,10.27],[4.02,1.93,10.27]]} fill="#4F807D" sw={0}/>
 <g transform={`translate(${P([-.85,2.36,10.28])})`}><circle r="36" fill={C.cream} stroke={C.ink} strokeWidth="5"/><path d="M0 -22V0L16 9" fill="none" stroke="#355660" strokeWidth="4" strokeLinecap="round"/></g>
 {/* Practical pendant: vertical chain, shade and projected light footprint. */}
 <g transform={`translate(${P([.4,2.52,6.5])})`}><path d="M0 -500V-34" stroke="#16303B" strokeWidth="6"/><path d="M-25 -34H25L65 13H-65Z" fill="#CDA468" stroke="#645A41" strokeWidth="3"/><ellipse cy="14" rx="63" ry="7" fill="#FFE9B9"/></g>
 <Face v={[[.4,2.51,6.5],[-.8,.008,4.5],[2.0,.008,4.5]]} fill="#FFD69A" stroke="none" opacity={.045}/>
 <Face v={[[-1.3,.008,3.65],[2.95,.008,3.65],[2.95,.008,6.45],[-1.3,.008,6.45]]} fill="#284D55" stroke="#68857B" sw={4}/>
 <Face v={[[-1.15,.009,3.8],[2.8,.009,3.8],[2.8,.009,6.3],[-1.15,.009,6.3]]} fill="none" stroke="#B4A57F" sw={2} opacity={.6}/>
 <Face v={[[.2,.012,9.9],[2.9,.012,9.9],[3.7,.012,6.25],[-.5,.012,6.25]]} fill="#FFD99C" stroke="none" opacity={.1}/>
 <Face v={[[4.88,0,7.2],[4.88,0,9.35],[4.88,2.4,9.35],[4.88,2.4,7.2]]} fill="#112B37" stroke="#4D626A" sw={6}/>
 <Face v={[[4.86,.08,7.35],[4.86,.08,9.2],[4.86,2.26,9.2],[4.86,2.26,7.35]]} fill="#2A3E49" sw={2}/>
 <g transform={`translate(${P([4.84,1.1,7.58])})`}><circle r="5" fill="#D5A666"/></g>
 <g transform={`translate(${P([3.5,0,7.6])})`}><Plant x={0} y={0} s={CAMERA.focal/7.6*.0036} t={f}/></g>
 <Box x0={-3.8} x1={-3.42} y1={.43} z0={6.7} z1={7.1} front="#29424C" top="#102A36" side="#1A313F"/>
 <GroundShadow x={1.2} z={4.9} w={1.8} d={1.05} alpha={.17}/>
 </g>;
}
function Cabinet({f}:{f:number}){const c=STAGE.cabinet,z=c.z0;return <g>
 <GroundShadow x={-1.55} z={6.05} w={.85} d={.45}/>
 <Box {...c} y1={c.h} front="#466F74" top="#80988C" side="#294B57"/>
 {[.12,.42,.72].map((h,i)=><g key={i}><Box x0={c.x0+.06} x1={c.x1-.06} y0={h} y1={h+.24} z0={i===2?z:c.z0-.012} z1={c.z0+.06} front="#5C8587" top="#91AAA0" side="#294E59" outline={2}/><Line a={[c.x0+.49,h+.12,i===2?z-.015:c.z0-.03]} b={[c.x1-.48,h+.12,i===2?z-.015:c.z0-.03]} color="#DBCCA3" sw={5}/></g>)}
 <g transform={`translate(${P([-1.85,.89,z-.027])})`}>{txt(0,4,'INDEX',19)}</g>
 </g>}
function Desk(){const d=STAGE.desk;return <g data-furniture="world-projected-desk">
 {[[d.x0+.13,d.z0+.15],[d.x1-.13,d.z0+.15],[d.x0+.13,d.z1-.15],[d.x1-.13,d.z1-.15]].sort((a,b)=>b[1]-a[1]).map(([x,z],i)=><Box key={i} x0={x-.05} x1={x+.05} y1={d.h-.08} z0={z-.05} z1={z+.05} front="#23434E" top="#516B6A" side="#142F3C"/>)}
 <Box x0={d.x0} x1={d.x1} y0={d.h-.075} y1={d.h} z0={d.z0} z1={d.z1} front="#976C4C" top="url(#pc-table)" side="#76533D"/>
 {Array.from({length:12},(_,i)=><Line key={i} a={[d.x0+.08,d.h+.001,d.z0+.09+i*.1]} b={[d.x1-.08,d.h+.001,d.z0+.09+i*.1]} color={i%3===0?'#D6AD7A':'#9D744E'} sw={1} opacity={.4}/>)}
 </g>}
export function Screen({f}:{f:number}){
 const count=f<37?Math.min(10,Math.floor(Math.max(0,f-5)/3)):f>=82&&f<107?Math.min(10,Math.floor((f-82)/2)):10;
 const fail=f>=99&&f<356,found=f>=356,chosen=f>=310;
 if(f>=310&&f<356)return <g><rect width="460" height="278" rx="9" fill="#244955"/>{txt(230,34,'Indexed folders',24)}{['Documents','Pictures','Trip'].map((name,i)=><g key={name}><rect x="49" y={58+i*57} width="29" height="29" rx="5" fill="#3A6169" stroke="#93B7AD" strokeWidth="2"/>{(i<2||f>=337)&&<path d={`M55 ${72+i*57}l7 7l13 -16`} fill="none" stroke={C.teal} strokeWidth="4"/>}<text x="101" y={80+i*57} fontFamily="Arial" fontSize="23" fill={C.cream}>{name}</text></g>)}{f>=338&&<g><rect x="51" y="243" width="357" height="6" rx="3" fill="#163B47"/><rect x="51" y="243" width={357*ease(f,338,355)} height="6" rx="3" fill={C.teal}/></g>}</g>;
 return <g data-screen="illustrated-search-not-a-real-test">
 <rect width="460" height="278" rx="9" fill="#244955"/>
 <rect width="460" height="30" rx="9" fill="#39616B"/><circle cx="15" cy="15" r="4" fill="#9BB9AE"/>
 <path d="M29 13H185" stroke="#668C8B" strokeWidth="5"/>
 <path d="M17 54H51V73H17Z" fill={C.red} stroke={C.ink} strokeWidth="2"/>
 {txt(80,95,'Trip.pdf',18,C.cream)}
 <path d="M122 38V258" stroke="#A5BDB5" strokeWidth="2"/>
 <rect x="140" y="47" width="300" height="40" rx="8" fill="#416570" stroke="#86A7A2" strokeWidth="2"/>
 <circle cx="159" cy="64" r="7" stroke="#4D7478" strokeWidth="2" fill="none"/><path d="M165 70l6 7" stroke="#4D7478" strokeWidth="3"/>
 <text x="180" y="74" fontSize="19" fontFamily="Arial" fill={C.cream}>{'Trip.pdf'.slice(0,count)}</text>
 {!fail&&!found&&<path d={`M${182+Math.min(count,8)*8.5} 55v23`} stroke="#527B7B" strokeWidth="2" opacity={f%18<10?1:0}/>}
 {fail&&<g><circle cx="290" cy="140" r="22" fill="#917467"/><path d="M281 131l18 18m0 -18l-18 18" stroke="#F1B084" strokeWidth="4"/>{txt(290,193,'No results',24,C.cream)}</g>}
 {chosen&&!found&&<g><rect x="149" y="218" width="282" height="36" rx="6" fill="#BDD9CC"/>{txt(291,242,'Indexing…',18,C.ink)}</g>}
 {found&&<g><rect x="156" y="112" width="270" height="96" rx="8" fill="#BFDBCD"/><path d="M174 132h28v35h-28z" fill={C.cream} stroke={C.ink} strokeWidth="2"/>{txt(300,157,'Trip.pdf',26,C.ink)}<path d="M279 178l10 10l20 -23" fill="none" stroke="#3A897A" strokeWidth="5"/></g>}
 </g>
}
function Devices({f}:{f:number}){
 const screen=P([.88,1.70,5.03]),unit=CAMERA.focal/5.03;
 return <g>
 <Box x0={1.15} x1={1.75} y0={.795} y1={.825} z0={4.87} z1={5.25} front="#698D8C" top="#8FA9A0" side="#345967" outline={2}/>
 <Line a={[1.45,.83,5.03]} b={[1.45,1.0,5.03]} color="#224652" sw={13}/>
 <g transform={`translate(${screen}) scale(${unit*1.14/460})`}><rect x="-13" y="-12" width="486" height="309" rx="14" fill="#173A48" stroke="#789B9C" strokeWidth="5"/><Screen f={f}/><circle cx="230" cy="287" r="3" fill={C.teal}/></g>
 <Face v={[[.43,.804,4.29],[1.75,.804,4.29],[1.75,.804,4.65],[.43,.804,4.65]]} fill="#214D5A" sw={3}/>
 {Array.from({length:33},(_,i)=>{const x=.48+(i%11)*.113,z=4.32+Math.floor(i/11)*.101;return <Face key={i} v={[[x,.81,z],[x+.084,.81,z],[x+.084,.81,z+.068],[x,.81,z+.068]]} fill="#7C9D9C" sw={.8}/>})}
 <Box x0={contact.x-.085} x1={contact.x+.085} y0={.794} y1={.822} z0={contact.z-.105} z1={contact.z+.105} front="#7E9B98" top="#B9C8B4" side="#537A7D" outline={2}/>
 <Line a={[contact.x,.824,contact.z-.09]} b={[contact.x,.824,contact.z]} color="#31555F" sw={2}/>
 {/* Pen cup and a desk plant use the same depth scale, not independent skew. */}
 <Box x0={2.45} x1={2.64} y0={.79} y1={1.03} z0={4.75} z1={4.94} front="#D0B58A" top="#F0D8AC" side="#9E835F" outline={2}/>
 {[0,1,2].map(i=><Line key={i} a={[2.48+i*.06,1.00,4.84]} b={[2.46+i*.07,1.24+(i%2)*.08,4.84]} color={i%2?'#214C59':'#C47860'} sw={4}/>)}
 </g>;
}
function Cast({f}:{f:number}){
 const hp=helperPose(f),hasCard=true;
 return <g data-actors="fixed-world-feet-uniform-depth-scale">
 <ViewActor {...hp} rightProp={hasCard?<g transform="translate(0 -42)"><Card s={.8} match={f>=342} f={f}/></g>:undefined}/>
 <g transform={`translate(${hp.x} ${hp.y-140*(hp.s??1)}) scale(${hp.s}) rotate(${hp.tilt??0}) translate(0 -132) rotate(${hp.head??0})`}><path d="M-41 -64H-7V-44H-41ZM9 -64H43V-44H9ZM-7 -55H9" fill="none" stroke="#2F5057" strokeWidth="4"/></g>
 </g>
}
function GeometryOverlay(){return <g data-qa-overlay="not-in-review-movie" fill="none">
 <path d={`M0 ${CAMERA.horizon}H1920M${CAMERA.x-20} ${CAMERA.horizon}h40M${CAMERA.x} ${CAMERA.horizon-20}v40`} stroke="#EC6786" strokeWidth="2" strokeDasharray="12 9"/>
 {[-4.9,-2.2,-.2,2.9,4.9].map((x,i)=><Line key={i} a={[x,0,3.4]} b={[x,0,20]} color="#A4E9D2" sw={2} opacity={.8}/>)}
 {[[STAGE.hero.x,STAGE.hero.z],[STAGE.helper.x,STAGE.helper.z]].map(([x,z],i)=>{const p=P([x,0,z]);return <g key={i} transform={`translate(${p})`}><path d="M-32 0H32M0 -15V15" stroke="#F2D076" strokeWidth="3"/></g>})}
 </g>}
let architecture:{clear?:string;soft?:string}={};
export function configure(plates:typeof architecture){architecture=plates;}
function Architecture(){return <g><Room f={0}/><Cabinet f={0}/><LightVeil id="actual-kit-veil" lights={[[1040,320,230],[1070,615,380],[1090,450,240]]} o={.36}/><Glow x={1090} y={450} r={290} o={.20}/><Glow x={1040} y={230} r={160} o={.20}/></g>}
export function BackgroundFrame({soft=false}:{soft?:boolean}){return <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><Defs id="pc"/><KitDefs/><SetDefs/><SceneDefs/><g filter={soft?'url(#blur6)':undefined}><Architecture/></g></svg>}
function SceneDefs(){return <defs><linearGradient id="pc-floor" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#866B54"/><stop offset="1" stopColor="#4F4139"/></linearGradient><linearGradient id="pc-table" x2=".15" y2="1"><stop stopColor="#B48F64"/><stop offset="1" stopColor="#806044"/></linearGradient></defs>}
function DynamicScreen({f}:{f:number}){const point=P([.88,1.70,5.03]);return <g transform={`translate(${point}) scale(${CAMERA.focal/5.03*1.14/460})`}><Screen f={f}/></g>}
export function World({f=0,overlay=false,soft=false,foreground=false,liveOnly=false}:{f?:number;overlay?:boolean;soft?:boolean;foreground?:boolean;liveOnly?:boolean}){const hero=heroPose(f),plate=soft?architecture.soft:architecture.clear;return <g>{!liveOnly&&(plate?<image href={plate} width="1920" height="1080"/>:<Architecture/>)}<Dust t={f} seed={48} x0={570} y0={220} w={790} h={510} n={17} o={.24}/><Cast f={f}/><Desk/><Devices f={-100}/><DynamicScreen f={f}/><ViewActor {...hero} leftProp={<g transform="translate(0 -37)"><Folder s={.8}/></g>}/>{foreground&&<Foreground blur={10}><g opacity=".8"><Plant x={-80} y={1140} s={2.6} t={f}/></g></Foreground>}{overlay&&<GeometryOverlay/>}</g>}
export const DEFAULT_TIMING={close:128,index:320,return:602,total:855};
type Shot={start:number;end:number;camera:string;name:string;soft?:boolean;foreground?:boolean};
type Timing=typeof DEFAULT_TIMING & {shots?:Shot[]};
export function logicalFrame(frame:number,timing=DEFAULT_TIMING){
 const knots=[[0,0],[timing.close,128],[timing.index,210],[timing.return,310],[timing.total,400]];
 for(let i=1;i<knots.length;i++){const a=knots[i-1],b=knots[i];if(frame<=b[0])return mix(a[1],b[1],clamp((frame-a[0])/(b[0]-a[0])));}return 400;
}
function MouseInsert({f}:{f:number}){const press=ease(f,3,8)*(1-ease(f,12,19));return <g><Tabletop edge={1260} wood="#886A4D" grain="#684D3E" lip="#5D4434" floor="#182D37"/><LightVeil id="insert-light" lights={[[1040,580,600]]} o={.44}/><Glow x={1040} y={580} r={510} o={.17}/><g filter="url(#blur6)" opacity=".7"><path d="M-50 -50H690V220H-50Z" fill="#162E3B"/><path d="M1600 180H2100V310H1600Z" fill="#1B3841"/></g><ellipse cx="1125" cy="702" rx="169" ry="114" fill="#091F29" opacity=".35"/><g transform={`translate(1110 ${620+press*5})`}><rect x="-113" y="-168" width="226" height="313" rx="92" fill="#A1B5AA" stroke="#193A45" strokeWidth="7"/><path d="M-109 -31H110M0 -158V-31" stroke="#4B706E" strokeWidth="5"/><rect x="-10" y="-116" width="20" height="44" rx="8" fill="#476A6D"/></g><g transform={`translate(0 ${press*7})`} filter="url(#rimR)"><path d="M-80 650H930" stroke={C.ink} strokeWidth="122" strokeLinecap="round"/><path d="M-80 650H466" stroke={C.shirt} strokeWidth="112" strokeLinecap="round"/><path d="M466 650H930" stroke={C.skin} strokeWidth="112" strokeLinecap="round"/><path d="M431 650H471" stroke={C.cuff} strokeWidth="126"/><g transform="translate(930 650) rotate(-90) scale(8)"><Hand held/></g></g>{f>8&&f<18&&<circle cx="1110" cy="550" r={18+(f-8)*5} fill="none" stroke={C.cream} opacity={1-(f-8)/10} strokeWidth="4"/>}</g>}
export function viewAt(f:number,timing:Timing,shotOverride?:string){const q=logicalFrame(f,timing),shot=timing.shots?.find(s=>f>=s.start&&f<s.end),kind=shotOverride||shot?.camera||'wide',u=shot?f-shot.start:f,n=shot?shot.end-shot.start:100,drift=ease(u,0,n);let cx=960,cy=535,z=1.02;
 if(kind==='wide'){cx=960;cy=535;z=mix(1.015,1.045,drift);}
 if(kind==='medium'){cx=mix(870,850,drift);cy=500;z=mix(1.5,1.58,drift);}
 if(kind==='screen'||kind==='settings'){cx=1330;cy=425;z=mix(2.85,3.05,drift);}
 if(kind==='reaction'){cx=735;cy=420;z=mix(2.45,2.6,drift);}
 if(kind==='index'){cx=520;cy=510;z=mix(1.7,1.8,drift);}
 if(kind==='card'){const p=helperPose(q),v=palm(p,'right');cx=v[0];cy=v[1]-42*(p.s??1);z=mix(5.5,5.7,drift);}
 if(kind==='file'){const p=heroPose(q),v=palm(p,'left');cx=v[0];cy=v[1]-37*(p.s??1);z=mix(3.8,4.05,drift);}
 return {cx,cy,z,q,kind,shot,u};
}
export function LiveFrame({f=0,timing=DEFAULT_TIMING,overlay=false,shotOverride}:{f?:number;timing?:Timing;overlay?:boolean;shotOverride?:string}){const v=viewAt(f,timing,shotOverride);return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><Defs id="pc"/><KitDefs/><SetDefs/><SceneDefs/>{v.kind==='mouse'?<MouseInsert f={v.u}/>:<World f={v.q} liveOnly overlay={overlay} foreground={!!v.shot?.foreground}/>}</svg>}
export function FurnitureFrame(){return <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><Defs id="pc"/><SceneDefs/><Desk/><Devices f={-100}/></svg>}
export function ForegroundFrame(){return <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><KitDefs/><Foreground blur={10}><g opacity=".8"><Plant x={-80} y={1140} s={2.6}/></g></Foreground></svg>}
export function ScreenFrame({f=0}:{f?:number}){return <svg xmlns="http://www.w3.org/2000/svg" width="460" height="278" viewBox="0 0 460 278"><Screen f={f}/></svg>}
export function ActorSprite({pose,role,f}:{pose:ActorPose;role:'hero'|'helper';f:number}){return <svg xmlns="http://www.w3.org/2000/svg" viewBox="-210 -330 420 520" width="420" height="520"><KitDefs/><ViewActor {...pose} x={0} y={140} s={1} leftProp={role==='hero'?<g transform="translate(0 -37)"><Folder s={.8}/></g>:undefined} rightProp={role==='helper'?<g transform="translate(0 -42)"><Card s={.8} match={f>=342} f={f}/></g>:undefined}/>{role==='helper'&&<g transform={`rotate(${pose.tilt??0}) translate(0 -132) rotate(${pose.head??0}) translate(${(pose.yaw??0)*21} 0)`}><path d="M-41 -64H-7V-44H-41ZM9 -64H43V-44H9ZM-7 -55H9" fill="none" stroke="#2F5057" strokeWidth="4"/></g>}</svg>}
export function OverlayFrame(){return <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><GeometryOverlay/></svg>}
export function ProofFrame({f=0,timing=DEFAULT_TIMING,overlay=false,shotOverride}:{f?:number;timing?:Timing;overlay?:boolean;shotOverride?:string}){
 const q=logicalFrame(f,timing);let cx=960,cy=540,z=1.015;
 if(f<timing.close){const a=ease(f,0,timing.close);cx=mix(960,1000,a);cy=mix(535,520,a);z=mix(1.015,1.055,a);}
 else if(f<timing.index){const a=ease(f,timing.close,timing.close+12);cx=mix(1000,1330,a);cy=mix(520,435,a);z=mix(1.055,2.7,a);}
 else if(f<timing.return){const a=ease(f,timing.index,timing.index+22);cx=mix(1330,540,a);cy=mix(435,548,a);z=mix(2.7,1.48,a);}
 else {const a=ease(f,timing.return,timing.return+20),b=ease(f,timing.return+40,timing.total);cx=mix(mix(540,1000,a),995,b);cy=mix(mix(548,530,a),525,b);z=mix(mix(1.48,1.08,a),1.22,b);}
 const shot=timing.shots?.find(s=>f>=s.start&&f<s.end),kind=shotOverride||shot?.camera,u=shot?f-shot.start:f,n=shot?shot.end-shot.start:100,drift=ease(u,0,n);
 if(kind==='wide'){cx=960;cy=535;z=mix(1.015,1.045,drift);}
 if(kind==='medium'){cx=mix(870,850,drift);cy=500;z=mix(1.5,1.58,drift);}
 if(kind==='screen'||kind==='settings'){cx=1330;cy=425;z=mix(2.85,3.05,drift);}
 if(kind==='reaction'){cx=735;cy=420;z=mix(2.45,2.6,drift);}
 if(kind==='index'){cx=520;cy=510;z=mix(1.7,1.8,drift);}
 if(kind==='card'){const p=helperPose(q),v=palm(p,'right');cx=v[0];cy=v[1]-42*(p.s??1);z=mix(5.5,5.7,drift);}
 if(kind==='file'){const p=heroPose(q),v=palm(p,'left');cx=v[0];cy=v[1]-37*(p.s??1);z=mix(3.8,4.05,drift);}
 return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
 <Defs id="pc"/><KitDefs/><SetDefs/><SceneDefs/>
 {kind==='mouse'?<MouseInsert f={u}/>:<VisibleWorld.Provider value={{x0:cx-960/z,x1:cx+960/z,y0:cy-540/z,y1:cy+540/z}}><RoomCamera cx={cx} cy={cy} zoom={z}><World f={q} overlay={overlay} soft={!!shot?.soft} foreground={!!shot?.foreground}/></RoomCamera></VisibleWorld.Provider>}
 <rect width="1920" height="1080" fill="url(#pc-vignette)" opacity=".38"/>
 </svg>;
}
