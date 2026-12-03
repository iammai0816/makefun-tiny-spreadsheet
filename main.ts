import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const E=v=>typeof v?.e=='string';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const EP0=Date.UTC(1899,11,30);
let m,u;
function ps(src){const ts=[];let i=0;TOK.lastIndex=0;while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push([...m]);
const op=v=>ts[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a};
const pr=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at),a=Math.min(p[0],q[0]),b=Math.min(p[1],q[1]),c=Math.max(p[0],q[0]),d=Math.max(p[1],q[1]);return['g',[a,b,c,d],p===q]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['x',w];for(i++;!op(')');op(',')&&i++)a.push(cp());i++;return['f',w,a]}
const x=cp();i++;return x};
const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:pr());
const pc=()=>{let a=un();while(op('%'))(i++,a=['p',a]);return a};
const cp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cp()}
const TN=v=>typeof v=='number'?v:v==null?0:E(v)?v:typeof v=='boolean'?+v:(m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?+m[1]/(m[4]?100:1):V;
const TT=v=>typeof v=='string'?v:v==null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const TB=v=>typeof v=='boolean'?v:E(v)?v:v==null?false:typeof v=='number'?!!v:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cm=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);const r=rk(a)-rk(b);if(r)return r<0?-1:1;rk(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase());return a<b?-1:+(a>b)};
const st=(a,b)=>a!=null&&b!=null&&!E(a)&&!E(b)&&rk(a)==rk(b);
const fi=x=>isFinite(x)?x:U;
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
function wb(text){
const cells=new Map(),fo=[];
for(const line of text.split('\n')){if(!line)continue;const[r,s]=line.split('\t'),[c,rr]=at(r),x={c,r:rr};
if(s[0]=='='){x.ast=ps(s.slice(1));fo.push([r,c,rr])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells.set(rr*32+c,x)}
const Fm=[...cells.values()].filter(x=>x.ast);
const nm=(n,S,Q)=>{if(n[0]=='g'){if(n[2])S.add(n[1][1]*32+n[1][0]);else Q.push(n[1])}else if(n[0]=='b'){nm(n[2],S,Q);nm(n[3],S,Q)}else if(n[0]=='n')nm(n[2],S,Q);else if(n[0]=='p')nm(n[1],S,Q);else if(n[0]=='f')n[2].forEach(x=>nm(x,S,Q))};
const dp=new Map();
for(const f of Fm){const S=new Set(),Q=[];nm(f.ast,S,Q);const o=[];for(const k of S){const g=cells.get(k);g&&g.ast&&o.push(g)}for(const q of Q)for(const g of Fm)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.push(g);dp.set(f,o)}
const circ=new Set();
for(const f of Fm){const z=new Set([f]),s=[...dp.get(f)];while(s.length){const w=s.pop();if(w===f){circ.add(f);break}if(!z.has(w)){z.add(w);s.push(...dp.get(w))}}}
const gt=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(x.ast){if(circ.has(x))return C;if(x.v===undefined)x.v=rs(ev(x.ast))}return x.v};
const rs=v=>v==null?0:v;
const rc=n=>n[0]=='g'?n[1]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of al(q)){if(E(v))return v;v===+v&&o.push(v)}}else{const v=TN(ev(n));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=cm(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const WN=n=>{const v=TN(ev(n));return E(v)?v:Math.trunc(v)};
const F={
SUM:a=>{const x=ns(a);return E(x)?x:fi(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=ns(a);return E(x)?x:x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D},
MIN:a=>{const x=ns(a);return E(x)?x:x.reduce((y,v)=>v<y?v:y,x.length?x[0]:0)},
MAX:a=>{const x=ns(a);return E(x)?x:x.reduce((y,v)=>v>y?v:y,x.length?x[0]:0)},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of al(q))n+=v===+v;else{const v=ev(x);n+=v===+v||typeof v=='boolean'||(typeof v=='string'&&!E(TN(v)))}}return n},
IF:a=>{if(!cn(a,2,3))return V;const c=TB(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const c=WN(a[2]);if(E(c))return c;const p=a.length==4?TB(ev(a[3])):true;if(E(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:gt(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cn(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=WN(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=WN(a[2]);if(E(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return gt(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=WN(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,al(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=TT(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return V;const t=TT(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return V;const p=a.map(WN);for(const n of p)if(E(n))return n;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP0)/864e5;return s!=s||s<61||s>2958465?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(!cn(a,1,2))return V;const t=TT(ev(a[0]));if(E(t))return t;const n=a.length==2?WN(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(!cn(a,1,1))return V;let n=TN(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const t=new Date(EP0+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function ev(n){const[k,a,b,c]=n;
if(k=='l')return a;
if(k=='g')return b?gt(a[0],a[1]):V;
if(k=='x')return N;
if(k=='n')return a=='+'?ev(b):(x=>E(x)?x:-x||0)(TN(ev(b)))
if(k=='p')return(x=>E(x)?x:x/100)(TN(ev(a)))
if(k=='f')return F[a]?F[a](b):N;
return bn(a,ev(b),ev(c))}
function bn(op,a,b){
if(op=='&')return(s=>E(s)?s:(t=>E(t)?t:s+t)(TT(b)))(TT(a))
if('+-*/^'.includes(op)){const x=TN(a);if(E(x))return x;const y=TN(b);if(E(y))return y;if(op=='/')return y==0?D:fi(x/y);if(op!='^')return fi({'+':x+y,'-':x-y,'*':x*y}[op]);if(x==0&&y==0)return U;if(x==0&&y<0)return D;const p=Math.pow(x,y);return p!=p?U:fi(p)}
if(E(a))return a;if(E(b))return b;const o=cm(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const fm=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0);
return fo.map(([r,c,rr])=>r+'\t'+fm(gt(c,rr))+'\n').join('');
}
for(const id of readdirSync(I).sort()){const p=O+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
