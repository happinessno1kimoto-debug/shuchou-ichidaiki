// 絵: 人物の似顔絵、執務室からの眺め、自治体の形
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=(r,a)=>a[Math.floor(r()*a.length)];
// 似顔絵 p={s:種,g:'m'|'f',a:年齢,w:服}
function face(p,bg,cls=''){
 const r=rnd(p.s*7919+13),sk=pick(r,['#f6cfae','#efbf98','#e5ad84','#f9dac0']),sd='#00000018';
 const base=pick(r,['#1d1a1c','#2b211d','#3a2a22','#191d26']),hc=p.a>66?'#d9d9d6':p.a>54?'#8d8b8a':base;
 const st=Math.floor(r()*5),gl=r()<(p.a>50?.5:.3),w=26+r()*4,ey=49+r()*2,mo=r();
 const suit=p.w||pick(r,['#26324d','#3b3f46','#5a2f3b','#2c4a43','#6a5138','#474a78']),tie=pick(r,['#d8402c','#2f62d9','#d49b22','#1f8a6d','#8a3d7c']);
 let h='',back='';
 if(p.g=='f'){
  if(st==0)back=`<path d="M20 50Q16 14 50 13Q84 14 80 50L83 80Q50 90 17 80Z" fill="${hc}"/>`;
  else if(st==1)back=`<path d="M21 48Q18 14 50 14Q82 14 79 48Q82 66 74 70L26 70Q18 66 21 48Z" fill="${hc}"/>`;
  else if(st==2)back=`<circle cx="50" cy="13" r="10" fill="${hc}"/><ellipse cx="50" cy="38" rx="30" ry="25" fill="${hc}"/>`;
  else if(st==3)back=`<path d="M18 46Q14 12 50 12Q86 12 82 46Q90 58 80 66Q70 72 50 70Q30 72 20 66Q10 58 18 46Z" fill="${hc}"/>`;
  else back=`<ellipse cx="50" cy="40" rx="31" ry="28" fill="${hc}"/><path d="M76 40Q92 54 82 78Q74 66 72 50Z" fill="${hc}"/>`;
  h=st%2?`<path d="M23 46Q24 20 52 20Q78 22 77 46Q70 32 58 30Q40 40 23 46Z" fill="${hc}"/>`:`<path d="M23 47Q22 20 50 20Q78 20 77 47Q74 34 64 31Q50 36 36 31Q26 35 23 47Z" fill="${hc}"/>`;
 }else{
  if(p.a>58&&st<2)h=`<path d="M23 54Q19 34 29 30Q26 42 26 54ZM77 54Q81 34 71 30Q74 42 74 54Z" fill="${hc}"/>`;
  else if(st==0)h=`<path d="M22 48Q18 16 50 15Q82 16 78 48L74 38Q70 30 40 30Q29 33 26 40Z" fill="${hc}"/>`;
  else if(st==1)h=`<path d="M23 44Q22 18 50 17Q78 18 77 44Q74 30 50 29Q26 30 23 44Z" fill="${hc}"/>`;
  else if(st==2)h=`<path d="M22 48Q16 20 38 14Q74 8 80 34Q80 42 77 48Q74 36 66 32Q46 34 34 26Q28 34 25 48Z" fill="${hc}"/>`;
  else if(st==3)h=`<path d="M22 46Q18 26 28 20L32 12L40 16L48 9L55 15L65 11L68 19Q82 24 78 46Q74 33 62 30L54 34L46 29L36 33Q27 36 22 46Z" fill="${hc}"/>`;
  else h=`<path d="M22 50Q16 16 48 14Q86 14 78 50L75 40Q66 38 60 28Q48 38 27 38Z" fill="${hc}"/>`;
 }
 const old=p.a>55?`<path d="M32 60q3 3 5 6M68 60q-3 3-5 6M42 36h16" fill="none" stroke="#0003" stroke-width="1.3"/>`:'';
 const mouth=mo<.4?'<path d="M42 65Q50 72 58 65" fill="none" stroke="#8c3b32" stroke-width="2.2" stroke-linecap="round"/>':mo<.7?'<path d="M43 67h14" stroke="#8c3b32" stroke-width="2.2" stroke-linecap="round"/>':'<path d="M41 64Q50 76 59 64Z" fill="#fff" stroke="#8c3b32" stroke-width="1.6"/>';
 const body=p.w=='work'?`<path d="M8 104Q10 82 36 78L50 88L64 78Q90 82 92 104Z" fill="#7f9bb0"/><path d="M36 78L50 104L64 78L58 76L50 84L42 76Z" fill="#fff"/>`:
  `<path d="M8 104Q10 82 36 78L64 78Q90 82 92 104Z" fill="${suit}"/><path d="M38 77L50 104L62 77Z" fill="#fff"/>`+(p.g=='f'?`<path d="M36 78L50 100L46 104L30 82ZM64 78L50 100L54 104L70 82Z" fill="#0002"/>`:`<path d="M47 82h6l2 22h-10Z" fill="${tie}"/><path d="M36 78L48 104H38L28 82ZM64 78L52 104H62L72 82Z" fill="#0003"/>`);
 const sash=p.sash?`<path d="M22 80L34 78L78 104H56Z" fill="#fff"/><path d="M24 81L58 104M33 78.5L75 104" stroke="#e3371e" stroke-width="1.8"/>`:'';
 return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-hidden="true">${bg?`<rect width="100" height="100" fill="${bg}"/>`:''}${back}<path d="M42 66h16v16q-8 7-16 0Z" fill="${sk}"/><path d="M42 72q8 8 16 0v5q-8 7-16 0Z" fill="#0002"/>${body}${sash}<ellipse cx="${50-w}" cy="51" rx="4.5" ry="7" fill="${sk}"/><ellipse cx="${50+w}" cy="51" rx="4.5" ry="7" fill="${sk}"/><path d="M${50-w} 42Q${50-w} 20 50 20T${50+w} 42V52Q${49+w} 66 62 74Q50 82 38 74Q${51-w} 66 ${50-w} 52Z" fill="${sk}"/><path d="M58 21Q${50+w} 24 ${50+w} 42V52Q${49+w} 66 62 74Q56 78 50 79Q68 66 66 44Q66 30 58 21Z" fill="${sd}"/>${h}<g fill="#221c1c"><ellipse cx="39" cy="${ey}" rx="2.6" ry="3.4"/><ellipse cx="61" cy="${ey}" rx="2.6" ry="3.4"/></g><path d="M33 ${ey-8}q6-3 11 0M56 ${ey-8}q5-3 11 0" fill="none" stroke="${p.a>66?'#9a9896':base}" stroke-width="2.2" stroke-linecap="round"/><path d="M50 52q3 5-1 6" fill="none" stroke="#0004" stroke-width="1.5"/>${gl?`<g fill="#fff3" stroke="#2b2b33" stroke-width="1.8"><rect x="30" y="${ey-6}" width="17" height="12" rx="5"/><rect x="53" y="${ey-6}" width="17" height="12" rx="5"/><path d="M47 ${ey}h6"/></g>`:''}${old}${mouth}</svg>`;
}
// 自治体の形
const shapeD=s=>(s||'').split(' ').filter(Boolean).map(p=>'M'+(p.match(/.{4}/g)||[]).map(q=>q.slice(0,2)+' '+q.slice(2)).join('L')+'Z').join('');
const sil=(t,c='currentColor',cls='sil')=>`<svg class="${cls}" viewBox="-3 -3 105 105" aria-hidden="true"><path d="${shapeD(t.sil)}" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
// 執務室からの眺め。町の統計で街並みが変わる
function scene(t,sea,p,o={}){
 const r=rnd(+t.c*31+7),S=[['#a8dcf5','#ffe3ea','#8fc46a','#f7b6c8'],['#3fa9ee','#c9efff','#4ea84a','#2f8f45'],['#f7b267','#ffe9c4','#c78b35','#d6502b'],['#b9cbe0','#eef4fa','#dfe8ee','#a9bccb']][sea];
 let g='';const W=400,hz=118;
 g+=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S[0]}"/><stop offset="1" stop-color="${S[1]}"/></linearGradient><clipPath id="wn"><rect x="0" y="0" width="400" height="152"/></clipPath></defs><g clip-path="url(#wn)"><rect width="400" height="152" fill="url(#sk)"/><circle cx="318" cy="${sea==1?24:36}" r="13" fill="#fff" opacity=".85"/>`;
 for(let i=0;i<3;i++){const x=20+i*130+r()*40,y=18+r()*26;g+=`<path d="M${x} ${y}q8-12 20-5q12-10 22 3q14 0 10 9h-54q-8-2 2-7Z" fill="#fff" opacity=".75"/>`}
 if(t.mt||t.flat<.45){let d='M0 '+hz,x=0;while(x<W){const w=50+r()*60,h=34+r()*(t.mt?48:18);d+=`Q${x+w*.3} ${hz-h*.4} ${x+w*.5} ${hz-h}Q${x+w*.7} ${hz-h*.5} ${x+w} ${hz-10}`;x+=w}
  g+=`<path d="${d}V152H0Z" fill="${sea==3?'#c4d2e2':'#7ea6c4'}"/>`;let e='M0 '+hz;x=-20;while(x<W){const w=60+r()*70,h=20+r()*24;e+=`Q${x+w/2} ${hz-h*1.5} ${x+w} ${hz-4}`;x+=w}g+=`<path d="${e}V152H0Z" fill="${S[3]}" opacity=".85"/>`}
 if(t.coast)g+=`<rect y="${hz-8}" width="400" height="50" fill="#2b7fb8"/><path d="M0 ${hz-2}h70M110 ${hz+3}h60M230 ${hz-1}h90M340 ${hz+4}h50" stroke="#fff" stroke-width="1.4" opacity=".6"/><path d="M262 ${hz-9}h26l-5 7h-16Z" fill="#fff"/><path d="M273 ${hz-9}v-9l9 9Z" fill="#e3371e"/>`;
 g+=`<path d="M0 ${hz+(t.coast?10:0)}Q120 ${hz-6+(t.coast?12:0)} 400 ${hz+(t.coast?12:2)}V152H0Z" fill="${S[2]}"/>`;
 const n=Math.round(8+t.did*20),big=Math.min(78,6+Math.log10(Math.max(1000,t.pop))*t.did*13);
 for(let i=0;i<n;i++){const x=r()*395,u=r(),tall=t.did>.3&&u<.25+t.did*.6,w=tall?11+r()*14:13+r()*8,h=tall?14+r()*big:8+r()*4,y=hz+6+r()*8,c=pick(r,['#f4f1ea','#dfe5ee','#c8d3e2','#f2d9c4','#aebccf']);
  if(tall){g+=`<path d="M${x} ${y}v${-h}h${w}v${h}Z" fill="${c}"/><path d="M${x+w*.62} ${y}v${-h}h${w*.38}v${h}Z" fill="#0000001f"/>`;for(let k=4;k<h-4;k+=6)g+=`<path d="M${x+2} ${y-h+k}h${w*.52}" stroke="#5d7ea6" stroke-width="2" stroke-dasharray="2.2 1.8"/>`}
  else g+=`<path d="M${x} ${y}v${-h}h${w}v${h}Z" fill="${c}"/><path d="M${x-2} ${y-h}l${w/2+2}-6l${w/2+2} 6Z" fill="${pick(r,['#4a5a78','#a8482f','#3f6f63','#5b4a42'])}"/>`}
 if(t.i1>.06||t.did<.3)for(let i=0;i<5;i++)g+=`<path d="M${i*88-20} 152L${i*88+10} ${hz+17}h60L${i*88+58} 152Z" fill="${['#a9cf62','#5fae3e','#e2b93d','#f3f7fa'][sea]}" opacity=".9"/><path d="M${i*88+4} 152L${i*88+26} ${hz+17}M${i*88+30} 152L${i*88+46} ${hz+17}" stroke="#0002" stroke-width="1.5"/>`;
 if(sea==0)for(let i=0;i<16;i++)g+=`<circle cx="${r()*400}" cy="${r()*145}" r="1.8" fill="#ffb7cc"/>`;
 if(sea==3)for(let i=0;i<26;i++)g+=`<circle cx="${r()*400}" cy="${r()*145}" r="${1+r()*1.4}" fill="#fff"/>`;
 g+='</g>';
 // 窓枠と室内
 g+=`<path d="M0 0H400V7H0ZM0 146H400V154H0ZM128 0h6v150h-6ZM266 0h6v150h-6Z" fill="#e9e4da"/><path d="M131 0h3v150h-3ZM269 0h3v150h-3ZM0 151H400V154H0Z" fill="#0002"/><rect y="154" width="400" height="66" fill="#c9bfae"/>`;
 g+=`<path d="M0 0h34q-4 70-22 150H0Z" fill="#8f2d22"/><path d="M12 0h8q-2 80-10 150H4Q12 70 12 0Z" fill="#0003"/>`;
 // 自治体旗
 g+=`<path d="M352 20v176" stroke="#a7812f" stroke-width="4"/><circle cx="352" cy="17" r="5" fill="#d9b04a"/><path d="M350 26Q322 32 300 25L304 84Q326 92 350 84Z" fill="#1f49b6"/><path d="M350 26Q340 29 334 29L336 88Q344 87 350 84Z" fill="#0002"/><g transform="translate(309 36) scale(.36)"><path d="${shapeD(t.sil)}" fill="#fff"/></g>`;
 // だるま
 g+=`<g transform="translate(74 158)"><ellipse cx="0" cy="26" rx="20" ry="4" fill="#0003"/><path d="M-19 8Q-20-14 0-15Q20-14 19 8Q18 26 0 27Q-18 26-19 8Z" fill="#e3371e"/><path d="M8-14Q20-8 19 8Q18 26 0 27Q14 16 12 0Q12-8 8-14Z" fill="#0002"/><ellipse cx="0" cy="1" rx="13" ry="9.5" fill="#fbeedd"/><circle cx="-5.5" cy="0" r="4" fill="#fff"/><circle cx="5.5" cy="0" r="4" fill="#fff"/><circle cx="-5.5" cy="0" r="2.4" fill="#1b1512"/>${o.eye?'<circle cx="5.5" cy="0" r="2.4" fill="#1b1512"/>':''}<path d="M-7 17h14M0 12v11" stroke="#f3c64a" stroke-width="2.4"/></g>`;
 g+=`<svg x="146" y="66" width="108" height="118" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet">${face(p,'').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`;
 g+=`<path d="M0 184H400V220H0Z" fill="#6d4326"/><path d="M0 184H400V189H0Z" fill="#94613a"/><path d="M168 178h64l5 9h-74Z" fill="#f7f4ec"/><path d="M286 172h34v13h-34Z" fill="#fff"/><path d="M288 175h30M288 179h24" stroke="#8b93a3" stroke-width="1.4"/><path d="M283 180h40v5h-40Z" fill="#e8e2d2"/><path d="M168 194h64v15h-64Z" fill="#1d1d22"/><text x="200" y="205.5" text-anchor="middle" font-size="10" font-weight="700" fill="#f3e3b0">${o.pl||''}</text>`;
 return `<svg class="scene" viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${o.al||''}">${g}</svg>`;
}
