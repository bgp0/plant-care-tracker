const DAY=86400000, KEY='verdant-plants-v1';
const seed=[
 {name:'Monstera',species:'Monstera deliciosa',light:'Bright',interval:7,icon:'🪴',lastWatered:Date.now()-6*DAY},
 {name:'Snake Plant',species:'Sansevieria trifasciata',light:'Low',interval:21,icon:'🌵',lastWatered:Date.now()-20*DAY},
 {name:'Golden Pothos',species:'Epipremnum aureum',light:'Medium',interval:10,icon:'🍃',lastWatered:Date.now()-11*DAY},
 {name:'Peace Lily',species:'Spathiphyllum wallisii',light:'Medium',interval:5,icon:'🤍',lastWatered:Date.now()-2*DAY},
 {name:'Fiddle Leaf Fig',species:'Ficus lyrata',light:'Bright',interval:9,icon:'🌳',lastWatered:Date.now()-3*DAY},
 {name:'ZZ Plant',species:'Zamioculcas zamiifolia',light:'Low',interval:28,icon:'🌿',lastWatered:Date.now()-10*DAY},
 {name:'Basil',species:'Ocimum basilicum',light:'Bright',interval:3,icon:'🌱',lastWatered:Date.now()-3*DAY},
 {name:'Calathea',species:'Calathea orbifolia',light:'Medium',interval:6,icon:'🦚',lastWatered:Date.now()-1*DAY},
];
let plants;
try{plants=JSON.parse(localStorage.getItem(KEY))||structuredClone(seed)}catch{plants=structuredClone(seed)}
const $=id=>document.getElementById(id);
const save=()=>localStorage.setItem(KEY,JSON.stringify(plants));
const daysLeft=p=>Math.ceil((p.lastWatered+p.interval*DAY-Date.now())/DAY);
function status(p){const d=daysLeft(p);return d<=0?['due',d===0?'Water today':`Overdue by ${-d}d`]:d<=2?['soon',`Water in ${d}d`]:['ok',`Water in ${d}d`]}
function render(){
 const q=$('search').value.toLowerCase(), f=$('filter').value;
 const shown=plants.filter(p=>(f==='all'||p.light===f)&&(p.name+' '+p.species).toLowerCase().includes(q));
 const due=plants.filter(p=>daysLeft(p)<=0).length, soon=plants.filter(p=>daysLeft(p)>0&&daysLeft(p)<=2).length;
 $('stats').innerHTML=[[plants.length,'Plants tracked'],[due,'Need water now'],[soon,'Due within 2 days'],[plants.length-due-soon,'Happy & hydrated']]
  .map(([n,l])=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('');
 $('grid').innerHTML=shown.map(p=>{const[cls,label]=status(p);const i=plants.indexOf(p);
  return `<article class="card"><div class="icon">${p.icon||'🪴'}</div><h3>${p.name}</h3><p class="species">${p.species||''}</p>
  <div class="meta">☀️ ${p.light} light<br>💧 Every ${p.interval} days<br>🗓️ Last watered ${new Date(p.lastWatered).toLocaleDateString()}</div>
  <p><span class="badge ${cls}">${label}</span></p><button data-water="${i}">💧 Mark watered</button></article>`}).join('');
 $('empty').hidden=shown.length>0;
 document.querySelectorAll('[data-water]').forEach(b=>b.onclick=()=>{plants[+b.dataset.water].lastWatered=Date.now();save();render()});
}
$('search').oninput=render;$('filter').onchange=render;
$('toggleForm').onclick=()=>$('addForm').hidden=!$('addForm').hidden;
$('addForm').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
 plants.push({name:d.get('name'),species:d.get('species'),light:d.get('light'),interval:+d.get('interval'),icon:'🪴',lastWatered:Date.now()});
 save();e.target.reset();$('addForm').hidden=true;render()};
render();
