import React from 'react';
import {basePose,joints,LEG_LEN,type Pose as SkeletonPose,type Limb} from './what-if/rig';
export {poseAt,faceAt,walkPose} from './what-if/rig';

// Original Koggman drawing on the unchanged WhatIf FK skeleton.
// FreshStack MIT notice: ../THIRD-PARTY-NOTICES and ./what-if/LICENSE.
export const C={ink:'#152C38',wall:'#28525F',side:'#193B48',ceiling:'#112D39',floor:'#A77B56',skin:'#C58A50',shade:'#A96D3D',shirt:'#8EBEE0',cuff:'#C5E2EC',denim:'#32658B',shoe:'#10232F',cream:'#FFF0D1',amber:'#FFBA68',teal:'#55C6B4',red:'#F47D69'};
export type V=[number,number];
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export const clamp=(t:number)=>Math.max(0,Math.min(1,t));
export const ease=(f:number,a:number,b:number)=>{const t=clamp((f-a)/(b-a));return t*t*(3-2*t)};
export const label=(x:number,y:number,children:React.ReactNode,size=32,color=C.cream)=><text x={x} y={y} textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="700" fontSize={size} fill={color}>{children}</text>;
export function Defs({id='kg'}:{id?:string}){return <defs>
 <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop stopColor="#3C7092"/><stop offset=".6" stopColor="#D4977E"/><stop offset="1" stopColor="#FFD392"/></linearGradient>
 <linearGradient id={`${id}-wall`} x2=".8" y2="1"><stop stopColor="#376878"/><stop offset="1" stopColor="#224958"/></linearGradient>
 <linearGradient id={`${id}-wood`} x2=".25" y2="1"><stop stopColor="#D5A16D"/><stop offset=".55" stopColor="#BB8559"/><stop offset="1" stopColor="#8D5B41"/></linearGradient>
 <linearGradient id={`${id}-metal`}><stop stopColor="#9A6B3B"/><stop offset=".4" stopColor="#F3CE8E"/><stop offset=".65" stopColor="#D49B54"/><stop offset="1" stopColor="#805D3D"/></linearGradient>
 <radialGradient id={`${id}-warm`}><stop stopColor="#FFD397" stopOpacity=".9"/><stop offset=".25" stopColor="#FFCA83" stopOpacity=".3"/><stop offset="1" stopColor="#FFCA83" stopOpacity="0"/></radialGradient>
 <radialGradient id={`${id}-cool`}><stop stopColor="#BCEFFF" stopOpacity=".5"/><stop offset="1" stopColor="#72BCDC" stopOpacity="0"/></radialGradient>
 <radialGradient id={`${id}-vignette`}><stop offset=".52" stopColor="#0D2532" stopOpacity="0"/><stop offset="1" stopColor="#0D2532" stopOpacity=".35"/></radialGradient>
 <linearGradient id={`${id}-cone`} x2="0" y2="1"><stop stopColor="#FFE6B0" stopOpacity=".26"/><stop offset="1" stopColor="#FFE6B0" stopOpacity="0"/></linearGradient>
 <pattern id={`${id}-grain`} width="191" height="71" patternUnits="userSpaceOnUse"><path d="M-30 15Q50 3 133 16T260 12M-20 47Q60 34 139 48T260 45M66 64l49 -3" fill="none" stroke="#754B36" strokeWidth="1.2" opacity=".2"/><path d="M20 17l83 -3" stroke="#FFE8B1" strokeWidth="1" opacity=".35"/></pattern>
 <filter id={`${id}-soft`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>
 <filter id={`${id}-rim`} x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="2.3" dy="-1" stdDeviation=".5" floodColor="#FFD28A" floodOpacity=".8"/></filter>
 </defs>}
export function Photo({s=1,variant=0}:{s?:number;variant?:number}){return <g transform={`scale(${s})`}>
 <rect x="-51" y="-63" width="102" height="121" rx="6" fill={C.cream} stroke={C.ink} strokeWidth="3"/>
 <rect x="-41" y="-53" width="82" height="83" rx="2" fill={variant%2?'#86B8C3':'#9CCCB9'}/><circle cx="22" cy="-32" r="12" fill={C.amber}/>
 <path d="M-41 30V9L-13 -28L18 8L30 -7L41 5V30Z" fill={variant%2?'#355B80':'#427E75'}/><path d="M-29 43H15" stroke="#B5B6A0" strokeWidth="4" strokeLinecap="round"/>
 </g>}
export function Cloud({x=0,y=0,s=1,fill=C.cream}:{x?:number;y?:number;s?:number;fill?:string}){return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-55 19Q-78 19 -78 -5Q-78 -28 -51 -30Q-51 -69 -13 -69Q15 -69 28 -42Q55 -52 68 -26Q94 -22 94 1Q94 23 68 23H-55Z" fill={fill} stroke={C.ink} strokeWidth="4" strokeLinejoin="round"/></g>}
export function Phone({mode='full',s=1,t=0}:{mode?:'full'|'gallery'|'cloud'|'camera';s?:number;t?:number}){return <g transform={`scale(${s})`} data-prop="illustrative-phone">
 <rect x="-73" y="-143" width="146" height="279" rx="25" fill="#091F2A" stroke="#6A8790" strokeWidth="3"/>
 <rect x="-64" y="-132" width="128" height="254" rx="17" fill="#EAF1E7"/>
 <rect x="-23" y="-127" width="46" height="10" rx="5" fill="#132D38"/>
 {mode==='camera'?<><rect x="-60" y="-106" width="120" height="171" fill="#95B5AD"/><path d="M-52 -26V-85H52M52 19V58H-52" stroke="#E3E9D7" strokeWidth="2" fill="none"/><path d="M-3 42V-31M-3 -4Q-40 -32 -29 -64Q3 -62 -3 -13M-3 15Q32 -20 38 -45Q3 -45 -3 2" fill="#4E8875" stroke="#346A62" strokeWidth="3"/><path d="M-26 40H25L17 61H-17Z" fill="#B3835D"/><circle cy="92" r="17" fill="none" stroke="#50757B" strokeWidth="3"/></>:<>
 {mode==='cloud'?<><Cloud y={-61} s={.46} fill="#B6DAD6"/>{label(0,0,'CLOUD',14,C.ink)}<rect x="-48" y="20" width="96" height="10" rx="5" fill="#C8D7CC"/><rect x="-48" y="20" width="35" height="10" rx="5" fill={C.teal}/><path d="M0 49V79M-15 64H15" stroke="#2A847D" strokeWidth="5" strokeLinecap="round"/></>:<>
 {[0,1,2,3,4,5].map(i=><g key={i} transform={`translate(${-29+(i%2)*57} ${-72+Math.floor(i/2)*59})`}><Photo s={.45} variant={i}/></g>)}
 {mode==='full'&&<g transform={`translate(0 ${mix(20,0,ease(t,0,7))})`}><rect x="-57" y="-39" width="114" height="69" rx="10" fill={C.cream} stroke={C.ink} strokeWidth="2"/><circle cy="-19" r="8" fill={C.red}/>{label(0,-15,'!',11,C.ink)}{label(0,4,'Storage full',12,C.ink)}<rect x="-40" y="14" width="80" height="4" rx="2" fill={C.red}/></g>}
 </>}
 </>}
 <path d="M-16 114H16" stroke="#718F91" strokeWidth="3" strokeLinecap="round"/><path d="M-69 -109V80" stroke="#F5D79D" strokeWidth="1.5" opacity=".4"/>
 </g>}
export function Head({mood='focus',t=0,look=3}:{mood?:string;t?:number;look?:number}){const blink=t%131>127,concern=mood==='concern';return <g data-identity="koggman" data-mouth="closed">
 <path d="M-13 17V-7H13V17" fill={C.skin} stroke={C.ink} strokeWidth="3"/>
 <ellipse cx="-52" cy="-44" rx="12" ry="17" fill={C.skin} stroke={C.ink} strokeWidth="3"/><ellipse cx="52" cy="-44" rx="12" ry="17" fill={C.skin} stroke={C.ink} strokeWidth="3"/>
 <path d="M-49 -87Q-42 -121 1 -122Q45 -119 49 -84L48 -30Q43 10 0 12Q-43 8 -49 -31Z" fill={C.skin} stroke={C.ink} strokeWidth="3.4"/>
 <path d="M-45 -54Q-40 -1 -1 8Q-39 6 -48 -29Z" fill={C.shade} opacity=".7"/><path d="M46 -75Q52 -31 36 -11" fill="none" stroke="#F1BB79" strokeWidth="2.5" opacity=".65"/>
 <path d="M-51 -51L-58 -82Q-69 -91 -60 -105Q-68 -123 -47 -130Q-48 -151 -26 -147Q-13 -167 7 -151Q31 -161 42 -142Q67 -143 65 -121Q78 -105 59 -91L50 -48L42 -72Q29 -101 5 -96Q-28 -104 -42 -73Z" fill="#0C1C25" stroke={C.ink} strokeWidth="3"/>
 {[-41,-19,5,29,47].map((x,i)=><path key={x} d={`M${x-9} ${-111-(i%2)*17}q-5 -14 9 -16q13 1 6 13`} fill="none" stroke="#293F48" strokeWidth="3" strokeLinecap="round"/>)}
 <g transform={`translate(${look} 0)`}>{blink?<path d="M-30 -52q9 7 18 0M12 -52q9 7 18 0" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round"/>:<><ellipse cx="-21" cy="-53" rx="5.5" ry={concern?9.5:8} fill={C.ink}/><ellipse cx="22" cy="-54" rx="5.5" ry={concern?9.5:8} fill={C.ink}/><circle cx="-22" cy="-56" r="1.7" fill={C.cream}/><circle cx="21" cy="-57" r="1.7" fill={C.cream}/></>}</g>
 <path d={concern?'M-34 -74L-12 -81M12 -81L33 -73':'M-34 -77Q-24 -83 -12 -78M12 -78Q25 -87 35 -81'} fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round"/>
 <path d="M1 -40Q17 -44 12 -34L5 -29" fill="none" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round"/>
 <path d={concern?'M-14 -10Q2 -18 20 -10':mood==='happy'?'M-17 -14Q3 1 24 -16':'M-14 -12Q3 -9 22 -13'} fill="none" stroke={C.ink} strokeWidth="3.3" strokeLinecap="round"/>
 <path d="M-1 1V5M8 1V5M17 0L18 4" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round"/>
 </g>}
export type ActorPose={x:number;y:number;s?:number;t?:number;armL?:Limb;armR?:Limb;legL?:Limb;legR?:Limb;tilt?:number;head?:number;yaw?:number;mood?:string;look?:number;leftProp?:React.ReactNode;rightProp?:React.ReactNode;shirt?:string};
export function skeleton(p:ActorPose):SkeletonPose{return {...basePose,x:0,y:0,scale:1,tilt:p.tilt??0,headTilt:p.head??0,yaw:p.yaw??0,armL:p.armL??{a:8,b:-6},armR:p.armR??{a:8,b:-6},legL:p.legL??{a:0,b:0},legR:p.legR??{a:0,b:0}};}
export function solve(p:ActorPose){return joints(skeleton(p));}
export function palm(p:ActorPose,side:'left'|'right'):V{const j=solve(p)[side==='left'?'armL':'armR'],dx=j.end.x-j.mid.x,dy=j.end.y-j.mid.y,d=Math.hypot(dx,dy),s=p.s??1;return [p.x+(j.end.x+dx/d*10)*s,p.y-LEG_LEN*s+(j.end.y+dy/d*10)*s];}
export function Hand({side=1,held=false}:{side?:1|-1;held?:boolean}){return <g>
 <ellipse cx={side*10} cy="3" rx="5.5" ry="9" transform={'rotate('+side*-28+' '+side*10+' 3)'} fill={C.skin} stroke={C.ink} strokeWidth="3"/>
 <ellipse cy="10" rx="11" ry="15" fill={C.skin} stroke={C.ink} strokeWidth="3"/>
 <path d="M-4 17V23M3 18V24" stroke={C.shade} strokeWidth="1.7" opacity=".65" strokeLinecap="round"/>
 {held&&<path d="M-6 6Q0 3 6 6" stroke={C.shade} strokeWidth="1.5" fill="none"/>}
 </g>}
export function Actor(p:ActorPose){const pose=skeleton(p),a=joints(pose),s=p.s??1,shirt=p.shirt??C.shirt;
 const limb=(j:typeof a.armL,w:number,color:string)=><g data-fixed-length-bones="what-if-fk"><path d={'M'+j.root.x+' '+j.root.y+'L'+j.mid.x+' '+j.mid.y+'L'+j.end.x+' '+j.end.y} stroke={C.ink} strokeWidth={w+7} fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d={'M'+j.root.x+' '+j.root.y+'L'+j.mid.x+' '+j.mid.y+'L'+j.end.x+' '+j.end.y} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>;
 const arm=(side:'left'|'right')=>{const j=side==='left'?a.armL:a.armR,prop=side==='left'?p.leftProp:p.rightProp,ang=Math.atan2(j.end.x-j.mid.x,j.end.y-j.mid.y)*180/Math.PI;return <g>{limb(j,14,C.skin)}<path d={'M'+j.root.x+' '+j.root.y+'L'+j.mid.x+' '+j.mid.y} stroke={shirt} strokeWidth="14" strokeLinecap="round"/><path d={'M'+mix(j.root.x,j.mid.x,.83)+' '+mix(j.root.y,j.mid.y,.83)+'L'+j.mid.x+' '+j.mid.y} stroke={C.cuff} strokeWidth="16" strokeLinecap="round"/>
 <g transform={'translate('+j.end.x+' '+j.end.y+') rotate('+-ang+')'} data-hand-axis="+Y-along-forearm"><g transform={'translate(0 10) rotate('+ang+')'} data-prop-mount="palm" data-orientation-constraint="upright">{prop}</g><Hand side={side==='left'?1:-1} held={!!prop}/></g></g>};
 const shoe=(j:typeof a.legL)=><ellipse cx={j.end.x+9} cy={j.end.y+4} rx="22" ry="11" fill={C.shoe} stroke={C.ink} strokeWidth="3"/>;
 return <g transform={'translate('+p.x+' '+(p.y-LEG_LEN*s)+') scale('+s+')'} data-actor="koggman-illustrated" data-skeleton="what-if-original-FK" data-mouth="closed">
 <ellipse cy={LEG_LEN+13} rx="75" ry="12" fill="#071E29" opacity=".25"/>
 {limb(a.legL,18,C.denim)}{shoe(a.legL)}{limb(a.legR,18,C.denim)}{shoe(a.legR)}{arm('left')}
 <g transform={'rotate('+pose.tilt+')'}><path d="M-20 -122Q-40 -122 -48 -104L-43 -5Q0 4 43 -5L48 -104Q40 -122 20 -122Z" fill={shirt} stroke={C.ink} strokeWidth="3"/><path d="M-41 -98L-33 -7L-14 -6L-22 -113Z" fill="#467B9A" opacity=".27"/><path d="M-18 -123L0 -108L-14 -93L-29 -115M18 -123L0 -108L14 -93L29 -115" fill={C.cuff} stroke={C.ink} strokeWidth="2"/><path d="M0 -106V-7" stroke={C.ink} strokeWidth="1.5"/>{[-81,-54,-27].map(y=><circle key={y} cx="8" cy={y} r="2.6" fill={C.cream}/>)}<g transform={'translate(0 -132) rotate('+pose.headTilt+')'}><Head mood={p.mood} t={p.t} look={p.look}/></g></g>{arm('right')}
 </g>}
export function Plant({x,y,s=1,t=0}:{x:number;y:number;s?:number;t?:number}){return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy="7" rx="65" ry="12" fill="#071E29" opacity=".25"/><path d="M-49 -98H49L34 0Q0 16 -34 0Z" fill="#B77F59" stroke="#4F4D42" strokeWidth="3"/><ellipse cy="-98" rx="48" ry="9" fill="#78533E"/>{[-2,-1,0,1,2].map(i=><g key={i} transform={`rotate(${i*23+Math.sin(t/42+i)*.6} 0 -90)`}><path d="M0 -90Q-23 -190 -2 -253Q61 -231 0 -90Z" fill={i%2?'#559684':'#74A582'} stroke="#2C615C" strokeWidth="2"/><path d="M0 -102V-230" stroke="#B4C798" strokeWidth="2" opacity=".55"/></g>)}</g>}
export function Home({t=0,id='kg',variant='dusk'}:{t?:number;id?:string;variant?:'dusk'|'day'}){const day=variant==='day';return <g data-set="koggman-original-home">
 <rect x="-800" y="-500" width="3600" height="2200" fill={C.ceiling}/>
 <path d="M0 0L580 162H1470L1920 0Z" fill="#173843"/><path d="M0 0L580 162V710L0 1030Z" fill={C.side}/><path d="M1470 162L1920 0V1080L1470 710Z" fill="#163644"/>
 <path d="M0 1030L580 710H1470L1920 1080H0Z" fill={`url(#${id}-wood)`}/>
 <path d="M580 710H1470L2100 1230H-370Z" fill={`url(#${id}-grain)`}/>
 {[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=><path key={i} d={`M${580+i*75} 710L${-710+i*260} 1180`} stroke="#684F3C" strokeWidth="2" opacity=".35"/>)}
 {[765,842,945,1080].map(y=><path key={y} d={`M-200 ${y}H2100`} stroke="#74513D" strokeWidth="2" opacity=".25"/>)}
 <rect x="580" y="162" width="890" height="548" fill={day?'#477582':`url(#${id}-wall)`}/><path d="M580 700H1470M580 168H1470" stroke="#0F303D" strokeWidth="12"/>
 <path d="M25 1022L580 704M1470 704L1910 1050" stroke="#42616A" strokeWidth="12"/>
 <g data-layer="window"><rect x="858" y="217" width="453" height="361" rx="5" fill={`url(#${id}-sky)`} stroke="#102F3E" strokeWidth="13"/><circle cx="1195" cy="497" r="47" fill="#FFE5B3"/>
 <path d="M866 493Q1000 422 1140 482T1304 461V574H866Z" fill="#4A777C"/>{[0,1,2,3,4,5,6].map(i=><g key={i}><rect x={893+i*61} y={460-(i%3)*28} width="40" height={115+(i%3)*28} fill={i%2?'#365568':'#3B626D'}/>{[0,1,2].map(j=><path key={j} d={`M${900+i*61} ${475-(i%3)*28+j*20}h6m10 0h6`} stroke="#F1BD80" strokeWidth="4" opacity=".6"/>)}</g>)}
 <path d="M861 372H1305M1085 218V576" stroke="#173644" strokeWidth="10"/><path d="M853 587H1324V604H853Z" fill="#AF855F" stroke="#173644" strokeWidth="3"/>
 <path d="M836 207Q809 391 839 649L892 652Q861 396 886 207Z" fill="#4B7581" stroke="#224B5B" strokeWidth="3"/><path d="M1295 207Q1320 400 1293 649L1345 651Q1378 403 1347 207Z" fill="#4B7581" stroke="#224B5B" strokeWidth="3"/><path d="M870 215Q846 403 869 638M1311 215Q1335 405 1312 638" fill="none" stroke="#A7B9A9" strokeWidth="3" opacity=".5"/>
 <path d="M816 202H1370" stroke="#A9875C" strokeWidth="9" strokeLinecap="round"/>
 </g>
 <path d="M869 602H1297L1710 1080H430Z" fill={`url(#${id}-cone)`} opacity=".52"/>
 <g data-layer="shelves"><path d="M104 248L446 294V795L104 951Z" fill="#102E3A" stroke="#567881" strokeWidth="4"/>{[0,1,2,3].map(i=><g key={i}><path d={`M120 ${365+i*153}L429 ${383+i*125}V${395+i*125}L120 ${383+i*153}Z`} fill="#A9815D"/>{[0,1,2,3,4,5,6].map(j=><path key={j} d={`M${136+j*41} ${352+i*150-j*3}V${291+i*153+(j%3)*10-j*3}l27 4v${57-(j%3)*10}Z`} fill={['#709596','#C4A36C','#9F7768','#436D7A','#C4C1A3','#C18D56','#729E8F'][j]} stroke="#1D3C47" strokeWidth="1.6"/>)}</g>)}<path d="M105 245L450 290V305L105 263Z" fill="#C79869"/></g>
 <g transform="translate(704 326)"><rect x="-64" y="-83" width="128" height="165" rx="3" fill="#B88857" stroke="#153542" strokeWidth="5"/><rect x="-53" y="-71" width="106" height="141" fill="#E5D9B6"/><circle cy="-27" r="26" fill="#E8AE65"/><path d="M-45 62L-7 -14L44 62Z" fill="#487C7F"/><path d="M-30 62L-7 14L22 62Z" fill="#234C60"/></g>
 <g transform="translate(1422 306)"><circle r="34" fill="#E9D8AF" stroke="#133442" strokeWidth="7"/><path d="M0 0V-21M0 0L17 7" stroke="#324D54" strokeWidth="4" strokeLinecap="round"/></g>
 <g transform="translate(1798 545)"><path d="M-205 -220H40V164L-205 75Z" fill="#0C2E3D" stroke="#426876" strokeWidth="7"/><path d="M-186 -192H21V133L-186 58Z" fill="#2E5969"/><path d="M-175 -65L-66 -127L11 -54V114L-175 49Z" fill="#6C8A84"/><circle cx="-45" cy="-130" r="24" fill="#F1BB7F"/><path d="M-179 -47L-117 -105L-31 89L-179 39Z" fill="#284B61"/></g>
 <g transform="translate(621 275)"><path d="M0 -350V-18" stroke="#0F2A35" strokeWidth="7"/><path d="M-24 -21H24L34 0Q94 7 117 62H-117Q-94 7 -34 0Z" fill={`url(#${id}-metal)`} stroke="#594E3D" strokeWidth="3"/><ellipse cy="63" rx="117" ry="12" fill="#FFE7BA"/><path d="M-96 75L-293 718H293L96 75Z" fill={`url(#${id}-cone)`}/><circle cy="66" r="280" fill={`url(#${id}-warm)`} opacity=".32"/></g>
 <path d="M530 948L989 790L1518 943L1048 1164Z" fill="#315F67" opacity=".85"/><path d="M566 947L990 812L1475 944L1046 1139Z" fill="none" stroke="#ABAA86" strokeWidth="5" opacity=".6"/>
 <Plant x={1513} y={840} s={.73} t={t}/><Plant x={77} y={1093} s={1.65} t={t}/>
 {Array.from({length:15},(_,i)=><circle key={i} cx={440+(i*137%930)+Math.sin(t/40+i)*7} cy={200+(i*83%600)-t*.06} r={i%3===0?1.8:1} fill="#FFE2A9" opacity={.12+(i%3)*.055}/>)}
 </g>}
export function Desk({id='kg',screen='gallery',t=0}:{id?:string;screen?:'full'|'gallery'|'cloud'|'camera';t?:number}){return <g data-prop="desk">
 <ellipse cx="1190" cy="1015" rx="360" ry="35" fill="#082330" opacity=".22"/>
 <path d="M913 823L1240 746L1550 852L1224 957Z" fill={`url(#${id}-wood)`} stroke="#223F46" strokeWidth="5"/><path d="M913 823L1240 746L1550 852L1224 957Z" fill={`url(#${id}-grain)`}/>
 <path d="M914 824V851L1225 984L1550 877V852L1225 957Z" fill="#875D43" stroke="#203C44" strokeWidth="4"/>
 <path d="M946 859L956 1059H981L978 873M1232 985V1190H1258L1263 974M1513 886V1084H1538L1540 877" fill="#183B48" stroke="#0D2D3A" strokeWidth="4"/>
 <g transform="translate(1211 807) rotate(-7)"><path d="M-138 -174H137L157 0H-146Z" fill="#123441" stroke="#86A1A0" strokeWidth="3"/><path d="M-124 -160H124L140 -12H-130Z" fill="#D4E6DC"/><Cloud x={5} y={-81} s={.42} fill="#77B8B5"/>{label(5,-23,'PHOTO BACKUP',12,'#305867')}<path d="M-146 0H157L205 49H-176Z" fill="#65868B" stroke="#173643" strokeWidth="3"/><path d="M-108 9H133L162 32H-124Z" fill="#315B67"/><path d="M-22 38H39" stroke="#B6C9BD" strokeWidth="6"/>
 <circle cx="-8" cy="-85" r="144" fill={`url(#${id}-cool)`} opacity=".2"/></g>
 <g transform="translate(1441 840)"><ellipse cy="3" rx="29" ry="13" fill="#112E3B" opacity=".25"/><path d="M-24 -57H24V-5Q0 14 -24 -5Z" fill="#C1D2BA" stroke="#1E424D" strokeWidth="3"/><path d="M24 -44Q55 -46 48 -18Q42 -5 25 -13" fill="none" stroke="#C1D2BA" strokeWidth="8"/><path d={`M-6 -65q${Math.sin(t/18)*5-10} -16 0 -30`} fill="none" stroke="#E4E4C5" strokeWidth="3" opacity=".3"/></g>
 <g transform="translate(1048 846) rotate(-12)"><rect x="-58" y="-8" width="110" height="72" rx="3" fill="#D9C79F" stroke="#183D48" strokeWidth="2"/><path d="M-44 12H34M-44 25H22M-44 38H30" stroke="#7A938B" strokeWidth="3"/></g>
 </g>}
export function StillLife({t=0,id='kg'}:{t?:number;id?:string}){return <g data-set="koggman-tabletop"><rect x="-800" y="-500" width="3600" height="2300" fill="#244A58"/><path d="M-200 255L1540 -80L2270 1200H140Z" fill={`url(#${id}-wood)`} stroke="#152F3A" strokeWidth="12"/><path d="M-200 255L1540 -80L2270 1200H140Z" fill={`url(#${id}-grain)`}/><path d="M100 170L730 45L1570 1080H651Z" fill={`url(#${id}-cone)`} opacity=".6"/>
 <g transform="translate(1553 270) rotate(14)"><rect x="-230" y="-170" width="500" height="300" rx="20" fill="#193E4D" stroke="#5C7D82" strokeWidth="6"/>{Array.from({length:45},(_,i)=><rect key={i} x={-203+(i%10)*45} y={-137+Math.floor(i/10)*48} width={i===44?226:35} height="33" rx="5" fill="#50717B" stroke="#143443" strokeWidth="2"/>)}</g>
 <g transform="translate(318 271) rotate(-14)"><Photo s={1.1}/></g><g transform="translate(1460 922) rotate(13)"><Photo s={1.3} variant={1}/></g>
 <Plant x={105} y={150} s={1.4} t={t}/>
 <g transform="translate(1710 770)"><ellipse rx="77" ry="75" fill="#1D3E48" opacity=".23"/><circle r="65" fill="#BFCDB0" stroke="#31535B" strokeWidth="6"/><circle r="47" fill="#644E3A"/><ellipse cx="8" cy="-9" rx="31" ry="22" fill="#967656" opacity=".5"/><path d="M61 -15Q112 -23 100 20Q90 44 60 29" stroke="#BFCDB0" strokeWidth="20" fill="none"/></g>
 </g>}
export function Finger({x,y,s=1,a=0}:{x:number;y:number;s?:number;a?:number}){return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} data-insert-hand="connected-forearm"><path d="M-31 37L-33 -38Q-32 -56 -15 -54Q0 -54 0 -38V-8Q18 -15 28 2L36 39L30 75L-19 75Z" fill={C.skin} stroke={C.ink} strokeWidth="4"/><path d="M-21 69L-24 680H46L28 69Z" fill={C.skin} stroke={C.ink} strokeWidth="4"/><path d="M-26 222H39L48 680H-31Z" fill={C.shirt} stroke={C.ink} strokeWidth="4"/><path d="M-26 222H39V246H-26Z" fill={C.cuff} stroke={C.ink} strokeWidth="3"/></g>}
export function RoomCamera({children,cx=960,cy=540,zoom=1,roll=0}:{children:React.ReactNode;cx?:number;cy?:number;zoom?:number;roll?:number}){return <g transform={`translate(960 540) rotate(${roll}) scale(${zoom}) translate(${-cx} ${-cy})`}>{children}</g>}
export function Finish({id='kg'}:{id?:string}){return <rect width="1920" height="1080" fill={`url(#${id}-vignette)`} pointerEvents="none"/>}
