import fs from'node:fs';
const G=fs.readFileSync,H=fs.readdirSync,J=fs.mkdirSync,K=fs.writeFileSync;
const E=process.env,I=E.MAKEFUN_INPUT_DIR,O=E.MAKEFUN_OUTPUT_DIR;
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const T=Math.trunc;
function P(s){
  const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
  const t=[];let m;
  while(m=R.exec(s))t.push(m);
  let i=0;const o=v=>t[i]?.[5]===v;
  const b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
  const pr=()=>{
    const g=t[i++];
    if(g[1])return['l',+g[1]];
    if(g[2])return['l',g[2].slice(1,-1).replaceAll('""','"')];
    if(g[3]){const a=g[3].replaceAll('$','').split(':'),p=A(a[0]),q=a[1]?A(a[1]):p;return a[1]?['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]]:['r',p[0],p[1]]}
    if(g[4]){const w=g[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')'))for(;;){a.push(cm());if(!o(','))break;i++}i++;return['f',w,a]}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['m',w]}
    const e=cm();return i++,e;
  };
  const un=()=>o('-')||o('+')?['u',t[i++][5],un()]:pr();
  const pc=()=>{let a=un();while(o('%'))a=['p',a],i++;return a};
  const pw=b(pc,'^'),pd=b(pw,'*/'),sm=b(pd,'+-'),cn=b(sm,'&'),cm=b(cn,['=','<>','<','>','<=','>=']);
  return cm();
}
function wb(text){
  const M={},FQ=[],F=[];
  for(const ln of text.split('\n')){
    const t=ln.indexOf('\t'),s=ln.slice(t+1),c=ln.charCodeAt(0)-64,r=+ln.slice(1,t),x={c,r};
    if(s[0]==='='){x.a=P(s.slice(1));FQ.push(ln.slice(0,t)),F.push(x)}
    else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
    M[r*32+c]=x;
  }
  for(const f of F){
    const L=[];
    const nm=n=>{const k=n[0];if(k==='r')L.push([n[1],n[2],n[1],n[2]]);else if(k==='g')L.push(n[1]);else if(k==='b')nm(n[2]),nm(n[3]);else if(k==='u'||k==='p')nm(n[k==='u'?2:1]);else if(k==='f')for(const a of n[2])nm(a)};
    nm(f.a);
    f.d=F.filter(g=>L.some(q=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]));
  }
  for(const f of F){
    const s=new Set(),w=[...f.d];
    while(w.length){const x=w.pop();if(x===f){f.z=1;break}s.has(x)||(s.add(x),w.push(...x.d))}
  }
  const val=(c,r)=>{
    const x=M[r*32+c];
    if(!x)return null;
    if(!x.a)return x.v;
    if(x.z)throw'#CIRC!';
    if(x.v===undefined)try{x.v=ev(x.a)??0}catch(e){x.v={e};throw e}
    if(x.v?.e)throw x.v.e;
    return x.v;
  };
  let m,u;
  const TN=v=>{
    if(v===+v)return v;
    if(v===null)return 0;
    if(v===!!v)return v?1:0;
    m=NR.exec(v);
    if(!m)throw'#VALUE!';
    return m[3]?+m[1]/100:+m[1];
  };
  const TT=v=>v?.charAt?v:v===null?'':v===!!v?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
  const TB=v=>{
    if(v===!!v)return v;
    if(v===null)return false;
    if(v===+v)return v!==0;
    u=v.toUpperCase();
    if(u==='TRUE'||u==='FALSE')return u==='TRUE';
    throw'#VALUE!';
  };
  const rk=v=>v===+v?0:v?.charAt?1:2;
  const nz=(v,w)=>v===null?(w===+w?0:w?.charAt?'':false):v;
  const od=(a,b)=>{
    a=nz(a,b);b=nz(b,a);
    const x=rk(a),y=rk(b);
    if(x!==y)return x-y;
    if(x===1)a=a.toLowerCase(),b=b.toLowerCase();
    return a<b?-1:a>b?1:0;
  };
  const rc=n=>n[0]==='g'?n[1]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:0;
  const ce=([a,b,c,d],f)=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++){try{o.push(val(x,r))}catch(e){if(f)o.push(null);else throw e}}return o};
  const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q)o.push(...ce(q).filter(v=>v===+v));else o.push(TN(ev(n)))}return o};
  const lk=(v,l,t)=>{let f=-1;for(let k=0,x,o;k<l.length;k++){x=l[k];if(x===null||rk(x)!==rk(v))continue;o=od(x,v);if(o===0&&!t)return k;if(t&&t*o<=0)f=k;else if(t)break}return f};
  const cn=(a,l,h)=>a.length>=l&&a.length<=h;
  const fi=x=>{if(!isFinite(x))throw'#NUM!';return x};
  const sd=(a,l)=>{if(!cn(a,1,2))throw'#VALUE!';const t=TT(ev(a[0]));const n=a[1]?T(TN(ev(a[1]))):1;if(n<0)throw'#VALUE!';return l?t.slice(0,n):n===0?'':t.slice(-n)};
  const pt=(a,k)=>{if(!cn(a,1,1))throw'#VALUE!';const n=T(TN(ev(a[0])));if(n<61||n>2958465)throw'#NUM!';const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
  const FN={
    SUM:a=>fi(ns(a).reduce((s,y)=>s+y,0)),
    AVERAGE:a=>{const x=ns(a);if(!x.length)throw'#DIV/0!';return fi(x.reduce((s,y)=>s+y,0)/x.length)},
    MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0},
    MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0},
    COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){n+=ce(q,1).filter(v=>v===+v).length;continue}let v;try{v=ev(x)}catch(e){}if(v===+v)n++;else if(v===!!v)n++;else if(v?.charAt)try{n+=!isNaN(TN(v))}catch(e){}}return n},
    IF:a=>{if(!cn(a,2,3))throw'#VALUE!';return TB(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false},
    VLOOKUP:a=>{if(!cn(a,3,4))throw'#VALUE!';const v=ev(a[0]);if(v===null)throw'#N/A';const q=rc(a[1]);if(!q)throw'#VALUE!';const col=T(TN(ev(a[2]))),ap=a[3]?TB(ev(a[3])):true;if(col<1||col>q[2]-q[0]+1)throw col<1?'#VALUE!':'#REF!';const k=lk(v,ce([q[0],q[1],q[0],q[3]],1),ap?1:0);if(k<0)throw'#N/A';return val(q[0]+col-1,q[1]+k)},
    INDEX:a=>{if(!cn(a,2,3))throw'#VALUE!';const q=rc(a[0]);if(!q)throw'#VALUE!';let row=T(TN(ev(a[1]))),col=a[2]?T(TN(ev(a[2]))):1;if(!a[2]&&q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1||row>q[3]-q[1]+1||col>q[2]-q[0]+1)throw row<1||col<1?'#VALUE!':'#REF!';return val(q[0]+col-1,q[1]+row-1)},
    MATCH:a=>{if(!cn(a,2,3))throw'#VALUE!';const v=ev(a[0]);if(v===null)throw'#N/A';const q=rc(a[1]);if(!q)throw'#VALUE!';let t=a[2]?T(TN(ev(a[2]))):1;if(q[1]!==q[3]&&q[0]!==q[2])throw'#N/A';const k=lk(v,ce(q,1),t);if(k<0)throw'#N/A';return k+1},
    CONCAT:a=>a.flatMap(x=>{const q=rc(x);return q?ce(q):[ev(x)]}).map(TT).join(''),
    LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
    LEN:a=>{if(!cn(a,1,1))throw'#VALUE!';return TT(ev(a[0])).length},
    DATE:a=>{if(!cn(a,3,3))throw'#VALUE!';const[y,m,d]=a.map(x=>T(TN(ev(x))));const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;if(y<1900||y>9999||s<61||s>2958465)throw'#NUM!';return s},
    YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
  };
  function ev(n){
    const k=n[0];
    if(k==='l')return n[1];
    if(k==='r')return val(n[1],n[2]);
    if(k==='g')throw'#VALUE!';
    if(k==='m')throw'#NAME?';
    if(k==='u')return n[1]==='+'?ev(n[2]):-TN(ev(n[2]));
    if(k==='p')return TN(ev(n[1]))/100;
    if(k==='f'){const f=FN[n[1]];if(!f)throw'#NAME?';return f(n[2])}
    const op=n[1],a=ev(n[2]),bt=()=>ev(n[3]);
    if(op==='&')return TT(a)+TT(bt());
    if('=<>'.includes(op[0])){
      const o=od(a,bt());
      return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;
    }
    const x=TN(a),y=TN(bt());
    if(op==='+')return fi(x+y);
    if(op==='-')return fi(x-y);
    if(op==='*')return fi(x*y);
    if(op==='/'){if(y===0)throw'#DIV/0!';return fi(x/y)}
    if(x===0&&y===0)throw'#NUM!';
    if(x===0&&y<0)throw'#DIV/0!';
    const p=x**y;
    if(Number.isNaN(p))throw'#NUM!';
    return fi(p);
  }
  const fm=v=>v===!!v?(v?'TRUE':'FALSE'):v?.charAt?JSON.stringify(v):String(v||0);
  return FQ.map(f=>{try{return f+'\t'+fm(val(...A(f)))+'\n'}catch(e){return f+'\t'+e+'\n'}}).join('');
}
for(const id of H(I).sort()){
  J(O+'/'+id,{recursive:true});
  K(O+'/'+id+'/values.txt',wb(G(I+'/'+id+'/workbook.txt','utf8')));
}
