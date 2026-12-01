import fs from"node:fs";const[DV,VA,RF,NM,NA,NU,CI]="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" ").map(e=>({e}));const IE=v=>v!==null&&typeof v==="object"&&typeof v.e==="string";
const f=x=>Number.isFinite(x)?x:NU;
const F=Math.floor,MN=Math.min,MX=Math.max;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function TN(v){if(typeof v==="number")return v;if(v===null)return 0;if(IE(v))return v;if(typeof v==="boolean")return v?1:0;const m=NR.exec(v);return m?(m[2]?Number(m[1])/100:Number(m[1])):VA}
const TS=v=>typeof v==="string"?v:v===null?"":IE(v)?v:typeof v==="boolean"?(v?"TRUE":"FALSE"):v===0?"0":String(Number(v.toPrecision(15)));
const TB=v=>typeof v==="boolean"?v:IE(v)?v:v===null?false:typeof v==="number"?v!==0:v.toUpperCase()==="TRUE"?true:v.toUpperCase()==="FALSE"?false:VA;
const RK=v=>typeof v==="number"?0:typeof v==="string"?1:2;
const DF=v=>typeof v==="number"?0:typeof v==="string"?"":false;
function O(a,b){if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=DF(b);else b=DF(a)}const p=RK(a),q=RK(b);if(p!==q)return p<q?-1:1;if(p===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}const x=Number(a),y=Number(b);return x<y?-1:x>y?1:0}
function Y(A,k){if(BD(A,1,1))return VA;let n=TN(ev(A[0]));if(IE(n))return n;n=F(n);if(n<61||n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
let C;function P(s){const ts=[];s.replace(/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/g,(m,n,t,r,w,p)=>{ts.push(n!==undefined?[0,+n]:t!==undefined?[1,t.slice(1,-1).replaceAll('""','"')]:r!==undefined?[2,r.replaceAll("$","")]:w!==undefined?[3,w.toUpperCase()]:[4,p])});
let i=0;const io=v=>i<ts.length&&ts[i][0]===4&&ts[i][1]===v;
const LV=["= <> < > <= >=","&","+ -","* /","^"];
function lv(d){if(d===5){let a=un();while(io("%")){i++;a=[5,a]}return a}let a=lv(d+1);while(i<ts.length&&ts[i][0]===4&&LV[d].includes(ts[i][1])){const o=ts[i++][1];a=[6,o,a,lv(d+1)]}return a}
function un(){return io("-")||io("+")?[4,ts[i++][1],un()]:prim()}
function prim(){const t=ts[i++];if(t[0]<2)return[0,t[1]];
if(t[0]===2){const p=t[1].split(":"),H=x=>[x.charCodeAt(0)-64,+x.slice(1)],A=H(p[0]);let nd;if(p.length===1)nd=[1,A[0],A[1],A[0],A[1]];else{const B=H(p[1]);nd=[2,MN(A[0],B[0]),MN(A[1],B[1]),MX(A[0],B[0]),MX(A[1],B[1])]}C.push(nd);return nd}
if(t[0]===3){if(io("(")){i++;const g=[];if(!io(")")){g.push(lv(0));while(io(",")){i++;g.push(lv(0))}}i++;return[7,t[1],g]}return t[1]==="TRUE"?[0,true]:t[1]==="FALSE"?[0,false]:[3]}
const e=lv(0);return i++,e}
return lv(0)}
let AT;function CV(c,r){const x=AT.get(r*32+c);if(!x)return null;if(!x[3])return x[4];if(x[7])return CI;if(x[4]===undefined){const v=ev(x[5]);x[4]=v===null?0:v}return x[4]}
function CL(n){if(n[0]<1||n[0]>2)return null;const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(CV(c,r));return o}
function NS(A){const o=[];for(const a of A){const l=CL(a);if(l)for(const v of l){if(IE(v))return v;if(typeof v==="number")o.push(v)}else{const v=TN(ev(a));if(IE(v))return v;o.push(v)}}return o}
function LK(v,l,t){let z=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||IE(x)||RK(x)!==RK(v))continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)z=k;else break}return z}
const WH=v=>IE(v)?v:Math.trunc(v);
const IA=(A,i)=>WH(TN(ev(A[i])));
const BD=(A,a,b)=>A.length<a||A.length>b;
function ag(A,k){const x=NS(A);if(IE(x))return x;let s=0,a=x[0],b=x[0];for(const v of x){s+=v;if(v<a)a=v;if(v>b)b=v}return k===0?f(s):k===1?(x.length?f(s/x.length):DV):x.length?(k===2?a:b):0}
function D(A,l){if(BD(A,1,2))return VA;const t=TS(ev(A[0]));if(IE(t))return t;const n=A.length===2?IA(A,1):1;if(IE(n))return n;if(n<0)return VA;return l?t.slice(0,n):n===0?"":t.slice(-n)}
const FN={
SUM:A=>ag(A,0),AVERAGE:A=>ag(A,1),MIN:A=>ag(A,2),MAX:A=>ag(A,3),
COUNT(A){let n=0;for(const a of A){const l=CL(a);if(l){for(const v of l)if(typeof v==="number")n++}else{const v=ev(a);if(typeof v==="number"||((typeof v==="boolean"||typeof v==="string")&&!IE(TN(v))))n++}}return n},
IF(A){if(BD(A,2,3))return VA;const c=TB(ev(A[0]));if(IE(c))return c;return c?ev(A[1]):A.length===3?ev(A[2]):false},
VLOOKUP(A){if(BD(A,3,4))return VA;const v=ev(A[0]);if(IE(v))return v;if(v===null)return NA;const q=A[1];if(q[0]<1||q[0]>2)return VA;const col=IA(A,2);if(IE(col))return col;const ap=A.length===4?TB(ev(A[3])):true;if(IE(ap))return ap;if(col<1)return VA;if(col>q[3]-q[1]+1)return RF;const k=LK(v,CL([2,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?NA:CV(q[1]+col-1,q[2]+k)},
INDEX(A){if(BD(A,2,3))return VA;const q=A[0];if(q[0]<1||q[0]>2)return VA;let row=IA(A,1);if(IE(row))return row;let col=1;if(A.length===3){col=IA(A,2);if(IE(col))return col}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return VA;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return RF;return CV(q[1]+col-1,q[2]+row-1)},
MATCH(A){if(BD(A,2,3))return VA;const v=ev(A[0]);if(IE(v))return v;if(v===null)return NA;const q=A[1];if(q[0]<1||q[0]>2)return VA;let t=1;if(A.length===3){t=IA(A,2);if(IE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return NA;const k=LK(v,CL(q),t);return k<0?NA:k+1},
CONCAT(A){let s="";for(const a of A)for(const v of CL(a)||[ev(a)]){const t=TS(v);if(IE(t))return t;s+=t}return s},
LEFT:A=>D(A,1),RIGHT:A=>D(A,0),
LEN(A){if(BD(A,1,1))return VA;const t=TS(ev(A[0]));return IE(t)?t:t.length},
DATE(A){if(BD(A,3,3))return VA;const p=[];for(let i=0;i<3;i++){const x=IA(A,i);if(IE(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return NU;const mo=p[0]*12+p[1]-1,yy=F(mo/12),s=new Date(0).setUTCFullYear(yy,mo-yy*12,1)/864e5+p[2]+25568;return s<61||s>2958465||!isFinite(s)?NU:s},
YEAR:A=>Y(A,0),MONTH:A=>Y(A,1),DAY:A=>Y(A,2)};
function ev(n){switch(n[0]){case 0:return n[1];case 1:return CV(n[1],n[2]);case 2:return VA;case 3:return NM;
case 4:{const v=ev(n[2]);if(n[1]==="+")return v;const x=TN(v);return IE(x)?x:-x||0}
case 5:{const x=TN(ev(n[1]));return IE(x)?x:x/100}
case 7:{const g=FN[n[1]];return g?g(n[2]):NM}
case 6:{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==="&"){const s=TS(a);if(IE(s))return s;const t=TS(b);return IE(t)?t:s+t}
if("=<>".includes(op[0])){if(IE(a))return a;if(IE(b))return b;const o=O(a,b);return op==="="?o===0:op==="<>"?o!==0:op==="<"?o<0:op===">"?o>0:op==="<="?o<=0:o>=0}
const x=TN(a);if(IE(x))return x;const y=TN(b);if(IE(y))return y;
if(op==="+")return f(x+y);if(op==="-")return f(x-y);if(op==="*")return f(x*y);
if(op==="/")return y===0?DV:f(x/y);
if(x===0&&y===0)return NU;if(x===0&&y<0)return DV;const p=x**y;return p!==p?NU:f(p)}}}
const FM=v=>IE(v)?v.e:typeof v==="boolean"?(v?"TRUE":"FALSE"):typeof v==="string"?JSON.stringify(v):String(v??0);function R(text){AT=new Map();const od=[];
for(const line of text.split("\n")){if(line==="")continue;const[ref,ct]=line.split("\t");
const cl=[ref,ref.charCodeAt(0)-64,+ref.slice(1),ct[0]==="=",undefined,null,null];
if(cl[3]){C=[];cl[5]=P(ct.slice(1));cl[6]=C}else cl[4]=ct[0]==="'"?ct.slice(1):ct==="TRUE"?true:ct==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
AT.set(cl[2]*32+cl[1],cl);od.push(cl)}
const fs2=od.filter(x=>x[3]);fs2.forEach((g,i)=>g[7]=i);
const dp=fs2.map(fc=>{const out=new Set();for(const nd of fc[6])for(const g of fs2)if(g[1]>=nd[1]&&g[1]<=nd[3]&&g[2]>=nd[2]&&g[2]<=nd[4])out.add(g[7]);return[...out]});
const M=fs2.length,bt=fs2.map((_,i)=>1n<<BigInt(i)),rc=fs2.map(()=>0n);let ch=1;
while(ch){ch=0;for(let i=0;i<M;i++){let r=rc[i];for(const j of dp[i]){const a2=bt[j]|rc[j];if((r&a2)!==a2){r|=a2;ch=1}}rc[i]=r}}
for(let i=0;i<M;i++)fs2[i][7]=(rc[i]&bt[i])?1:0;
let o="";for(const cl of od)if(cl[3])o+=cl[0]+"\t"+FM(CV(cl[1],cl[2]))+"\n";return o}
const{MAKEFUN_INPUT_DIR:IN="/input",MAKEFUN_OUTPUT_DIR:OUT="/output"}=process.env;
for(const e of fs.readdirSync(IN,{withFileTypes:!0})){if(!e.isDirectory())continue;fs.mkdirSync(OUT+"/"+e.name,{recursive:!0});fs.writeFileSync(OUT+"/"+e.name+"/values.txt",R(fs.readFileSync(IN+"/"+e.name+"/workbook.txt","utf8")))}
