const $=s=>document.querySelector(s);
let mem={},K='hairwash-days';
function load(){try{return new Set(JSON.parse(localStorage.getItem(K)||'[]'))}catch(e){return new Set(mem.v||[])}}
function save(){try{localStorage.setItem(K,JSON.stringify([...days]))}catch(e){mem.v=[...days]}}
let days=load(),now=new Date(),y=now.getFullYear(),m=now.getMonth();
const iso=(a,b,c)=>a+'-'+String(b+1).padStart(2,'0')+'-'+String(c).padStart(2,'0');
const todayKey=()=>{const n=new Date();return iso(n.getFullYear(),n.getMonth(),n.getDate())};
$('.dow').innerHTML='SMTWTFS'.split('').map(d=>'<div>'+d+'</div>').join('');
function show(id){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('on',p.id===id))}
function render(){
 $('#mon').textContent=new Date(y,m,1).toLocaleString('en',{month:'long',year:'numeric'});
 const first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),tk=todayKey();let h='';
 for(let i=0;i<first;i++)h+='<div class="d e"></div>';
 for(let d=1;d<=n;d++){const k=iso(y,m,d);h+=`<button class="d${days.has(k)?' w':''}${k===tk?' t':''}" data-k="${k}">${d}</button>`}
 $('#grid').innerHTML=h;
 const arr=[...days].sort(),last=arr[arr.length-1];
 const mc=arr.filter(k=>k.startsWith(iso(y,m,1).slice(0,7))).length;
 let gaps=[];for(let i=1;i<arr.length;i++)gaps.push((new Date(arr[i])-new Date(arr[i-1]))/864e5);
 const avg=gaps.length?(gaps.reduce((a,b)=>a+b)/gaps.length).toFixed(1)+' days':'—';
 const ago=last?Math.round((new Date(tk)-new Date(last))/864e5):null;
 $('#stat').innerHTML=`<div><span>Last wash</span> ${last||'—'}</div><div><span>Days since</span> ${ago===null?'—':ago}</div><div><span>This month</span> ${mc}</div><div><span>Avg gap</span> ${avg}</div>`;
}
function toggle(k){days.has(k)?days.delete(k):days.add(k);save();render()}
$('#grid').onclick=e=>{const b=e.target.closest('.d');if(b&&b.dataset.k)toggle(b.dataset.k)};
$('#prev').onclick=()=>{m--;if(m<0){m=11;y--}render()};
$('#next').onclick=()=>{m++;if(m>11){m=0;y++}render()};
$('#tod').onclick=()=>{const n=new Date();y=n.getFullYear();m=n.getMonth();days.add(todayKey());save();render()};
$('#back').onclick=()=>show('title');
function act(a){
 if(a==='cal'){render();show('calpage')}
 else if(a==='today'){const n=new Date();y=n.getFullYear();m=n.getMonth();days.add(todayKey());save();render();show('calpage')}
 else $('#bye').style.display='flex';
}
const btns=[...document.querySelectorAll('#menu button')];let si=0;
function sel(i){si=(i+btns.length)%btns.length;btns.forEach((b,j)=>b.classList.toggle('sel',j===si))}
btns.forEach((b,i)=>{b.onclick=()=>{sel(i);act(b.dataset.a)};b.onmouseenter=()=>sel(i)});
document.onkeydown=e=>{if(!$('#title').classList.contains('on'))return;
 if(e.key==='ArrowDown')sel(si+1);else if(e.key==='ArrowUp')sel(si-1);else if(e.key==='Enter')act(btns[si].dataset.a)};
