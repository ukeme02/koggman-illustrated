const fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const React=require('react'),server=require('react-dom/server'),esbuild=require('esbuild'),{Resvg}=require('@resvg/resvg-js');
const root=path.resolve(__dirname,'..'),req=Module.createRequire(path.join(root,'package.json'));
async function compile(file){const b=await esbuild.build({entryPoints:[file],bundle:true,write:false,platform:'node',format:'cjs',packages:'external',logLevel:'silent'});const m=new Module(file+'.cjs');m.require=req;m._compile(b.outputFiles[0].text,file+'.cjs');return m.exports;}
async function load(){return compile(path.join(__dirname,'Scene.tsx'));}
const svg=(C,p)=>server.renderToStaticMarkup(React.createElement(C,p));
// Use installed system fonts, or set a path-delimited list of fonts you may use.
const custom=process.env.KOGGMAN_FONT_FILES?.split(path.delimiter);
const defaults=process.platform==='win32'?[path.join(process.env.WINDIR||process.env.SystemRoot||'','Fonts','arial.ttf'),path.join(process.env.WINDIR||process.env.SystemRoot||'','Fonts','arialbd.ttf')]:process.platform==='darwin'?['/System/Library/Fonts/Supplemental/Arial.ttf','/System/Library/Fonts/Supplemental/Arial Bold.ttf']:['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'];
const fontFiles=(custom||defaults).filter(f=>fs.existsSync(f));
// Avoid rescanning the entire system font collection on every animated sprite.
const font={loadSystemFonts:!fontFiles.length,fontFiles,defaultFontFamily:process.platform==='linux'&&!custom?'DejaVu Sans':'Arial'};
const raster=(s,width=1920)=>new Resvg(s,{font,fitTo:{mode:'width',value:width}}).render();
const timing=()=>JSON.parse(fs.readFileSync(path.join(__dirname,'timeline.json'))).timing;
module.exports={root,req,load,compile,svg,raster,timing};
