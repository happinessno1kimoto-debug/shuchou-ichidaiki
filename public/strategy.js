// 考えるための道具: 修正条項と票読み、財政の見通し、公約の組み合わせ、事前調査
const NC={};
const bs=i=>i.split('#')[0];
const FACW=['事業と地元の仕事','筋道と公平さ','暮らしと福祉','検証と効率','住民への説明'];
function vDsg(s){const P=PO(s.id),p=G.pol[s.id],A=AMO(s.am),R0=estR(P.v,pov(P,p,s.am)),n=need(),k=p.cut*A.cut,u=T().std/100,c1=P.c1*k*A.c1,c2=(val(P.c2,T())+A.c2)*k,poor=G.fund<c1,bn=G.dbt>=18,mid=R0.lo>=n?'可決の見込み':R0.hi<n?'このままでは否決':'読み切れない';
 return`<small>${tp('{議会}')}に出す前の詰め</small><h2>${pn(s.id)}</h2><div class="pan stk" style="gap:9px"><div class="row sp"><span class="big"><b>賛成 ${R0.lo}〜${R0.hi}票</b>　可決に${n}票</span><span class="tag ${R0.lo>=n?'g':R0.hi<n?'r':'y'}">${mid}</span></div>${G.fac.map((f,i)=>f.s?`<div><div class="row sp" style="font-size:14px"><span><b style="color:${FAC[i].c}">●</b> ${FAC[i].n}　${FACW[i]}を重視</span><b class="num">${R0.x[i][0]}〜${R0.x[i][1]} / ${R0.x[i][2]}</b></div><div class="bar" style="display:flex"><i style="width:${R0.x[i][0]/Math.max(1,R0.x[i][2])*100}%;border-radius:0"></i><i style="width:${(R0.x[i][1]-R0.x[i][0])/Math.max(1,R0.x[i][2])*100}%;opacity:.4;border-radius:0"></i></div></div>`:'').join('')}<small>薄い部分は読めない票です。今期その会派を訪ねていると、票読みが正確になります。</small></div>
 <h3>修正条項を二つまで付ける</h3>${AMEND.map(a=>ch('am',a.id,a.n,a.d,s.am.includes(a.id)?'on':'')).join('')}
 <p>着手 <b>${yen(c1*u)}</b>　毎年 <b>${c2>=0?yen(c2*u):yen(-c2*u)+'の節約'}</b>　完了まで${P.q+A.q}四半期　効果${Math.round(k*100)}%</p>
 ${btn('sub','0',poor?'基金が足りない':'基金を使って議会に出す').replace('<button',poor?'<button disabled':'<button')}${c1>=.6?ch('sub','1','地方債で着手費をまかなう',bn?'実質公債費比率が18%以上のため、借りられません':'基金は減らないが、返済が毎年の財源を削る','',bn):''}${btn('dno','','まだ出さない（時間は減りません）','b3')}`}
// 5年先までの基金。all なら残りの公約もすべて実行した場合
function proj(all){let f=G.fund,r=G.free;const o=[];G.man.forEach(i=>{const p=G.pol[i],P=PO(i),c=val(P.c2,T())*p.cut;if(p.s==4&&c<0)r-=c;if(all&&p.s<4){f-=P.c1*p.cut;r-=c}});for(let k=0;k<5;k++){f+=r;r=Math.max(.2,r-.22-T().o65*.75);o.push(f)}return o}
function vCast(){const a=proj(0),b=proj(1),u=T().std/100,m=Math.max(1,...a,...b),y=(G.sea==3?G.y:G.y+1);const row=(v,c)=>`<div class="bar" style="height:12px"><i style="width:${cl(v/m*100,0,100)}%;background:${c}"></i></div>`;const x=b.findIndex(v=>v<0);
 return`<details class="pan" open><summary>基金の見通し</summary><div class="stk" style="gap:7px">${a.map((v,i)=>`<div class="row" style="font-size:14px"><span class="num" style="width:44px">${y+i}</span><div class="x" style="display:grid;gap:2px">${row(v,'var(--blue)')}${row(b[i],'var(--red)')}</div><span class="num" style="width:78px;text-align:right">${yen(b[i]*u)}</span></div>`).join('')}<small><b style="color:var(--blue)">青</b>はいまのまま、<b style="color:var(--red)">赤と金額</b>は残りの公約をすべて実行した場合。${x>=0?`<b>${y+x}年度に底をつきます。</b>順番、規模、節約になる公約との組み合わせを考えてください。`:'災害や事件で急に減ることもあります。'}</small></div></details>`}
// 組み合わせ
const cmbOf=ids=>{const h=ids.map(bs);return COMBO.filter(c=>h.includes(c[0])&&h.includes(c[1]))};
const cGood=c=>Object.values(c[3]).reduce((a,b)=>a+b,0)>0;
function vCombo(){const have=[...G.man,...G.done],L=cmbOf(have).filter(c=>G.man.some(i=>[c[0],c[1]].includes(bs(i)))&&!G.cmb.includes(c[2]));const hint=COMBO.filter(c=>cGood(c)&&!G.cmb.includes(c[2])&&G.man.some(i=>bs(i)==c[0]||bs(i)==c[1])&&!L.includes(c)).slice(0,2);
 return`<div class="pan stk" style="gap:7px"><b>公約の組み合わせ</b>${L.map(c=>`<div class="row" style="gap:8px"><span class="tag ${cGood(c)?'g':'r'}" style="flex:none">${cGood(c)?'相乗':'矛盾'}</span><span>${c[2]}</span></div>`).join('')}${hint.map(c=>{const o=G.man.some(i=>bs(i)==c[0])?c[1]:c[0];return POL.some(p=>p.id==o&&(!p.ok||p.ok(T())))?`<small>「${tp(PO(o).n)}」を加えると相乗効果があります。</small>`:''}).join('')}${L.length||hint.length?'':'<small>相性のよい公約は両方実現すると追加の効果が出ます。矛盾する公約は信用を失います。</small>'}</div>`}
function combo(id){cmbOf(G.done).filter(c=>[c[0],c[1]].includes(bs(id))&&!G.cmb.includes(c[2])).forEach(c=>{G.cmb.push(c[2]);const g=cGood(c),e=fx(c[3]);hist(`公約が${g?'かみ合う':'ぶつかる'}。「${c[2]}」`);q(res(g?'公約がかみ合った':'公約がぶつかった',g?`「${c[2]}」。別々に進めてきた二つの約束が、一つの成果になった。`:`「${c[2]}」。両方を約束したのは、あなただ。`,e,g?'young':'press'))})}
// 事前調査: 選択肢の効果を矢印で見せる
const PVL={...STN,...IXN,sup:'支持率',tru:'信用',staff:'職員',np:'新聞',tv:'放送',wb:'ネット',med:'報道',hp:'体力',fam:'家族',coun:'議会',all:'公約の検討',mny:'基金',free:'毎年の財源',own:'自己資金',soc:'移住',risk:'火種',optop:'反対勢力',opall:'反対勢力',jib:'地盤',fame:'知名度',par:'党内評価',ally:'同志',ap:'内閣支持率',eco:'経済',dip:'外交',fis:'財政',uni:'党の結束',ach:'実績',cabx:'閣僚の交代'};
const PVS={mny:5,free:14,soc:8,own:.01,pol:4,grit:4,talk:4,net:4,clean:4,ach:4};
const pv=o=>Object.keys(o).filter(k=>o[k]&&(PVL[k]||/^f\d$/.test(k))).map(k=>{const v=o[k]*(PVS[k]||1),n=Math.abs(v)>=9?3:Math.abs(v)>=4?2:1;return(PVL[k]||FAC[k[1]].n)+(v>0?'▲':'▼').repeat(n)}).join(' ')||'目立った変化なし';
const pvC=c=>c.length>3?`${STN[c[1].s]}で成功率${Math.round(rate(c[1])*100)}%<br>成功 ${pv(c[2])}<br>失敗 ${pv(c[4])}`:pv(c[1]);
OP.inv=()=>{if(G.ap>0){G.ap--;G.q[0].inv=1;render()}};
