import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const C='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const E=i=>({e:i}),K=v=>v&&v.e>=0;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){s=s.trimEnd();const t=[];let m;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
let i=0;const D=[];const op=v=>t[i]&&t[i][5]==v;
const B=(x,o)=>()=>{let a=x();while(t[i]&&o.includes(t[i][5])){const p=t[i++][5];a=[4,p,a,x()]}return a};
function Y(){const x=t[i++];if(!x)throw 0;
if(x[1]!==undefined)return[0,+x[1]];
if(x[2]!==undefined)return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]!==undefined){const p=x[3].replaceAll('$','').split(':').map(z=>[z.charCodeAt(0)-64,+z.slice(1)]),a=p[0],b=p[1]||a,r=p[1]?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];D.push(r);return r}
if(x[4]!==undefined){const n=x[4].toUpperCase();
if(op('(')){i++;const A=[];for(;!op(')');op(',')&&i++)A.push(M());i++;return[7,n,A]}
if(n=='TRUE'||n=='FALSE')return[0,n=='TRUE'];
return[3,n]}
if(x[5]=='('){const e=M();i++;return e}throw 0}
const N=()=>op('-')||op('+')?[5,t[i++][5],N()]:Y();
const Z=()=>{let a=N();for(;op('%');i++)a=[6,a];return a};
const W=B(Z,['^']),Q=B(W,['*','/']),S2=B(Q,['+','-']),A=B(S2,['&']),M=B(A,['=','<>','<','>','<=','>=']);
const z=M();if(i<t.length)throw 0;return[z,D]}
function H(cs){
const A=new Map();
for(const x of cs){const c=x.content,f=c[0]=='=',p=f?P(c.slice(1)):[0,0];A.set(x.r*32+x.c,{...x,f,a:p[0],n:p[1],v:f?undefined:c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c})}
const S=[...A.values()].filter(x=>x.f),Y=new Map();
for(const x of S){const o=new Set();
for(const z of x.n){if(z[0]==1){const c=A.get(z[2]*32+z[1]);if(c?.f)o.add(c)}else for(const d of S)if(d.c>=z[1]&&d.c<=z[3]&&d.r>=z[2]&&d.r<=z[4])o.add(d)}
Y.set(x,o)}
const Cc=new Set();
for(const x of S){const v=new Set(),s=[x];while(s.length){const d=s.pop();if(d==x&&v.has(d)){Cc.add(x);break}if(v.has(d))continue;v.add(d);for(const w of Y.get(d))s.push(w)}}
const g=(c,r)=>{const x=A.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Cc.has(x))return E(6);if(x.v===undefined){x.v=ev(x.a);if(x.v===null)x.v=0}return x.v};
const U=v=>typeof v=='number'?v:v===null?0:K(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:E(0))(R.exec(v));
const S2=v=>typeof v=='string'?v:v===null?'':K(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const j=v=>typeof v=='boolean'?v:K(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:E(0);
const a=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,t)=>v===null?a(t)?a(t)==1?'':false:0:v;
const O=(x,y)=>{x=z(x,y);y=z(y,x);const p=a(x),o=a(y);if(p!=o)return p<o?-1:1;if(p==1){x=x.toLowerCase();y=y.toLowerCase()}return x<y?-1:x>y?1:0};
const b=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const F=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o};
const h=z=>{const o=[];for(const x of z){const q=b(x);if(q)for(const v of F(q)){if(K(v))return v;if(typeof v=='number')o.push(v)}else{const v=U(ev(x));if(K(v))return v;o.push(v)}}return o};
const l=(v,s,t)=>{let f=-1;for(let k=0;k<s.length;k++){const x=s[k];if(x===null||K(x)||a(x)!=a(v))continue;const o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const w=v=>K(v)?v:Math.trunc(v);
const d=(x,y,z)=>x.length>=y&&x.length<=z;
const e=x=>isFinite(x)?x:E(5);
const sm=(z,av)=>{const x=h(z);if(K(x))return x;if(av&&!x.length)return E(1);let s=0;for(const v of x)s+=v;return e(av?s/x.length:s)};
const mm=(z,mn)=>{const x=h(z);if(K(x))return x;let m=x.length?x[0]:0;for(const v of x)if(mn?v<m:v>m)m=v;return m};
function s(z,lf){if(!d(z,1,2))return E(0);const t=S2(ev(z[0]));if(K(t))return t;const n=z.length==2?w(U(ev(z[1]))):1;if(K(n))return n;if(n<0)return E(0);return lf?t.slice(0,n):n==0?'':t.slice(-n)}
function y(z,k){if(!d(z,1,1))return E(0);const n=U(ev(z[0]));if(K(n))return n;const m=Math.floor(n);if(m<61||m>2958465)return E(5);const t=new Date((m-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const M={
SUM:z=>sm(z,0),
AVERAGE:z=>sm(z,1),
MIN:z=>mm(z,1),
MAX:z=>mm(z,0),
COUNT:z=>{let n=0;for(const x of z){const q=b(x);if(q){for(const v of F(q))if(typeof v=='number')n++;continue}const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&R.test(v)?1:0}return n},
IF:z=>{if(!d(z,2,3))return E(0);const c=j(ev(z[0]));if(K(c))return c;return ev(z[c?1:2]||[0,false])},
VLOOKUP:z=>{if(!d(z,3,4))return E(0);const v=ev(z[0]);if(K(v))return v;if(v===null)return E(4);const q=b(z[1]);if(!q)return E(0);const c=w(U(ev(z[2])));if(K(c))return c;const p=z.length==4?j(ev(z[3])):true;if(K(p))return p;if(c<1)return E(0);if(c>q[3]-q[1]+1)return E(2);const k=l(v,F([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return E(4);return g(q[1]+c-1,q[2]+k)},
INDEX:z=>{if(!d(z,2,3))return E(0);const q=b(z[0]);if(!q)return E(0);let r=w(U(ev(z[1])));if(K(r))return r;let c=1;if(z.length==3){c=w(U(ev(z[2])));if(K(c))return c}else{c=1;if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}}if(r<1||c<1)return E(0);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(2);return g(q[1]+c-1,q[2]+r-1)},
MATCH:z=>{if(!d(z,2,3))return E(0);const v=ev(z[0]);if(K(v))return v;if(v===null)return E(4);const q=b(z[1]);if(!q)return E(0);let t=z.length==3?w(U(ev(z[2]))):1;if(K(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return E(4);const k=l(v,F(q),t);return k<0?E(4):k+1},
CONCAT:z=>{let s='';for(const x of z){const q=b(x);for(const v of q?F(q):[ev(x)]){const t=S2(v);if(K(t))return t;s+=t}}return s},
LEFT:z=>s(z,1),
RIGHT:z=>s(z,0),
LEN:z=>{if(!d(z,1,1))return E(0);const t=S2(ev(z[0]));return K(t)?t:t.length},
DATE:z=>{if(!d(z,3,3))return E(0);const p=z.map(x=>w(U(ev(x))));const f=p.find(K);if(f)return f;const[yy,m,dd]=p;if(yy<1900||yy>9999)return E(5);const s2=Date.UTC(yy,m-1,dd)/864e5+25569;return s2>=61&&s2<=2958465?s2:E(5)},
YEAR:z=>y(z,0),
MONTH:z=>y(z,1),
DAY:z=>y(z,2)};
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return g(n[1],n[2]);
case 2:return E(0);
case 3:return E(3);
case 5:{const v=ev(n[2]);if(n[1]=='+')return v;const x=U(v);return K(x)?x:x==0?0:-x}
case 6:{const x=U(ev(n[1]));return K(x)?x:x/100}
case 7:{const m=M[n[1]];return m?m(n[2]):E(3)}
case 4:return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(op,x,y){
if(op=='&'){const s=S2(x);if(K(s))return s;const t=S2(y);return K(t)?t:s+t}
if('<=>'.includes(op[0])){if(K(x))return x;if(K(y))return y;const r=O(x,y);return op=='='?r==0:op=='<>'?r!=0:op=='<'?r<0:op=='>'?r>0:op=='<='?r<=0:r>=0}
const m=U(x);if(K(m))return m;const n=U(y);if(K(n))return n;
if(op=='+')return e(m+n);if(op=='-')return e(m-n);if(op=='*')return e(m*n);
if(op=='/')return n==0?E(1):e(m/n);
if(m==0&&n==0)return E(5);if(m==0&&n<0)return E(1);
const p=m**n;return p!=p?E(5):e(p)}
return{valueOf:r=>g(r.charCodeAt(0)-64,+r.slice(1))}}
const J=v=>K(v)?C[v.e]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
for(const id of readdirSync(I)){
const t=readFileSync(I+'/'+id+'/workbook.txt','utf8'),cs=[],fs=[];
for(const line of t.split('\n')){if(!line)continue;const b=line.indexOf('\t');cs.push({ref:line.slice(0,b),c:line.charCodeAt(0)-64,r:+line.slice(1,b),content:line.slice(b+1)});if(line[b+1]=='=')fs.push(line.slice(0,b))}
const h=H(cs);
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',fs.map(r=>r+'\t'+J(h.valueOf(r))+'\n').join(''))}
