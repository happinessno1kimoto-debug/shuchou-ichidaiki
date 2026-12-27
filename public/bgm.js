// 音楽。ボタンを押したときに鳴りはじめ、場面で曲が替わる。画面を隠すと止まる
// calm 執務室と人生の節目、campaign 選挙、council 採決と政局、win 当選と総理就任
{
const on=()=>{try{return localStorage.getItem('kubichoBgm')!=='off'}catch(e){return mem}};let mem=true,now='';
const A={};
const COUNCIL=['dsg','vote','nc','recall','bud','ndsg','nvote','down'];
const track=()=>{if(!G)return'calm';const s=G.q&&G.q[0],p=G.ph;
 if(p=='camp'||p=='pcamp'||p=='count')return'campaign';if(p=='win'||p=='nwin')return'win';
 if((p=='term'||p=='nat')&&s){if(s.k=='race'||s.k=='disq')return'campaign';if(s.k=='desi'||s.pho)return'win';if(COUNCIL.includes(s.k)||s.id=='hyak')return'council'}
 return'calm'};
const hush=k=>{for(const n in A)if(n!=k)A[n].pause()};
const play=()=>{if(!on()||document.hidden)return hush();const k=track();if(!A[k]){A[k]=new Audio(`bgm-${k}.mp3`);A[k].loop=true}hush(k);if(k!=now&&k=='win')A[k].currentTime=0;now=k;if(A[k].paused){const r=A[k].play();if(r)r.catch(()=>{})}};
const put=()=>{const b=document.createElement('button');b.className='mus';b.dataset.bgm='1';b.textContent='♪';b.setAttribute('aria-label',on()?'音楽を止める':'音楽を流す');b.setAttribute('aria-pressed',on());($('.hud .ms')||$('#app')).append(b)};
const base=render;render=function(top){base(top);put()};
document.addEventListener('click',e=>{const m=e.target.closest('[data-bgm]');if(m){const v=!on()||!Object.values(A).some(x=>!x.paused);mem=v;try{localStorage.setItem('kubichoBgm',v?'on':'off')}catch(x){}document.querySelectorAll('.mus').forEach(x=>x.remove());put();now=now||'calm';play()}else if(now||(e.target.closest('[data-o]')&&(G||D)))play()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush();else if(now)play()});
window.BGMS=A;
}
