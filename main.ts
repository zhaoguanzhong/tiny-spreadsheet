import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},E={e:'#VALUE!'},R={e:'#REF!'},Z={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},K={e:'#CIRC!'};
const e=v=>v&&v.e;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let ts,ti;
const io=v=>ts[ti]===v;
const bp=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[ti])){const o=ts[ti++];a=[7,o,a,nx()];}return a;};
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const pr=()=>{
const t=ts[ti++];
if(t[0]=='n'||t[0]=='s')return[0,t[1]];
if(t[0]=='r'){const p=t[1].split(':'),a=cc(p[0]),b=p[1]?cc(p[1]):0;return p[1]?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];}
if(t[0]=='w'){if(io('(')){ti++;const a=[];if(!io(')')){a.push(cp());while(io(',')){ti++;a.push(cp());}}ti++;return[6,t[1],a];}if(t[1]=='TRUE'||t[1]=='FALSE')return[0,t[1]=='TRUE'];return[3,t[1]];}
const q=cp();ti++;return q;};
const un=()=>{if(io('-')||io('+')){const o=ts[ti++];return[4,o,un()];}return pr();};
const pc=()=>{let a=un();while(io('%')){ti++;a=[5,a];}return a;};
const pw=bp(pc,'^'),pd=bp(pw,'*/'),sm=bp(pd,'+-'),ct=bp(sm,'&'),cp=bp(ct,['=','<>','<','>','<=','>=']);
const parse=s=>{ts=[];TK.lastIndex=0;let m;while(TK.lastIndex<s.length&&(m=TK.exec(s))){let k=1;while(m[k]===undefined)k++;ts.push(k==5?m[5]:[['','n','s','r','w'][k],k==1?+m[1]:k==2?m[2].slice(1,-1).replaceAll('""','"'):k==3?m[3].replaceAll('$',''):m[4].toUpperCase()]);}ti=0;return cp();};
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);if(m===null)throw E;return m[2]=='%'?+m[1]/100:+m[1];};
const S=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':""+ +v.toPrecision(15);
const B=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw E;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=[0,'',false][rk(b)];else b=[0,'',false][rk(a)];}const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra==1){const la=a.toLowerCase(),lb=b.toLowerCase();return la<lb?-1:la>lb?1:0;}const x=+a,y=+b;return x<y?-1:x>y?1:0;};
const f=x=>{if(!isFinite(x))throw U;return x;};
let cells;
const G=(c,r)=>{const x=cells.get(r*32+c);if(x===undefined)return null;if(!x.f)return x.v;if(x.v!==undefined){if(e(x.v))throw x.v;return x.v;}if(x.i)throw K;x.i=1;try{x.v=Y(x.ast);}catch(z){x.v=z;}delete x.i;if(x.v===null)x.v=0;if(e(x.v))throw x.v;return x.v;};
const H=(c,r)=>{try{return G(c,r);}catch(z){return z;}};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){const x=cells.get(r*32+c);if(x&&x.i)throw K;o.push(H(c,r));}return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q!==null){for(const v of cs(q)){if(e(v))throw v;if(typeof v=='number')o.push(v);}}else o.push(N(Y(x)));}return o;};
const lk=(v,l,t)=>{let h=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!==rk(v))continue;const o=ord(x,v),ok=t===0?o===0:t===1?o<=0:o>=0;if(ok){if(t===0)return k;h=k;}else if(t!==0)break;}return h;};
const T=a=>Math.trunc(N(Y(a)));
const sd=(a,l)=>{const t=S(Y(a[0]));const n=a.length==2?T(a[1]):1;if(n<0)throw E;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{let n=N(Y(a[0]))|0;if(n<61||n>2958465)throw U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const ag=a=>{const x=ns(a);let s=0;for(const v of x)s+=v;return[s,x.length];};
const mm=(a,g)=>{const x=ns(a);let m=x.length?x[0]:0;for(const v of x)m=g(m,v);return m;};
const FN={
SUM:a=>f(ag(a)[0]),
AVERAGE:a=>{const x=ag(a);if(!x[1])throw D;return f(x[0]/x[1]);},
MIN:a=>mm(a,(m,v)=>v<m?v:m),
MAX:a=>mm(a,(m,v)=>v>m?v:m),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of cs(q))if(typeof v=='number')n++;continue;}try{const v=Y(x);if(v!==null){N(v);n++;}}catch(z){}}return n;},
IF:a=>{const c=B(Y(a[0]));if(c)return Y(a[1]);return a.length==3?Y(a[2]):false;},
VLOOKUP:a=>{const v=Y(a[0]);if(v===null)throw A;const q=rc(a[1]);if(q===null)throw E;const col=T(a[2]);const ap=a.length==4?B(Y(a[3])):true;if(col<1)throw E;if(col>q[3]-q[1]+1)throw R;const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)throw A;return G(q[1]+col-1,q[2]+k);},
INDEX:a=>{const q=rc(a[0]);if(q===null)throw E;let row=T(a[1]);let col=1;if(a.length==3)col=T(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)throw E;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)throw R;return G(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{const v=Y(a[0]);if(v===null)throw A;const q=rc(a[1]);if(q===null)throw E;let t=1;if(a.length==3){t=T(a[2]);t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])throw A;const k=lk(v,cs(q),t);if(k<0)throw A;return k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?cs(q):[Y(x)]){const t=S(v);if(e(t))throw t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>S(Y(a[0])).length,
DATE:a=>{const y=T(a[0]),m=T(a[1]),d=T(a[2]);if(y<1900||y>9999)throw U;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw U;return s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
const bi=(op,a,b)=>{
if(op=='&')return S(a)+S(b);
if('+-*/^'.includes(op)){const x=N(a),y=N(b);if(op==='+')return f(x+y);if(op==='-')return f(x-y);if(op==='*')return f(x*y);if(op==='/'){if(y===0)throw D;return f(x/y);}if(x===0){if(y===0)throw U;if(y<0)throw D;return 0;}const p=Math.pow(x,y);if(p!==p)throw U;return f(p);}
const o=ord(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];};
const Y=n=>{
switch(n[0]){
case 0:return n[1];
case 1:return G(n[1],n[2]);
case 2:throw E;
case 3:throw Z;
case 4:{const v=Y(n[2]);if(n[1]==='+')return v;const x=N(v);return x===0?0:-x;}
case 5:return N(Y(n[1]))/100;
case 6:{const h=FN[n[1]];if(h===undefined)throw Z;return h(n[2]);}
case 7:return bi(n[1],Y(n[2]),Y(n[3]));}};
const fmt=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v);
for(const id of b(I)){
const t=c(I+'/'+id+'/workbook.txt','utf8');
cells=new Map();
for(const line of t.split('\n')){
if(line==='')continue;
const p=line.indexOf('\t'),ref=line.slice(0,p),ct=line.slice(p+1),k=ref.charCodeAt(0)-64,r=+ref.slice(1),g=ct[0]==='=';
cells.set(r*32+k,{s:ref,f:g,ast:g?parse(ct.slice(1)):null,v:g?undefined:ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct});}
const L=[];
for(const[k,x]of cells)if(x.f)L.push(x.s+'\t'+fmt(H(k&31,k>>5)));
const o=O+'/'+id;a(o,{recursive:true});d(o+'/values.txt',L.join('\n'));}
