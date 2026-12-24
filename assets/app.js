
const $=id=>document.getElementById(id);
function theme(){document.body.classList.toggle('dark',localStorage.bcTheme=='dark')}
function toggleTheme(){localStorage.bcTheme=document.body.classList.contains('dark')?'light':'dark';theme()}
theme();
const samples={classic:"Apple,Banana,Cat,Dog,Eagle,Fish,Goat,Horse,Igloo,Jungle,Kite,Lion,Moon,Night,Ocean,Piano,Queen,River,Sun,Tiger,Umbrella,Violin,Whale,Xylophone,Yellow,Zebra,Star,Cloud,Rain,Snow",classroom:"Add,Subtract,Multiply,Divide,Read,Write,Spell,Count,Shape,Color,Letter,Number,Story,Poem,Song,Draw,Paint,Listen,Speak,Think,Learn,Play,Share,Help,Kind,Friend,School,Book,Pencil,Desk",birthday:"Cake,Balloon,Candle,Gift,Party,Music,Dance,Smile,Photo,Friend,Family,Happy,Wish,Surprise,Confetti,Streamer,Cupcake,Present,Cheers,Fun,Laugh,Game,Prize,Toast,Memory,Joy,Sweet,Bright,Festive,Star","baby-shower":"Baby,Bottle,Diaper,Rattle,Stroller,Blanket,Onesie,Pacifier,Crib,Toy,Book,Booties,Milk,Nap,Giggle,Cuddle,Shower,Gift,Cake,Photo,Family,Love,Sweet,Tiny,Soft,Cozy,Happy,Welcome,Celebrate,Name","wedding-shower":"Bride,Groom,Ring,Vows,Love,Cake,Flowers,Photo,Dance,Toast,Gift,Home,Kitchen,Travel,Honeymoon,Promise,Family,Friend,Smile,Celebrate,Heart,Forever,Joy,Party,Music,Memory,Sweet,Blessing,Future,Union",holiday:"Holiday,Party,Feast,Family,Friend,Gift,Music,Lights,Toast,Cake,Photo,Game,Prize,Smile,Cheer,Joy,Memory,Welcome,Celebrate,Season,Gathering,Table,Dessert,Drink,Laugh,Fun,Star,Sparkle,Warm,Cozy"};
function entries(){let mode=$('mode')?.value;if(mode=='number')return Array.from({length:75},(_,i)=>String(i+1));let raw=$('words').value.split(/[\n,]+/).map(s=>s.trim()).filter(Boolean);let dup=raw.filter((v,i)=>raw.indexOf(v)!=i);$('count').textContent=raw.length+' entries'+(dup.length?' • duplicates: '+[...new Set(dup)].join(', '):'');return [...new Set(raw)]}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let r=new Uint32Array(1);crypto.getRandomValues(r);let j=r[0]%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function generate(){let size=+$('size').value,n=Math.min(100,Math.max(1,+$('num').value||1)),free=$('free').checked&&size%2==1,need=size*size-(free?1:0),pool=entries(),mode=$('mode').value;
if(mode!='number'&&pool.length<need){$('msg').textContent='Need at least '+need+' unique entries, you have '+pool.length;return}
let seen=new Set(),out='';
for(let c=0;c<n;c++){let cells,tries=0;
do{tries++;if(mode=='number'&&size==5){cells=[];for(let col=0;col<5;col++){let colNums=shuffle(Array.from({length:15},(_,i)=>String(col*15+i+1))).slice(0,5);for(let row=0;row<5;row++)cells[row*5+col]=colNums[row]}}else cells=shuffle(pool).slice(0,need);
if(free)cells.splice(Math.floor(size*size/2),0,'FREE ★')}while(seen.has(cells.join('|'))&&tries<200);
if(seen.has(cells.join('|'))){$('msg').textContent='Only '+c+' unique cards possible with this input. Reduce card count or add entries.';break}
seen.add(cells.join('|'));out+='<div class="card" style="--accent:'+$('color').value+'"><h3>'+($('title').value||'BingoCraft')+' #'+(c+1)+'</h3><table>';
for(let r=0;r<size;r++){out+='<tr>';for(let col=0;col<size;col++)out+='<td>'+cells[r*size+col]+'</td>';out+='</tr>'}out+='</table></div>'}
$('cards').innerHTML=out;$('msg').textContent=seen.size+' unique cards generated.'}
function loadSample(){let t=$('themeSel').value;if(samples[t])$('words').value=samples[t];entries()}
// Caller
let callPool=[],called=[];
function resetCaller(){let mode=$('callMode').value;callPool=mode=='number'?Array.from({length:75},(_,i)=>((i<15?'B':i<30?'I':i<45?'N':i<60?'G':'O')+' '+(i+1))):$('callWords').value.split(/[\n,]+/).map(s=>s.trim()).filter(Boolean);called=[];renderCall('Ready')}
function renderCall(cur){if(!$('current'))return;$('current').textContent=cur;$('called').textContent=called.join(', ')||'None';$('remain').textContent=callPool.length}
function draw(){if(!callPool.length){renderCall('Finished!');return}let r=new Uint32Array(1);crypto.getRandomValues(r);let i=r[0]%callPool.length;let v=callPool.splice(i,1)[0];called.push(v);renderCall(v);if(!$('mute').checked){try{let a=new AudioContext(),o=a.createOscillator();o.frequency.value=880;o.connect(a.destination);o.start();o.stop(a.currentTime+.15)}catch(e){}}}
