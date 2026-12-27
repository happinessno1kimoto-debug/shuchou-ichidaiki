// 首長一代記: 進行と画面
let TW=[],BY={},G=null,D=null,HOF=[];
const $=q=>document.querySelector(q),R=Math.random,ri=(a,b)=>a+Math.floor(R()*(b-a+1)),cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v)),pk=a=>a[Math.floor(R()*a.length)];
const fmt=n=>Math.round(n).toLocaleString('ja-JP'),pc=v=>(v*100).toFixed(1)+'%';
const yen=o=>{const s=o<0?'−':'';o=Math.abs(o);return s+(o>=10000?(o/10000).toFixed(2)+'兆円':o>=100?fmt(o)+'億円':o>=1?o.toFixed(1)+'億円':fmt(o*10000)+'万円')};
const clean=s=>String(s||'').replace(/[<>&"'`{}]/g,'').trim().slice(0,8);
const val=(x,t)=>typeof x=='function'?x(t):x;
const SEA=['春','夏','秋','冬'],MON=['4〜6月','7〜9月','10〜12月','1〜3月'];

/* ---------- 自治体 ---------- */
const STRS='c,pref,name,kana,agri,nei,sil'.split(',');
function parse(x){const L=x.trim().split('\n'),h=L[0].split(',');
 TW=L.slice(1).map(l=>{const v=l.split(','),t={};h.forEach((k,i)=>t[k]=STRS.includes(k)?v[i]:v[i]===''?null:+v[i]);
  if(t.o65==null){t.nodata=1;t.o65=.35;t.u15=.1;t.did=0;t.day=1;t.i1=.1;t.i2=.25;t.i3=.65}
  t.did=t.did||0;t.day=t.day||1;t.k=t.name.slice(-1);t.cur=t.cur||92;t.debt=t.debt??6;t.fsi=t.fsi||.3;return t});
 BY=Object.fromEntries(TW.map(t=>[t.c,t]));TW.forEach(t=>t.seats=seatN(t))}
// 都道府県。議席は人口からの推計
function parseP(x){const keep=TW;parse(x);TW.forEach(p=>{p.lv='pref';p.k=p.pref.slice(-1);p.seats=Math.round(cl(30+p.pop/1e6*9.5+Math.sqrt(p.pop/1e6)*4,35,127))});const P=TW;TW=keep;BY=Object.fromEntries([...TW,...P].map(t=>[t.c,t]))}
const prefOf=c=>Object.values(BY).find(p=>p.lv=='pref'&&p.pref==BY[c].pref),full=t=>t.lv=='pref'?t.name:t.pref+t.name;
const isSei=t=>t.k=='市'&&/^\d\d1[0-5]0$/.test(t.c);
function seatN(t){const p=t.pop,q=[[2000,7],[5000,9],[10000,11],[20000,14],[30000,16],[50000,18],[100000,21],[200000,27],[300000,32],[400000,37],[500000,40],[700000,44],[1e6,50],[1.6e6,60],[2.4e6,70]];return(q.find(x=>p<x[0])||[0,84])[1]}
// 経常収支比率などから見た難しさ 1〜5
const diff=t=>Math.round(cl(1+(t.cur-84)/9+(t.o65-.28)*5+(.55-t.fsi)*1.6,1,5));
function words(t){if(t.lv=='pref'){const k=t.k=='道'?'道':t.k,n=BY[(t.nei||'').split('/')[0]];return{市:k,市長:'知事',市民:k+'民',市政:k+'政',役所:k+'庁',議会:k+'議会',名:t.name,名長:t.name+'知事',県:'国',県庁:'中央省庁',県議:'国会議員',上役:'担当大臣',隣:n?n.name:'隣の県',大樹:'大樹の会',あけぼの:'あけぼの新報',すばる:'テレビすばる',姓:G.nm,故郷:BY[G.home].name}}const k=t.k,p=t.pref.slice(-1),n=BY[(t.nei||'').split('/').filter(c=>BY[c])[0]];return{市:k,市長:k+'長',市民:k+'民',市政:k+'政',役所:{市:'市役所',町:'町役場',村:'村役場',区:'区役所'}[k],議会:k+'議会',名:t.name,名長:t.name+'長',県:p=='道'?'道':p,県議:(p=='道'?'道':p)+'議会議員',上役:(p=='道'?'道':p)+'知事',県庁:t.pref=='北海道'?'道庁':t.pref+'庁',隣:n?n.name:'近隣の自治体',大樹:'大樹の会',あけぼの:'あけぼの新報',すばる:'テレビすばる',姓:G?G.nm:'',故郷:G&&BY[G.home]?BY[G.home].name:''}}
let WC=null,WK='';
const T=()=>BY[G.c];
const tp=s=>{s=val(s,T());const k=G.c+G.home+G.nm;if(WK!=k){WC=words(T());WK=k}return String(s).replace(/\{(.+?)\}/g,(m,a)=>a=='反対'?topO().n:a=='反対声'?topO().say:a=='n'?G.term:WC[a]??m)};
const PC={};
// 公約を引く。'lunch#2' のような番号つきは、実現後の次の段階
function PO(id){const[b,l]=String(id).split('#'),B=POL.find(p=>p.id==b);if(!l)return B;if(PC[id])return PC[id];const n=+l,N=NEXT[b],f={};for(const k in B.fx)f[k]=B.fx[k]<0?B.fx[k]*.4:B.fx[k]*.6;
 return PC[id]={...B,id,n:t=>N[0]+(n>2?`　第${n-1}弾`:''),d:()=>N[1],c1:Math.max(.15,B.c1*.7),c2:t=>val(B.c2,t)*.45,fx:f,a:t=>Math.max(0,B.a(t)-1)}}
const pn=id=>tp(PO(id).n);
const lvl=id=>{let n=1;while(G.pol[n>1?id+'#'+n:id]?.s==5)n++;return n>1?id+'#'+n:id};

/* ---------- 反対勢力 ---------- */
const ow=(g,id)=>(g.opp&&g.opp[id])||0;
const opT=g=>Math.max(0,...OPG.map(o=>ow(g,o.id)));
const opS=()=>OPG.reduce((a,o)=>a+ow(G,o.id),0);
const topO=()=>OPG.slice().sort((a,b)=>ow(G,b.id)-ow(G,a.id))[0];
// v だけ力を動かす。25を超えたら「結成」を知らせる
function opAdd(id,v){const b=ow(G,id),n=cl(b+(v>0&&b>50?v*(1-(b-50)/60):v));G.opp[id]=n;if(b<25&&n>=25&&!G.opk[id]){G.opk[id]=1;(G.opn=G.opn||[]).push(id)}return n-b}
const opOf=pid=>{const b=pid.split('#')[0];return OPG.find(o=>o.src[b])};
const opV=pid=>{const o=opOf(pid);return o?o.src[pid.split('#')[0]]*(pid.includes('#')?.7:1)*(1+Math.min(G.term-1,5)*.08):0};
// 反対勢力ができる前の記録には、これまでに実現した公約から力を割り出す
function fixG(g){if(g){g.tier=g.tier||'city';g.past=g.past||[];g.cmb=g.cmb||[];if(g.ph=='camp'&&g.E&&!g.E.sg)g.ph='man'}if(g&&!g.opp){G=g;g.opp={};g.opk={};if(g.term)g.done.forEach(i=>{const o=opOf(i);if(o)g.opp[o.id]=Math.min(48,ow(g,o.id)+opV(i)*.75)});OPG.forEach(o=>{if(ow(g,o.id)>=25){g.opk[o.id]=1;(g.opn=g.opn||[]).push(o.id)}})}return g}
const tired=()=>Math.max(0,G.term-2);

/* ---------- 保存 ---------- */
const save=()=>{try{localStorage.setItem('kubicho1',JSON.stringify(G))}catch(e){}};
const load=()=>{try{return JSON.parse(localStorage.getItem('kubicho1'))}catch(e){return null}};

/* ---------- 効果 ---------- */
const LAB={sup:'支持率',tru:'信用',staff:'職員',np:'あけぼの新報',tv:'テレビすばる',wb:'まちバズ',hp:'体力',fam:'家族',coun:'議会',med:'報道各社',all:'公約の検討'};
// 高い値ほど上がりにくい
const gain=(k,b,v)=>v>0&&b>52&&k!='hp'?v*Math.max(.12,1-(b-52)/42):v;
function fx(o,m=1){const c=[],add=(l,v,u='')=>v&&c.push([l,(v>0?'+':'−')+(u||Math.abs(Math.round(v*10)/10)),v>0]);
 for(const k in o){let v=o[k]*m;if(!v)continue;
  if(k in STN){const b=G.st[k];G.st[k]=cl(b+v,1,10);add(STN[k],G.st[k]-b)}
  else if(k in IXN){G.ix[k]=cl(G.ix[k]+v);add(IXN[k],v)}
  else if(/^f\d$/.test(k)){if(G.fac[k[1]]){v=gain('f',G.fac[k[1]].att,v);G.fac[k[1]].att=cl(G.fac[k[1]].att+v);add(FAC[k[1]].n,v)}}
  else if(k=='coun'){G.fac.forEach(f=>f.att=cl(f.att+gain('f',f.att,v)));add('議会',v)}
  else if(k=='med'){['np','tv','wb'].forEach(a=>G[a]=cl(G[a]+gain('m',G[a],v)));add('報道各社',v)}
  else if(k=='all'){Object.values(G.pol).forEach(p=>{if(p.s<2){p.pr=cl(p.pr+v);p.s=p.pr>=100?2:1}});add('公約の検討',v)}
  else if(k=='mny'){G.fund+=v;add('基金',v,yen(Math.abs(v)*T().std/100))}
  else if(k=='free'){G.free+=v;add('毎年の財源',v,yen(Math.abs(v)*T().std/100))}
  else if(k=='own'){G.own+=v;add('自己資金',v,fmt(Math.abs(v))+'万円')}
  else if(k=='soc'){G.soc+=v;add('移り住む人',v,'年'+fmt(Math.max(1,Math.abs(v)*G.pop/1000))+'人')}
  else if(k=='optop'){const o=topO(),d=opAdd(o.id,v);if(d)c.push([o.n,(d>0?'+':'−')+Math.abs(Math.round(d*10)/10),d<0])}
  else if(k=='opall'){OPG.forEach(o=>ow(G,o.id)&&opAdd(o.id,v));c.push(['反対勢力',(v>0?'+':'−')+Math.abs(v),v<0])}
  else if(k=='vow')G.vow=G.term+1;
  else if(k=='risk')G.risk=cl(G.risk+v,0,200);
  else if(k=='el')G.el+=v;
  else{v=gain(k,G[k],v);G[k]=cl(G[k]+v);add(LAB[k]||k,v)}}
 return c}
const chips=c=>c&&c.length?`<div class="chips">${c.map(x=>`<span class="chip ${x[2]?'':'n'}">${x[0]} ${x[1]}</span>`).join('')}</div>`:'';
const rate=c=>cl(.42+G.st[c.s]*.065-c.d*.06,.1,.95),rl=r=>r>=.65?'有利':r>=.45?'五分五分':'不利';
function chk(c){const ok=R()<rate(c);if(ok&&G.st[c.s]<10&&R()<.045*(10-G.st[c.s]))G.st[c.s]++;return ok}
const hist=x=>G.hist.push([G.y,G.age,tp(x)]);
const fact=(kind,x,tone)=>G.facts.push({k:kind,x:tp(x),v:tone});
const q=(...a)=>G.q.push(...a);
const res=(ti,tx,ch,wh)=>({k:'res',ti:tp(ti),tx:tp(tx),ch:ch||[],wh});
const newP=(g,a)=>({s:ri(1,99999),g:g||(R()<.65?'m':'f'),a:a||ri(38,72)});
// 最近出た名字は、しばらく使わない
const freshS=(no=[])=>{const u=G?G.nmu=G.nmu||[]:[],L=SUR.filter(x=>x!==(G&&G.nm)&&!no.includes(x)&&!u.includes(x)),n=pk(L);u.push(n);if(u.length>120)u.splice(0,u.length-120);return n};
const pname=(p,no=[])=>freshS(no)+' '+pk(p.g=='f'?GIF:GIM);

/* ---------- キャラクター作成 ---------- */
function draft(){const h=pk(TW.filter(t=>!t.nodata)),g=R()<.5?'m':'f';return{nm:pk(SUR),gv:pk(g=='f'?GIF:GIM),g,s:ri(1,99999),age:ri(32,52),home:h.c,c:h.c,same:1,car:pk(CAREER).id,qh:'',qc:'',ph:h.pref,pcx:h.pref}}
const PREF=()=>[...new Set(TW.map(t=>t.pref))];
function begin(){const d=D,k=CAREER.find(c=>c.id==d.car),y=2027;
 G={v:1,ph:'proto',nm:clean(d.nm)||'芦沢',gv:clean(d.gv)||'誠司',g:d.g,s:d.s,age:d.age,home:d.home,c:d.same?d.home:d.c,car:d.car,own:k.own,hp:85,fam:65,el:k.el,sup:50,tru:55,staff:50,np:50,tv:50,wb:50,med:0,risk:0,
  st:{pol:k.st[0],grit:k.st[1],talk:k.st[2],net:k.st[3],clean:k.st[4]},ix:{},ix0:{},pol:{},man:[],hist:[],facts:[],q:[],seen:{},tier:'city',past:[],cmb:[],fac:FAC.map(()=>({att:50,s:0})),y,t:0,term:0,abs:0,soc:0,fund:0,free:0,lost:0,opp:{},opk:{},tab:'main',done:[],rec:[]};
 setup();const by=y-d.age;const H=(a,x)=>G.hist.push([by+a,a,tp(x)]);H(0,`${BY[G.home].pref}${BY[G.home].name}に生まれる`);
 G.chap=[{a:10,h:'少年期',e:ri(0,CHILD.length-1),l:'c'},{a:17,h:'青年期',e:ri(0,YOUTH.length-1),l:'y'},{a:Math.max(22,Math.min(d.age-2,Math.round((d.age+22)/2))),h:'働きざかり',l:'w'},{a:d.age,h:'決意のとき',e:ri(0,TURN.length-1),l:'t'}];G.ci=0;
 G.careerFx=k.fx;fx(k.fx);if(G.home!=G.c)G.el-=2;else G.el+=2;render(1)}
const chap=()=>{const c=G.chap[G.ci];return c.l=='c'?CHILD[c.e]:c.l=='y'?YOUTH[c.e]:c.l=='w'?WORKEV[G.car]:TURN[c.e]};
// 統計から、ゲーム内の初期値を計算する
function setup(){const t=T();G.pop=G.pop0=t.pop;
 const ix={ind:28+t.fsi*22+cl((t.day-.85)*45,-6,18)+cl(t.manu/t.pop*1e4*.22,0,14),kid:44+(t.u15-.11)*420+(t.born/Math.max(1,t.died)-.4)*14,wel:34+cl(t.doc/t.pop*1000*4.5,0,22)-(t.hosp?0:5)-(t.o65-.3)*30,safe:54-t.mt*7-t.coast*6-t.did*4,edu:42+cl(14-Math.abs(t.esk/Math.max(1,t.es)-350)/30,-2,14)+(t.hs?4:-2),inf:40+t.did*22-(t.mt?4:0)-cl((t.cur-92)*.8,-6,8)};
 if(t.lv=='pref'){ix.inf-=6;ix.edu-=4}
 for(const k in ix)G.ix[k]=Math.round(cl(ix[k]+ri(-3,3),15,82));G.ix0={...G.ix};
 G.dbt=t.debt;G.free=cl((102-Math.min(t.cur,106))*.32,t.lv=='pref'?1.9:.7,5.2);G.fund=cl(9+(94-t.cur)*.45-t.burden*.025+(t.bal/t.std*100-5)*.3,t.lv=='pref'?5:2.5,19);G.born=t.born;G.died=t.died}

/* ---------- 選挙 ---------- */
const OPP=[['前副{市長}',47],['元{県}議会議員',46],['会社役員',43],['市民団体代表',41],['元{市}幹部職員',44],['医療法人理事長',44],['元民放アナウンサー',46],['農業団体の元役員',43],['大学准教授',41]];
const SLO=['暮らしに、手ざわりを。','もう一度、前へ。','変える。守る。','聞く力、動く力。','次の世代へ。','まっすぐ、やる。','数字でつくる安心。','ここで生きる。'];
const COL=['#d62f17','#1f49b6','#137a4d','#8a3d7c','#c27a00','#0b7f8c','#6b4a2f','#5a6270'];
function toManifest(inc){G.ph='man';G.inc=inc;G.man=Object.keys(G.pol).filter(i=>G.pol[i].s<5&&G.pol[i].s>0&&G.pol[i].s!=4).slice(0,5);if(!inc)G.man=[];render(1)}
// いま掲げられる公約。実現済みのものは次の段階が選べる。実施中のものは出さない
const avail=()=>POL.filter(p=>(p.tier||'city')==(G.tier=='pref'?'pref':'city')&&(!p.ok||p.ok(T()))).map(p=>lvl(p.id)).filter(i=>(!i.includes('#')||NEXT[i.split('#')[0]])&&G.pol[i]?.s!=4).map(PO);
const minMan=()=>Math.max(1,Math.min(3,avail().length));
const POSTFEE=t=>t.lv=='pref'||G.tier=='nat'?300:isSei(t)?240:t.k=='市'||t.k=='区'?100:50;
function startCamp(){const t=T();
 G.man.forEach(i=>G.pol[i]=G.pol[i]&&G.pol[i].s<4?{...G.pol[i],s:G.pol[i].s==3?1:G.pol[i].s}:{s:0,pr:0,cut:1});for(const i in G.pol)if(!G.man.includes(i)&&G.pol[i].s<4)delete G.pol[i];
 const ap=G.man.reduce((a,i)=>a+PO(i).a(t),0),avg=G.fac.reduce((a,f)=>a+f.att*f.s,0)/Math.max(1,G.fac.reduce((a,f)=>a+f.s,0))||50;
 let me=G.inc?16+G.sup*.58+G.tru*.22+(avg-50)*.12-Math.min(tired(),6)*3.6-(G.vow&&G.term>=G.vow?7:0):27+G.el*1.1+(G.st.talk+G.st.net)*.8+G.lost*3;me+=Math.min(ap,16)*.35;if(G.inc)me+=ownB(G.sup);
 const op=G.inc&&opT(G)>34?topO():null,ib=G.inc?null:inbOf(G.c),un=!op&&(G.inc||ib.open)&&t.pop<12000&&R()<(G.inc&&G.sup>52?.3:.08);
 let n=rivN(t,G.inc?G.sup:ib.open?null:ib.sup),o=[];const ops=OPP.slice();
 if(!un)for(let i=0;i<n;i++){const a=ops.splice(ri(0,ops.length-1),1)[0],p=newP(),us=o.map(x=>x.n.split(' ')[0]);if(i==0&&ib&&!ib.open)o.push({n:ib.n,p:ib.p,j:'現職',b:51+inbB(ib.sup)+bigB(t)+ri(-2,2)});else o.push({n:pname(p,us),p,j:tp(a[0]),b:a[1]+ri(-6,5)-(i>1?7.5+i*1.2:i?4:0)+(i<2?bigB(t)*1.3:0)+(ib&&ib.open&&!i?4:0)+(G.inc?cl((52-G.sup)*.4,-4,14):0)})}
 if(op){const w=ow(G,op.id),uni=opS()>95;if(uni)o=o.slice(0,1);o[0].j=uni?'反対派統一候補':op.n+'推薦';o[0].b=46+Math.min(tired(),6)*.9+w*.15+Math.min(opS(),200)*.025+ri(-4,5)+cl((52-G.sup)*.4,-4,14)+(uni?3:0);hist(`${uni?'反対派が候補を一本化':`「${op.n}」が対立候補を擁立`}`)}
 if(G.inc&&G.vow&&G.term>=G.vow)hist('「次で最後」の約束を破って出馬');
 G.own-=POSTFEE(t);const small=t.k=='町'||t.k=='村',big=t.lv=='pref';
 mkCamp({me,o,un,inc:G.inc?{me:1,sup:G.sup}:ib.open?{open:1}:{n:ib.n,sup:ib.sup},days:big?8:small?5:7,step:big||isSei(t)?2:1,dn:big?17:isSei(t)?14:small?5:7});hist(`{名長}選挙に${G.inc?'再び':G.lost?'再度':''}立候補`);
 if(un){win(null);return}render(1)}
// 有権者を四つの層に分け、人口構成から票の重みを決める
const SEGS=[{k:'sen',n:'高齢世帯'},{k:'wrk',n:'働く世代'},{k:'yng',n:'若者'},{k:'org',n:'業界と地域団体'}];
function mkCamp(E){const t=T(),y=.14,w=[t.o65*.68,(1-t.o65-t.u15-y)*.48,y*.36,.05+t.i1*.45+t.i2*.2],sm=w.reduce((a,b)=>a+b),z=()=>[0,0,0,0];
 const me=z();if(G.tier!='nat')G.man.forEach(i=>{const P=PO(i),k=Math.max(.4,P.a(t))*.55;me[0]+=P.v[1]*k;me[1]+=(P.v[1]*.6+P.v[2]*.5)*k;me[2]+=(P.v[2]*.7+.25)*k;me[3]+=(P.v[0]-P.v[2]*.6)*k});
 if(['it','ath','tal'].includes(G.car))me[2]+=4;if(['agr','gi','sec','biz'].includes(G.car))me[3]+=4;if(['med','car'].includes(G.car))me[0]+=3;if(['tea','pta'].includes(G.car))me[1]+=3;
 G.E={day:0,log:[],slo:pk(SLO),use:{},w:w.map(v=>v/sm),sg:[me,...E.o.map(()=>z().map(()=>ri(-6,6)))],...E};if(E.o.length)plan();G.ph='camp'}
function segShare(k){const E=G.E,a=[E.me,...E.o.map(x=>x.b)].map((b,i)=>Math.exp((b+E.sg[i][k])/10)),s=a.reduce((x,y)=>x+y);return a.map(v=>v/s)}
// 相手の次の一手。票が重く、競っている層を狙いやすい
function plan(){const E=G.E,v=SEGS.map((_,k)=>{const s=segShare(k);return E.w[k]*(1.1-Math.abs(s[0]-1/s.length))*(.55+R()*.9)});const L=E.o.map((x,i)=>i).sort((a,b)=>E.o[b].b-E.o[a].b).slice(0,3);E.nx={k:v.indexOf(Math.max(...v)),i:pk(L)}}
const share=()=>{const E=G.E,o=Array(E.o.length+1).fill(0);SEGS.forEach((_,k)=>segShare(k).forEach((v,i)=>o[i]+=v*E.w[k]));return o};
function campDo(id){const c=CAMP.find(x=>x.id==id),t=T(),E=G.E,u=E.use[id]=(E.use[id]||0)+1;let m=(.45+G.st[c.s]*.09)*(.8+R()*.4)*Math.pow(.62,u-1);if(id=='aruku'&&t.pop>200000)m*=.6;if(G.hp<20)m*=.4;
 G.own-=c.c;G.hp=cl(G.hp+c.h);if(c.r)G.risk+=c.r;if(c.t)G.tru=cl(G.tru+c.t);const hit=c.g2.indexOf(Math.max(...c.g2));
 c.g2.forEach((v,k)=>E.sg[0][k]+=v*(v>0?m:1));if(id=='neg')E.sg.slice(1).forEach((g,j)=>g.forEach((_,k)=>g[k]-=3.4*m*(E.inc&&!E.inc.me&&!E.inc.open&&j==0?E.inc.sup<46?1.45:E.inc.sup>=62?.55:1:1)));
 const met=c.g2[E.nx.k]>=3,riv=E.o[E.nx.i];E.sg[E.nx.i+1][E.nx.k]+=met?2:5;E.o.forEach(x=>x.b+=R()*1.7);E.day++;
 const L={tsuji:['足を止めた人が三人、五人と増えていった。','声が風に消えた。それでも一人が手を振った。'],enz:['会場は立ち見が出た。','パイプ椅子の半分が空いていた。'],aruku:['玄関先で麦茶をもらった。畑の話を一時間した。','留守が続いた。靴の底が減った。'],sns:['短い動画が思わぬ広がり方をした。','コメント欄が荒れた。'],dant:['推薦状が三枚届いた。貸しも三つ。','「前向きに検討する」で終わった。'],bunk:['付箋だらけのビラを持った人が質問に来た。','読まれずに積まれていた。'],oen:['黒塗りの車が並び、会場は満員になった。','応援弁士が{市}の名前を間違えた。'],neg:['相手の表情が変わった。会場も少し冷えた。','「あなたは何をするんですか」と聞かれた。'],yasu:['久しぶりに眠った。地図の見え方が変わった。','電話が鳴りやまない休日だった。']}[id];
 E.log.push([c.n,tp(L[m>.75?0:1])+(u>1?`同じ手は${u}回目。効き目は薄れている。`:'')+`<br>${riv.n.split(' ')[0]}は${SEGS[E.nx.k].n}を固めに動いた。${met?'先回りが効き、伸びを抑えた。':''}`]);
 plan();if(E.day==3&&!E.deb){E.deb=1;E.q=1}render(1)}
const DEB=[['財源はどこから出すのですか',{pol:'数字を順に示す',talk:'たとえ話で伝える',clean:'分からない点は分からないと言う'}],['失敗したら責任を取りますか',{grit:'任期中の辞職も口にする',clean:'検証の仕組みを約束する',talk:'やらない失敗を問い返す'}]];
function debate(s){const E=G.E,ok=chk({s,d:3});E.q=0;E.me+=ok?4:-2.5;E.log.push(['公開討論会',ok?'会場の拍手が、いちばん長かった。':'言葉に詰まった三秒が、とても長かった。',ok?4.5:-2.5]);render(1)}
function count(){const E=G.E,t=T();E.me+=(R()-.5)*5;E.o.forEach(x=>x.b+=(R()-.5)*5);const s=share(),el=(E.pop||G.pop)*(1-t.u15*1.17),tr=E.tb?E.tb+(R()-.5)*.07:cl(.83-Math.log10(G.pop)*.085+(R()-.5)*.07,.3,.88);
 E.tr=tr;E.v=s.map(x=>Math.round(x*el*tr*.985));E.fin=s;E.step=0;E.nz=s.map(()=>R()-.5);G.ph='count';render(1);tick()}
function tick(){if(!G||G.ph!='count'||G.E.step>=6)return;const E=G.E;setTimeout(()=>{if(G&&G.ph=='count'&&G.E===E&&E.step<6){E.step++;render();tick()}},window.FAST?0:900)}
function countEnd(){const E=G.E;if(E.kind=='nat')return natRes(E.v[0]==Math.max(...E.v));Math.max(...E.v)==E.v[0]?win(E.v[0]):lose()}
function win(v){G.own+=POSTFEE(T());G.term++;G.t=0;G.ph='win';G.lostNow=0;hist(v==null?`無投票で当選。{名長}に`:`${fmt(v)}票を得て当選。${G.term}期目の{市長}に`);G.winV=v;
 if(v!=null&&G.E.fin[0]>.6)G.sup=cl(G.sup+5);newCouncil();for(const k in G.opp)G.opp[k]*=.8;
 if(G.term==1){G.sup=cl(v==null?55:48+G.E.fin[0]*20);G.y0=G.y}else G.sup=cl(G.sup+6);render(1)}
function lose(){const E=G.E,wi=E.v.indexOf(Math.max(...E.v))-1,ww=E.o[wi];if(ww)G.inb={k:'',c:G.c,p:ww.p,n:ww.n,tm:ww.j=='現職'&&G.inb?G.inb.tm:0};const rank=E.v[0]/E.v.reduce((a,b)=>a+b);G.ph='lose';G.lost++;G.conf=rank<.1;hist(`${fmt(E.v[0])}票。落選`+(G.conf?'、供託金を没収される':''));if(!G.conf)G.own+=POSTFEE(T());render(1)}
function retry(){G.y+=4;G.age+=4;G.own+=350;G.hp=cl(G.hp+35);G.fam=cl(G.fam+15);G.st[pk(['talk','net','pol'])]=cl(G.st.talk+1,1,10);G.risk*=.5;for(const k in G.opp)G.opp[k]*=.4;G.vow=0;for(let i=0;i<16;i++)popQ();hist('浪人の四年。町を歩き直す');toManifest(0)}
function newCouncil(){const t=T(),w=[.36+(t.did<.4?.1:0),.2,.1+t.did*.07,.05+t.did*.1,.22-t.did*.1],sm=w.reduce((a,b)=>a+b),n=t.seats;let l=n;const old=G.fac;
 G.fac=FAC.map((f,i)=>{const s=i==4?0:Math.max(1,Math.round(w[i]/sm*n*(.85+R()*.3)));l-=s;const p=old[i].p||newP();return{s,att:G.term==1&&!old[i].s?cl(old[i].att-2+ri(-9,7)):cl(old[i].att*.65+(G.sup-10)*.35+ri(-6,8)),p,n:old[i].n||pname(p)}});
 G.fac[4].s=Math.max(0,l);if(l<0)G.fac[0].s+=l;G.nc=0;
 if(!G.ppl){const a=newP('m',58),b=newP(null,51),c=newP(null,27),d=newP(null,36);G.ppl={staff:[a,pname(a)],fin:[b,pname(b)],young:[c,pname(c)],press:[d,pname(d)],cit:[newP(null,68),''],biz:[newP('m',55),''],fam:[newP(G.g=='m'?'f':'m',Math.max(25,G.age-2)),''],may:[newP(null,60),''],alarm:[newP('m',44),'']}}}

/* ---------- 任期 ---------- */
function inaug(){G.ph='term';G.tab='main';G.q=[];startTurn()}
function popQ(){const t=T();G.pop=Math.max(20,G.pop+(G.born-G.died+t.inn-t.out)/4*(G.pop/G.pop0)+G.soc*G.pop/4000);G.born*=.996;G.died*=1.002}
function startTurn(){G.t++;G.abs++;if(G.t>16)return termEnd();G.sea=(G.t-1)%4;if(G.sea==3){G.y++;G.age++}
 G.facts=[];G.used={};popQ();G.own+=25;
 for(const i in G.pol){const p=G.pol[i];if(p.s==1){p.pr=cl(p.pr+G.staff*.06);if(p.pr>=100)p.s=2}if(p.s==4&&--p.q<=0){p.s=5;G.done.push(i);const P=PO(i),c=fx({...P.fx,tru:(P.fx.tru||0)+5,sup:(P.fx.sup||0)+4},p.cut),sv=val(P.c2,T());if(sv<0)G.free-=sv*p.cut;const oo=opOf(i);if(oo){const d=opAdd(oo.id,opV(i)*(p.op||1));if(d>0)c.push([oo.n,'+'+Math.round(d),false])}hist(`公約「${pn(i)}」を実現`);fact('done',pn(i),1);q({...res(`公約「${pn(i)}」を実現`,'最初に約束した日から、ようやくここまで来た。',c),done:1});combo(i)}}
 for(const k in G.ix)G.ix[k]=cl(G.ix[k]-.32);G.hp=cl(G.hp+(G.age>76?-5:G.age>68?-2:G.age>62?1:3));G.fam=cl(G.fam-1.5);
 if(G.sea==0&&G.t>1){G.fund+=G.free;G.free=Math.max(.2,G.free-.22-T().o65*.75);q(res('新年度の会計',`毎年の自由財源から${yen(G.free*T().std/100)}を基金に積んだ。高齢化と物価で、使えるお金は少しずつ減っていく。基金の残高は${yen(G.fund*T().std/100)}。`,[],'fin'))}
 if(G.fund<0){G.fund=1;G.free+=.5;const c=fx({sup:-9,tru:-5,staff:-5,ind:-2,wel:-3,inf:-3});fact('ev','財政非常事態',-1);hist('財政非常事態を宣言');q(res('財政非常事態宣言','基金が底をついた。補助金とイベントを止め、当面をしのぐ。「だから言ったのに」という声が廊下から聞こえる。',c,'fin'))}
 OPG.forEach(o=>{if(ow(G,o.id))G.opp[o.id]=cl(G.opp[o.id]-.7+Math.min(tired(),4)*.15)});
 if(G.opn&&G.opn.length){const L=G.opn.map(i=>OPG.find(o=>o.id==i));G.opn=[];hist(`${L.map(o=>'「'+o.n+'」').join('')}が活動を始める`);q(res(L.length>1?'反対の声がまとまりはじめた':`「${L[0].n}」が結成された`,L.map(o=>`${o.n}：${o.d}。「${o.say}」`).join('<br>')+'<br>公約を実現すれば、喜ぶ人と同じように、離れていく人もいる。放っておくと支持率と議会に響き、次の選挙で対立候補を立ててくる。',[],'opp'))}
 G.ap=G.hp<25?2:3;
 if(G.hp<=4){G.ap=1;G.hp=38;G.sup=cl(G.sup-3);G.fell=(G.fell||0)+1;hist('過労で倒れ、入院');q(res('倒れた','朝の廊下で視界が白くなった。病院の天井を見ながら、机に残した書類のことを考えている。今期は、ほとんど動けない。',[['支持率','−3',false]],'fam'));if(G.fell>1&&G.age>66&&R()<.5){G.q=[];return finish('life')}}
 if(G.term==1&&G.t==1){ev('vice');ev('hello')}
 else{if(G.risk>28&&R()<G.risk/260){ev('hyak')}else pickEv();if(R()<.22)pickEv()}
 if([5,9,13].includes(G.t))review();
 scout();
 if(G.sea==3)q({k:'bud'});
 G.pend=null;render(1)}
const ev=id=>{G.seen[id]=G.abs;q({k:'ev',id})};
function pickEv(){const t=T(),P=EV.filter(e=>e.w&&(G.tier=='pref'?(e.tier||!CITYEV.has(e.id)):!e.tier)&&!(G.seen[e.id]>G.abs-13)&&(!e.ok||e.ok(G,t)));let s=P.reduce((a,e)=>a+e.w,0)*R();const e=P.find(e=>(s-=e.w)<=0);if(e)ev(e.id)}
function review(){const n=G.man.length,d=G.man.filter(i=>G.pol[i].s==5).length,w=G.man.filter(i=>G.pol[i].s==4).length,z=G.man.filter(i=>G.pol[i].s<2||G.pol[i].s==6).length,yr=(G.t-1)/4;const v=Math.round(d*2+w*1.2-z*yr*1.1);const c=fx({tru:v});fact('rev',`公約${n}本中、達成${d}・実施中${w}`,v>=0?.5:-.8);
 q(res(`公約の通信簿 ${yr}年目`,`{あけぼの}が公約の進み具合を採点した。${n}本のうち達成${d}本、実施中${w}本、手つかず同然が${z}本。`,c,'press'))}
// 採決
const dot=(v,d,f)=>[0,1,2].reduce((a,k)=>a+(v[k]+(d?d[k]:0))*f[k],0);
function odds(v,o={}){return G.fac.map((f,i)=>cl(.5+(f.att-50)/62+dot(v,o.dv,FAC[i].v)*.26+(G.sup-48)/240-(o.hate||0)+(o.ease||0)+(o.b||0)-.09-Math.min(tired(),5)*.012-opT(G)*.0009,.02,.98))}
const need=()=>Math.floor((T().seats-1)/2)+1;
const line=p=>p>.6?.93:p<.4?.07:p;
const est=(v,o)=>{const p=odds(v,o);return Math.round(G.fac.reduce((a,f,i)=>a+(f.s-(i==0?1:0))*line(p[i]),0))};
function vote(v,o){const p=odds(v,o).map(x=>line(cl(x+(R()-.5)*.14))),r=G.fac.map((f,i)=>{let y=0,n=f.s-(i==0?1:0);for(let k=0;k<n;k++)y+=R()<p[i];return[y,Math.max(0,n-y)]});const y=r.reduce((a,b)=>a+b[0],0),n=r.reduce((a,b)=>a+b[1],0);const ch=y==n;return{r,y,n,ch,ok:y>n||(ch&&G.fac[0].att>50)}}
// 修正条項をまとめて、採決と費用への働きに直す
const AMO=am=>{const o={dv:[0,0,0],b:0,c1:1,c2:0,q:0,cut:1,tru:0,op:1};(am||[]).forEach(i=>{const a=AMEND.find(x=>x.id==i);a.dv.forEach((v,k)=>o.dv[k]+=v);o.b+=a.b||0;o.c1*=a.c1||1;o.c2+=a.c2||0;o.q+=a.q||0;o.cut*=a.cut||1;o.tru+=a.tru||0;o.op*=a.op||1});return o};
const pov=(P,p,am)=>{const a=AMO(am);return{hate:P.hate,ease:P.ease,dv:a.dv,b:a.b}};
// 票読み。訪ねた会派は正確に、訪ねていない会派は幅をもって見える
function estR(v,o){const p=odds(v,o),x=G.fac.map((f,i)=>{const n=f.s-(i==0?1:0),u=G.used&&G.used['coun|'+i]?.03:.15;return[Math.floor(n*line(p[i]-u)+.3),Math.ceil(n*line(p[i]+u)-.3),n]});return{x:x.map(a=>[Math.max(0,a[0]),Math.min(a[2],a[1]),a[2]]),lo:x.reduce((a,b)=>a+Math.max(0,b[0]),0),hi:x.reduce((a,b)=>a+Math.min(b[2],b[1]),0)}}
function submit(id,bond){const P=PO(id),p=G.pol[id],am=G.q[0].am;G.ap--;p.am=am;const r=vote(P.v,pov(P,p,am));G.q[0]={k:'vote',kind:'pol',id,r,bond};render(1)}
function pass(id,bond,forced){const P=PO(id),p=G.pol[id],A=AMO(p.am),c1=P.c1*p.cut*A.cut*A.c1,c2=(val(P.c2,T())+A.c2)*p.cut*A.cut;p.cut*=A.cut;p.xq=A.q;p.op=A.op;if(A.tru)G.tru=cl(G.tru+A.tru);if(bond){G.dbt+=c1*.32;G.free-=c1*.075}else G.fund-=c1;if(c2>0)G.free-=c2;p.s=4;p.q=P.q+(p.xq||0);{const o=opOf(id);if(o)opAdd(o.id,opV(id)*(p.op||1)*(forced?.8:.35))}fact('pass',pn(id),.6);if(P.hate)fx({coun:-9});if(!forced)G.sup=cl(G.sup+1.5)}
function endTurn(){G.ap=0;
 const t=T(),ia=Object.keys(G.ix).reduce((a,k)=>a+G.ix[k]-G.ix0[k],0)/6,md=(G.np+G.tv+G.wb)/3;
 const os=Math.min(36,opS()*.2);const tg=19-os-Math.min(tired(),6)*2.2+G.tru*.46+ia*1.1+(md-50)*.18-Math.min(tired(),5)*1.6;G.tru+=(46-Math.min(tired(),5)*2-G.tru)*.027;G.sup=cl(G.sup+(tg-G.sup)*.16);
 G.fac.forEach(f=>f.att=cl(f.att+(47-Math.min(tired(),5)*2.2-opT(G)*.1+(G.sup-48)*.2-f.att)*.06));['np','tv','wb'].forEach(k=>G[k]+=(50-G[k])*.04);G.staff+=(50-G.staff)*.03;
 mkNews();
 const n=G.fac.reduce((a,f)=>a+f.s,0),av=G.fac.reduce((a,f)=>a+f.att*f.s,0)/n;
 if(G.t>2&&G.t<16&&!G.nc&&(av<36||(G.sup<27&&av<43))&&R()<.45)noConf(av);
 else if(G.t>4&&G.t<16&&G.tru<17&&G.sup<24&&R()<.5)q({k:'recall'});
 G.pend='startTurn';render(1)}
function noConf(av){const r=G.fac.map((f,i)=>{let y=0;for(let k=0;k<f.s;k++)y+=R()<cl((58-f.att)/22,.02,.99);return[y,f.s-y]}),y=r.reduce((a,b)=>a+b[0],0),N=T().seats;G.nc=1;q({k:'nc',r:{r,y,n:N-y,ok:y>=Math.ceil(N*.75)}})}
/* 報道 */
const HL={pass:['「X」可決、暮らしに追い風','「X」関連議案を可決','「X」可決 議論は置き去り'],rej:['「X」否決 議会の抵抗に疑問の声','「X」を否決','「X」否決 {市長}の求心力に陰り'],done:['「X」を実現 有言実行の{市長}','「X」の事業が完了','「X」完了 効果はなお不透明'],ev:['「X」で光った判断','「X」 {市長}が対応','「X」 {市長}の対応に疑問符'],rev:['X 着実な前進','X','X 足りぬ説明'],idle:['現場主義の{市長}、静かに成果','{議会}、定例会が閉会','見えない{市長}の姿 停滞の四半期'],sen:['専決処分 「待てない」{市長}の決断','「X」を専決処分','「X」専決 議会軽視の声']};
function mkNews(){const f=G.facts.slice().sort((a,b)=>Math.abs(b.v)-Math.abs(a.v))[0]||{k:'idle',x:'',v:0},t=T(),rc={np:.5+t.o65*1.5,tv:.9,wb:.4+t.did*.7};let d=0;
 const h=MED.map(m=>{const s=f.v*.6+(G[m.k]-50)/50*.95+(R()-.5)*.5,l=s>.25?0:s<-.25?2:1;d+=(1-l)*rc[m.k]*1.15;return[m.k,l,tp(HL[f.k][l]).replace('X',f.x)]});d=Math.round(d*10)/10;G.sup=cl(G.sup+d);q({k:'news',f,h,d})}

/* ---------- 任期の終わり ---------- */
function termEnd(){G.q=[];G.pend=null;G.t=16;G.ph='tend';const n=G.man.length,d=G.man.filter(i=>G.pol[i].s==5).length,w=G.man.filter(i=>G.pol[i].s==4).length;const r=(d+w*.5)/Math.max(1,n);G.rec.push([G.term,d,n]);G.tv0=Math.round((r-.5)*22);G.tru=cl(G.tru+G.tv0);G.sup=cl(G.sup+G.tv0*.5);hist(`${G.term}期目を終える。公約${n}本のうち${d}本を達成`);render(1)}
function finish(w){G.ph='end';G.end=w;const t=T();
 if(w=='gov'){const ok=R()<cl(.2+(G.sup-45)/70+G.st.net*.03+(G.pop/1e6)*.1,.1,.85);G.endOk=ok;hist(ok?`${t.pref}知事選挙に当選`:`${t.pref}知事選挙に挑み、惜敗`)}
 else if(w=='nat'){const ok=R()<cl(.25+(G.sup-45)/70+G.st.net*.03,.1,.85);G.endOk=ok;hist(ok?'国政へ。衆議院議員に当選':'国政に挑み、落選')}
 else if(w=='ret')hist('{市長}を退任');else if(w=='life')hist('病のため辞職');else if(w=='rec')hist('解職の住民投票が成立し、失職');else if(w=='nret')hist('政界を引退');else if(w=='lose')hist('政治の世界を離れる');
 try{HOF=JSON.parse(localStorage.getItem('kubichoHof')||'[]');HOF.unshift({n:G.nm+' '+G.gv,t:full(t),k:t.k,top:topOffice(),r:G.term+G.past.reduce((a,p)=>a+p.term,0),d:G.done.length+G.past.reduce((a,p)=>a+p.done.length,0),e:epi()[0]});HOF=HOF.slice(0,12);localStorage.setItem('kubichoHof',JSON.stringify(HOF));localStorage.removeItem('kubicho1')}catch(e){}render(1)}
function epi(){if(G.tier=='nat')return epiN();const d=G.done.length,ia=G.term?Object.keys(G.ix).reduce((a,k)=>a+G.ix[k]-G.ix0[k],0)/6:0;
 if(!G.term)return['届かなかった一票','当選はかなわなかった。けれども、あなたの演説を覚えている人が、この町には確かにいる。'];
 if(G.end=='rec')return[tp('追われた{市長}'),'住民は「もういい」と言った。その厳しさもまた、自治のかたちだった。'];
 if(G.risk>60)return[tp('灰色の{市長}'),'道も建物も残した。そして、語られないこともいくつか残した。'];
 if(d>=8&&G.tru>65)return['約束の人','「言ったことは、やる人だった」。町の人は今もそう話す。'];
 if(ia>6)return['町を立て直した人','数字は静かに、確かに良くなっていた。若い職員が当時の資料を今も読み返している。'];
 if(G.staff>72)return['職員に慕われた人','退任の日、庁舎の玄関から門まで職員の列が続いた。'];
 if(G.term>=4)return['長期政権の人',`${G.term}期。町のどこを歩いても、あなたの名が刻まれた銘板がある。`];
 if(d==0||(d<=G.term&&G.tru<30))return['言葉だけが残った人','掲げた公約の多くは、形にならなかった。ビラの裏に、子どもが絵を描いている。'];
 if(G.sup<35)return['嫌われる勇気の人','拍手は少なかった。評価は、十年後の誰かに預けることにした。'];
 return[tp('ふつうの名{市長}'),'派手さはなかった。だが水は出て、ごみは集まり、子どもは学校に通った。それがどれほど難しいことか、あなたは知っている。']}

/* ---------- 操作 ---------- */
const ACT=[
 {id:'talk',n:'住民と膝を突きあわせる',d:'支持率と信用。話術しだい'},
 {id:'coun',n:'議会を回る',d:'会派を選んで根回しする',m:1},
 {id:'staff',n:'庁内を歩く',d:'職員との信頼を深める'},
 {id:'press',n:'記者と向きあう',d:'報道各社との距離を決める',m:1},
 {id:'opp',n:'反対する人たちに会う',d:'公約が生んだ反発に向きあう',m:1},
 {id:'chin',n:'国と{県庁}へ陳情に行く',d:'基金を増やす。人脈しだい'},
 {id:'zai',n:'事業を一つずつ点検する',d:'毎年の財源を生む。庁内は疲れる'},
 {id:'stu',n:'他の自治体に学ぶ',d:'能力がひとつ伸びる'},
 {id:'rest',n:'休んで家に帰る',d:'体力と家族'}];
const OP={
 title(){G=null;D=null;render(1)},cont(){G=fixG(load());render(1)},make(){D=draft();render(1)},reroll(){const o=D;D=draft();render()},face(){D.s=ri(1,99999);render()},
 set(a){const[k,v]=a.split('|');D[k]=k=='same'?+v:v;if(k=='g'){D.gv=pk(v=='f'?GIF:GIM);D.s=ri(1,99999)}render()},town(a){const[k,c]=a.split('|');D[k]=c;D[k=='home'?'qh':'qc']='';D[k=='home'?'ph':'pcx']=BY[c].pref;if(k=='c'||D.same)D.pcx=BY[c].pref;render()},
 rtown(k){const t=pk(TW.filter(t=>!t.nodata));D[k]=t.c;D[k=='home'?'ph':'pcx']=t.pref;render()},begin(){if(BY[D.same?D.home:D.c].nodata)return;begin()},
 life(i){const c=chap(),o=c[2][+i];G.lr=[c[0],tp(o[2]),fx(o[1])];const y=2027-(D?D.age:G.age)+G.chap[G.ci].a;G.hist.push([y,G.chap[G.ci].a,tp(G.ci==2?CAREER.find(k=>k.id==G.car).job+`。「${c[0]}」`:G.ci==3?'立候補を決意する':`「${c[0]}」。${o[0]}`)]);render(1)},
 lifeN(){G.lr=null;if(++G.ci>=4)toManifest(0);else render(1)},
 man(i){const k=G.man.indexOf(i);k>=0?G.man.splice(k,1):G.man.length<5&&G.man.push(i);render()},camp(){startCamp()},cday:campDo,deb:debate,count,skip(){G.E.step=6;render()},cend:countEnd,inaug,retry,giveup(){finish('lose')},
 tab(k){G.tab=k;render(1)},adv(){adv()},end(){endTurn()},
 ev(i){const e=EV.find(x=>x.id==G.q[0].id),c=e.c[+i];let r,ok=1;if(c.length>3){ok=chk(c[1]);r=ok?[c[2],c[3]]:[c[4],c[5]]}else r=[c[1],c[2]];const ch=fx(r[0]);
  const s=(r[0].sup||0)+(r[0].tru||0)+(r[0].med||0)*.5;if(e.id=='hyak')G.risk=Math.min(G.risk,20);if(NEWS[e.id])fact('ev',NEWS[e.id],cl(s/8,-1,1)||.05);if(Math.abs(s)>=9||['typh','quake','bribe','hyak'].includes(e.id))hist(`「${tp(e.t)}」。${tp(c[0])}`);G.q[0]=res(e.t,r[1],ch,e.who);render(1)},
 act(i){if(G.ap<1)return;const a=i.split('|');G.ap--;const u=G.used[i]=(G.used[i]||0)+1,m=1/u;let t,x,c;const S=G.st;
  if(a[0]=='talk'){G.hp=cl(G.hp-4);const ok=chk({s:'talk',d:2});c=fx(ok?{sup:3+S.talk*.25,tru:2.5}:{sup:.5,tru:.5},m);t='公民館の夜';x=ok?pk(['怒鳴り声で始まり、拍手で終わった。帰り道、星がよく見えた。','「初めて話を聞いてもらえた」。その一言で三日は働ける。','質問は四十七件。すべてその場で答えた。']):pk(['参加者は六人。うち三人は職員だった。','話はかみ合わないまま、時間が来た。'])}
  if(a[0]=='coun'){G.hp=cl(G.hp-3);c=fx({['f'+a[1]]:4+S.net*.7+ri(-1,3)},m);t=FAC[a[1]].n+'の控室';x=pk(['出がらしの茶を三杯飲んだ。最後に「話は分かった」と言われた。','代表は腕を組んだまま、資料をかばんに入れた。悪くない。','地元の要望を一つずつ書きとめた。二十三件あった。'])}
  if(a[0]=='staff'){G.hp=cl(G.hp-2);c=fx({staff:6+S.clean*.35,all:4},m);t='庁内を歩く';x=pk(['地下の倉庫で、二十年分の図面を守ってきた職員に会った。','「{市長}がこの階に来たのは初めてです」。名前を呼んで礼を言った。','給湯室の雑談で、来月の大問題を先に知った。'])}
  if(a[0]=='chin'){G.hp=cl(G.hp-5);const ok=chk({s:'net',d:3});c=fx(ok?{mny:.3+R()*.5}:{net:R()<.3?1:0,mny:.1},m);t='霞が関と{県庁}';x=ok?'三つの部署を回り、四つ目で担当者の目の色が変わった。特別交付税の上積みが見えてきた。':'名刺が二十枚減って、成果はほとんどなかった。'}
  if(a[0]=='zai'){G.hp=cl(G.hp-4);G.zc=(G.zc||0)+1;c=fx({free:(.1+S.pol*.018)/(1+G.zc*.16),staff:-3},m);t='事業の点検';x=pk(['誰も使っていない保守契約が四件見つかった。','「なぜ続けているのか」と聞くと、全員が前任者を指した。','二つの課が、同じ調査を別々に発注していた。'])}
  if(a[0]=='stu'){G.hp=cl(G.hp-2);const k=pk(Object.keys(STN).filter(k=>S[k]<9).concat('pol'));c=fx(u>1?{}:{[k]:1});t='視察の旅';x=pk(['同じ悩みの町が、違う答えを出していた。','担当者は失敗談ばかり話してくれた。それがいちばん役に立った。'])}
  if(a[0]=='rest'){c=fx({hp:15,fam:9},m);t='家に帰る';x=pk(['風呂に入り、九時に寝た。世界は何も変わっていなかった。','庭の草を抜いた。電話は三回鳴ったが、出なかった。','家族と鍋を囲んだ。議会の話は、しなかった。'])}
  if(a[0]=='press'){G.hp=cl(G.hp-2);const k=a[2];if(a[1]=='kai'){c=fx({med:4+S.talk*.3,tru:1.5},m);t='無制限の会見';x='質問が尽きるまで立ち続けた。二時間十分。記者のほうが先に疲れた。'}
   if(a[1]=='solo'){c=fx({[k]:9+S.talk*.5},m);t=MED.find(z=>z.k==k).n+'の単独取材';x='用意した答えは半分も使わなかった。記者は最後に、録音を止めて世間話をした。'}
   if(a[1]=='leak'){const o={np:-6,tv:-6,wb:-6,sup:4,risk:9};o[k]=15;c=fx(o);t='独自ネタを渡す';x='翌朝、狙いどおりの見出しが出た。抜かれた二社の視線が痛い。この手は、いずれ自分に返ってくる。'}}
  if(a[0]=='opp'){const o=OPG.find(z=>z.id==a[2]),dl=v=>{const d=opAdd(o.id,v*m);return[o.n,(d>0?'+':'−')+Math.abs(Math.round(d)),d<=0]};G.hp=cl(G.hp-4);t=o.n+'と会う';
   if(a[1]=='hear'){const ok=chk({s:'talk',d:3});c=[dl(ok?-13:-3),...fx(ok?{tru:1.5}:{hp:-2})];x=ok?`「${o.say}」。三時間、反論せずに聴いた。最後の十分だけ、こちらの話も聴いてくれた。`:`「${o.say}」。その先へ話は進まなかった。`}
   if(a[1]=='give'){c=[dl(-22),...fx({free:-.22,tru:-1,f3:-2})];x='激変をやわらげる経費を予算に入れた。相手は納得し、財政課長は天を仰いだ。'}
   if(a[1]=='cut'){const ok=chk({s:'net',d:4});c=[dl(ok?-19:9),...fx({risk:6,...(ok?{}:{sup:-3})})];x=ok?'幹事の一人に、審議会の席を用意した。会合の出席者は半分になった。':'引き抜きの誘いが、そのまま会報に載った。'}}
  G.sheet=null;q(res(t,x,c,a[0]=='coun'?'f'+a[1]:{staff:'young',press:'press',talk:'cit',rest:'fam',zai:'fin'}[a[0]]));render(1)},
 sheet(s){G.sheet=G.sheet==s?null:s;render()},
 kent(id){if(G.ap<1)return;G.ap--;const p=G.pol[id],g=(12+G.staff*.22+G.st.pol*2)/(1+PO(id).c1*.17+(PO(id).a(T())<1?.2:0));p.pr=cl(p.pr+g);p.s=p.pr>=100?2:1;G.hp=cl(G.hp-2);q(res(pn(id)+'の検討',p.s==2?'条例案と予算の根拠がそろった。次は議会に出す番だ。':pk(['担当課と三度やり直した。骨格が見えてきた。','「できない理由」の一覧を「できる条件」の一覧に書き換えた。','先行事例を調べ、費用の見積もりが固まりはじめた。']),[['検討の進み',Math.round(p.pr)+'%',true]],'young'));render(1)},
 dsg(i){if(G.ap<1)return;G.q=[{k:'dsg',id:i,am:[]}];render(1)},am(i){const a=G.q[0].am,k=a.indexOf(i);k>=0?a.splice(k,1):a.length<2&&a.push(i);render()},dno(){G.q=[];G.tab='pol';render(1)},sub(b){if(G.ap>0)submit(G.q[0].id,+b)},
 vote(a){const s=G.q[0],id=s.id,r=s.r;
  if(s.kind=='pol'){const P=PO(id),p=G.pol[id];if(a=='ok'){pass(id,s.bond);G.q[0]=res('可決',`「${pn(id)}」が動きだす。完了まで${G.pol[id].q}四半期の見込み。`,[]);}
   else if(a=='sen'){pass(id,s.bond,1);G.pol[id].sen=1;const c=fx({coun:-13,tru:-4,med:-3,f3:2});G.facts.pop();fact('sen',pn(id),-.7);hist(`「${pn(id)}」を専決処分`);G.q[0]=res('専決処分','議会を通さず、{市長}の権限で決めた。議場は怒号に包まれた。「議会を何だと思っているのか」。',c,'dai')}
   else if(a=='cut'){p.s=2;G.sup=cl(G.sup-1.5);fact('rej',pn(id),-.3);G.q[0]=res('修正して出し直す','どの会派が、なぜ反対したのか。賛否の内訳に答えがある。修正条項を組み直し、足りない票を取りにいく。',[],'dai')}
   else if(a=='min'){const ok=chk({s:'talk',d:4});p.s=2;const c=fx(ok?{sup:4,coun:3,tru:2}:{sup:-3,coun:-6});fact('rej',pn(id),ok?.2:-.6);G.q[0]=res('市民に訴える',ok?'街頭で経緯を説明した。議員の事務所に電話が鳴りはじめたという。':'「議会のせいにするのか」と、足を止めた人に言われた。',c,'cit')}
   else{p.s=6;const c=fx({tru:-6,coun:3});fact('rej',pn(id),-.8);hist(`公約「${pn(id)}」を断念`);G.q[0]=res('断念','机の引き出しに、公約の紙をしまった。',c)}}
  else{if(a=='ok'){budFx();G.q[0]=res('予算成立','一年のかたちが決まった。',G.bc)}else if(a=='zan'){const c=fx({staff:-7,sup:-4,np:-3});G.q[0]=res('暫定予算','新年度は最低限の支払いだけで始まる。新しいことは何もできない。',c,'staff')}else{G.fund-=.7;budFx(.6);const c=[...G.bc,...fx({coun:5,f3:-4})];G.q[0]=res('修正に応じる','各会派の要望を盛りこみ、三日後に可決。予算書は少し厚くなった。',c,'dai')}fact('ev','新年度予算',a=='ok'?.3:-.4)}
  render(1)},
 bf(k){const f=G.bd.f,i=f.indexOf(k);i>=0?f.splice(i,1):f.length<2&&f.push(k);render()},bm(m){G.bd.m=+m;render()},
 bud(){const m=G.bd.m,v=[[-.3,-.3,.5],[.1,.2,.1],[.6,.4,-.3]][m];G.q[0]={k:'vote',kind:'bud',r:vote(v,{ease:.17})};render(1)},
 news(a){const s=G.q[0];if(a=='read')return adv();if(a=='kai'){const ok=chk({s:'talk',d:4});G.q[0]=res('反論の会見',ok?'一次資料を配り、時系列で説明した。記事は翌日、訂正された。':'反論がさらに見出しになった。',fx(ok?{sup:3,tru:2,med:1}:{sup:-3,med:-4}),'press')}else{const ok=chk({s:'net',d:4});G.q[0]=res('懇意の記者',ok?'翌朝、別の角度の記事が出た。空気が少し変わった。':'「書かれる側の人から頼まれて書く記者はいませんよ」。',fx(ok?{sup:4,risk:7}:{np:-5,risk:5}),'press')}render(1)},
 nc(a){const s=G.q[0];if(!s.r.ok){G.q[0]=res('不信任案は否決','四分の三には届かなかった。それでも、賛成した人数は忘れられない。',fx({coun:4,sup:2}),'dai');return render(1)}
  if(a=='kai'){hist('不信任を受け、{議会}を解散');const b=G.sup;G.fac.forEach(f=>f.att=cl(b*.75+ri(-4,20)));const o=G.fac;newCouncil();const av=G.fac.reduce((x,f)=>x+f.att*f.s,0)/T().seats;if(av<37){hist('再び不信任。失職');G.q[0]=res('二度目の不信任','選挙で選ばれた新しい議会が、最初の議案として再び不信任を可決した。{市長}は職を失う。残された道は、出直し選挙だ。',[],'dai');G.pend='redo'}else G.q[0]=res('議会の解散','{市}じゅうに再びポスターが並んだ。新しい顔ぶれの議会は、ひとまず話を聞くつもりがあるようだ。',[['議会','刷新',true]],'dai');render(1)}
  else{hist('不信任を受け、失職。出直し選挙へ');redo()}},
 recall(){const y=cl(1.02-G.sup*.018+(R()-.5)*.14,.2,.9);if(y>.5){G.q=[];finish('rec')}else{G.q[0]=res('住民投票の結果',`解職に賛成${pc(y)}。過半数に届かず、{市長}にとどまる。首の皮一枚だった。`,fx({tru:9,sup:7}),'cit');render(1)}},
 again(){G.y=G.y;toManifest(1)},fin(w){finish(w)},ctz(){G.ph='quitq';render(1)},quit(){finish('ret')},back(){G.ph='term';render(1)}
};
function redo(){G.q=[];G.pend=null;G.redo=1;G.rec.push([G.term,G.man.filter(i=>G.pol[i].s==5).length,G.man.length]);G.sup=cl(G.sup+5);toManifest(1)}
function budFx(m=1){const s=[1.2,2.6,4.2][G.bd.m]*m,c=[];G.bc=fx(Object.fromEntries(G.bd.f.map(k=>[k,s])));G.bc.push(...fx({mny:[1.3,0,-1.4][G.bd.m],sup:[-2,0,2][G.bd.m]}))}
function adv(){G.q.shift();if(!G.q.length&&G.pend){const p=G.pend;G.pend=null;return p=='redo'?redo():p=='nTurn'?nTurn():startTurn()}render(1)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;const f=OP[b.dataset.o];if(f)f(b.dataset.a)});
document.addEventListener('input',e=>{const i=e.target.id;if(!D||G)return;if(i=='nm'||i=='gv'){D[i]=clean(e.target.value);const p=$('#pn');if(p)p.textContent=D.nm}if(i=='qh'||i=='qc'){D[i]=e.target.value.trim();$('#l'+i).innerHTML=tlist(i)}if(i=='age'){D.age=+e.target.value;$('#agv').textContent=D.age+'歳'}});
document.addEventListener('change',e=>{const i=e.target.id;if(!D||G)return;if(i=='ph'||i=='pcx'){D[i]=e.target.value;D[i=='ph'?'qh':'qc']='';const k=i=='ph'?'qh':'qc';$('#'+k).value='';$('#l'+k).innerHTML=tlist(k)}if(i=='age')render()});

/* ---------- 画面 ---------- */
const btn=(o,a,t,c='')=>`<button class="btn ${c}" data-o="${o}" data-a="${a}">${t}</button>`;
const ch=(o,a,t,s='',c='',dis)=>`<button class="ch ${c}" data-o="${o}" data-a="${a}" ${dis?'disabled':''}>${t}${s?`<small class="mu">${s}</small>`:''}</button>`;
const bar=(v,lo=35)=>`<div class="bar ${v<lo?'lo':''}"><i style="width:${cl(v)}%"></i></div>`;
const meP=x=>({s:G.s,g:G.g,a:G.age,...x});
const post=(p,nm,sl,c)=>`<div class="post" style="background:linear-gradient(#fff 60%,${c} 60%)"><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet">${face(p,'').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg><div style="background:${c}"><em>${sl}</em><strong>${nm}</strong></div></div>`;
const plate=()=>tp('{市長} '+G.nm);
const WHO={dai:0,staff:1,young:1,press:1,cit:1,biz:1,fam:1,may:1,alarm:1,fin:1};
function person(w){if(!w||!G.ppl)return'';let p,n,r;if(w=='opp'){const i=OPG.indexOf(topO());return`<div class="who"><div class="av">${face({s:G.s+i*37+5,g:i%2?'m':'f',a:48+i*4,w:'#6b4a3a'},'#ffb39f')}</div><div><small>代表</small><div><b>${topO().n}</b></div></div></div>`}if(w=='dai'||/^f\d/.test(w)){const i=w=='dai'?0:+w[1],f=G.fac[i];if(!f.p)return'';p=f.p;n=f.n;r=FAC[i].n+' 代表'}else{const a=G.ppl[w];if(!a)return'';p=a[0];n=a[1];r={staff:'総務部長',fin:'財政課長',young:'企画課の若手',press:'あけぼの新報 記者',cit:'{市民}の声',biz:'来客',fam:'家族',may:'{隣}の首長',alarm:'危機管理担当'}[w]}
 return`<div class="who"><div class="av">${face({...p,w:['cit','fam'].includes(w)?'#7c6a55':w=='alarm'?'work':undefined},{fam:'#ffd9c9',press:'#ffd233',cit:'#cfe8d5',alarm:'#ffb39f'}[w]||'#c9d6f7')}</div><div><small>${tp(r)}</small>${n?`<div><b>${n}</b></div>`:''}</div></div>`}

function vTitle(){const g=load();try{HOF=JSON.parse(localStorage.getItem('kubichoHof')||'[]')}catch(e){}
 const r=rnd(20270425),ps=[0,1,2,3,4].map(i=>{const gg=['m','f','m','f','m'][i];return post({s:[11,24,37,58,63][i],g:gg,a:[61,44,35,52,70][i]},SUR[[3,7,14,9,24][i]],SLO[i],COL[i])});
 return`<div class="cover"><h1>首長一代記</h1><p>全国1,740の市区町村から舞台を選び、市長・町長・村長・区長になる。その先には知事、国会、大臣、総理への道も。約束を守るか、破るか。すべてが年表に残ります。</p><small style="display:block;margin-top:6px">実在の自治体名と公的統計を使ったフィクションです。人物、団体、事件は架空です。</small>
 <div class="board"><b>選挙ポスター掲示場</b><div class="slots">${ps.map((p,i)=>`<div class="slot"><i>${i+1}</i>${p}</div>`).join('')}<button class="slot me" data-o="make"><i>6</i><span class="dg">ここに<br>あなた</span>立候補する</button></div></div></div>
 <div class="pad stk">${g?btn('cont','',`${g.nm} ${g.gv}のつづきから`,'b2'):''}${btn('make','','新しい人生を始める')}
 ${HOF.length?`<h2>歴代の記録</h2><ul class="tl">${HOF.map(h=>`<li><b>${h.top||h.r+'期'}</b><span><b>${clean(h.n)||h.n}</b>　${h.t}<br>${h.e}　公約達成${h.d}本</span></li>`).join('')}</ul>`:''}
 <details><summary>データの出典と、作り話の範囲</summary><div class="stk"><small>人口・世帯・産業・学校・医療などは総務省統計局「統計でみる市区町村のすがた」と農林水産省「農業地域類型」（jp-city-profile-api経由）、財政は総務省の財政状況資料集・決算カード2024年度分（Melnus「japan-municipal-settlement-harvest」CC BY 4.0、経常収支比率の一部はデジタル庁・総務省の公表データ）、自治体の形と隣接は国土交通省「国土数値情報（行政区域）」（スマートニュース メディア研究所が加工）を、さらに加工して使っています。項目ごとに調査年が違います。</small><small>都道府県の財政指標はデジタル庁・総務省の公表データ、人口などは市区町村の合計です。議員定数、基金の残高、六つの指数、都道府県の財政規模は、実データからこのゲームが推計した値です。登場する人物、会派、政党、議席数、法案、報道機関、事件はすべて架空で、実在の自治体の政策や関係者とは関係ありません。双葉町は2020年国勢調査の値がないため、出身地としてのみ選べます。</small></div></details></div>`}

const tcard=(t,ex='')=>`<div class="pan row">${sil(t)}<div class="x"><small>${t.lv=='pref'?'':t.pref}</small><h3>${t.name}</h3><div class="mu">人口${fmt(t.pop)}人　高齢化率${t.nodata?'公表値なし':pc(t.o65)}<br>歳出${yen(t.exp)}　経常収支比率${t.cur}%</div>${ex}</div></div>`;
function tlist(k){const kk=k=='qh'?'home':'c',pf=D[k=='qh'?'ph':'pcx'],s=D[k];let L=s?TW.filter(t=>t.name.includes(s)||t.kana.includes(s)):TW.filter(t=>t.pref==pf);const n=L.length;L=L.slice(0,s?30:200);
 return L.length?`<select id="s${k}" data-k="${kk}" aria-label="市区町村"><option value="">${s?`「${clean(s)}」の候補 ${n}件`:`${pf}の市区町村を選ぶ（${n}）`}</option>${L.map(t=>`<option value="${t.c}" ${D[kk]==t.c?'selected':''}>${s?t.pref+' ':''}${t.name}（${fmt(t.pop)}人）</option>`).join('')}</select>`:'<p class="mu">見つかりません。ひらがなでも探せます。</p>'}
document.addEventListener('change',e=>{if(D&&!G&&e.target.dataset.k&&e.target.value)OP.town(e.target.dataset.k+'|'+e.target.value)});
function picker(k){const h=k=='home',q=h?'qh':'qc',p=h?'ph':'pcx';return`<div class="stk">${tcard(BY[D[k]],h?'':`<span class="tag ${diff(BY[D[k]])>3?'r':'u'}">運営の難しさ ${diff(BY[D[k]])}/5</span>`)}<div class="g2"><select id="${p}" aria-label="都道府県">${PREF().map(x=>`<option ${D[p]==x?'selected':''}>${x}</option>`).join('')}</select><input type="text" id="${q}" placeholder="名前で探す" value="${D[q]}" aria-label="市区町村名で探す"></div><div id="l${q}">${tlist(q)}</div>${btn('rtown',k,'さいころで決める','b3')}</div>`}
function vMake(){const d=D,k=CAREER.find(c=>c.id==d.car),t=BY[d.same?d.home:d.c];
 return`<div class="hero"><h2>あなたは誰か</h2><p class="mu">このままでも始められます。</p></div><div class="pad stk" style="gap:22px">
 <div class="row" style="align-items:stretch"><div style="width:128px;flex:none;border:2px solid var(--line)" class="slot">${post({s:d.s,g:d.g,a:d.age,sash:1},`<span id="pn">${d.nm}</span>`,'はじめての挑戦',COL[0])}</div><div class="x stk"><div class="g2"><input type="text" id="nm" value="${d.nm}" maxlength="6" aria-label="姓"><input type="text" id="gv" value="${d.gv}" maxlength="6" aria-label="名"></div><div class="g2">${ch('set','g|m','男性','',d.g=='m'?'on':'')}${ch('set','g|f','女性','',d.g=='f'?'on':'')}</div>${btn('face','','顔を変える','b3')}</div></div>
 <label class="stk"><b>立候補する年齢　<span id="agv">${d.age}歳</span></b><input type="range" id="age" min="25" max="68" value="${d.age}" style="width:100%;height:32px;accent-color:var(--redf)"></label>
 <section class="stk"><h2>出身地</h2>${picker('home')}</section>
 <section class="stk"><h2>立候補する自治体</h2><div class="g2">${ch('set','same|1','地元で立つ','顔なじみが多く、選挙に有利',d.same?'on':'')}${ch('set','same|0','別の自治体','よそ者から始める',d.same?'':'on')}</div>${d.same?'':picker('c')}${t.nodata?'<p class="mu">双葉町は統計の一部がないため、舞台には選べません。「別の自治体」から選んでください。</p>':''}</section>
 <section class="stk"><h2>首長になる前の仕事</h2><div class="g2">${CAREER.map(c=>ch('set','car|'+c.id,c.n,c.d,d.car==c.id?'on':'')).join('')}</div>
 <div class="pan"><b>${k.n}の強み</b>${Object.keys(STN).map((s,i)=>`<div class="row"><span style="width:62px;font-size:14px">${STN[s]}</span><div class="x">${bar(k.st[i]*10,0)}</div><span class="num" style="width:20px">${k.st[i]}</span></div>`).join('')}<small>自己資金 ${fmt(k.own)}万円</small></div></section>
 <button class="btn" data-o="begin" ${t.nodata?'disabled':''}>この人生を始める</button>${btn('reroll','','全部おまかせで選び直す','b3')}</div>`}
function vProto(){const c=G.chap[G.ci],e=chap(),t=BY[G.ci<2?G.home:G.c];return`<div class="hero"><small>${2027-G.age+c.a}年　${c.a}歳</small><h2>${c.h}</h2><div class="row" style="margin-top:10px"><div class="av" style="width:112px;height:112px">${face({s:G.s,g:G.g,a:Math.max(20,c.a),w:c.a<20?'#3d5a9c':undefined},'#ffd233')}</div><div class="x">${sil(t,'#fff')}<small>${t.pref}${t.name}</small></div></div></div>
 <div class="pad stk"><h2>${G.lr?G.lr[0]:e[0]}</h2>${G.lr?`<p class="big">${G.lr[1]}</p>${chips(G.lr[2])}${btn('lifeN','',G.ci<3?'年月が過ぎる':'公約づくりへ')}`:`<p class="big">${tp(e[1])}</p>${e[2].map((o,i)=>ch('life',i,o[0])).join('')}`}</div>`}

const cost=(P,cut=1)=>{const s=T().std/100,c2=val(P.c2,T())*cut;return`着手${P.c1?yen(P.c1*cut*s):'0円'}　毎年${c2>=0?yen(c2*s):'<b>'+yen(-c2*s)+'の節約</b>'}`};
function vMan(){const L=avail(),t=T(),ap=G.man.reduce((a,i)=>a+PO(i).a(t),0);return`<div class="hero"><small>${full(t)}　${G.y}年4月の選挙</small><h2>公約を3本から5本選ぶ</h2><p class="mu">多いほど票は集まり、守るのは難しくなります。金額は${t.name}の財政規模に合わせた目安です。</p></div>
 <div class="pad stk hasnav">${tcard(t)}${vInb(G.c)}${vCombo()}${L.map(P=>{const a=P.a(t),old=G.pol[P.id];return`<button class="ch ${G.man.includes(P.id)?'on':''}" data-o="man" data-a="${P.id}">${pn(P.id)}${old&&old.s>0?' <span class="tag y">前期の宿題</span>':''}${P.id.includes('#')?' <span class="tag g">次の段階</span>':''}<small class="mu">${tp(P.d)}<br>${cost(P)}　実施${P.q}四半期　${a>3?'反響とても大きい':a>2?'反響大きい':a>=0?'反響ふつう':'反発もある'}</small></button>`}).join('')}</div>
 <nav><div style="padding:8px 16px"><button class="btn" data-o="camp" ${G.man.length<minMan()?'disabled':''}>${G.man.length<minMan()?`あと${minMan()-G.man.length}本選ぶ`:`${G.man.length}本の公約で立候補（供託金${POSTFEE(t)}万円）`}</button></div></nav>`}
function board(E,big){return`<div class="board" style="margin-top:12px"><b>${(G.E.title||tp('{名長}選挙'))} ポスター掲示場</b><div class="slots"${E.o.length>5?' style="grid-template-columns:repeat(4,minmax(0,1fr))" data-w="4"':''}><div class="slot"><i>1</i>${post(meP({sash:1}),G.nm,E.slo,COL[0])}</div>${E.o.map((o,i)=>`<div class="slot"><i>${i+2}</i>${post(o.p,o.n.split(' ')[0],o.j,COL[i+1])}</div>`).join('')}${'<div class="slot"></div>'.repeat((w=>(w-(E.o.length+1)%w)%w)(E.o.length>5?4:3))}</div></div>`}
function vCamp(){aidSet();const E=G.E,s=share(),left=E.days-E.day,last=E.log[E.log.length-1],nm=[G.nm,...E.o.map(o=>o.n.split(' ')[0])];
 return`<div class="cover"><small>${left>0?`選挙戦${E.dn}日間　残り${left}手${E.step>1?`（1手は約${E.step}日）`:''}`:'運動期間が終わりました'}</small>${board(E)}</div><div class="pad stk">
 ${last?'':vIncE(E)}${last?`<div class="pan"><b>${last[0]}</b><p>${last[1]}</p></div>`:''}
 <div class="stk" style="gap:9px"><div class="row sp"><b>どの層の票が動いているか</b><small>全体 ${['優勢','互角','苦しい'][s[0]-Math.max(0,...s.slice(1))>.08?0:s[0]-Math.max(0,...s.slice(1))>-.05?1:2]}</small></div>${SEGS.map((g,k)=>{const v=segShare(k);return`<div><div class="row sp" style="font-size:14px"><span><b>${g.n}</b>　票の重み ${Math.round(E.w[k]*100)}%</span>${left>0&&E.nx&&E.nx.k==k?`<span class="tag r">次に${E.o[E.nx.i].n.split(' ')[0]}が狙う</span>`:''}</div><div class="cnt" style="display:flex">${v.map((x,i)=>`<i style="width:${x*100}%;background:${COL[i]}"></i>`).join('')}</div></div>`}).join('')}<div class="chips">${nm.map((n,i)=>`<span class="tag" style="background:${COL[i]};color:#fff">${n}</span>`).join('')}</div></div>${last?vIncE(E):''}
 ${E.q?`<h2>公開討論会</h2><p class="big">司会者が問いかける。「${DEB[G.s%2][0]}」</p>${Object.entries(DEB[G.s%2][1]).map(([k,v])=>ch('deb',k,v,`${STN[k]}　${rl(rate({s:k,d:3}))}`)).join('')}`:
 left>0&&E.av&&aidWhy()?vAid():left>0?`<h2>次の一手</h2><p class="mu">同じ手は効き目が落ちます。相手が狙う層に先回りすると、伸びを半分以下に抑えられます。体力 ${Math.round(G.hp)}　自己資金 ${fmt(G.own)}万円</p><div class="g2">${CAMP.map(c=>ch('cday',c.id,c.n,`${c.h2}<br>${STN[c.s]} ${Math.round(G.st[c.s])}${c.c?`　${c.c}万円`:''}${E.use[c.id]?`　効き目${Math.round(Math.pow(.62,E.use[c.id])*100)}%`:''}`,'',G.own<c.c&&c.c>0)).join('')}</div>${aidBtn()}`:`<p class="big">マイクの電源を切った。あとは、待つだけだ。</p>${btn('count','','開票を見守る')}`}</div>`}
function vCount(){const E=G.E,p=[0,.08,.24,.47,.7,.9,1][E.step],sum=E.fin.map((x,i)=>Math.max(.03,x+E.nz[i]*.22*(1-p))),tt=sum.reduce((a,b)=>a+b),tot=E.v.reduce((a,b)=>a+b),ns=[G.nm+' '+G.gv,...E.o.map(o=>o.n)],mx=E.v.indexOf(Math.max(...E.v));
 const vs=E.step>=6?E.v:sum.map(x=>Math.round(x/tt*tot*p));return`<div class="hero"><small>${(G.E.title||tp('{名長}選挙'))} 開票速報</small><h2>開票率 ${Math.round(p*100)}%</h2><p class="mu">投票率 ${pc(E.tr)}（ゲーム内の計算）</p></div><div class="pad stk">${ns.map((n,i)=>`<div class="row"><div class="av">${face(i?E.o[i-1].p:meP({sash:1}),['#ffd2c9','#c9d6f7','#cfe8d5','#e6d0e2','#f3dfb8','#c8e4e7','#dccfc3','#d5d8dd'][i])}</div><div class="x"><div class="row sp"><b>${n}</b>${(E.step>=6||(E.step>=4&&E.fin[mx]-[...E.fin].sort((a,b)=>b-a)[1]>.12))&&i==mx?'<span class="tag r">当選確実</span>':''}</div><div class="cnt"><i style="width:${vs[i]/Math.max(1,tot)*100}%;background:${COL[i]}"></i></div><span class="num">${fmt(vs[i])}票</span></div></div>`).join('')}${E.step>=6?btn('cend','','結果を受けとめる'):btn('skip','','結果まで進める','b3')}</div>`}
const vWin=()=>`<div class="cover" style="background:var(--redf)"><h1>当選</h1><p>${G.winV==null?'立候補者はあなただけだった。投票箱は開かれないまま、責任だけが手渡された。':tp('午後十時、事務所に歓声が上がった。だるまに目を入れる。もう片方の目は、公約を果たした日のために空けておく。')}</p></div><div>${scene(T(),0,meP(),{pl:plate()})}</div><div class="pad stk"><h2>${tp(`第${G.term}期 {名長} ${G.nm} ${G.gv}`)}</h2><p>${tp(`{議会}は${T().seats}議席。最大会派の{大樹}が${G.fac[0].s}議席を持つ。可決には${need()}票が必要だ。`)}</p>${btn('inaug','','初登庁する')}</div>`;
const vLose=()=>`<div class="hero"><h2>落選</h2></div><div class="pad stk"><p class="big">${G.conf?'得票は有効投票の一割に届かず、供託金は戻らない。':'事務所の電気を消すとき、壁の予定表が目に入った。明日の欄には何も書かれていない。'}</p>${G.age<72?btn('retry','',`町を歩き直し、4年後に再び立つ（${G.age+4}歳）`):''}${G.tier=='pref'&&G.past.length&&G.past[G.past.length-1].snap?ch('backcity','',`${G.past[G.past.length-1].n}選で出直す`,'4年後、元の町にもう一度立つ'):''}${btn('giveup','','政治の世界を離れる','b3')}</div>`;

/* 任期中 */
function hud(){const s=T().std/100;const m=[['支持率',G.sup,Math.round(G.sup)+'%'],['信用',G.tru,Math.round(G.tru)],['議会',G.fac.reduce((a,f)=>a+f.att*f.s,0)/T().seats],['職員',G.staff],['体力',G.hp]];return`<div class="hud"><div class="row sp"><b>${tp('{名}')}　${G.sea==3?G.y-1:G.y}年度 ${SEA[G.sea]}</b><small>${G.term}期目 残り${16-G.t}四半期</small></div><div class="ms">${m.map(x=>`<div>${x[0]}<b class="num">${x[2]||Math.round(x[1])}</b>${bar(x[1])}</div>`).join('')}</div></div>`}
const NAV=[['main','執務室'],['pol','公約'],['coun','議会'],['rel','庁内・報道'],['town','まち'],['me','自分']];
function vTerm(){const b=G.q.length?`<div class="pad stk">${card(G.q[0])}</div>`:({main:tMain,pol:tPol,coun:tCoun,rel:tRel,town:tTown,me:tMe}[G.tab])();
 const news=G.q[0]&&['news','vote','nc'].includes(G.q[0].k);
 return hud()+((G.q.length&&!news)||(!G.q.length&&G.tab=='main')?scene(T(),G.sea,meP(),{pl:plate(),eye:G.done.length>=3,al:tp('{市長}の執務室')}):'')+`<div class="hasnav">${b}</div>`+(G.q.length?'':`<nav><div>${NAV.map(n=>`<button data-o="tab" data-a="${n[0]}" class="${G.tab==n[0]?'on':''}">${n[1]}</button>`).join('')}</div></nav>`)}
function seatsV(r){let h='';G.fac.forEach((f,i)=>{for(let k=0;k<r[i][0];k++)h+=`<i style="background:var(--bluef)"></i>`});G.fac.forEach((f,i)=>{for(let k=0;k<r[i][1];k++)h+=`<i style="background:var(--redf)"></i>`});return`<div class="seats">${h}</div>`}
const rtab=r=>`<div class="kv">${G.fac.map((f,i)=>`<div><span>${FAC[i].n}</span><b class="num">賛${r[i][0]} 否${r[i][1]}</b></div>`).join('')}</div>`;
function card(s){
 if(s.k=='res')return`${person(s.wh)}${s.done?'<span class="stamp ok">実現</span>':''}<h2>${s.ti}</h2><p class="big">${s.tx}</p>${chips(s.ch)}${btn('adv','','次へ','b2')}`;
 if(s.k=='ev'){const e=EV.find(x=>x.id==s.id);return`${person(e.who)}<h2>${tp(e.t)}</h2><p class="big">${tp(e.x)}</p>${e.c.map((c,i)=>ch('ev',i,tp(c[0]),s.inv?pvC(c):c.length>3?`${STN[c[1].s]}　${rl(rate(c[1]))}`:'')).join('')}${s.inv?'':btn('inv','',G.ap>0?`部下に調べさせる（今期の時間を1使う／残り${G.ap}）`:'調べる時間が残っていない','b3').replace('<button',G.ap>0?'<button':'<button disabled')}`}
 if(s.k=='vote'){const r=s.r,p=s.kind=='pol';return`<h2>${p?`「${pn(s.id)}」の採決`:'新年度予算案の採決'}</h2>${seatsV(r.r)}<div class="row" style="justify-content:center"><span class="num big">賛成 ${r.y}　反対 ${r.n}${r.ch?'　議長裁決':''}</span></div><span class="stamp ${r.ok?'ok':''}">${r.ok?'可決':'否決'}</span>${rtab(r.r)}${r.ok?btn('vote','ok','実行に移す'):p?`${ch('vote','cut','修正条項を組み直して、出し直す','時間を使う。支持率も少し下がる')}${ch('vote','min',tp('{市民}に直接訴える'),`話術　${rl(rate({s:'talk',d:4}))}。議会の反発を招くことも`)}${ch('vote','sen','専決処分で押し切る','議会を通さず実行する。関係は決定的に悪くなる')}${ch('vote','aki','この公約をあきらめる','信用が下がる')}`:`${ch('vote','mod','修正に応じて可決を目指す','効果は小さくなり、少し余分にお金がかかる')}${ch('vote','zan','暫定予算でしのぐ','重点投資はなし。現場は混乱する')}`}`}
 if(s.k=='bud'){G.bd=G.bd||{f:[],m:1};const v=[[-.3,-.3,.5],[.1,.2,.1],[.6,.4,-.3]][G.bd.m];return`${person('fin')}<h2>新年度の予算案</h2><p>今年度の歳出は${yen(T().exp)}規模。自由に動かせるのは年${yen(G.free*T().std/100)}ほどです。重点を二つまで選んでください。</p><div class="g2">${Object.keys(IXN).map(k=>ch('bf',k,IXN[k],`いま ${Math.round(G.ix[k])}`,G.bd.f.includes(k)?'on':'')).join('')}</div><div class="g3">${['緊縮','堅実','積極'].map((n,i)=>ch('bm',i,n,['基金を積む','身の丈で','基金を使う'][i],G.bd.m==i?'on':'')).join('')}</div><p class="mu">票読み：賛成${est(v,{ease:.17})}票ほど（可決に${need()}票）</p>${btn('bud','','予算案を議会に出す')}`}
 if(s.k=='news'){const f=s.f;return`<div class="row sp"><h2>今期の報道</h2><span class="chip ${s.d>=0?'':'n'}">支持率 ${s.d>=0?'+':'−'}${Math.abs(s.d)}</span></div><p class="mu">実際にあったこと：${f.k=='idle'?tp('{議会}が閉会した。大きな動きはなかった。'):f.x+({pass:'が議会で可決された',rej:'が議会で否決された',done:'の事業が完了した',sen:'を専決処分した',ev:'が議論になった',rev:''}[f.k])+'。'}</p><div>${s.h.map(h=>`<div class="paper"><div class="row sp"><small>${MED.find(m=>m.k==h[0]).n}</small><span class="tag ${['u','','r'][h[1]]}">${['好意的','中立','批判的'][h[1]]}</span></div><h3>${h[2]}</h3></div>`).join('')}</div><p class="mu">同じ出来事でも、関係しだいで見出しは変わります。</p>${btn('news','read','新聞をたたむ','b2')}${ch('news','kai','会見を開いて反論する',`話術　${rl(rate({s:'talk',d:4}))}`)}${ch('news','neta','懇意の記者に別の切り口を頼む',`人脈　${rl(rate({s:'net',d:4}))}。火種が残る`)}`}
 if(s.k=='nc'){const r=s.r;return`<h2>不信任決議案</h2><p class="big">${tp('{議会}に、{市長}への不信任決議案が出された。可決には出席議員の四分の三、')}${Math.ceil(T().seats*.75)}票が必要だ。</p>${seatsV(r.r)}<div class="num big" style="text-align:center">賛成 ${r.y}　反対 ${r.n}</div><span class="stamp ${r.ok?'':'ok'}">${r.ok?'可決':'否決'}</span>${r.ok?`<p>十日以内に議会を解散しなければ、失職する。</p>${ch('nc','kai','議会を解散する','議員も全員、選挙で審判を受ける')}${ch('nc','ret','失職して、出直し選挙に立つ',tp('{市民}に直接、信を問う'))}`:btn('nc','x','議場を出る','b2')}`}
 if(NC[s.k])return NC[s.k](s);
 if(s.k=='dsg')return vDsg(s);
 if(s.k=='recall')return`${person('cit')}<h2>解職請求が成立</h2><p class="big">${tp('有権者の三分の一を超える署名が集まり、{市長}の解職を問う住民投票が行われる。過半数の賛成で、その日に職を失う。')}</p>${btn('recall','','投票結果を待つ')}`;
 return btn('adv','','次へ')}
function tMain(){const t=T(),nx=G.man.filter(i=>G.pol[i].s<4&&G.pol[i].s!=6);const sh=G.sheet;
 return`<div class="pad stk"><div class="row sp"><h2>${G.ap?'今期、何に時間を使うか':'今期の予定は埋まった'}</h2><span class="tag ${G.ap?'y':''}">残り${G.ap}回</span></div>
 ${G.ap?`${ch('tab','pol','公約を前に進める',nx.length?`${nx.length}本が手つかず、または準備中`:'すべて動きだしている')}<div class="g2">${ACT.map(a=>a.m?ch('sheet',a.id,tp(a.n),a.d,sh==a.id?'on':''):ch('act',a.id,tp(a.n),tp(a.d))).join('')}</div>
 ${sh=='coun'?`<div class="pan stk"><b>どの会派を訪ねるか</b>${G.fac.map((f,i)=>f.s?ch('act','coun|'+i,`${FAC[i].n}（${f.s}議席）`,`${f.n}代表　関係 ${Math.round(f.att)}`):'').join('')}</div>`:''}
 ${sh=='opp'?`<div class="pan stk">${OPG.filter(o=>ow(G,o.id)>=8).map(o=>`<b>${o.n}　勢い ${Math.round(ow(G,o.id))}</b>${ch('act','opp|hear|'+o.id,'言い分を聴く',`話術　${rl(rate({s:'talk',d:3}))}`)}<div class="g2">${ch('act','opp|give|'+o.id,'一部を譲る','確実だが毎年の財源が減る')}${ch('act','opp|cut|'+o.id,'切り崩す',`人脈　${rl(rate({s:'net',d:4}))}。火種が残る`)}</div>`).join('')||'<p>いまのところ、まとまった反対の動きはありません。</p>'}</div>`:''}
 ${sh=='press'?`<div class="pan stk"><b>どう付き合うか</b>${ch('act','press|kai','時間無制限の会見を開く','三社すべてと少しずつ')}${MED.map(m=>ch('act','press|solo|'+m.k,m.n+'の単独取材を受ける',`関係 ${Math.round(G[m.k])}`)).join('')}${MED.map(m=>ch('act','press|leak|'+m.k,m.n+'にだけ特ダネを渡す','支持率も上がるが、他社の反感と火種が残る')).join('')}</div>`:''}`:''}
 ${btn('end','',G.ap?'残りを使わず今期を終える':'今期を終える',G.ap?'b3':'')}</div>`}
const PS=['未着手','検討中','議会へ提出できます','否決','実施中','実現','断念'];
function tPol(){const s=T().std/100;return`<div class="pad stk"><div class="row sp"><h2>公約</h2><span class="tag ${G.ap?'y':''}">残り${G.ap}回</span></div><p class="mu">検討を重ね、議会で可決されると実施に移ります。基金は${yen(G.fund*s)}、実質公債費比率は${G.dbt.toFixed(1)}%。</p>${vCast()}${G.man.map(i=>{const P=PO(i),p=G.pol[i],R0=estR(P.v,pov(P,p));
 return`<div class="pan stk" style="gap:8px"><div class="row sp" style="align-items:flex-start"><h3>${pn(i)}</h3><span class="tag ${['','','y','r','u','g',''][p.s]}" style="flex:none">${p.s==2?'提出可':PS[p.s]}</span></div><small>${tp(P.d)}<br>${cost(P,p.cut)}${opOf(i)?`<br>反発するのは ${opOf(i).n}`:''}</small>${p.s<2?`${bar(p.pr,0)}<small>検討の進み ${Math.round(p.pr)}%</small>${ch('kent',i,'担当課と案を練る','', '',G.ap<1)}`:p.s==2?ch('dsg',i,'修正条項を組み、議会に出す',`いまの票読み：賛成${R0.lo}〜${R0.hi}票（可決に${need()}票）`,'on',G.ap<1):p.s==4?`<small>完了まで あと${p.q}四半期${p.sen?'（専決処分）':''}</small>`:''}</div>`}).join('')}</div>`}
function tCoun(){return`<div class="pad stk"><h2>${tp('{議会}')}</h2><p class="mu">定数${T().seats}（人口からの推計）。議長を除く${T().seats-1}人の過半数、${need()}票で可決。関係が悪化すると不信任決議が出ます。</p><div class="seats">${G.fac.map((f,i)=>`<i style="background:${FAC[i].c}"></i>`.repeat(f.s)).join('')}</div>${G.fac.map((f,i)=>f.s?`<div class="pan row"><div class="av">${face(f.p,FAC[i].c+'55')}</div><div class="x"><div class="row sp"><b><span style="color:${FAC[i].c}">●</span> ${FAC[i].n}</b><span class="num">${f.s}議席</span></div><small>${f.n}代表　${FAC[i].d}</small>${bar(f.att)}<small>関係 ${Math.round(f.att)}　${f.att>65?'味方':f.att>48?'是々非々':f.att>34?'距離がある':'敵対'}</small></div></div>`:'').join('')}<h2>反対勢力</h2><p class="mu">公約が可決され、実現するたびに力をつけます。勢いが35を超えると、次の選挙で対立候補を立てます。${G.term>2?`${G.term}期目に入り、多選への批判も強まっています。`:''}</p>${OPG.filter(o=>ow(G,o.id)>=8).sort((a,b)=>ow(G,b.id)-ow(G,a.id)).map(o=>{const w=ow(G,o.id);return`<div class="pan stk" style="gap:6px"><div class="row sp"><b>${o.n}</b><span class="tag ${w>34?'r':''}">${w>60?'激しい':w>34?'対立候補を準備':w>=25?'活動中':'くすぶる'}</span></div><small>${o.d}</small><div class="bar lo"><i style="width:${w}%"></i></div><small>勢い ${Math.round(w)}</small></div>`}).join('')||'<p>まとまった反対の動きはありません。</p>'}</div>`}
function tRel(){const w=v=>v>65?'良好':v>48?'ふつう':v>33?'冷えている':'険悪';return`<div class="pad stk"><h2>庁内</h2><div class="pan stk" style="gap:8px"><div class="row sp"><b>職員との信頼</b><span class="num">${Math.round(G.staff)}　${w(G.staff)}</span></div>${bar(G.staff)}<small>信頼が高いほど公約の検討が速く進み、悪い知らせが早く届きます。低いと情報漏れや内部通報が起きます。</small></div>${['staff','fin','young'].map(person).join('')}<h2>報道</h2>${MED.map(m=>`<div class="pan stk" style="gap:6px"><div class="row sp"><b>${m.n}</b><span class="num">${Math.round(G[m.k])}　${w(G[m.k])}</span></div>${bar(G[m.k])}<small>${m.d}</small></div>`).join('')}</div>`}
const kv=a=>`<div class="kv">${a.map(x=>`<div><span>${x[0]}</span><b class="num">${x[1]}</b></div>`).join('')}</div>`;
function tTown(){const t=T(),s=t.std/100;return`<div class="pad stk"><div class="row">${sil(t)}<div class="x"><small>${t.lv=='pref'?'都道府県':t.pref}</small><h2>${t.name}</h2><small>${t.agri?({都市:'都市的地域',平地:'平地農業地域',中間:'中間農業地域',山間:'山間農業地域'}[t.agri]||''):''}${t.coast?'　海に面する':''}</small></div></div>
 <h3>いまの町（ゲーム内）</h3>${kv([['人口',fmt(G.pop)+'人'],['就任時から',(G.pop>=G.pop0?'+':'−')+fmt(Math.abs(G.pop-G.pop0))+'人'],['基金の残高',yen(G.fund*s)],['毎年の自由財源',yen(G.free*s)],['実質公債費比率',G.dbt.toFixed(1)+'%']])}
 <div class="stk" style="gap:7px">${Object.keys(IXN).map(k=>`<div class="row"><span style="width:104px;font-size:15px">${IXN[k]}</span><div class="x">${bar(G.ix[k])}</div><span class="num" style="width:70px;text-align:right">${Math.round(G.ix[k])} <small>${(d=>d>0?'+'+d:d<0?'−'+-d:'±0')(Math.round(G.ix[k]-G.ix0[k]))}</small></span></div>`).join('')}</div>
 <h3>公的統計が示す${t.name}</h3>${kv([['面積',fmt(t.km2)+'km²'],['65歳以上',pc(t.o65)],['15歳未満',pc(t.u15)],['年間の出生 / 死亡',fmt(t.born)+' / '+fmt(t.died)],['転入 / 転出',fmt(t.inn)+' / '+fmt(t.out)],...(t.lv=='pref'?[]:[['昼夜間人口比率',(t.day*100).toFixed(0)+'%']]),['第1次産業',pc(t.i1)],['第2次産業',pc(t.i2)],['第3次産業',pc(t.i3)],['小学校',t.es+'校 '+fmt(t.esk)+'人'],['中学校 / 高校',t.jh+' / '+t.hs],['一般病院',t.hosp],['医師',fmt(t.doc)+'人'],['外国人住民',fmt(t.fore)+'人'],['高齢単身世帯',fmt(t.lone)],['製造品出荷額',t.manu?fmt(t.manu)+'億円':'公表値なし'],[t.lv=='pref'?'歳出規模（推計）':'歳出決算',yen(t.exp)],[t.lv=='pref'?'標準財政規模（推計）':'標準財政規模',yen(t.std)],...(t.lv=='pref'?[]:[['人件費',yen(t.jinken)]]),['財政力指数',t.fsi],['経常収支比率',t.cur+'%'],['将来負担比率',t.burden?t.burden+'%':'算定なし']])}</div>`}
const tml=()=>`<ul class="tl">${G.hist.map(h=>`<li><b>${h[0]}年<br><small>${h[1]}歳</small></b><span>${h[2]}</span></li>`).join('')}</ul>`;
function tMe(){return`<div class="pad stk"><div class="row"><div class="av" style="width:104px;height:104px">${face(meP(),'#ffd233')}</div><div class="x"><h2>${G.nm} ${G.gv}</h2><small>${G.age}歳　${BY[G.home].pref}${BY[G.home].name}出身<br>元${CAREER.find(c=>c.id==G.car).n}</small></div></div><div class="pan">${Object.keys(STN).map(k=>`<div class="row"><span style="width:62px;font-size:14px">${STN[k]}</span><div class="x">${bar(G.st[k]*10,0)}</div><span class="num" style="width:20px">${Math.round(G.st[k])}</span></div>`).join('')}</div>${kv([['家族との関係',Math.round(G.fam)],['自己資金',fmt(G.own)+'万円'],['実現した公約',G.done.length+'本']])}<h2>半生の年表</h2>${tml()}${ch('up','term','任期の途中で、さらに上を目指す','{市長}を辞職して、知事選や国政に挑む'.replace('{市長}',tp('{市長}')))}${ch('ctz','','{市長}を辞める'.replace(/\{市長\}/,tp('{市長}')))}${ch('title','','表紙に戻る','進行は保存されています')}</div>`}
function vTend(){const d=G.rec[G.rec.length-1];return`<div class="hero"><small>${G.y}年3月</small><h2>${G.term}期目の終わり</h2><p>支持率 ${Math.round(G.sup)}%　信用 ${Math.round(G.tru)}</p></div><div class="pad stk"><h3>公約 ${d[2]}本中${d[1]}本を実現</h3><ul class="tl">${G.man.map(i=>`<li style="grid-template-columns:112px minmax(0,1fr)"><span><span class="tag ${['','','y','r','u','g',''][G.pol[i].s]}">${G.pol[i].s==2?'準備どまり':PS[G.pol[i].s]}</span></span><span>${pn(i)}</span></li>`).join('')}</ul>${chips([['市民からの信用'.replace('市民',tp('{市民}')),(G.tv0<0?'−':'+')+Math.abs(G.tv0),G.tv0>=0]])}<h2>次の一歩</h2>${promNote()}${G.age<79?ch('again','',`${G.term+1}期目に挑む`,G.vow&&G.term>=G.vow?'「次で最後」の約束を破ることになる':opT(G)>34?topO().n+'が対立候補を準備している':G.term>1?'多選への批判は期を重ねるほど強くなる':'公約を立て直し、選挙で審判を受ける'):''}${ch('up','tend','さらに上を目指す',G.tier=='pref'?'国会議員、大臣、そして総理へ':'知事選、または国政へ')}${ch('fin','ret','ここで退く','後の人に託す')}</div>`}
function vEnd(){const e=epi(),t=T(),x=tp(e[1]);const o=G.end=='gov'?(G.endOk?'知事として、今度は県土の全体を背負うことになった。'.replace('県土',t.pref):'知事選には敗れた。翌朝、いつもの喫茶店で「おつかれさん」と声をかけられた。'):G.end=='nat'?(G.endOk?'永田町の廊下は長い。机の引き出しには、町の地図が一枚入っている。':'国政への挑戦は届かなかった。町の人は、少しほっとした顔をした。'):G.end=='life'?'病室の窓から、庁舎の灯りが見える。職員が交代で、議事録を読みに来てくれる。':'';
 return`<div class="cover"><small>${G.nm} ${G.gv}　${G.y-G.age}年生まれ　${G.age}歳</small><h1 style="font-size:clamp(34px,9vw,54px)">${tp(e[0])}</h1><p>${x}${o}</p></div>${G.tier=='nat'?nScene():G.term?scene(t,0,meP(),{pl:plate(),eye:G.done.length>=3}):''}<div class="pad stk">${vPast()}${G.tier!='nat'&&G.term?`<h2>${tp('{名長}')}として残したもの</h2>${kv([['在任',G.term+'期'],['実現した公約',G.done.length+'本'],['人口',`${fmt(G.pop0)} → ${fmt(G.pop)}`],['基金の残高',yen(G.fund*t.std/100)],...Object.keys(IXN).map(k=>[IXN[k],`${Math.round(G.ix0[k])} → ${Math.round(G.ix[k])}`])])}${G.done.length?`<div class="chips">${G.done.map(i=>`<span class="tag g">${pn(i)}</span>`).join('')}</div>`:''}`:''}<h2>半生の年表</h2>${tml()}${btn('make2','','別の人生を始める')}${btn('title','','表紙へ','b3')}</div>`}
OP.make2=()=>{G=null;OP.make()};
const vQuit=()=>`<div class="hero"><h2>${tp('{市長}を辞めますか')}</h2></div><div class="pad stk"><p class="big">任期の途中です。辞職すると、ここで物語が終わります。</p>${btn('quit','','辞職届を出す')}${btn('back','','執務室に戻る','b2')}</div>`;
const VW={proto:vProto,man:vMan,camp:vCamp,count:vCount,win:vWin,lose:vLose,term:vTerm,tend:vTend,end:vEnd,quitq:vQuit};
function render(top){$('#app').innerHTML=G?VW[G.ph]():D?vMake():vTitle();if(top)scrollTo(0,0);if(G&&G.ph!='end')save()}
const get=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.text()});
Promise.all([get('towns.csv'),get('prefs.csv')]).then(([x,y])=>{parse(x);parseP(y);
 const go=d=>{if(d&&d.on&&(G=fixG(load()))&&BY[G.c]){render();tick()}else{G=null;render()}};
 const h=window.claude&&window.claude.hot;if(h){try{h.snapshot(()=>({on:!!G}))}catch(e){}}
 h&&h.ready?h.ready(go):go(h&&h.data)}).catch(()=>{$('#ld').textContent='自治体データを読みこめませんでした。ページを開き直してください。'});
