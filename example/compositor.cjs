const path=require('node:path'),Module=require('node:module');
const {load,svg,raster,timing}=require('./inspect.cjs');
const {createCanvas,ImageData,loadImage}=require('@napi-rs/canvas');
async function init(){
 const lib=await load(),t=timing(),plates={};
 for(const n of ['clear','soft'])plates[n]=await loadImage(path.join(__dirname,'out/architecture',n+'.png'));
 const canvas=createCanvas(1920,1080),ctx=canvas.getContext('2d');
 function bitmap(component,props,width){if(component===lib.ActorSprite)return require('./raster.cjs').actorBitmap(svg(component,props),width/420);const r=raster(svg(component,props),width),p=r.pixels,c=createCanvas(r.width,r.height);c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(p.buffer,p.byteOffset,p.byteLength),r.width,r.height),0,0);return c;}
 const furniture=bitmap(lib.FurnitureFrame,{},1920),foreground=bitmap(lib.ForegroundFrame,{},1920),overlay=bitmap(lib.OverlayFrame,{},1920),sprites=new Map(),screens=new Map(),inserts=new Map();
 const remember=(cache,key,value,limit)=>{cache.set(key,value);if(cache.size>limit)cache.delete(cache.keys().next().value);return value;};
 function actor(p,role,q,z){const factor=z>2.5?3:2,round=x=>Math.round((x??0)*5)/5,pose={...p,t:(p.t%131>127)?130:0,head:round(p.head),yaw:Math.round((p.yaw??0)*100)/100,look:round(p.look),armL:{a:round(p.armL.a),b:round(p.armL.b)},armR:{a:round(p.armR.a),b:round(p.armR.b)}};const card=q<310?0:q>=342?400:Math.round(q),key=JSON.stringify([role,factor,pose.t,pose.head,pose.yaw,pose.look,pose.mood,pose.armL,pose.armR,card]);let pic=sprites.get(key);if(!pic)pic=remember(sprites,key,bitmap(lib.ActorSprite,{pose,role,f:card},420*factor),16);const s=p.s??1;ctx.drawImage(pic,p.x-210*s,p.y-140*s-330*s,420*s,520*s);}
 const grain=Array.from({length:4},(_,seed)=>{const c=createCanvas(64,64),c2=c.getContext('2d'),pix=new Uint8ClampedArray(64*64*4);for(let i=0;i<4096;i++){const v=Math.abs(Math.sin((i+1)*12.98+seed*78.3)*43758.54)%1;pix[i*4]=pix[i*4+1]=pix[i*4+2]=v>.5?240:5;pix[i*4+3]=Math.floor(v*7);}c2.putImageData(new ImageData(pix,64,64),0,0);return c;});
 async function frame(f,options={}){
  const v=lib.viewAt(f,t,options.shotOverride);
  ctx.resetTransform();ctx.globalAlpha=1;ctx.fillStyle='#122B36';ctx.fillRect(0,0,1920,1080);ctx.save();
  if(v.kind!=='mouse')ctx.setTransform(v.z,0,0,v.z,960-v.cx*v.z,540-v.cy*v.z);
  if(v.kind!=='mouse')ctx.drawImage(plates[v.shot?.soft?'soft':'clear'],0,0);
  if(v.kind==='mouse'){const key=Math.min(v.u,20);let pic=inserts.get(key);if(!pic)pic=remember(inserts,key,bitmap(lib.LiveFrame,{f,timing:t},1920),24);ctx.drawImage(pic,0,0);}
  else {
   actor(lib.helperPose(v.q),'helper',v.q,v.z);ctx.drawImage(furniture,0,0);
   const q=Math.round(v.q);let screen=screens.get(q);if(!screen)screen=remember(screens,q,bitmap(lib.ScreenFrame,{f:q},920),30);const pos=lib.P([.88,1.70,5.03]),w=lib.CAMERA.focal/5.03*1.14;ctx.drawImage(screen,pos[0],pos[1],w,w*278/460);
   actor(lib.heroPose(v.q),'hero',v.q,v.z);
   if(v.shot?.foreground)ctx.drawImage(foreground,0,0);
   if(options.overlay)ctx.drawImage(overlay,0,0);
   for(let i=0;i<17;i++){const rnd=(seed,k)=>Math.abs(Math.sin(seed*31.7+k*12.9898)*43758.5453)%1,sp=.4+rnd(50,i),x=570+((rnd(48,i)*790+Math.sin(v.q/30*sp+i)*26+v.q*.35*sp)%790+790)%790,y=220+((rnd(49,i)*510+Math.cos(v.q/40*sp+i*2)*18-v.q*.25*sp)%510+510)%510;ctx.globalAlpha=.24*(.25+.75*(.5+.5*Math.sin(v.q/9+i*1.7)));ctx.fillStyle='#FFE2B0';ctx.beginPath();ctx.arc(x,y,1.4+rnd(51,i)*2.6,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;
  }
  ctx.restore();
  const g=ctx.createRadialGradient(960,520,260,960,520,1120);g.addColorStop(0,'rgba(5,18,27,0)');g.addColorStop(.62,'rgba(5,18,27,.02)');g.addColorStop(1,'rgba(5,18,27,.30)');ctx.fillStyle=g;ctx.fillRect(0,0,1920,1080);ctx.fillStyle=ctx.createPattern(grain[Math.floor(f/2)%4],'repeat');ctx.fillRect(0,0,1920,1080);
  return ctx.getImageData(0,0,1920,1080).data;
 }
 return {frame,canvas,lib,timing:t};
}
module.exports={init};
