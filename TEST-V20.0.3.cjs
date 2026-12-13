const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const dir=__dirname;const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');const mem=new Map();const els=new Map();const element=()=>({innerHTML:'',textContent:'',value:'',isConnected:true,dataset:{},attrs:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this[k]=f},replaceChildren(){this.innerHTML=""},append(){},focus(){this.focused=true},scrollIntoView(){this.scrolled=true}});const document={querySelector(k){if(!els.has(k))els.set(k,element());return els.get(k)},getElementById(k){return this.querySelector('#'+k)},createElement(){return element()},createTextNode(t){return t},querySelectorAll(){return []},documentElement:{dataset:{}}};
const context=vm.createContext({performance:require("perf_hooks").performance,console,document,atob,btoa,localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,String(v)),removeItem:k=>mem.delete(k)},navigator:{},location:{protocol:'file:'},matchMedia:()=>({matches:false}),alert(){},confirm:()=>true,setTimeout,clearTimeout,setInterval,clearInterval,TextEncoder,TextDecoder,Blob,URL,crypto:require('crypto').webcrypto,Date,AbortSignal,fetch:async()=>{throw Error("unexpected network")}});
require('./test-loader.cjs')(html,context,dir);

const run=s=>vm.runInContext(s,context),results=[];function check(name,fn){assert(fn(),name);results.push(name)}

check('Current home has six learning routes',()=>run("atc20Go('home');app.innerHTML.split('>Mở</button>').length===7"));
check('Python bank preserved',()=>run('judgeProblems.length===500'));
check('Project catalog',()=>run("atc20Go('projects');project102.length===10&&app.innerHTML.includes('100 dự án gốc')"));
check('Variant progress persists',()=>run("atc20MarkVariant(0,0,0);JSON.parse(localStorage.getItem('atc20-variants'))['0:0:0']===true"));
check('Variant can be unmarked',()=>run("atc20MarkVariant(0,0,0);!JSON.parse(localStorage.getItem('atc20-variants'))['0:0:0']"));
check('Progress route',()=>run("atc20Go('progress');app.innerHTML.includes('Học tập của tôi')"));
check('Coding route',()=>run("atc20Go('code');app.innerHTML.includes('Python')"));
results.forEach((n,i)=>console.log(`${i+1}. PASS ${n}`));
