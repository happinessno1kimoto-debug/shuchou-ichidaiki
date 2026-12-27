// 現職の支持率と、街の大きさに応じた候補者の数
// 同じ年の同じ選挙では同じ相手。敗れたときは、勝った候補が次の現職になる
function inbOf(c){const k=c+'|'+G.y,b=G.inb;if(b&&b.k==k)return b;const o=b&&b.c==c?b:null,p=o?{...o.p,a:o.p.a+4}:newP(null,ri(48,69)),tm=o?o.tm+1:ri(1,4);
 return G.inb={k,c,p,n:o?o.n:pname(p),tm,open:p.a>77||tm>6||R()<(o?.08:.14)?1:0,sup:cl(ri(30,75)-(tm>3?5:0),24,75)}}
const inbB=s=>s>50?(s-50)*.56:(s-50)*.34;
// 大きな街は有力な候補が集まり、支持を失った現職は足場が崩れる
const bigB=t=>t.lv=='pref'?(t.pop>=4e6?3:0):t.pop>=1e6?4:t.pop>=5e5?3:t.pop>=2e5?1.5:0,ownB=s=>s<54?(s-54)*.5:0;
const supT=s=>s>=62?['厚い支持。正面から崩すのは難しい','r']:s>=46?['評価は割れている。戦い方しだい','y']:['不満が広がっている。新人に追い風','g'];
// 相手候補の数。大きな街ほど増え、現職が弱いと名乗りを上げる人が増える
function rivN(t,s){const p=t.pop;let n=t.lv=='pref'?p<1500000?ri(2,3):p<4000000?ri(3,4):p<1e7?ri(4,6):ri(6,7):p<15000?1:p<50000?ri(1,2):p<200000?ri(2,3):p<500000?3:p<1000000?ri(3,5):ri(5,6);if(p>=50000&&s!=null)n+=s<42?1:s>66?-1:0;return cl(n,1,7)}
const incBar=(t,s,x)=>`<div class="row sp"><b>${t}</b><b class="num">${Math.round(s)}%</b></div>${bar(s,42)}<small>${x}</small>`;
function vInb(c){const t=BY[c];if(G.inc&&c==G.c)return`<div class="pan stk" style="gap:6px">${incBar('現職（あなた）の支持率',G.sup,G.sup>=62?'追い風の選挙。対立候補は出にくい':G.sup>=46?'勝敗は公約と選挙戦しだい':'厳しい選挙。対立候補が増えやすい')}</div>`;
 const b=inbOf(c);return b.open?`<div class="pan"><b>現職は今期で引退</b><p>${b.n}氏が${b.tm}期で退く。新人どうしの争いになる。</p></div>`:`<div class="pan row"><div class="av" style="flex:none">${face(b.p,'#c9d6f7')}</div><div class="x stk" style="gap:5px"><small>${t.lv=='pref'?'現職の知事':'現職'}　${b.n}　${b.tm}期</small>${incBar('現職の支持率',b.sup,supT(b.sup)[0])}</div></div>`}
// 選挙戦の画面に出す
function vIncE(E){const i=E.inc,N=G.N,L=[];if(i)L.push(i.open?`<b>現職は引退。新人どうしの争い</b>`:incBar(i.me?`現職（あなた）の${i.lb||'支持率'}`:`現職 ${i.n}の支持率`,i.sup,i.me?(i.lb?'選挙区での足場の固さ':'支持率は、選挙戦の出発点になる'):supT(i.sup)[0]+(i.sup<46?'。弱点を突く手がよく効く':i.sup>=62?'。弱点を突く手は効きにくい':'')));
 if(E.kind=='nat'&&N.pty!=4){const g=N.pty==N.gov.m||N.gov.co.includes(N.pty);L.push(incBar('内閣支持率',N.ap,Math.abs(N.ap-43)<4?'風はほとんどない':(N.ap>43)==g?`${g?'与党':'野党'}のあなたに追い風`:`${g?'与党':'野党'}のあなたに逆風`))}
 return L.length?`<div class="pan stk" style="gap:6px">${L.join('')}<small>候補者は${E.o.length+1}人</small></div>`:''}
