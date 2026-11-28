import React from 'react';

/** Deterministic object wipe. Author the occluder as a real part of the story. */
export function ForegroundWipe({id,progress,previous,current,width=1920,height=1080,edgeWidth=190}:{id:string;progress:number;previous:React.ReactNode;current:React.ReactNode;width?:number;height?:number;edgeWidth?:number}){
 if(progress<=0)return <>{previous}</>;
 if(progress>=1)return <>{current}</>;
 const t=Math.max(0,Math.min(1,progress)),e=t*t*(3-2*t),x=-edgeWidth+(width+edgeWidth*2)*e;
 return <g data-transition="foreground-doorframe"><defs><clipPath id={id+'-reveal'}><rect width={Math.max(0,x)} height={height}/></clipPath></defs>{previous}<g clipPath={`url(#${id}-reveal)`}>{current}</g><g transform={`translate(${x} 0)`}><rect x={-edgeWidth} width={edgeWidth} height={height} fill="#183642"/><rect x={-edgeWidth*.22} width={edgeWidth*.15} height={height} fill="#A78054"/><rect x={-edgeWidth*.22} width={5} height={height} fill="#E1BD85"/></g></g>;
}

/** Hold the same object/shape placement across shots before using this blend. */
export function MatchedBlend({progress,previous,current}:{progress:number;previous:React.ReactNode;current:React.ReactNode}){const t=Math.max(0,Math.min(1,progress));return t<=0?<>{previous}</>:t>=1?<>{current}</>:<g data-transition="matched-blend">{previous}<g opacity={t}>{current}</g></g>;}
