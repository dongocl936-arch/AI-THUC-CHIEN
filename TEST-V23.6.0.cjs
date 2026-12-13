const fs=require('fs'),vm=require('vm'),a=require('assert');let store='[]';const c=vm.createContext({localStorage:{getItem:()=>store}});vm.runInContext(fs.readFileSync('lab23.js','utf8'),c);const r=s=>vm.runInContext(s,c);function check(n,f){f();console.log('PASS '+n)}
check('eight labs',()=>a.equal(r('lab23Names.length'),8));
check('oversized prompt rejected',()=>{store=JSON.stringify([{text:'ok',values:Array(6).fill('x'.repeat(2001))}]);a.equal(r('prompt231Read().length'),0)});
check('valid prompt preserved',()=>{store=JSON.stringify([{text:'ok',values:Array(6).fill('mẫu')}]);a.equal(r('prompt231Read().length'),1)});
check('invalid project type',()=>a.throws(()=>r('lab235Project(null,[])'),/Điền đủ/));
check('CSV navigation guard',()=>a.match(fs.readFileSync('lab23.js','utf8'),/getElementById\('l235csv'\)!==target/));
check('Python empty draft preserved',()=>a.match(fs.readFileSync('lab23.js','utf8'),/if\(draft!==undefined\)el.value=draft/));
check('cache assets exist',()=>{const s=fs.readFileSync('sw.js','utf8');a.match(s,/prefix\+'25\.0\.0'/);for(const m of s.matchAll(/'\.\/([^']+)'/g))a.ok(fs.existsSync(m[1]),m[1])});
