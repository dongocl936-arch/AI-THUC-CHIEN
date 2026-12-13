const fs=require('fs'),vm=require('vm'),assert=require('assert'),cp=require('child_process');let n=0;function check(name,fn){fn();console.log(`${++n}. PASS ${name}`)}
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');const c=vm.createContext({});vm.runInContext(fs.readFileSync('tin-hoc-111-data.js','utf8'),c);const data=vm.runInContext('({lessons:th111Lessons,bank:th111Bank,exams:th111Exams})',c);
check('JavaScript syntax',()=>{for(const f of fs.readdirSync('.').filter(f=>f.endsWith('.js')))cp.execFileSync(process.execPath,['--check',f]);for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);});
check('HTML local script and stylesheet references',()=>{for(const m of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="([^":]+)"/g))assert(fs.existsSync(m[1]),m[1]);});
check('PWA shell assets exist',()=>{for(const m of sw.matchAll(/'\.\/([^']+)'/g))assert(fs.existsSync(m[1]),m[1]);});
check('Manifest aliases and icons',()=>{const m=JSON.parse(fs.readFileSync('manifest.json'));assert.deepStrictEqual(m,JSON.parse(fs.readFileSync('manifest.webmanifest')));for(const i of m.icons)assert(fs.existsSync(i.src));assert(fs.existsSync(m.start_url));});
check('Question IDs and answer indices',()=>{assert.equal(new Set(data.bank.map(q=>q.id)).size,data.bank.length);for(const q of data.bank)assert(Number.isInteger(q.key)&&q.key>=0&&q.key<q.options.length&&q.explanation);});
check('Lesson and exam references',()=>{const ids=new Set(data.bank.map(q=>q.id)),lessons=new Set(data.lessons.map(l=>l.id));for(const q of data.bank)assert(lessons.has(q.lesson));for(const e of data.exams)for(const id of e.questions)assert(ids.has(id));});
console.log('Counts:',data.lessons.length,data.bank.length,data.exams.length);
