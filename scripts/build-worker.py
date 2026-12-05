from pathlib import Path
import json,base64,mimetypes,hashlib
base=Path(__file__).resolve().parents[1]
routes=json.loads((base/'routes.json').read_text())
assets={}
for p in (base/'site').rglob('*'):
 if not p.is_file():continue
 rel=p.relative_to(base/'site').as_posix()
 key='/' if rel=='index.html' else ('/'+rel[:-11] if rel.endswith('/index.html') else '/'+rel)
 raw=p.read_bytes();mime=mimetypes.guess_type(p.name)[0] or 'application/octet-stream'
 if mime.startswith('text/') or mime in ['application/javascript','application/json','image/svg+xml']:mime+='; charset=utf-8'
 assets[key]={'data':base64.b64encode(raw).decode(),'type':mime,'etag':'"'+hashlib.sha256(raw).hexdigest()[:20]+'"'}
worker='''const files=FILES;const redirects=REDIRECTS;
export default {async fetch(request){
 const url=new URL(request.url);let path;try{path=decodeURIComponent(url.pathname)}catch{return new Response('Invalid URL',{status:400})}
 if(request.method!=='GET'&&request.method!=='HEAD')return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
 if(redirects[path])return new Response(null,{status:301,headers:{Location:redirects[path]+url.search,'Cache-Control':'public, max-age=3600'}});
 const file=files[path];if(!file)return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | hundredmarks</title><body style="font:18px/1.6 system-ui;padding:10vw;color:#15233d"><h1>Let’s find your learning path.</h1><p>This page isn’t available.</p><a href="/">Back to hundredmarks</a></body></html>',{status:404,headers:{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff'}});
 const headers={'Content-Type':file.type,'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','ETag':file.etag,'Cache-Control':path.startsWith('/assets/')?'public, max-age=3600':'public, max-age=0, must-revalidate'};
 if(request.headers.get('If-None-Match')===file.etag)return new Response(null,{status:304,headers});
 if(request.method==='HEAD')return new Response(null,{status:200,headers});
 return new Response(Uint8Array.from(atob(file.data),c=>c.charCodeAt(0)),{status:200,headers});
}};
'''.replace('FILES',json.dumps(assets,separators=(',',':'))).replace('REDIRECTS',json.dumps(routes['redirects'],separators=(',',':')))
out=base/'dist/server';out.mkdir(parents=True,exist_ok=True);(out/'index.js').write_text(worker)
manifest_path=base/'.openai/hosting.json'
if manifest_path.exists():
 manifest=json.loads(manifest_path.read_text());manifest.pop('static',None);manifest_path.write_text(json.dumps(manifest,indent=2)+'\n')
print('Worker built:',len(assets),'routes;',len(worker),'bytes')
