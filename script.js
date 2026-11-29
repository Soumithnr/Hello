const scenes=[...document.querySelectorAll('.scene')];
function show(id){scenes.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));
document.getElementById('restart').addEventListener('click',()=>show('welcome'));
const ns='http://www.w3.org/2000/svg',blossoms=document.getElementById('blossoms');
for(let i=0;i<55;i++){let angle=i*2.399,r=35+Math.sqrt(i)*19,x=210+Math.cos(angle)*r*.95,y=145+Math.sin(angle)*r*.65;if(y<45||y>240)continue;let c=document.createElementNS(ns,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',5+Math.random()*5);c.setAttribute('class','blossom');blossoms.appendChild(c);}
const field=document.getElementById('roseField');for(let i=0;i<32;i++){let s=document.createElement('span');s.className='rose';s.textContent=i%3===0?'🌹':'🌸';s.style.left=Math.random()*100+'%';s.style.animationDuration=(4+Math.random()*5)+'s';s.style.animationDelay=(-Math.random()*8)+'s';s.style.opacity=.55+Math.random()*.45;field.appendChild(s);}
document.getElementById('openEnvelope').addEventListener('click',()=>{document.getElementById('envelopeHint').textContent='A little love, folded just for you ♥';document.getElementById('afterEnvelope').classList.remove('hidden');});
document.getElementById('doorButton').addEventListener('click',e=>{e.currentTarget.classList.add('open');document.getElementById('doorHint').textContent='Surprise! ♥';document.getElementById('afterDoor').classList.remove('hidden');});
const audio=document.getElementById('voiceNote');audio.src='assets/voice-note.mp3';audio.addEventListener('error',()=>{audio.style.display='none';});
