const fs=require('node:fs'),path=require('node:path');
const {root}=require('../example/inspect.cjs');
(async()=>{const app=await require('../example/compositor.cjs').init(),dir=path.join(root,'output');fs.mkdirSync(dir,{recursive:true});const frames=process.argv[2]?process.argv.slice(2).map(Number):[35,100,145,200,285,335,380,450,530,610,700];for(const f of frames){await app.frame(f);fs.writeFileSync(path.join(dir,'frame-'+f+'.jpg'),app.canvas.toBuffer('image/jpeg'));console.log('Frame '+f);}if(global.gc)global.gc();})().catch(e=>{console.error(e);process.exitCode=1;});
