const fs=require('node:fs'),path=require('node:path');
const {load,svg,raster}=require('./inspect.cjs');
(async()=>{const lib=await load(),dir=path.join(__dirname,'out/architecture');fs.mkdirSync(dir,{recursive:true});
 for(const soft of [false,true]){const name=soft?'soft':'clear',s=soft?`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs><filter id="focus" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><feGaussianBlur stdDeviation="5"/></filter></defs><image width="1920" height="1080" href="data:image/png;base64,${fs.readFileSync(path.join(dir,'clear.png')).toString('base64')}" filter="url(#focus)"/></svg>`:svg(lib.BackgroundFrame,{soft:false});fs.writeFileSync(path.join(dir,name+'.svg'),s);fs.writeFileSync(path.join(dir,name+'.png'),raster(s).asPng());console.log(name+' original SVG architecture cached');}
})().catch(e=>{console.error(e);process.exitCode=1});
