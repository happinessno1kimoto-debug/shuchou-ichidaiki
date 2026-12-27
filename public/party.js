// 離党、移籍、入党、引き抜き、離党勧告（国会議員のあいだ）
const MVR=[{id:'sei',n:'政策の違いを訴える',s:'pol',d:'党に反対票を投じたことがあるか、党内評価が低いと説得力が増す'},{id:'jimo',n:'地元のためだと説く',s:'net',d:'後援会を一軒ずつ回る。地盤が厚いほど通じる'},{id:'pos',n:'役職を約束させてから移る',s:'talk',d:'移った先ですぐ役職に就く。受け入れは渋られ、地元の目も厳しい'}];
const mvLock=i=>{const N=G.N;return i<4&&N.h=='衆'&&N.pty!=4&&(N.pr??(G.nw==2))};
const mvWait=()=>{const N=G.N;return N.mq==null?0:Math.max(0,4-(N.q-N.mq))};
const govN=()=>{const N=G.N;return[N.gov.m,...N.gov.co].reduce((a,i)=>a+N.seat[i],0)};
const pDist=(a,b)=>Math.hypot(...PTY[a].v.map((v,k)=>v-PTY[b].v[k]));
function mvAcc(s){const N=G.N,i=s.p;if(i==4)return 1;const g=[N.gov.m,...N.gov.co].includes(i);return cl(.26+(N.rel[i]-50)*.013+(N.fame-40)*.006+(N.jib-45)*.005+N.win*.02-(N.mv||0)*.1-(i==0?.06:0)+(g&&govN()<233?.15:0)+(s.woo?.42:0)-(s.why=='pos'?.14:0)+(s.fo?.1:0),.03,.95)}
function mvPub(s){const N=G.N,r=MVR.find(x=>x.id==s.why);if(!r)return 0;const b=r.id=='sei'?(N.vs||N.par<34?.14:-.06):r.id=='jimo'?(N.jib-50)*.006:-.12;return cl(rate({s:r.s,d:3})+b,.08,.95)}
const mvCost=s=>{const N=G.N;return N.pty==4?1.5:(s.p==4?4:4+pDist(N.pty,s.p)*3.2)+(N.mv||0)*3+(N.lead?5:0)};
const pct=x=>Math.round(x*100)+'%';
OP.mvl=()=>{if(G.ap<1||G.N.pm||mvWait())return;G.q=[{k:'mvl'}];render(1)};
NC.mvl=()=>{const N=G.N,no=N.pty==4;return`<h2>${no?'党に入る':'離党・移籍を考える'}</h2><p class="big">${no?'後ろ盾のない議席は、身軽で、心細い。':`${PTY[N.pty].n}の名札を外すと、何が残るか。夜の議員宿舎で、紙に書き出してみた。`}</p>
 ${[0,1,2,3,4].filter(i=>i!=N.pty).map(i=>{const l=mvLock(i);return ch('mvp',i,i==4?'離党して無所属になる':PTY[i].n+(no?'に入る':'へ移る'),i==4?'党の縛りが消える。代表選、入閣、比例での復活当選もなくなる':l?'比例での復活当選のため、次の総選挙まで移れません':`${[N.gov.m,...N.gov.co].includes(i)?'与党':'野党'}　${vecT(PTY[i].v)}　信頼${Math.round(N.rel[i])}　受け入れの見込み ${pct(mvAcc({p:i}))}`,'',l)}).join('')}
 <small>受け入れの見込みは、相手の党との信頼、知名度、地盤、当選回数で上がり、党を移るたびに下がります。信頼は「国会と政局」の協議で積めます。${no?'':mvLock(0)?'比例代表で当選した議員は、その選挙で争った別の党へ移ると議席を失う決まりが、実際の国会法にもあります。':'離れた党は、次の選挙であなたの選挙区に対抗馬を立てます。'}</small>${btn('disno','','いまは動かない','b3')}`};
OP.mvp=i=>{G.q[0]={k:'mv',p:+i,why:null,fo:0};render(1)};
OP.mvw=w=>{G.q[0].why=w;render()};OP.mvf=f=>{G.q[0].fo=+f;render()};
NC.mv=s=>{const N=G.N,no=N.pty==4,a=mvAcc(s),b=mvPub(s),c=mvCost(s),R0=MVR.filter(r=>!(s.p==4&&r.id=='pos'));return`<h2>${s.p==4?PTY[N.pty].n+'を離れ、無所属へ':PTY[s.p].n+(no?'に入る':'へ移る')}</h2>
 <h3>有権者にどう説明するか</h3>${R0.map(r=>ch('mvw',r.id,r.n,`${r.d}　${STN[r.s]} ${Math.round(G.st[r.s])}`,s.why==r.id?'on':'')).join('')}
 ${no?'':`<h3>同志はどうするか</h3><div class="g2">${ch('mvf',0,'一人で動く','同志の多くと別れる',s.fo?'':'on')}${ch('mvf',1,'同志を誘う',N.ally<6?'同志6人以上が必要':`成功率 ${pct(rate({s:'net',d:3}))}。漏れると話が壊れやすい`,s.fo?'on':'',N.ally<6)}</div>`}
 <div class="pan stk" style="gap:7px">${s.p==4?'':`<div class="row sp"><span>受け入れの見込み</span><b class="num">${pct(a)}</b></div>`}<div class="row sp"><span>地元が納得する見込み</span><b class="num">${s.why?pct(b):'説明を選ぶ'}</b></div><div class="row sp"><span>地盤への影響</span><b class="num">納得で −${Math.round(c*.45)}　反発で −${Math.round(c*1.5)}</b></div>${N.post?`<small>いまの職（${N.post.n}）は辞めることになります。</small>`:''}${N.lead?'<small>党の代表も降りることになります。</small>':''}${s.p==4||no?'':'<small>断られると話が漏れ、いまの党での評価が大きく下がります。</small>'}</div>
 <button class="btn" data-o="mvgo" ${s.why?'':'disabled'}>${s.p==4?'離党届を出す':no?'入党を申し込む':'移籍を申し入れる'}</button>${btn('disno','','思いとどまる','b3')}`};
// 議席を動かす。k は自分を含む人数
function mvSeat(f,t,k){const N=G.N,me=N.h=='衆'?'seat':'up',ot=me=='seat'?'up':'seat';const mv=(h,n)=>{n=Math.max(0,Math.min(n,N[h][f]-1));N[h][f]-=n;N[h][t]+=n};const o=Math.round((k-1)*N[ot][f]/Math.max(1,N.seat[f]+N.up[f]));mv(me,k-o);mv(ot,o)}
function mvDo(s,o={}){const N=G.N,f=N.pty,t=s.p,gf=[N.gov.m,...N.gov.co],b=govN(),ps=N.post,c=mvCost(s);let fol=0,tx='';
 if(f!=4){if(s.fo&&s.fok)fol=Math.round(Math.min(N.ally*.5,(N.seat[f]+N.up[f])*.3));else if(s.fo)fol=Math.round(N.ally*.08);N.ally=fol+(N.ally-fol)*.15;N.rel[f]=cl(Math.min(N.rel[f],o.kick?18:24)-fol*.2);N.ast=f;N.mv=(N.mv||0)+1}
 mvSeat(f,t,fol+1);N.pty=t;N.lead=0;N.lc=0;N.rc=null;N.post=null;N.mq=N.q;N.vs=0;N.lq=ri(2,7);
 if(t!=4){N.par=cl(32+N.fame*.12+(N.rel[t]-50)*.15+Math.min(fol,30)*.5+(s.why=='pos'?6:0)-(N.mv||0)*2);if(s.why=='pos'){N.post=inGov()?{k:'fuku',n:pk(MIN).replace('担当大臣','担当副大臣').replace(/([^副])大臣$/,'$1副大臣')}:{k:'sha',n:'党の政策責任者'}}}
 const ok=o.kick?1:R()<mvPub(s);const e=nfx({jib:-c*(o.kick?.6:ok?.45:1.5),fame:f==4?2:4+Math.min(fol,20)*.3,clean:s.why=='pos'?-1:0});
 hist(f==4?`${PTY[t].n}に入党`:t==4?(o.kick==2?`${PTY[f].n}を除名され、無所属に`:`${PTY[f].n}を離党し、無所属に`):`${PTY[f].n}を離党し、${PTY[t].n}へ移る`+(fol?`。同志${fol}人が続く`:''));
 if(f!=4)tx+=fol>2?`離党届の束を、二人がかりで幹事長室に運んだ。同志${fol}人が、同じ朝に席を移した。`:s.fo?`離党届は${fol?fol+1+'枚':'一枚'}だけだった。「一緒に行く」と言った仲間の多くは、電話に出なかった。`:'離党届を出し、廊下を一人で歩いた。壁の歴代代表の写真が、いつもより長く続いていた。';else tx+='入党届に名前を書いた。議場の席が、端から真ん中へ少しだけ動いた。';
 if(!o.kick&&f!=4)tx+=ok?'地元の集会では二時間、質問に答え続けた。最後に「あなたに入れたんだ、党にじゃない」と声が上がった。':'地元の事務所には「裏切り者」と書かれた手紙が届いた。支援者の椅子が、半分空いていた。';
 if(N.post)tx+=`約束どおり、${N.post.n}の椅子が用意されていた。`;
 const a=govN();if(b>=233&&a<233&&gf.includes(f)){N.ap=cl(N.ap-11);tx+=`これで与党は${a}議席となり、過半数を割った。内閣が大きく揺らいでいる。`}else if(b<233&&a>=233){N.ap=cl(N.ap+5);tx+=`あなたたちが加わり、与党は${a}議席で過半数に届いた。`}
 else if(ps&&ps.k=='min')N.ap=cl(N.ap-3);
 G.q=[res(f==4?'入党':t==4?(o.kick==2?'除名':'離党'):'移籍',tx,e),...G.q.slice(1).filter(z=>!['race','offer','woo','kick'].includes(z.k)&&!(z.k=='nev'&&NEV.find(v=>v.id==z.id).ro=='min'))];render(1)}
OP.mvgo=()=>{const N=G.N,s=G.q[0];if(!s.why||N.pm||(mvLock(s.p)))return;if(!s.woo){if(G.ap<1)return;G.ap--}if(s.fo){s.fok=chk({s:'net',d:3})}
 if(R()<mvAcc(s)-(s.fo&&!s.fok?.2:0)||s.p==4)return mvDo(s);
 N.mq=N.q;const no=N.pty==4;hist(`${PTY[s.p].n}への${no?'入党':'移籍'}を断られる`);G.q[0]=res('断られた',no?'「検討します」と言われてから、三週間、電話は鳴らなかった。':`先方の幹部は茶を一口飲み、首を横に振った。翌朝、その面会は新聞に載っていた。${PTY[N.pty].n}の控え室で、誰も目を合わせない。`,nfx({par:-14,fame:-2}));render(1)};
/* 引き抜きの誘いと離党勧告 */
function ptyTurn(dis){const N=G.N;if(N.pm||N.lead||dis)return;const no=N.pty==4;
 if(!no&&N.par<20&&N.q-(N.kq??-9)>4&&R()<.6){N.kq=N.q;return q({k:'kick'})}
 if(mvWait()||mvLock(0)||N.q-(N.wq??-3)<6)return;const c=[0,1,2,3].filter(i=>i!=N.pty&&N.rel[i]>=(no?46:56)).sort((a,b)=>N.rel[b]-N.rel[a])[0];if(c!=null&&N.fame>30&&R()<(no?.4:.22)){N.wq=N.q;q({k:'woo',p:c})}}
NC.woo=s=>{const N=G.N,no=N.pty==4;return`<h2>${PTY[s.p].n}からの誘い</h2><p class="big">${no?'「一人では、質問時間も数分でしょう。うちなら席を用意できます」。喫茶店の奥で、幹部が名刺を裏返した。':'地下駐車場で、見覚えのある幹部が待っていた。「あなたの考えは、うちのほうが近い。同じことを思っている人は、党内に何人もいる」。'}</p><p>${PTY[s.p].d}。${[N.gov.m,...N.gov.co].includes(s.p)?'いまの与党。':'いまは野党。'}</p>${ch('woo','go','話を進める','受け入れの見込みは大きく上がる。説明と同志のことを考える')}${no?'':ch('woo','tell','断って、党に報告する','党内評価が上がり、相手の信頼は下がる')}${ch('woo','no','丁重に断る','相手との信頼は残る')}`};
OP.woo=a=>{const N=G.N,i=G.q[0].p;if(a=='go')G.q[0]={k:'mv',p:i,why:null,fo:0,woo:1};else if(a=='tell'){N.rel[i]=cl(N.rel[i]-14);G.q[0]=res('義理を通す','幹事長は黙って聞き、最後に一度だけ頭を下げた。',nfx({par:7}))}else{N.rel[i]=cl(N.rel[i]+3);G.q[0]=res('名刺だけが残る','「気が変わったら」と渡された名刺を、引き出しの奥にしまった。',[])}render(1)};
NC.kick=()=>{const N=G.N;return`<h2>離党の勧告</h2><p class="big">党の規律を守る委員会に呼ばれた。長い机の向こうに九人。「党の決定に従えないなら、ご自身で判断してほしい」。</p><p>党内評価は<b>${Math.round(N.par)}</b>。</p>${ch('kick','sorry','謝罪し、党に残る','党内評価が戻る。地元には弱腰に映る')}${ch('kick','out','離党届を出す','無所属になる。地盤の傷は浅い')}${ch('kick','fight','処分を受けて立つ',`話術　${rl(rate({s:'talk',d:5}))}。失敗すると除名`)}`};
OP.kick=a=>{const N=G.N;if(a=='sorry')G.q[0]=res('残る','頭を下げている間、机の木目を数えていた。',nfx({par:17,jib:-5,fame:-2}));else if(a=='out')return mvDo({p:4,why:'sei',fo:0},{kick:1});else if(chk({s:'talk',d:5}))G.q[0]=res('処分は見送り','「首長は、住民の声を持ち帰るのが仕事でした。いまも同じです」。二人が、小さくうなずいた。',nfx({par:12,fame:7,jib:4}));else return mvDo({p:4,why:'sei',fo:0},{kick:2});render(1)};
const mvBtn=()=>{const N=G.N,w=mvWait();return N.pm?'':ch('mvl','',N.pty==4?'党に入る':'離党・移籍を考える',w?`前の動きから間もない。あと${w}四半期は動けません`:'時間を1使う（考えるだけなら減りません）','',w||G.ap<1)};
