// 比例代表での立候補。衆議院は党の名簿順位、参議院は全国での名前の票で当落が決まる
const hiS=()=>{const N=G.N;return Math.round(N.par+(N.pm||N.lead?30:N.post&&['min','kan'].includes(N.post.k)?8:0)+Math.min(N.win,8)*1.5-(N.pc||0)*8)};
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
OP.hiend=()=>{const N=G.N;N.pc=(N.pc||0)+1;N.jib=cl(N.jib-10);natRes(R()<hiP(G.E.ex))};
