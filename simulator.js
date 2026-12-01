const $=s=>document.querySelector(s);
const state={array:[12,25,37,48],list:[12,25,37,48],stack:['Data A','Data B','Data C'],queue:['Andi','Budi','Citra'],treeVisited:[],graphVisited:[]};
let current='array';
const descriptions={
array:{title:'Array',type:'LINEAR DATA STRUCTURE',sub:'Koleksi elemen bertipe sama yang diakses menggunakan indeks.',exTitle:'Random Access',ex:'Array memungkinkan elemen diakses melalui indeks integer yang dimulai dari 0. Ukurannya perlu ditentukan sebelum digunakan.',tags:['Linear','Index 0, 1, 2, …','Random access']},
list:{title:'Linked List',type:'LINEAR DATA STRUCTURE',sub:'Node-node yang saling terhubung menggunakan referensi atau pointer.',exTitle:'Node & Pointer',ex:'Node pertama disebut head, sedangkan node terakhir disebut tail dan memiliki referensi ke null. Ukuran linked list bersifat dinamis.',tags:['Linear','Head → Tail','Pointer / Reference']},
stack:{title:'Stack',type:'LINEAR DATA STRUCTURE',sub:'Penambahan dan penghapusan data terjadi pada satu ujung (top).',exTitle:'LIFO · Last In First Out',ex:'Data yang terakhir masuk menjadi data pertama yang dikeluarkan. Operasi utama: push, pop, dan peek.',tags:['Linear','LIFO','Top']},
queue:{title:'Queue',type:'LINEAR DATA STRUCTURE',sub:'Data masuk dari rear dan keluar dari front.',exTitle:'FIFO · First In First Out',ex:'Data yang pertama masuk menjadi data pertama yang dikeluarkan. Operasi utama: enqueue, dequeue, dan peek.',tags:['Linear','FIFO','Front / Rear']},
tree:{title:'Tree',type:'NON-LINEAR DATA STRUCTURE',sub:'Node-node yang membentuk hubungan hierarkis (one to many).',exTitle:'Hierarchical Structure',ex:'Tree memiliki satu root. Node dapat memiliki parent, child, sibling, dan leaf. Binary tree memiliki maksimal dua child.',tags:['Non-linear','Root','Parent / Child','Leaf']},
graph:{title:'Graph',type:'NON-LINEAR DATA STRUCTURE',sub:'Kumpulan node (vertex) dan garis penghubung (edge).',exTitle:'Network Structure',ex:'Graph merepresentasikan hubungan yang fleksibel. DFS menggunakan stack, sedangkan BFS menggunakan queue.',tags:['Non-linear','Node + Edge','DFS / BFS']}
};
function btn(label,fn,primary=false){const b=document.createElement('button');b.textContent=label;if(primary)b.className='primary';b.onclick=fn;return b}
function inp(placeholder){const i=document.createElement('input');i.placeholder=placeholder;i.setAttribute('aria-label',placeholder);return i}
function status(t){$('#status').textContent=t}
function render(){
 const d=descriptions[current];$('#simType').textContent=d.type;$('#simTitle').textContent=d.title;$('#simSubtitle').textContent=d.sub;$('#explainTitle').textContent=d.exTitle;$('#explain').textContent=d.ex;$('#tags').innerHTML=d.tags.map(t=>`<span>${t}</span>`).join('');
 document.querySelectorAll('.sim-tab').forEach(b=>b.classList.toggle('active',b.dataset.id===current));
 const c=$('#controls');c.innerHTML='';const add=(...a)=>c.append(btn(...a));
 if(current==='array'){
  const v=inp('Nilai'),idx=inp('Indeks');
  add('Insert',()=>{if(!v.value.trim())return status('Masukkan nilai terlebih dahulu.');let n=Number(idx.value);if(idx.value===''||!Number.isInteger(n)||n<0||n>state.array.length)n=state.array.length;state.array.splice(n,0,v.value.trim());status(`Nilai ${v.value} dimasukkan pada indeks ${n}.`);renderStage()},true);
  add('Remove',()=>{let n=Number(idx.value);if(!Number.isInteger(n)||n<0||n>=state.array.length)return status('Indeks tidak valid.');let x=state.array.splice(n,1)[0];status(`Nilai ${x} pada indeks ${n} dihapus.`);renderStage()});
  add('Search',()=>{let n=state.array.findIndex(x=>String(x)===v.value.trim());status(n>=0?`${v.value} ditemukan pada indeks ${n}.`:`${v.value} tidak ditemukan.`);renderStage(n)});
  c.append(v,idx);
 }else if(current==='list'){
  const v=inp('Nilai node');
  add('Insert awal',()=>{if(!v.value.trim())return;state.list.unshift(v.value.trim());status('Node baru ditambahkan sebagai head.');renderStage()},true);
  add('Insert akhir',()=>{if(!v.value.trim())return;state.list.push(v.value.trim());status('Node baru ditambahkan sebagai tail.');renderStage()});
  add('Remove head',()=>{if(!state.list.length)return status('Linked list kosong.');status('Head '+state.list.shift()+' dihapus.');renderStage()});
  add('Traverse',()=>status('Penelusuran: '+(state.list.join(' → ')||'list kosong')+' → null.'));
  c.append(v);
 }else if(current==='stack'){
  const v=inp('Nama item');
  add('Push',()=>{if(!v.value.trim())return;state.stack.push(v.value.trim());status(`${v.value} ditambahkan ke TOP (push).`);renderStage()},true);
  add('Pop',()=>{if(!state.stack.length)return status('Stack kosong.');status(`${state.stack.pop()} dikeluarkan dari TOP (pop).`);renderStage()});
  add('Peek',()=>status(state.stack.length?'Item teratas: '+state.stack.at(-1):'Stack kosong.'));
  c.append(v);
 }else if(current==='queue'){
  const v=inp('Nama antrean');
  add('Enqueue',()=>{if(!v.value.trim())return;state.queue.push(v.value.trim());status(`${v.value} masuk ke REAR (enqueue).`);renderStage()},true);
  add('Dequeue',()=>{if(!state.queue.length)return status('Queue kosong.');status(`${state.queue.shift()} dilayani dari FRONT (dequeue).`);renderStage()});
  add('Peek',()=>status(state.queue.length?'Data terdepan: '+state.queue[0]:'Queue kosong.'));
  c.append(v);
 }else if(current==='tree'){
  add('Preorder',()=>traverseTree('preorder'),true);add('Inorder',()=>traverseTree('inorder'));add('Postorder',()=>traverseTree('postorder'));add('Reset',()=>{state.treeVisited=[];status('Penanda traversal direset.');renderStage()});
 }else{
  add('DFS',()=>traverseGraph('DFS'),true);add('BFS',()=>traverseGraph('BFS'));add('Reset',()=>{state.graphVisited=[];status('Penanda traversal direset.');renderStage()});
 }
 renderStage();
}
function renderStage(found=-1){
 const s=$('#stage'),count=$('#stageCount');
 if(current==='array'){count.textContent=state.array.length+' elements';s.innerHTML='<div class="sim-array">'+state.array.map((x,i)=>`<div class="sim-cell ${i===found?'active':''}"><b>${escapeHtml(x)}</b><small>index ${i}</small></div>`).join('')+'</div>'}
 if(current==='list'){count.textContent=state.list.length+' nodes';s.innerHTML='<div><div class="muted" style="text-align:center;margin-bottom:12px">HEAD</div><div class="sim-nodes">'+(state.list.map((x,i)=>`<div class="sim-node">${escapeHtml(x)}</div>${i<state.list.length-1?'<span class="sim-arrow">→</span>':''}`).join('')||'<span class="muted">List kosong</span>')+'<span class="sim-arrow">→ null</span></div><div class="muted" style="text-align:center;margin-top:12px">TAIL</div></div>'}
 if(current==='stack'){count.textContent=state.stack.length+' items';s.innerHTML='<div><div class="muted" style="text-align:center">TOP ↓</div><div class="sim-stack">'+state.stack.map(x=>`<div class="sim-node">${escapeHtml(x)}</div>`).join('')+'</div></div>'}
 if(current==='queue'){count.textContent=state.queue.length+' items';s.innerHTML='<div><div class="muted" style="text-align:center;margin-bottom:12px">FRONT →</div><div class="sim-queue">'+(state.queue.map(x=>`<div class="sim-node">${escapeHtml(x)}</div>`).join('')||'<span class="muted">Queue kosong</span>')+'</div><div class="muted" style="text-align:center;margin-top:12px">← REAR</div></div>'}
 if(current==='tree'){count.textContent='7 nodes';s.innerHTML=treeSvg()}
 if(current==='graph'){count.textContent='6 vertices · 8 edges';s.innerHTML=graphSvg()}
}
function escapeHtml(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function treeSvg(){const n=[['A',300,35],['B',175,115],['C',425,115],['D',110,205],['E',240,205],['F',365,205],['G',490,205]],e=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];return `<div class="sim-tree"><svg viewBox="0 0 600 245">${e.map(([a,b])=>`<line x1="${n[a][1]}" y1="${n[a][2]}" x2="${n[b][1]}" y2="${n[b][2]}"/>`).join('')}${n.map(([v,x,y])=>`<circle class="${state.treeVisited.includes(v)?'visited':''}" cx="${x}" cy="${y}" r="23"/><text x="${x}" y="${y}">${v}</text>`).join('')}</svg></div>`}
function traverseTree(mode){const o={preorder:['A','B','D','E','C','F','G'],inorder:['D','B','E','A','F','C','G'],postorder:['D','E','B','F','G','C','A']};state.treeVisited=o[mode];renderStage();status(`${mode}: ${o[mode].join(' → ')}`)}
const gn=[['A',90,90],['B',270,45],['C',450,100],['D',140,235],['E',340,225],['F',510,245]],ge=[[0,1],[0,3],[1,2],[1,4],[2,4],[3,4],[4,5],[2,5]];
function graphSvg(){return `<div class="sim-graph"><svg viewBox="0 0 600 310">${ge.map(([a,b])=>`<line class="${state.graphVisited.includes(gn[a][0])&&state.graphVisited.includes(gn[b][0])?'path':''}" x1="${gn[a][1]}" y1="${gn[a][2]}" x2="${gn[b][1]}" y2="${gn[b][2]}"/>`).join('')}${gn.map(([v,x,y])=>`<circle class="${state.graphVisited.includes(v)?'visited':''}" cx="${x}" cy="${y}" r="24"/><text x="${x}" y="${y}">${v}</text>`).join('')}</svg></div>`}
function traverseGraph(mode){const o=mode==='DFS'?['A','B','C','F','E','D']:['A','B','D','C','E','F'];state.graphVisited=o;renderStage();status(`${mode}: ${o.join(' → ')}. ${mode==='DFS'?'Menelusuri sedalam mungkin terlebih dahulu (stack).':'Menelusuri secara melebar per tingkat (queue).'}`)}
document.querySelectorAll('.sim-tab').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.id;status('Simulasi '+descriptions[current].title+' siap.');render()}));
function openHash(){const h=location.hash.slice(1);if(['array','list','stack','queue','tree','graph'].includes(h)){current=h;render()}}
openHash();window.addEventListener('hashchange',openHash);render();
