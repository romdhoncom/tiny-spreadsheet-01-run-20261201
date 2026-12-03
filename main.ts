import*as z from'node:fs';
class E{constructor(c){this.c=c}}
const e=v=>v instanceof E;
const[V,Z,U,Y,K,G,H]=['#VALUE!','#DIV/0!','#NUM!','#REF!','#N/A','#NAME?','#CIRC!'].map(x=>new E(x));
const N=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;if(e(v))return v;v=v.trim();if(!/^[-+.\deE]+%?$/.test(v))return V;const p=v.endsWith('%');if(p)v=v.slice(0,-1);const n=Number(v);return isNaN(n)?V:p?n/100:n};
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const Bo=v=>{if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;return{true:true,false:false}[v.toLowerCase()]??V};
const I=v=>{const n=N(v);if(e(n))throw n;return Math.trunc(n)};
const ty=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Cm=(a,b)=>{if(a===null)a=[0,'',false][ty(b)];if(b===null)b=[0,'',false][ty(a)];const x=ty(a),y=ty(b);if(x!==y)return x<y?-1:1;if(typeof a=='number')return a<b?-1:a>b?1:0;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a===b?0:a?1:-1};
const cj=(a,x,y)=>{if(a.length<x||a.length>y)throw V};
function tk(s){const t=[],R=/\s+|(\d+\.?\d*|\.\d+)|("(?:[^"]|"")*")|\$?([A-Za-z])\$?(\d+)|([A-Za-z]+)|(<=|>=|<>|[=<>+\-*/^%(),:&])/g;let m;while(m=R.exec(s)){if(m[1]!==undefined)t.push(['num',+m[1]]);else if(m[2]!==undefined)t.push(['str',m[2].slice(1,-1).replace(/""/g,'"')]);else if(m[3]!==undefined)t.push(['ref',m[3].toUpperCase().charCodeAt(0)-65,+m[4]]);else if(m[5]!==undefined)t.push(['name',m[5].toUpperCase()]);else if(m[6]!==undefined)t.push(['op',m[6]])}t.push(['end']);return t}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ps(tk){let p=0;const pk=()=>tk[p],nx=()=>tk[p++],eat=o=>pk()[0]=='op'&&pk()[1]==o?(p++,1):0;function ex(m){let l=nud();for(;;){const t=pk();if(t[0]=='op'&&t[1]=='%'&&6>m){nx();l=['bin','/',l,['num',100]];continue}if(t[0]!='op'||!(t[1]in BP)||BP[t[1]]<=m)break;const o=nx()[1];l=['bin',o,l,ex(BP[o])]}return l}function nud(){const t=nx();if(t[0]=='num'||t[0]=='str'||t[0]=='bool')return[t[0],t[1]];if(t[0]=='name'){const w=t[1];if(pk()[0]=='op'&&pk()[1]=='('){nx();const a=[];if(!eat(')')){for(;;){a.push(ex(0));if(!eat(',')){eat(')');break}}}return['call',w,a]}if(w=='TRUE')return['bool',true];if(w=='FALSE')return['bool',false];return['name',w]}if(t[0]=='ref'){if(eat(':')){const u=nx();if(u[0]=='ref')return['range',Math.min(t[1],u[1]),Math.min(t[2],u[2]),Math.abs(u[1]-t[1])+1,Math.abs(u[2]-t[2])+1]}return['ref',t[1],t[2]]}if(t[0]=='op'&&t[1]=='('){const q=ex(0);eat(')');return q}if(t[0]=='op'&&(t[1]=='-'||t[1]=='+')){const q=ex(7);return t[1]=='-'?['bin','*',['num',-1],q]:q}return['name',0]}return ex(0)}
const rc=n=>n[0]=='ref'?[n[1],n[2],1,1]:n[0]=='range'?[n[1],n[2],n[3],n[4]]:null;
const cs=n=>{const g=rc(n);if(!g)return null;const o=[];for(let r=g[1];r<g[1]+g[3];r++)for(let c=g[0];c<g[0]+g[2];c++)o.push([c,r]);return o};
const lk=(v,l,t,w)=>{const y=typeof v;let d=-1;for(let i=0;i<l.length;i++){const x=w(l[i][0],l[i][1]);if(x===null||e(x)||typeof x!==y)continue;const q=Cm(x,v);if(t===0){if(q===0)return i}else{if(t*q>0)break;d=i}}return d};
const CO={'=':q=>q==0,'<>':q=>q!=0,'<':q=>q<0,'>':q=>q>0,'<=':q=>q<=0,'>=':q=>q>=0};
const AO={'+':(x,y)=>x+y,'-':(x,y)=>x-y,'*':(x,y)=>x*y,'/':(x,y)=>{if(y===0)throw Z;return x/y},'^':(x,y)=>{if(x===0&&y===0)throw U;if(x===0&&y<0)throw Z;const v=Math.pow(x,y);if(Number.isNaN(v))throw U;return v}};
function ev(n,w){switch(n[0]){case'num':case'str':case'bool':return n[1];case'name':throw G;case'ref':{const v=w(n[1],n[2]);if(e(v))throw v;return v}case'range':throw V;case'bin':{const o=n[1],l=ev(n[2],w),r=ev(n[3],w);if(o=='&')return T(l)+T(r);if(CO[o])return CO[o](Cm(l,r));const x=N(l);if(e(x))throw x;const y=N(r);if(e(y))throw y;const v=AO[o](x,y);if(!isFinite(v))throw U;return v||0}case'call':{const f=F[n[1]];if(!f)throw G;return f(n[2],w)}}throw V}
const ag=(a,w,m)=>{let s=0,n=0,mn,mx,t='';const f=(v,r)=>{if(e(v))throw v;if(m==4){t+=T(v);return}if(r&&typeof v!='number')return;const x=r?v:N(v);if(e(x))throw x;s+=x;n++;mn=Math.min(mn??Infinity,x);mx=Math.max(mx??-Infinity,x)};for(const x of a){const q=cs(x);if(q){for(const[i,j]of q)f(w(i,j),1)}else f(ev(x,w),0)}if(m==1&&!n)throw Z;if(m<2&&!isFinite(s))throw U;return m==4?t:m==1?s/n:m==2?(mn??0):m==3?(mx??0):s||0};
const LR=(a,w,left)=>{cj(a,1,2);const s=T(ev(a[0],w));let k=1;if(a.length==2)k=I(ev(a[1],w));if(k<0)throw V;return left?s.slice(0,k):k===0?'':s.slice(-k)};
const ymd=(nm,a,w)=>{if(a.length!==1)throw V;const t=N(ev(a[0],w));if(e(t))throw t;const s=Math.floor(t);if(s<61||s>2958465)throw U;const d=new Date(-2209161600000+s*86400000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][nm]};
const F={
SUM:(a,w)=>ag(a,w,0),
AVERAGE:(a,w)=>ag(a,w,1),
MIN:(a,w)=>ag(a,w,2),
MAX:(a,w)=>ag(a,w,3),
COUNT(a,w){let n=0;for(const x of a){const q=cs(x);if(q){for(const[i,j]of q)if(typeof w(i,j)=='number')n++}else{let v;try{v=ev(x,w)}catch(q2){v=q2}if(v!==null&&!e(N(v)))n++}}return n},
CONCAT:(a,w)=>ag(a,w,4),
IF(a,w){cj(a,2,3);const b=Bo(ev(a[0],w));if(e(b))throw b;return b?ev(a[1],w):a.length==3?ev(a[2],w):false},
VLOOKUP(a,w){cj(a,3,4);const v=ev(a[0],w);if(v===null)throw K;const g=rc(a[1]);if(!g)throw V;const n=I(ev(a[2],w));const p=a.length<4?true:Bo(ev(a[3],w));if(e(p))throw p;if(n<1)throw V;if(n>g[2])throw Y;const o=lk(v,cs(['range',g[0],g[1],1,g[3]]),p?1:0,w);if(o==-1)throw K;return w(g[0]+n-1,g[1]+o)},
INDEX(a,w){cj(a,2,3);const g=rc(a[0]);if(!g)throw V;const h=g[3],wd=g[2];const k=I(ev(a[1],w));let r=k,q=1;if(a.length==3)q=I(ev(a[2],w));else if(h==1&&wd>1){r=1;q=k}if(r<1||q<1)throw V;if(r>h||q>wd)throw Y;return w(g[0]+q-1,g[1]+r-1)},
MATCH(a,w){cj(a,2,3);const v=ev(a[0],w);if(v===null)throw K;const g=rc(a[1]);if(!g)throw V;const t=a.length==3?Math.sign(I(ev(a[2],w))):1;if(g[3]>1&&g[2]>1)throw K;const o=lk(v,cs(a[1]),t,w);if(o==-1)throw K;return o+1},
LEFT:(a,w)=>LR(a,w,1),
RIGHT:(a,w)=>LR(a,w,0),
LEN(a,w){if(a.length!==1)throw V;return T(ev(a[0],w)).length},
DATE(a,w){if(a.length!==3)throw V;const y=a.map(x=>I(ev(x,w)));if(y[0]<1900||y[0]>9999)throw U;const s=Math.round((Date.UTC(y[0],y[1]-1,y[2])+2209161600000)/86400000);if(s<61||s>2958465)throw U;return s},
YEAR:(a,w)=>ymd(0,a,w),
MONTH:(a,w)=>ymd(1,a,w),
DAY:(a,w)=>ymd(2,a,w)
};
function pw(t){const m=new Map(),o=[];for(const ln of t.split('\n')){if(!ln)continue;const b=ln.indexOf('\t');if(b<0)continue;const r=ln.slice(0,b),q=ln.slice(b+1),x=r.charCodeAt(0)-65,y=+r.slice(1),k=x+','+y;if(q[0]=='='){m.set(k,{f:ps(tk(q.slice(1)))});o.push([x,y,r])}else m.set(k,{v:q[0]=="'"?q.slice(1):q=='TRUE'?true:q=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(q)?+q:q})}return{cells:m,order:o}}
function mw(p){const{cells}=p;const vis=new Set();function cellVal(c,r){const k=c+','+r,rec=cells.get(k);if(!rec)return null;if(!rec.f)return rec.v;if(vis.has(k))return H;if(rec.val!==undefined)return rec.val;vis.add(k);try{rec.val=ev(rec.f,cellVal)}catch(err){rec.val=err}vis.delete(k);return rec.val}return{cellVal,order:p.order}}
const Id=process.env.MAKEFUN_INPUT_DIR??'/input';
const Od=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of z.readdirSync(Id,{withFileTypes:1}).filter(x=>x.isDirectory()).map(x=>x.name).sort()){const wb=mw(pw(z.readFileSync(Id+'/'+id+'/workbook.txt','utf8')));const o=[];for(const[q,r,f]of wb.order){const v=wb.cellVal(q,r);o.push(f+'\t'+(e(v)?v.c:v===null?'0':typeof v=='number'?''+(v||0):typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v))+'\n')}z.mkdirSync(Od+'/'+id,{recursive:true});z.writeFileSync(Od+'/'+id+'/values.txt',o.join(''))}
