const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const dir=__dirname;const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');const mem=new Map();const els=new Map();const element=()=>({innerHTML:'',textContent:'',value:'',isConnected:true,dataset:{},attrs:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this[k]=f},replaceChildren(){this.innerHTML=""},append(){},focus(){this.focused=true},scrollIntoView(){this.scrolled=true}});const document={querySelector(k){if(!els.has(k))els.set(k,element());return els.get(k)},getElementById(k){return this.querySelector('#'+k)},createElement(){return element()},createTextNode(t){return t},querySelectorAll(){return []},documentElement:{dataset:{}}};
const context=vm.createContext({performance:require("perf_hooks").performance,console,document,atob,btoa,localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,String(v)),removeItem:k=>mem.delete(k)},navigator:{},location:{protocol:'file:'},matchMedia:()=>({matches:false}),alert(){},confirm:()=>true,setTimeout,clearTimeout,setInterval,clearInterval,TextEncoder,TextDecoder,Blob,URL,crypto:require('crypto').webcrypto,Date,AbortSignal,fetch:async()=>{throw Error("unexpected network")}});
require('./test-loader.cjs')(html,context,dir);

const run=s=>vm.runInContext(s,context),results=[];function check(name,fn){assert(fn(),name);results.push(name)}

check('All 500 Python IDs unique and 2500 cases structurally valid',()=>run('judgeProblems.length===500&&new Set(judgeProblems.map(p=>p.id)).size===500&&judgeProblems.every(qa97Problem)&&judgeProblems.flatMap(p=>p.cases).length===2500'));
check('Local QA passes programming inventory',()=>run('qaChecks()[2].ok'));
check('Structural audit passes programming counts',()=>run("qa97Audit().filter(r=>r.group==='Lập trình').every(r=>r.state==='pass')"));
check('QA detects missing problem',()=>run('var removed205=judgeProblems.pop();var detected205=!qaChecks()[2].ok;judgeProblems.push(removed205);detected205&&qaChecks()[2].ok'));
check('QA detects invalid case',()=>run('var case205=judgeProblems[0].cases.pop();var invalid205=!qaChecks()[2].ok;judgeProblems[0].cases.push(case205);invalid205&&qaChecks()[2].ok'));
results.forEach((n,i)=>console.log(`${i+1}. PASS ${n}`));
