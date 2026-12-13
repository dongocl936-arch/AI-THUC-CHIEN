const fs=require('fs'),vm=require('vm'),assert=require('assert');
(async()=>{let handlers={},scope='https://example.test/academy/',current='ga365:'+scope+':21.0.0',opened=[],deleted=[],writes=[],fail=false,p;
const c={addAll:async r=>{if(fail)throw Error('offline');writes.push(...r)},match:async r=>new Response(typeof r==='string'?r:r.url)};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{URL,Request,Response,Set,Promise,self:{registration:{scope},location:{origin:'https://example.test'},addEventListener:(n,f)=>handlers[n]=f},caches:{open:async k=>{opened.push(k);return c},keys:async()=>[current,'ga365:'+scope+':20.0.5-regression','ga365:https://example.test/other/:old','unrelated'],delete:async k=>deleted.push(k)},fetch:async()=>{throw Error('offline')}});
let n=0;function check(label,ok){assert(ok,label);console.log(`${++n}. PASS ${label}`)}
handlers.install({waitUntil:x=>p=x});await p;check('96 unique existing shell assets',writes.length===96&&new Set(writes.map(r=>r.url)).size===96&&writes.every(r=>r.cache==='reload'&&fs.existsSync(r.url.slice(scope.length))));check('current cache identity',opened.every(k=>k===current));
handlers.activate({waitUntil:x=>p=x});await p;check('only old cache in same scope deleted',deleted.length===1&&deleted[0].endsWith(':20.0.5-regression'));
handlers.fetch({request:{url:scope+'?x=1',mode:'navigate',method:'GET',headers:new Headers()},respondWith:x=>p=x});check('offline root resolves index',await (await p).text()===scope+'index.html');
fail=true;handlers.install({waitUntil:x=>p=x});await assert.rejects(p);check('failed precache rejects installation',true);
let a=JSON.parse(fs.readFileSync('manifest.json')),b=JSON.parse(fs.readFileSync('manifest.webmanifest'));assert.deepStrictEqual(a,b);check('manifest identity and scope',a.name==='AI THỰC CHIẾN'&&a.scope==='./'&&a.start_url==='./index.html');
})().catch(e=>{console.error(e);process.exitCode=1});
