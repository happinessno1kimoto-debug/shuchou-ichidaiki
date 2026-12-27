// 比例代表での立候補。衆議院は党の名簿順位、参議院は全国での名前の票で当落が決まる
const hiS=()=>{const N=G.N;return Math.round(N.par+(N.pm||N.lead?30:N.post&&['min','kan'].includes(N.post.k)?8:0)+Math.min(N.win,8)*1.5-(N.pc||0)*8+(N.hb||0))};
const hiNeed=()=>G.N.h=='衆'?58:50;
const hiRank=()=>{const s=hiS();return s>=92?['名簿1位',.94]:s>=74?['名簿の上位',.79]:['名簿の中ほど',.52]};
const hiTail=()=>{const N=G.N;return(N.pty==N.gov.m||N.gov.co.includes(N.pty)?(N.ap-43)*.007:(44-N.ap)*.005)};
const hiP=(e=0)=>{const N=G.N;return clp((N.h=='衆'?hiRank()[1]+hiTail():.16+N.fame*.0085+(hiS()-50)*.004+hiTail())+e,.05,.97)};
// 国政選挙の入口。選挙区か比例かを選ぶ
function goElec(){const N=G.N;if(N.pty==4)return natCamp();G.ph='nat';G.q=[{k:'how'}];render(1)}
NC.how=()=>{const N=G.N,s=hiS(),n=hiNeed(),ok=s>=n,sh=N.h=='衆';return`<h2>どちらで立候補するか</h2><p class="big">${ok?`選挙対策の責任者が、二枚の紙を机に置いた。「${sh?'選挙区':'地元の選挙区'}と比例、どちらで戦いますか」。`:'選挙対策の責任者が首を振った。「比例の名簿は、もう埋まっています」。'}</p>
 ${ch('how','s',`${T().name}の${sh?'小':''}選挙区で出る`,`地盤（いま${Math.round(N.jib)}）がものを言う。勝てば地盤を保てる${sh?'。惜敗なら比例で復活することもある':''}`)}
 ${ch('how','h','比例代表で出る',ok?(sh?`${PTY[N.pty].n}の${hiRank()[0]}。当選の見込み ${pct(hiP())}`:`全国で名前を書いてもらう。当選の見込み ${pct(hiP())}`)+'<br>地元を離れるため地盤が下がり、当選しても次の選挙まで他の党へ移れない':`党の推薦が足りません。いま${s}、必要なのは${n}`,'',!ok)}
 <div class="pan stk" style="gap:6px"><b>党の推薦　${s} / ${n}</b>${bar(s)}<small>党内評価${Math.round(N.par)}に、当選回数（1回につき1.5、8回まで）、大臣と幹事長は8、党の代表と総理は30を加えます。${N.pc?`前回も比例だったため${N.pc*8}引かれています。`:'続けて比例で出ると、そのたびに8下がります。'}${sh?'74以上で名簿の上位、92以上で1位です。':'参議院は、知名度が高いほど当選しやすくなります。'}</small></div>`};
OP.how=a=>{G.q=[];if(a=='s')return natCamp();const N=G.N;if(hiS()<hiNeed())return;G.own-=300;N.ast=null;G.E={kind:'nat',prop:1,o:[],day:0,days:N.h=='衆'?5:6,log:[],ex:0,rk:hiRank()[0],title:`${N.h}議院選挙 比例代表`};aidSet();G.ph='pcamp';hist(`${N.h}議院選挙に${PTY[N.pty].n}の比例代表${N.h=='衆'?`（${hiRank()[0]}）`:''}で立候補`);render(1)};
VW.pcamp=()=>{const E=G.E,N=G.N,left=E.days-E.day,l=E.log[E.log.length-1];return`<div class="cover"><small>${left>0?`残り${left}手`:'運動期間が終わりました'}</small><h2>${E.title}</h2><p>${PTY[N.pty].n}　${N.h=='衆'?E.rk:'全国で名前を訴える'}</p><b>自分の当選の見込み ${pct(hiP(E.ex))}</b>${bar(hiP(E.ex)*100)}</div><div class="pad stk">${l?`<div class="pan"><b>${l[0]}</b><p>${l[1]}</p></div>`:''}
 ${left>0?`<h2>次の一手</h2><p class="mu">守る選挙区がない分、全国を回れます。体力 ${Math.round(G.hp)}</p>${ch('hi','tour','全国を遊説する','党への票を掘り起こす。自分の当選の見込みと知名度が上がる')}${ch('hi','jimo','地元に顔を出す','下がる地盤を食い止める')}${ch('hi','yasu','移動の車で眠る','体力を戻す')}<h2>候補者の応援に入る</h2>${aidList()}`:`<p class="big">最後の駅で、マイクを置いた。あとは、党の名前と自分の名前を書いた人の数だ。</p>${btn('hiend','','開票を見守る')}`}</div>`};
const hiGain=(E,v)=>{const u=E.tu=(E.tu||0)+1;E.ex+=v*Math.pow(.75,u-1)};
OP.hi=a=>{const E=G.E,N=G.N;if(E.day>=E.days)return;E.day++;let t;if(a=='tour'){const k=chk({s:'talk',d:3});hiGain(E,k?(N.h=='衆'?.045:.06):.012);N.fame=cl(N.fame+(k?2.5:.5));G.hp=cl(G.hp-7);if(N.h=='衆')N.wv=(N.wv||0)+(k?.004:.001);t=['全国遊説',k?pk(['五つの県を二日で回った。最後の町では、駅の階段まで人が立っていた。','「比例はこの党に」と書かれた手作りの板を、子どもが掲げていた。']):'雨の駅前で、傘の波は足早に通りすぎた。']}
 else if(a=='jimo'){E.jm=(E.jm||0)+1;N.jib=cl(N.jib+5/E.jm);G.hp=cl(G.hp-4);t=['地元へ','「今回は、うちの名前を書けないのか」。後援会長は、そう言ってから笑った。']}
 else{G.hp=cl(G.hp+14);t=['ひと眠り','目が覚めると、三つ先の県だった。']}
 E.log.push(t);render(1)};
OP.hiend=()=>{const N=G.N;N.pc=(N.pc||0)+1;N.jib=cl(N.jib-10);const w=R()<hiP(G.E.ex);N.hb=0;natRes(w)};
/* ---------- 首長からの初めての国政選挙。名の知れた人には、党が比例の席を用意する ---------- */
const famN=()=>Math.round(cl((G.tier=='pref'?46:22)+(G.tv+G.wb-100)*.15+Math.min(G.done.length,12)*1.2+Math.max(0,G.term-1)*1.5+Math.max(0,G.sup-50)*.3+(['ath','tal'].includes(G.car)?12:0)));
const FAM0=45,FAM1=60,promOf=(p,h)=>{const r=G.prom;return r&&G.abs<=r.t&&r.p==p&&(!h||r.h==h)?r:null};
// 比例で出られるか。0 なし、1 名簿の中ほど、2 名簿の上位
const hi1=(p,h)=>p==null||p==4?0:promOf(p,h)?2:famN()>=FAM1+(p==0?4:0)?2:famN()>=FAM0+(p==0?4:0)?1:0;
function vHi1(){const k=G.npk;if(k.p==null||k.p==4)return'';const l=hi1(k.p,k.h),sh=k.h=='衆',f=famN();return`<h3>どちらで出るか</h3><div class="g2">${ch('np','r|s','選挙区','地元の票で戦う。地盤を保てる',k.r=='h'&&l?'':'on')}${ch('np','r|h','比例代表',l?(promOf(k.p,k.h)?'約束どおり、席が用意されている。':'')+(sh?`名簿の${l>1?'上位':'中ほど'}。`:'全国で名前を書いてもらう。')+'当選しても次の選挙まで党を移れない':`全国的な知名度${FAM0+(k.p==0?4:0)}以上か、党からの誘いが必要（いま${f}）`,k.r=='h'&&l?'on':'',!l)}</div>`}
const promNote=()=>{const r=G.prom;return r&&G.abs<=r.t?`<div class="pan"><b>${PTY[r.p].n}との約束</b><p>この任期を終えたら、${r.h}議院の比例代表に名簿の席を用意する。「さらに上を目指す」で${PTY[r.p].n}と${r.h}議院を選ぶと使えます。</p></div>`:''};
// 任期中の引き抜き。支持と知名度が高いほど声がかかる
function scout(){const f=famN();if(G.t<4||G.t>15||G.sup<55||f<38||G.age>72||(G.prom&&G.abs<=G.prom.t)||G.abs-(G.sco??-9)<11)return;if(R()<.09+Math.max(0,f-42)*.007){G.sco=G.abs;const h=G.age>=30&&R()<.5?'参':'衆';q({k:'sco',p:pk(f>=55?[0,0,1,1,2,3]:[1,1,2,2,3]),h})}}
NC.sco=s=>{const P=PTY[s.p];return`<h2>${P.n}からの引き抜き</h2><p class="big">${tp(`閉庁後の{市長}室に、党の選挙対策の責任者が一人で来た。「{市長}の名前は、もう{県}の外でも通じます。次の${s.h}議院選挙、比例の${s.h=='衆'?'名簿の上位に':'候補として'}席を用意します。選挙区は要りません」。`)}</p><p>${P.d}。全国的な知名度は<b>${famN()}</b>。</p>${ch('sco','go',tp('{市長}を辞めて、誘いを受ける'),`任期の途中で辞職し、すぐに${s.h}議院の比例選挙へ。信用が下がる`)}${ch('sco','wait','任期を終えるまで待ってもらう',`話術　${rl(rate({s:'talk',d:3}))}。うまくいけば、任期の終わりに比例の席が残る`)}${ch('sco','no','公表して断る','信用と支持率が上がる')}`};
OP.sco=a=>{const s=G.q[0],P=PTY[s.p];if(a=='go'){hist(`${P.n}の誘いを受ける`);G.prom={p:s.p,h:s.h,t:G.abs};G.npk={h:s.h,p:s.p,r:'h'};return OP.goNat(1)}
 if(a=='wait'){const ok=chk({s:'talk',d:3});if(ok)G.prom={p:s.p,h:s.h,t:G.abs+17-G.t};hist(ok?`${P.n}と、任期後の比例での立候補を約束`:`${P.n}の誘いは流れる`);G.q[0]=res(ok?'一枚の紙':'話は流れた',ok?'「約束を守る人だと分かって、なお欲しくなりました」。責任者は手帳の頁を破り、日付と名前を書いて置いていった。':'「選挙は、待ってくれません」。翌週、別の人の名前が新聞に載った。',ok?[['比例の席','任期の終わりまで',true]]:[])}
 else G.q[0]=res('ここに残る','「やり残した仕事があります」。会見の最後の一言が、夕方のニュースで流れた。',fx({tru:4,sup:3}));render(1)};
