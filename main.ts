import fs from'node:fs';
const I='/input',J='/output';
const E={},er=c=>E[c]||(E[c]={e:c}),[D0,V0,R0,N0,A0,U0,C0]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(er);
const iE=v=>v&&typeof v=='object'&&v.e,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];let RF;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const o=v=>t[i]&&t[i][5]===v,b=(n,p)=>()=>{let a=n();while(t[i]&&p.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const q=x[3].replaceAll('$','').split(':'),a=at(q[0]),c=q[1]?at(q[1]):0,n=q[1]?['g',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]:['r',a[0],a[1]];RF.push(n);return n}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(C());if(o(','))i++;else break}i++;return['f',w,a]}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['m',w]}
const e=C();i++;return e};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:r(),p=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a};
let C=p;for(const o of['^','*/','+-','&','=<> <= >='])C=b(C,o);return C()}
function W(x){const C=new Map(),Q=[];for(const l of x.split('\n')){if(!l)continue;const p=l.split('\t'),f=p[0],s=p[1],a=at(f),c={c:a[0],r:a[1]};
if(s[0]=='='){RF=[];c.A=P(s.slice(1));c.F=RF;Q.push(f)}else c.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(a[1]*32+a[0],c)}
const d=[...C.values()].filter(x=>x.A),K=new Map();
for(const f of d){const o=new Set();for(const n of f.F)if(n[0]=='r'){const x=C.get(n[2]*32+n[1]);if(x&&x.A)o.add(x)}else for(const x of d)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])o.add(x);K.set(f,[...o])}
const R=new Set();
for(const f of d){const s=new Set([f]);let w=[f],c=0;while(w.length&&!c){const v=w.pop();for(const x of K.get(v))if(x===f)c=1;else if(!s.has(x))s.add(x),w.push(x)}if(c)R.add(f)}
const fn=x=>Number.isFinite(x)?x:U0;
const G=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.A)return x.v;if(R.has(x))return C0;if(x.v===undefined)x.v=Z(x.A)??0;return x.v};
const A=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(iE(v))return v;if(typeof v=='boolean')return v?1:0;const m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[4]?+m[1]/100:+m[1]:V0};
const B=v=>typeof v=='string'?v:v===null?'':iE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const H=v=>{if(typeof v=='boolean')return v;if(iE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;v=v.toUpperCase();return v=='TRUE'?true:v=='FALSE'?false:V0};
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const M=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const U=(a,b)=>a!==null&&b!==null&&!iE(a)&&!iE(b)&&k(a)===k(b);
const q=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const j=w=>{const o=[];for(let r=w[1];r<=w[3];r++)for(let c=w[0];c<=w[2];c++)o.push(G(c,r));return o};
const u=a=>{const o=[];for(const x of a){const w=q(x);if(w)for(const v of j(w)){if(iE(v))return v;if(typeof v=='number')o.push(v)}else{const v=A(Z(x));if(iE(v))return v;o.push(v)}}return o};
const e=(v,l,t)=>{let f=-1;for(let m=0;m<l.length;m++){const x=l[m];if(!U(x,v))continue;const o=M(x,v);if(!t){if(!o)return m}else if(t>0?o<=0:o>=0)f=m;else break}return f};
const h=v=>iE(v)?v:Math.trunc(v),T2=v=>h(A(Z(v)));
const y=(a,l)=>{if(a.length<1||a.length>2)return V0;const t=B(Z(a[0]));if(iE(t))return t;const n=a.length==2?T2(a[1]):1;if(iE(n))return n;if(n<0)return V0;return l?t.slice(0,n):n?t.slice(-n):''};
const z=(a,i)=>{if(a.length!=1)return V0;let n=A(Z(a[0]));if(iE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U0;return new Date((n-25569)*864e5)['getUTC'+['FullYear','Month','Date'][i]]()+(i==1?1:0)};
const sm=a=>{const x=u(a);if(iE(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length]};
const rc=(a,l,h2,i)=>a.length<l||a.length>h2?V0:q(a[i])||V0;
const vv=(a,l,h2)=>{if(a.length<l||a.length>h2)return V0;const v=Z(a[0]);if(iE(v))return v;if(v===null)return A0;return v};
const mm=(a,hi)=>{const x=u(a);if(iE(x))return x;let m=x.length?x[0]:0;for(const v of x)if(hi?v>m:v<m)m=v;return m};
const FN={__proto__:null,
SUM:a=>{const y=sm(a);return iE(y)?y:fn(y[0])},
AVERAGE:a=>{const y=sm(a);if(iE(y))return y;return y[1]?fn(y[0]/y[1]):D0},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const w=q(x);if(w){for(const v of j(w))if(typeof v=='number')n++;continue}const v=Z(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!iE(A(v)))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return V0;const c=H(Z(a[0]));if(iE(c))return c;return c?Z(a[1]):a.length==3?Z(a[2]):false},
VLOOKUP:a=>{const v=vv(a,3,4);if(iE(v))return v;const w=q(a[1]);if(!w)return V0;const c=T2(a[2]);if(iE(c))return c;const p=a.length==4?H(Z(a[3])):true;if(iE(p))return p;if(c<1)return V0;if(c>w[2]-w[0]+1)return R0;const k=e(v,j([w[0],w[1],w[0],w[3]]),p?1:0);return k<0?A0:G(w[0]+c-1,w[1]+k)},
INDEX:a=>{const w=rc(a,2,3,0);if(iE(w))return w;let r=T2(a[1]);if(iE(r))return r;let c=1;if(a.length==3){c=T2(a[2]);if(iE(c))return c}else if(w[1]==w[3]&&w[2]>w[0]){c=r;r=1}if(r<1||c<1)return V0;if(r>w[3]-w[1]+1||c>w[2]-w[0]+1)return R0;return G(w[0]+c-1,w[1]+r-1)},
MATCH:a=>{const v=vv(a,2,3);if(iE(v))return v;const w=q(a[1]);if(!w)return V0;let t=1;if(a.length==3){t=T2(a[2]);if(iE(t))return t;t=Math.sign(t)}if(w[1]!=w[3]&&w[0]!=w[2])return A0;const k=e(v,j(w),t);return k<0?A0:k+1},
CONCAT:a=>{let s='';for(const x of a){const w=q(x);for(const v of w?j(w):[Z(x)]){const t=B(v);if(iE(t))return t;s+=t}}return s},
LEFT:a=>y(a,1),RIGHT:a=>y(a,0),
LEN:a=>{if(a.length!=1)return V0;const t=B(Z(a[0]));return iE(t)?t:t.length},
DATE:a=>{if(a.length!=3)return V0;const p=[];for(const x of a){const v=T2(x);if(iE(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return U0;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?U0:s},
YEAR:a=>z(a,0),MONTH:a=>z(a,1),DAY:a=>z(a,2)};
function b(o,a,c){if(o=='&'){const s=B(a);if(iE(s))return s;const t=B(c);return iE(t)?t:s+t}
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(iE(a))return a;if(iE(c))return c;const x=M(a,c);return o=='='?x==0:o=='<>'?x!=0:o=='<'?x<0:o=='>'?x>0:o=='<='?x<=0:x>=0}
const x=A(a);if(iE(x))return x;const y=A(c);if(iE(y))return y;
if(o=='+')return fn(x+y);if(o=='-')return fn(x-y);if(o=='*')return fn(x*y);if(o=='/')return y?fn(x/y):D0;
if(!x&&!y)return U0;if(!x&&y<0)return D0;const p=Math.pow(x,y);return Number.isNaN(p)?U0:fn(p)}
function Z(n){switch(n[0]){
case'l':return n[1];
case'r':return G(n[1],n[2]);
case'g':return V0;
case'm':return N0;
case'n':{const v=Z(n[2]);if(n[1]=='+')return v;const x=A(v);return iE(x)?x:x?-x:0}
case'p':{const x=A(Z(n[1]));return iE(x)?x:x/100}
case'f':{const f=FN[n[1]];return f?f(n[2]):N0}
case'b':return b(n[1],Z(n[2]),Z(n[3]))}}
const g=v=>iE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
return Q.map(f=>{const a=at(f);return f+'\t'+g(G(a[0],a[1]))+'\n'}).join('')}
for(const id of fs.readdirSync(I).sort()){const o=J+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
