// Local development preview: loopback only; no external keys, identity headers,
// production database, volunteer inference or email/SMS are enabled.
import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {tutorApi} from '../server/tutor.mjs';
const root=process.env.PREVIEW_PUBLIC_DIR?resolve(process.env.PREVIEW_PUBLIC_DIR):fileURLToPath(new URL('../public/',import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.ico':'image/x-icon','.png':'image/png','.wasm':'application/wasm','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2'};
const port=Number(process.env.PORT||4173);
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1:'+port);
  const send=async(response)=>{res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))};
  if(url.pathname==='/api/account/status')return send(Response.json({signedIn:false,uid:null,phoneTesting:false,databaseReady:false,siteAuthAvailable:false}));
  if(url.pathname.startsWith('/api/account/'))return send(Response.json({error:'Hosted account services are disabled in this preview'}, {status:401}));
  if(url.pathname.startsWith('/api/tutor/')){
   let body;
   if(req.method==='POST'){let len=0;const chunks=[];for await(const c of req){len+=c.length;if(len>1024){res.writeHead(413);res.end();return}chunks.push(c)}body=Buffer.concat(chunks)}
   const headers=new Headers();if(req.headers['content-type'])headers.set('content-type',req.headers['content-type']);if(req.headers.origin)headers.set('origin',req.headers.origin);
   return send(await tutorApi(new Request(url,{method:req.method,headers,...(body?{body}:{})}),{COMMUNITY_AI_DISABLED:'true'}));
  }
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return}
  const relative=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname).replace(/^\/+/,''),filename=resolve(root,relative);
  if(!filename.startsWith(resolve(root)+sep)||!(await stat(filename)).isFile())throw new Error('Not found');
  const bytes=await readFile(filename);res.writeHead(200,{'content-type':mime[extname(filename)]||'application/octet-stream','x-content-type-options':'nosniff'});res.end(req.method==='HEAD'?undefined:bytes)
 }catch{res.writeHead(404);res.end('Not found')}
});
server.listen(port,process.env.PLACEMENTAI_CONTAINER==='true'?'0.0.0.0':'127.0.0.1',()=>console.log('PlacementAI local guest preview: http://127.0.0.1:'+server.address().port));
