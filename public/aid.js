// 国政選挙で、自分の選挙区を離れて別の候補者の応援に入る
const clp=(v,a,b)=>Math.max(a,Math.min(b,v));
const AIDT=[{id:'sin',b:.36,n:'接戦の新人',d:'勝てば同志が大きく増える'},{id:'dou',b:.46,n:'同志の現職',d:'勝てば同志と党内の信頼。落ちれば同志を失う'},{id:'omo',b:.6,n:'逆風の党重鎮',d:'勝てば党内に大きな貸しができる'},{id:'rin',b:.48,n:'隣の選挙区の候補',d:'移動が短く、自分の選挙区にも声が届く'}];
const aidWhy=()=>{const N=G.N;return N.pty==4?'':N.pm?'総理大臣として':N.lead?'党の代表として':N.post&&['min','kan'].includes(N.post.k)?N.post.n+'として':N.fame>=50?'全国に知られた顔として':G.E&&G.E.prop?'比例の候補として':''};
const aidPow=k=>{const N=G.N;return clp(.05+N.fame*.0021+G.st.talk*.008+(N.pm?(N.ap-42)*.005:N.lead||N.post?.03:0),-.12,.34)*Math.pow(.6,k)};
const aidP=a=>clp(a.p,.03,.97);
// 選挙ごとに候補者を用意する。名字が重なる相手は、ここで直す
function aidSet(){const E=G.E;if(!E||E.kind!='nat')return;if(!E.nmok){E.nmok=1;const u=[G.nm];E.o.forEach(o=>{if(u.includes(o.n.split(' ')[0]))o.n=pname(o.p,u);u.push(o.n.split(' ')[0])})}
 if(!E.aid){const u=[G.nm,...E.o.map(o=>o.n.split(' ')[0])],me=T().pref,pr=PREF().filter(p=>p!=me).sort(()=>R()-.5);E.aid=AIDT.map((t,i)=>{const p=newP(null,t.id=='sin'?ri(31,45):t.id=='omo'?ri(66,76):ri(42,62)),n=pname(p,u);u.push(n.split(' ')[0]);return{t:t.id,f:p,n,w:t.id=='rin'?me:pr[i],p0:t.b+(R()-.5)*.16,k:0}});E.aid.forEach(a=>a.p=a.p0)}}
function vAid(){const E=G.E;aidSet();return`<h2 id="aidh" style="scroll-margin-top:12px">誰の応援に入るか</h2><p class="mu">${aidWhy()}、${T().name}を離れて応援に入ります。1手を使い、その間は相手候補が地元で伸びます。地盤（いま${Math.round(G.N.jib)}）が厚いほど、留守でも崩れにくくなります。</p>${aidList()}${G.N.pm&&G.N.ap<42?'<small>内閣支持率が低いと、総理の応援はかえって票を減らすことがあります。</small>':''}${btn('aidx',0,'自分の選挙区に戻る','b3')}`}
const aidList=()=>{const E=G.E;aidSet();return`${E.aid.map((a,i)=>{const t=AIDT.find(x=>x.id==a.t),g=aidPow(a.k),to=clp(a.p+g,.03,.97);return`<button class="ch row" data-o="aid" data-a="${i}" style="text-align:left"><span class="av" style="flex:none">${face(a.f,'#c9d6f7')}</span><span class="x"><b>${a.n}</b>　${a.w}　${PTY[G.N.pty].s}<small class="mu">${t.n}。${t.d}<br>当選の見込み ${Math.round(aidP(a)*100)}% → ${Math.round(to*100)}%${a.k?`　応援${a.k}回`:''}</small></span></button>`}).join('')}`};
const aidBtn=()=>{const E=G.E;if(E.kind!='nat')return'';aidSet();const w=aidWhy(),n=E.aid.reduce((a,x)=>a+x.k,0);return w?ch('aidx',1,'別の候補者の応援に行く',`${w}、仲間の選挙区へ入る。自分の票は動かないが、当選させれば同志や党内の信頼が増える${G.N.h=='衆'?'。党全体の議席にも効く':''}${n?`<br>これまでに応援${n}回`:''}`):''};
OP.aidx=v=>{G.E.av=+v;render();if(+v){const h=document.getElementById("aidh");h&&h.scrollIntoView()}};
OP.aid=i=>{const E=G.E,N=G.N,a=E.aid[+i];if(!a||E.day>=E.days||!aidWhy())return;const g=aidPow(a.k),nr=a.t=='rin';a.p=clp(a.p+g*(.85+R()*.3),.03,.97);a.k++;E.av=0;G.hp=cl(G.hp-(nr?4:7));N.fame=cl(N.fame+1.2);if(N.h=='衆')N.wv=(N.wv||0)+(g>0?.0035:-.002);
 const nm=a.n.split(' ')[0],hd=`${a.w}で${nm}候補を応援`,sc=g<=0?'総理が来たと聞いて、足を止める人より、足を速める人が多かった。':a.k>1?'二度目の応援に、陣営の若い人が泣いていた。':pk(['駅前の広場が人で埋まった。握手の列は、信号三つ先まで続いた。','選挙カーの上でマイクを渡すと、候補者の手が震えていた。','「わざわざ来てくれた」と、商店街の人が次々に出てきた。']),ps=`${nm}候補の当選の見込みは${Math.round(aidP(a)*100)}%に。`;
 if(E.prop){if(g>0)E.ex+=.01;if(nr)N.jib=cl(N.jib+1.5);E.day++;E.log.push([hd,sc+'<br>'+ps]);return render(1)}
 const h=1.3-N.jib*.008,rv=E.o[E.nx.i];E.sg[E.nx.i+1][E.nx.k]+=5*h;E.o.forEach(x=>x.b+=R()*1.7*h);E.me+=.5;if(nr)E.sg[0]=E.sg[0].map(v=>v+1.4);E.day++;
 E.log.push([hd,`${sc}<br>${ps}その間、地元では${rv.n.split(' ')[0]}が${SEGS[E.nx.k].n}を固めた。`]);
 plan();if(E.day==3&&!E.deb){E.deb=1;E.q=1}render(1)};
// 開票のあと、応援した候補者の結果をまとめる
function aidRes(){const N=G.N,L=(G.E.aid||[]).filter(a=>a.k);if(!L.length)return;const s={},ad=(o)=>{for(const k in o)s[k]=(s[k]||0)+o[k]},pr=N.pm?'uni':'par';let w=0,tx='';
 L.forEach(a=>{const ok=R()<aidP(a);w+=ok;ad(ok?{sin:{ally:5},dou:{ally:3,[pr]:3},omo:{ally:1,[pr]:8},rin:{ally:2,jib:4}}[a.t]:{sin:{},dou:{ally:-2},omo:{[pr]:-2},rin:{}}[a.t]);tx+=`${a.w}の${a.n.split(' ')[0]}候補は${ok?'当選':'落選'}。`});
 hist(`${L.length}人の応援に入り、${w}人が当選`);return res('応援の結果',tx+(w==L.length?'夜中まで、お礼の電話が鳴り続けた。':w?'電話の向こうで笑う人と、黙りこむ人がいた。':'事務所をたたむ人たちに、かける言葉が見つからなかった。'),nfx(s))}
