import React from 'react';
import {C,Hand,mix,skeleton,solve,type ActorPose} from './Art';
import {turnWidth} from './what-if/rig';

// Koggman's original drawing, with the upstream rig's actual turn conventions:
// face shifts with yaw, torso narrows, and the far arm draws behind the body.
// Approved on 28 November 2026. The legacy Art renderer and FK skeleton remain unchanged.
function HeadView({p}:{p:ActorPose}){const yaw=p.yaw??0,dx=yaw*21,blink=(p.t??0)%131>127,worry=p.mood==='concern';return <g>
 <path d="M-13 17V-7H13V17" fill={C.skin} stroke={C.ink} strokeWidth="3"/>
 <ellipse cx="-52" cy="-44" rx="12" ry="17" fill={C.skin} stroke={C.ink} strokeWidth="3" opacity={yaw<0?1+yaw:1}/><ellipse cx="52" cy="-44" rx="12" ry="17" fill={C.skin} stroke={C.ink} strokeWidth="3" opacity={yaw>0?1-yaw:1}/>
 <path d="M-49 -87Q-42 -121 1 -122Q45 -119 49 -84L48 -30Q43 10 0 12Q-43 8 -49 -31Z" fill={C.skin} stroke={C.ink} strokeWidth="3.4"/>
 <path d="M-45 -54Q-40 -1 -1 8Q-39 6 -48 -29Z" fill={C.shade} opacity=".7"/>
 <g transform={`translate(${-yaw*8} 0)`}><path d="M-51 -51L-58 -82Q-69 -91 -60 -105Q-68 -123 -47 -130Q-48 -151 -26 -147Q-13 -167 7 -151Q31 -161 42 -142Q67 -143 65 -121Q78 -105 59 -91L50 -48L42 -72Q29 -101 5 -96Q-28 -104 -42 -73Z" fill="#0C1C25" stroke={C.ink} strokeWidth="3"/>{[-41,-19,5,29,47].map((x,i)=><path key={x} d={`M${x-9} ${-111-(i%2)*17}q-5 -14 9 -16q13 1 6 13`} fill="none" stroke="#293F48" strokeWidth="3" strokeLinecap="round"/>)}</g>
 <g transform={`translate(${dx} 0)`}>
 <g transform={`translate(${p.look??3} 0)`}>{blink?<path d="M-30 -52q9 7 18 0M12 -52q9 7 18 0" fill="none" stroke={C.ink} strokeWidth="3"/>:<><ellipse cx={-21+Math.abs(yaw)*5} cy="-53" rx={yaw>0?4.5:5.5} ry={worry?9:8} fill={C.ink}/><ellipse cx={22-Math.abs(yaw)*5} cy="-54" rx={yaw<0?4.5:5.5} ry={worry?9:8} fill={C.ink}/><circle cx={-22+Math.abs(yaw)*5} cy="-56" r="1.5" fill={C.cream}/><circle cx={21-Math.abs(yaw)*5} cy="-57" r="1.5" fill={C.cream}/></>}</g>
 <path d={worry?'M-30 -74L-10 -81M12 -81L31 -73':'M-31 -77Q-23 -83 -10 -78M12 -78Q24 -87 33 -81'} fill="none" stroke={C.ink} strokeWidth="4.5" strokeLinecap="round"/>
 <path d={`M1 -40Q${17+yaw*8} -44 ${12+yaw*4} -34L5 -29`} fill="none" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round"/>
 <path d={worry?'M-14 -10Q2 -18 20 -10':p.mood==='happy'?'M-17 -14Q3 1 24 -16':'M-14 -12Q3 -9 22 -13'} fill="none" stroke={C.ink} strokeWidth="3.3" strokeLinecap="round"/>
 <path d="M-1 1V5M8 1V5M17 0L18 4" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round"/>
 </g></g>}
export function ViewActor(p:ActorPose){const a=solve(p),pose=skeleton(p),s=p.s??1,shirt=p.shirt??C.shirt,yaw=p.yaw??0,far=yaw<0?'right':'left',near=yaw<0?'left':'right';
 const limb=(j:typeof a.armL,w:number,color:string)=><g><path d={`M${j.root.x} ${j.root.y}L${j.mid.x} ${j.mid.y}L${j.end.x} ${j.end.y}`} stroke={C.ink} strokeWidth={w+7} fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d={`M${j.root.x} ${j.root.y}L${j.mid.x} ${j.mid.y}L${j.end.x} ${j.end.y}`} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>;
 const arm=(side:'left'|'right')=>{const j=side==='left'?a.armL:a.armR,prop=side==='left'?p.leftProp:p.rightProp,ang=Math.atan2(j.end.x-j.mid.x,j.end.y-j.mid.y)*180/Math.PI;return <g>{limb(j,14,C.skin)}<path d={`M${j.root.x} ${j.root.y}L${j.mid.x} ${j.mid.y}`} stroke={shirt} strokeWidth="14" strokeLinecap="round"/><path d={`M${mix(j.root.x,j.mid.x,.83)} ${mix(j.root.y,j.mid.y,.83)}L${j.mid.x} ${j.mid.y}`} stroke={C.cuff} strokeWidth="16" strokeLinecap="round"/><g transform={`translate(${j.end.x} ${j.end.y}) rotate(${-ang})`}><g transform={`translate(0 10) rotate(${ang})`} data-prop-mount="palm">{prop}</g><Hand side={side==='left'?1:-1} held={!!prop}/></g></g>};
 const leg=(side:'left'|'right')=>{const j=side==='left'?a.legL:a.legR;return <g>{limb(j,18,C.denim)}<ellipse cx={j.end.x+9} cy={j.end.y+4} rx="22" ry="11" fill={C.shoe} stroke={C.ink} strokeWidth="3"/></g>};
 return <g transform={`translate(${p.x} ${p.y-140*s}) scale(${s})`} data-view="koggman-three-quarter-proof" data-skeleton="unchanged-what-if-FK" data-mouth="closed"><ellipse cy="153" rx="75" ry="12" fill="#061822" opacity=".35"/>
 <g filter="url(#rimR)">{leg(far)}{leg(near)}{arm(far)}
 <g transform={`rotate(${pose.tilt}) translate(${yaw*6} 0) scale(${turnWidth(yaw)} 1)`}><path d="M-20 -122Q-40 -122 -48 -104L-43 -5Q0 4 43 -5L48 -104Q40 -122 20 -122Z" fill={shirt} stroke={C.ink} strokeWidth="3"/><path d="M-41 -98L-33 -7L-14 -6L-22 -113Z" fill="#31586F" opacity=".35"/><path d="M-18 -123L0 -108L-14 -93L-29 -115M18 -123L0 -108L14 -93L29 -115" fill={C.cuff} stroke={C.ink} strokeWidth="2"/><path d="M0 -106V-7" stroke={C.ink} strokeWidth="1.5"/>{[-81,-54,-27].map(y=><circle key={y} cx="8" cy={y} r="2.6" fill={C.cream}/>)}</g>
 {arm(near)}<g transform={`rotate(${pose.tilt}) translate(0 -132) rotate(${pose.headTilt})`}><HeadView p={p}/></g></g></g>;
}

export {ViewActor as Actor};
