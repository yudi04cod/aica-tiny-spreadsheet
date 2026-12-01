import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const C=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const E=i=>({e:i}),K=v=>v&&typeof v.e=='number';
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const L={VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
let g,F;
const U=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(K(v)||Array.isArray(v))return E(0);if(typeof v=='boolean')return v?1:0;const m=R.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E(0)};
const S=v=>typeof v=='string'?v:v===null?'':K(v)||Array.isArray(v)?E(0):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const j=v=>typeof v=='boolean'?v:K(v)||Array.isArray(v)?E(0):v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:E(0);
const a=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(x,y)=>{if(x===null||y===null){if(x===null&&y===null)return 0;if(x===null)x=typeof y=='number'?0:typeof y=='string'?'':false;else y=typeof x=='number'?0:typeof x=='string'?'':false}const p=a(x),o=a(y);if(p!=o)return p<o?-1:1;if(p==1){const s=x.toLowerCase(),t=y.toLowerCase();return s<t?-1:s>t?1:0}return x<y?-1:x>y?1:0};
const e=x=>Number.isFinite(x)?x:E(5);
const w=v=>K(v)?v:Math.trunc(v);
const l=(v,s,t)=>{let f=-1;for(let k=0;k<s.length;k++){const x=s[k];if(x===null||v===null||K(x)||K(v)||a(x)!=a(v))continue;const o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const nz=a=>{const o=[];for(const x of a){if(Array.isArray(x))for(const v of F(x)){if(K(v))return v;if(typeof v=='number')o.push(v)}else{const v=U(x);if(K(v))return v;o.push(v)}}return o};
const NG=v=>{const x=U(v);return K(x)?x:x==0?0:-x};
const PC=v=>{const x=U(v);return K(x)?x:x/100};
const IF=(c,t,f)=>{c=j(c());if(K(c))return c;return c?t():f?f():false};
function B(op,x,y){
if(op=='&'){const s=S(x);if(K(s))return s;const t=S(y);return K(t)?t:s+t}
if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(K(x))return x;if(K(y))return y;const r=O(x,y);return op=='='?r==0:op=='<>'?r!=0:op=='<'?r<0:op=='>'?r>0:op=='<='?r<=0:r>=0}
const m=U(x);if(K(m))return m;const n=U(y);if(K(n))return n;
if(op=='+')return e(m+n);if(op=='-')return e(m-n);if(op=='*')return e(m*n);
if(op=='/')return n==0?E(1):e(m/n);
if(m==0&&n==0)return E(5);if(m==0&&n<0)return E(1);
const p=Math.pow(m,n);return Number.isNaN(p)?E(5):e(p)}
const s=(t,n,lf)=>{t=S(t);if(K(t))return t;n=n===undefined?1:w(U(n));if(K(n))return n;if(n<0)return E(0);return lf?t.slice(0,n):n==0?'':t.slice(-n)};
const y=(t,k)=>{let n=U(t);if(K(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(5);const d=new Date((n-25569)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()};
const M={
SUM:(...a)=>{const x=nz(a);let s=0;for(const v of x)s+=v;return e(s)},
AVERAGE:(...a)=>{const x=nz(a);if(!x.length)return E(1);let s=0;for(const v of x)s+=v;return e(s/x.length)},
MIN:(...a)=>{const x=nz(a);let m=x.length?x[0]:0;for(const v of x)if(v<m)m=v;return m},
MAX:(...a)=>{const x=nz(a);let m=x.length?x[0]:0;for(const v of x)if(v>m)m=v;return m},
COUNT:(...a)=>{let n=0;for(const x of a){if(Array.isArray(x))for(const v of F(x))if(typeof v=='number')n++;else if(typeof x=='number'||typeof x=='boolean'||typeof x=='string'&&R.test(x))n++}return n},
VLOOKUP:(v,q,c,ap)=>{if(K(v))return v;if(v===null)return E(4);if(!Array.isArray(q))return E(0);c=w(U(c));if(K(c))return c;ap=ap===undefined?true:j(ap);if(K(ap))return ap;if(c<1)return E(0);if(c>q[2]-q[0]+1)return E(2);const k=l(v,F([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return E(4);return g(q[0]+c-1,q[1]+k)},
INDEX:(q,r,c)=>{if(!Array.isArray(q))return E(0);r=w(U(r));if(K(r))return r;if(c===undefined){if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}else c=1}else{c=w(U(c));if(K(c))return c}if(r<1||c<1)return E(0);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(2);return g(q[0]+c-1,q[1]+r-1)},
MATCH:(v,q,t)=>{if(K(v))return v;if(v===null)return E(4);if(!Array.isArray(q))return E(0);if(t!==undefined){t=w(U(t));if(K(t))return t;t=Math.sign(t)}else t=1;if(q[1]!=q[3]&&q[0]!=q[2])return E(4);const k=l(v,F(q),t);return k<0?E(4):k+1},
CONCAT:(...a)=>{let s='';for(const x of a)for(const v of Array.isArray(x)?F(x):[x]){const t=S(v);if(K(t))return t;s+=t}return s},
LEFT:(t,n)=>s(t,n,1),
RIGHT:(t,n)=>s(t,n,0),
LEN:t=>{t=S(t);return K(t)?t:t.length},
DATE:(yy,m,d)=>{const p=[];for(const x of[yy,m,d]){const v=w(U(x));if(K(v))return v;p.push(v)}yy=p[0];m=p[1];d=p[2];if(yy<1900||yy>9999)return E(5);const s2=Date.UTC(yy,m-1,d)/864e5+25569;if(!(s2>=61&&s2<=2958465))return E(5);return s2},
YEAR:t=>y(t,0),
MONTH:t=>y(t,1),
DAY:t=>y(t,2)};
const run=js=>{let v;try{v=eval(js)}catch(x){v=K(x)?x:{e:0}}return Array.isArray(v)?{e:0}:v===null?0:v===undefined?{e:0}:v};
function P(s){const t=[];let a=0;const N=[];
while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;T.lastIndex=a;const m=T.exec(s);if(!m)throw 0;a=T.lastIndex;
if(m[1]!==undefined)t.push([0,+m[1]]);else if(m[2]!==undefined)t.push([0,m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined)t.push([1,m[3].replaceAll('$','')]);else if(m[4]!==undefined)t.push([2,m[4].toUpperCase()]);else t.push([3,m[5]])}
let i=0;const op=v=>t[i]&&t[i][0]==3&&t[i][1]==v;
const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const V=x=>[x.charCodeAt(0)-64,+x.slice(1)];
function Y(){const x=t[i++];if(!x)throw 0;
if(x[0]==0)return[typeof x[1]=='number'?''+x[1]:JSON.stringify(x[1]),null];
if(x[0]==1){const p=x[1].split(':');if(p.length==1){const a=V(p[0]),n=[a[0],a[1],a[0],a[1]];N.push([1,a[0],a[1]]);return['g('+a[0]+','+a[1]+')',n]}const a=V(p[0]),b=V(p[1]),n=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];N.push([2,...n]);return['['+n+']',n]}
if(x[0]==2){if(op('(')){i++;const A=[],G=[];if(!op(')')){const z=X(0);A.push(z[0]);G.push(z[1]);while(op(',')){i++;const z=X(0);A.push(z[0]);G.push(z[1])}}if(!op(')'))throw 0;i++;
const n=x[1];
if(n=='IF'){if(A.length<2||A.length>3)return['E(0)',null];return['IF(()=>'+A[0]+',()=>'+A[1]+(A.length==3?',()=>'+A[2]:'')+')',null]}
if(!Object.hasOwn(M,n))return['E(3)',null];
const r=L[n];if(r&&(A.length<r[0]||A.length>r[1]))return['E(0)',null];
return['M.'+n+'('+A.map((z,k)=>G[k]?'['+G[k]+']':z).join(',')+')',null]}
if(x[1]=='TRUE'||x[1]=='FALSE')return[x[1]=='TRUE'?'true':'false',null];
return['E(3)',null]}
if(x[1]=='('){const z=X(0);if(!op(')'))throw 0;i++;return z}throw 0}
const N=()=>{let a;if(op('-')||op('+')){const o=t[i++][1];const z=N();a=o=='+'?z[0]:'NG('+z[0]+')'}else a=Y();while(op('%')){i++;a='PC('+a[0]+')'}return[a,null]};
const X=p=>{let a=N();for(;;){const z=t[i];if(!z||z[0]!=3)break;const o=z[1],q=Q[o];if(q===undefined||q<p)break;i++;const r=X(q+1);a=['B("'+o+'",'+a[0]+','+r[0]+')',null]}return a};
const z=X(0);if(i<t.length)throw 0;return[z[0],N]}
function H(cs){
const A=new Map();
for(const x of cs){const f=x.content[0]=='=';let a=null,n=null;const c=x.content;
if(f){const p=P(c.slice(1));a=p[0];n=p[1]}
A.set(x.r*32+x.c,{...x,f,a,n,v:f?undefined:c[0]=="'"?c.slice(1):c=='TRUE'?1>0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c})}
const S=[...A.values()].filter(x=>x.f),Y=new Map();
for(const x of S){const o=new Set();
for(const z of x.n){if(z[0]==1){const c=A.get(z[2]*32+z[1]);if(c&&c.f)o.add(c)}else for(const d of S)if(d.c>=z[1]&&d.c<=z[3]&&d.r>=z[2]&&d.r<=z[4])o.add(d)}
Y.set(x,o)}
const Cc=new Set();
for(const x of S){const v=new Set(),s=[x];let c=0;while(s.length){const d=s.pop();if(d==x&&v.has(d)){c=1;break}if(v.has(d))continue;v.add(d);for(const w of Y.get(d))s.push(w)}if(c)Cc.add(x)}
g=(c,r)=>{const x=A.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Cc.has(x))return{e:6};if(x.v===undefined)x.v=run(x.a);return x.v};
F=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
return{valueOf:r=>g(r.charCodeAt(0)-64,+r.slice(1))}}
const J=v=>K(v)?C[v.e]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
for(const id of readdirSync(I).sort()){
const t=readFileSync(I+'/'+id+'/workbook.txt','utf8'),cs=[];
for(const line of t.split('\n')){if(!line)continue;const b=line.indexOf('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(line.slice(0,b));if(b<0||!m)throw 0;cs.push({ref:m[0],c:m[1].charCodeAt(0)-64,r:+m[2],content:line.slice(b+1)})}
const s=H(cs);
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',cs.filter(x=>x.content[0]=='=').map(x=>x.ref+'\t'+J(s.valueOf(x.ref))+'\n').join(''))}
