@echo off
title Pusaka Wanagiri - Server Lokal
echo Menjalankan Pusaka Wanagiri di http://127.0.0.1:8765 ...
echo Tutup jendela ini setelah selesai bermain.
start "" http://127.0.0.1:8765
node -e "const http=require('http'),fs=require('fs'),path=require('path');const M={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json'};http.createServer((q,s)=>{const u=(q.url||'/').split('?')[0];const f=path.join(process.cwd(),u==='/'?'index.html':u);fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);s.end('Not found');return;}s.writeHead(200,{'Content-Type':M[path.extname(f)]||'application/octet-stream'});s.end(d);});}).listen(8765,'127.0.0.1',()=>console.log('Siap di http://127.0.0.1:8765'));"
