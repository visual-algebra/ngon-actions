(() => {
'use strict';
// Use the same fixed content as the example chooser.
const exampleNote=document.getElementById('va-example');
function showExample(title,description){
  exampleNote.hidden=!title;
  exampleNote.firstElementChild.innerHTML=title?'<strong>'+title+'</strong> '+description:'';
}
exampleNote.querySelector('button').addEventListener('click',event=>{
  event.stopPropagation();
  showExample();
});
const $=(q,root=document)=>root.querySelector(q);
const $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
const {range,action,group,defaultMap,codes,weight}=Algebra;
const {diagram,shapeIcon,tile,bits,color,label,lattice}=Art;
const shapes=['','','Rectangle','Triangle','Square','Pentagon','Hexagon','Heptagon','Octagon'];
const icons={
 down:'M6 9l6 6 6-6',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',close:'M6 6l12 12M6 18L18 6',
 reset:'M3 4v6h6 M3.3 10a9 9 0 1 1 .8 6',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3q-1 .5-1 2 M12 17h.01',
 compare:'M3 4h7v16H3zM14 4h7v16h-7z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 graph:'M5 16l6-10 7 10M7 18h10 M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 sliders:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 board:'M4 4h16v16H4zM8 9h1m6 0h1M8 15h1m6 0h1',expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 table:'M3 4h18v16H3zM3 9h18M3 14h18M9 9v11m6-11v11',list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
 swap:'M3 7h17l-4-4M21 17H4l4 4',tick:'M4 12l5 5L20 6',edit:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',
 lattice:'M12 2l9 10-9 10-9-10zM12 2v20',link:'M9 15l6-6m-4-2l2-2a5 5 0 0 1 7 7l-2 2M6 10l-2 2a5 5 0 0 0 7 7l2-2',
};
const icon=(k,w=17)=>`<svg class="icon" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const math=s=>`<span class="math">${s}</span>`;
const word=w=>math(w.replace(/([rfsthv]+)/g,'<i>$1</i>').replace(/\^(\d+)/g,'<sup>$1</sup>'));
const name=code=>math(`<i>${code[0]}</i><sub>${code.slice(1)}</sub>`);
const side=mode=>mode[0]==='l'?'Left':'Right';
const op=mode=>mode.endsWith('op');
const opLabel=mode=>op(mode)?'<sup>op</sup>':'';
const groupTitle=c=>name(c.group)+opLabel(c.mode);
function fword(v,g){
  const w=v.a.G.word(g,v.c.preset==='st');
  if(w.length<5||v.c.preset!=='st')return word(w);
  return word('('+w.slice(0,2)+')^'+Math.floor(w.length/2)+(w.length%2?w[0]:''));
}
const generated=(v,h)=>h.size===1?math('{'+v.a.G.word(0)+'}'):math('⟨'+v.a.G.generators(h,v.c.preset==='st').map(g=>fword(v,g)).join(', ' )+'⟩');
const iso=(lhs,type)=>`<span class="iso">${lhs} <span class="congruent">≅</span> ${name(type)}</span>`;
const count=(n,s)=>n+' '+s+(n===1?'':'s');
const btn=(act,str,attrs='')=>`<button data-action="${act}" ${attrs}>${str}</button>`;
const ibtn=(act,k,text)=>btn(act,icon(k),`title="${text}" aria-label="${text}"`);
const toggle=(field,text,value)=>`<label class="toggle"><input type="checkbox" data-field="${field}" ${value?'checked':''}>${text}</label>`;
const opt=(v,str,on)=>`<option value="${v}" ${on?'selected':''}>${str}</option>`;
const header=(k,str,more='')=>`<div class="head"><h2>${icon(k,18)}${str}</h2>${more}</div>`;
const dot='<span class="dot">.</span>';
function notation(c,g='<i>g</i>',s='<i>s</i>'){
  const b=c.notation==='phi'?'φ('+g+')':g;
  return math((side(c.mode)==='Left'?[b,s]:[s,b]).join(c.notation==='plain'?'':dot));
}
const definitions={
 Faithful:'Only the identity fixes every tile. Ker(φ) is trivial.',
 Transitive:'Any tile can be sent to any other tile. There is one orbit.',
 Free:'Only the identity fixes any given tile. Every stabilizer is trivial.',
 'Simply transitive':'An action is simply transitive (also called “regular”) if it is free and transitive. For every pair of tiles s and t, including s = t, exactly one group element sends s to t.',
 Trivial:'Every group element fixes every tile. Ker(φ) is all of G.'
};
const initial=()=>({shape:4,edges:false,both:true,allowIdentity:false,group:'D4',map:defaultMap(group('D4')),seeds:[0,5,3],preset:'rf',gens:[1,4],mode:'r',notation:'phi',loops:true,lines:true,digits:true,stabs:'off',animate:!matchMedia('(prefers-reduced-motion: reduce)').matches,table:'fixed',tablesHidden:false,types:false,typeLabels:'gens',focus:-1,lattice:false,subClasses:false,exact:false,identical:false});
let views=[],linked=true;
const workspace=$('#work'), modal=$('#modal');
function makeView(c,id){
  const el=document.createElement('article');
  el.dataset.id=id;
  return {c,id,el,hover:null,pin:null,lastX:null,lastG:null,layouts:[]};
}
const viewOf=t=>views[+(t.closest('article')?.dataset.id||0)];

// The landing screen and the toolbar use the same compatibility test.
function introReason(G,n,step,f,rule){
  const shape=shapes[n].toLowerCase(),{missing,valid,available}=rule;
  if(!valid)return shapes[n]+' · Substituting the identity would violate the group relations.';
  if(!available)return shapes[n]+' · No symmetry for '+missing.map(g=>G.word(g)).join(', ')+'. Turn on the identity option to use this shape.';
  if(!missing.length)return shapes[n]+' · All the assigned motions preserve this shape.';
  if(G.klein)return shapes[n]+' · Horizontal reflection does not preserve this shape. The v button acts as the identity and h still reflects it.';
  const angle=angleText(G,step);
  const lostR=missing.includes(G.standard[0]),lostF=missing.includes(G.standard[1]);
  const why=lostR?'A '+angle+' turn does not preserve the '+shape+', so r acts as the identity.':'r uses the selected turn.';
  const other=G.cyclic?'':lostF?' The chosen axis is unavailable, so f acts as the identity.':' f · '+physicalName(f)+'.';
  return shapes[n]+' · '+why+other+((lostR||!step)&&(G.cyclic||lostF||!f)?' Every tile is fixed.':'');
}
function angleText(G,k){
  return 360*k%G.n===0?360*k/G.n+'°':(k===1?'':k+' × ')+'360°/'+G.n;
}
function rotationMap(G,k,f=Algebra.turn){
  return G.klein?defaultMap(G):[k*(Algebra.turn/G.n),G.cyclic?0:f];
}
function introShapes(code,extended,step=1,f=Algebra.turn,custom=false){
  const G=group(code),map=rotationMap(G,step,f);
  return range(7).map(i=>{
    const n=i+2,rule=Algebra.resolve(n,G,map,extended);
    const reason=introReason(G,n,step,f,rule);
    return btn(custom?'open-turn':'open-shape',shapeIcon(n)+(custom?shapes[n]:''),
      `class="shape-choice ${rule.missing.length?'adapted':'preserved'}" data-code="${code}" data-step="${step}" data-f="${f}" data-shape="${n}" data-reason="${reason}" aria-label="${code} · ${reason}" ${rule.available?'':'disabled'}`);
  }).join('');
}
function rotationOptions(code,step,extended,f=Algebra.turn){
  const G=group(code),r=rotationMap(G,step)[0];
  const valid=Algebra.choices(G).filter(pair=>pair[0]===r).map(pair=>pair[1]).sort((a,b)=>a-b);
  if(!valid.includes(f))f=G.cyclic?0:Algebra.turn;
  const map=rotationMap(G,step,f);
  const fOptions=valid.map(j=>opt(j,physicalName(j),j===f)).join('');
  const opts=range(G.n).map(i=>opt(i,angleText(G,i)+(i===0?' (identity)':i===1?' (default)':''),i===step)).join('');
  const items=introShapes(code,extended,step,f,true);
  return `<div class="rotation-inputs"><label>Group <select data-field="introGroup">${codes.filter(id=>id!=='V4').map(id=>opt(id,id[0]+'₀₁₂₃₄₅₆₇₈'[id[1]],code===id)).join('')}</select></label>
    <label>${word('r')} turns <select data-field="introTurn">${opts}</select></label><span>counterclockwise</span>
    ${G.cyclic?'':`<label>${word('f')} <select data-field="introFlip">${fOptions}</select></label>`}</div>
    ${G.cyclic?'':`<div class="flip-note">Since ${word('frf')} = ${word('r')}<sup>−1</sup>, ${word('f')} can act as the identity only when ${word('r')} is a half-turn or the identity.</div>`}
    <div class="choice-row turn-row"><div class="turn-shapes">${items}</div><div class="choice-reason" data-defaults="${Algebra.compatible(map).map(n=>shapes[n]).join(', ')}" aria-live="polite"></div></div>`;
}
function chapterExample(n){
  const c=initial();
  if(n===6){
    c.shape=6;c.seeds=[];
    configure(c,'D6',defaultMap(group('D6')));
    c.seeds=[0,21,9,1].map(x=>Algebra.offset(6,true)+x);
  }
  return c;
}
const chapterTitle=n=>`Explore ${n===4?'seven binary squares':'twelve binary hexagons'}`;
const chapterQuestion=n=>`${n===4?'Which squares stay put after a 90° turn?':'How many 60° turns bring each tile back?'}`;
function start(extended=false,rotation){
  showExample();
  views=[];
  document.body.classList.remove('enlarged');
  document.body.classList.add('choosing');
  workspace.className='wrap';
  const row=code=>`<div class="choice-row">
      ${btn('begin',name(code),`data-group="${code}" aria-label="Open ${code} with its usual shape"`)}
      <div class="shape-choices">${introShapes(code,extended)}</div>
      <div class="choice-reason" aria-live="polite"></div></div>`;
  const list=(prefix,title,desc)=>`<section class="group-list"><h3>${title}</h3><p>${desc}</p>
    <div class="shape-choices shape-labels" aria-hidden="true">${shapes.slice(2).map(s=>'<span>'+s+'</span>').join('')}</div>
    ${codes.filter(x=>x.startsWith(prefix)).map(row).join('')}</section>`;
  workspace.innerHTML=`<div class="intro">
    <h2>Start with an example</h2>
    <p>The group and tiles are already chosen. Use the switchboard to rotate or reflect the tiles.</p>
    ${[4,6].map(n=>{
      const code='D'+n,orbits=action(chapterExample(n)).orbits;
      return `<button class="starter" data-action="chapter" data-chapter="${n}">
        <span><strong>${chapterTitle(n)}</strong><br>${name(code)} · ${chapterQuestion(n)}</span>
        <span class="sample">${orbits.map(xs=>'<span>'+xs.map(x=>tile({},x)).join('')+'</span>').join('')}</span>
        <span>Open ${icon('right')}</span>
      </button>`;
    }).join('')}
    <div class="chooser-heading"><h2>Build your own action</h2>
      ${btn('rotations','Customize action '+icon('down',15),`aria-expanded="${!!rotation}" aria-controls="turns"`)}
    </div>
    <p>Pick a shape in your group’s row, then select your tiles. Use <strong>Customize action</strong> to change the motions.</p>
    <div class="intro-identity">
      ${toggle('introIdentity','Use identity for unavailable motions',extended)}
      <span><b>Teal shapes</b> are preserved by every assigned motion. Turn this on to allow other shapes by replacing unavailable motions with the identity.</span>
    </div>
    <section id="turns" ${rotation?'':'hidden'}><div id="motions">${rotationOptions(rotation?.code??'D6',rotation?.step??2,extended,rotation?.f)}</div>
    <div class="examples"><strong>Try another action</strong>
      ${[3,4].map(n=>btn('example',tile({},Algebra.offset(n,false)+1)+'<span>'+name('D'+2*n)+' on '+shapes[n].toLowerCase()+'s</span><span>'+word('r')+' turns '+360/n+'°</span>',`data-example="${n}"`)).join('')}
    </div></section>
    <div class="group-lists">
    <div>${list('D','Dihedral groups',math('<i>r</i>')+' turns 360°/'+math('<i>n</i>')+' counterclockwise. '+word('f')+' reflects across the vertical axis.')}
    ${list('V','Klein four-group','Reflections across the vertical and horizontal axes.')}</div>
    <div>${list('C','Cyclic groups',math('<i>r</i>')+' turns 360°/'+math('<i>n</i>')+' counterclockwise.')}
    </div>
    </div></div>`;
}
function begin(code,example,chosen,step,f){
  document.body.classList.remove('choosing');
  const c=initial();
  c.allowIdentity=$('[data-field=introIdentity]',workspace).checked;
  if(code!=='D4'||(chosen&&chosen!==4)||step!==undefined){
    c.seeds=[];c.shape=chosen??example??group(code).n;
    configure(c,code,example?Algebra.physical(example,[1,example]):rotationMap(group(code),step??1,f));
    c.seeds=[Algebra.offset(c.shape,false)+1];
  }
  single(c);
}
function toolbar(v){
  const {c,a}=v;
  const options=codes.map(code=>opt(code,code[0]+'₀₁₂₃₄₅₆₇₈'[code[1]],c.group===code)).join('');
  const shapeButtons=range(7).map(i=>{
    const j=i+2,rule=Algebra.resolve(j,a.G,c.map,c.allowIdentity);
    const names=rule.missing.map(g=>a.G.word(g)).join(', ');
    const reason=!rule.missing.length?'':!rule.valid?' — replacing '+names+' with the identity violates the group relations':
      rule.available?' — '+names+' acts as the identity':' — no symmetry for '+names;
    return btn('shape',shapeIcon(j),`data-n="${j}" title="${shapes[j]+reason}" aria-label="${shapes[j]+reason}" aria-pressed="${c.shape===j}" ${rule.available?'':'disabled'} class="${names?'adapted':'preserved'}"`);
  }).join('');
  const {missing}=Algebra.resolve(c.shape,a.G,c.map,c.allowIdentity);
  const motion=a.G.standard.map(g=>word(a.G.word(g))+' &nbsp;'+motionName(c.shape,a.moves[g])+(missing.includes(g)?' (unavailable motion)':'')).join(' &nbsp; · &nbsp; ');
  return `<div class="toolbar">
    <label class="group-pick">Acting group ${groupTitle(c)} ${icon('down',15)}<select data-field="group" aria-label="Acting group">${options}</select></label>
    <div class="seg shapes" aria-label="Shapes">${shapeButtons}</div>
    <div class="seg division">${['By vertices','By edges','Both'].map((text,i)=>btn('division',(i<2?shapeIcon(c.shape,!!i):'')+text,`data-edges="${i}" aria-pressed="${(c.both?2:+c.edges)===i}"`)).join('')}</div>
    ${btn('mapping',icon('edit')+'Customize action','class="mapping"')}
    <div class="motion-summary"><span>${shapes[c.shape]} &nbsp; · &nbsp; ${motion}</span>
      <div class="identity-setting">${toggle('allowIdentity','Use identity for unavailable motions',c.allowIdentity)}${ibtn('explainIdentity','help','How unavailable motions work')}</div>
    </div>
  </div>`;
}
function motionText(v,g){
  const {a,c}=v;
  if(!c.allowIdentity)return motionName(c.shape,a.moves[g]);
  const motions=new Map();
  for(const [n,row] of a.byShape){
    const key=Algebra.physical(n,[row[g]])[0];
    if(!motions.has(key))motions.set(key,[]);
    motions.get(key).push(shapes[n]);
  }
  return [...motions].map(([id,list])=>(motions.size>1?list.join(', ')+' · ':'')+physicalName(id)).join(' / ');
}
function picker(v){
  const {a,c}=v,menu=new Set(a.tiles);
  const extra=a.S.filter(x=>!menu.has(x));
  const item=x=>`<button data-seed="${x}" class="${a.seeds.has(x)?'seed':a.which[x]?'included':''}" aria-pressed="${a.seeds.has(x)}" title="${bits(a,x)}${a.seeds.has(x)?' · Selected':a.which[x]?' · In the closure':''}" aria-label="Select tile ${bits(a,x)}">${tile(c,x,false)}</button>`;
  return `<section class="picker">
    ${header('grid','Binary tiles',`<span class="counter">${a.tiles.filter(x=>a.which[x]).length} / ${a.tiles.length}</span>`)}
    <div class="tiles">${a.tiles.map(x=>(c.both&&!(x&255)?'<strong class="family-label">'+(x&256?'By edges':'By vertices')+'</strong>':'')+item(x)).join('')}</div>
    <div class="halo-key"><span><b></b>${a.seeds.size} selected</span><span><b></b>${a.S.length-a.seeds.size} added by ${math('<i>G</i>')}</span></div>
    <div class="quick">${btn('all','All')+btn('none','None')+btn('select','Select orbits','aria-haspopup="dialog"')}</div>
    ${extra.length?`<div class="families"><h3>Also in ${math('<i>S</i>')}</h3><div class="tiles other-tiles">${[...new Set(extra.map(x=>x&~255))].map(base=>{
      const f=Algebra.family(base);
      return btn('family',shapeIcon(f.shape,f.edges)+shapes[f.shape]+(f.edges?' · edges':' · vertices'),`class="family-label" data-base="${base}"`)+extra.filter(x=>(x&~255)===base).map(item).join('');
    }).join('')}</div>${btn('clear','Clear all shapes')}</div>`:''}
  </section>`;
}
function board(v){
  const {a,c}=v;
  return `<section class="board">
    ${header('board','Group switchboard',groupTitle(c))}
    <div class="buttons" style="--cols:${a.G.size<5?2:a.G.size===6?3:4}">${a.G.ids.map(g=>`<button class="switch ${c.gens.includes(g)?'gen':''} ${c.preset==='st'&&a.G.word(g,true).length>=4?'long':''}" data-g="${g}" style="--color:${color(c,g)}" title="${a.G.word(g,c.preset==='st')} — ${motionText(v,g)}">${fword(v,g)}</button>`).join('')}</div>
    <div class="board-footer">${toggle('animate','Animate',c.animate)}${btn('cycles','Cycles '+icon('right',13))}</div>
  </section>`;
}
function swapControl(a,o,i){
  const {reason}=Algebra.subdivisionSwap(a,o);
  const label=reason||'Swap to '+(o[0]&256?'vertex':'edge')+' subdivision';
  const button=btn('swap',icon('swap',14),`class="orbit-swap" data-index="${i}" title="${label}" aria-label="${label}" ${reason?'disabled':''}`);
  return reason?`<span class="blocked-swap" tabindex="0" data-blocked="${i}" title="${reason}" aria-label="${reason}">${button}</span>`:button;
}
function graph(v){
  const {a,c}=v;
  const presets=a.G.klein?'⟨h, v⟩':a.G.cyclic?'⟨r⟩':'⟨r, f⟩';
  const multi=a.orbits.length>1;
  const focus=c.focus>=0;
  const controls=`<div class="tools">${multi?`<select data-field="focus" aria-label="Orbit view">${opt(-1,'All orbits',!focus)}${a.orbits.map((o,i)=>opt(i,'Orbit '+(i+1)+' · '+o.length, c.focus===i)).join('')}</select>`:''}
    ${AnimationExport.button}${btn('display',icon('sliders')+'Display')+ibtn('expand','expand','Enlarge action graph')}</div>`;
  let plots='';
  v.layouts=[];
  a.orbits.forEach((o,i)=>{
    if(focus&&c.focus!==i)return;
    const d=diagram(c,a,o,i,'v'+v.id);
    v.layouts[i]=d.coords;
    plots+=`<div class="orbit" style="--w:${d.w};--h:${d.h}">
      <div class="drawing">${d.html}</div>
      <div class="orbit-controls"><button class="orbit-name" data-orbit="${i}" title="${focus?'Show all orbits':'Focus on this orbit'}">Size ${o.length}${c.stabs==='type'?' · '+iso('stab',a.stab[o[0]].type):''}</button>${swapControl(a,o,i)}${btn('drop',icon('close',14),`class="drop" data-index="${i}" title="Remove orbit" aria-label="Remove orbit ${i+1}"`)}</div></div>`;
  });
  return `<section class="graph">
    ${header('graph','Action graph',controls)}
    <div class="stage ${(a.orbits.length>3||a.S.length>17)&&!focus?'many':''} ${focus||a.orbits.length===1?'single':''}">${plots||'<p class="empty">Select a binary tile to see its orbit.</p>'}</div>
    <div class="graph-footer">
      <label>Generators <select data-field="preset" aria-label="Generating set">${opt('rf',presets,c.preset==='rf')}${!a.G.cyclic&&!a.G.klein?opt('st','⟨s, t⟩',c.preset==='st'):''}${opt('custom','Custom…',c.preset==='custom')}</select></label>
      ${c.preset==='custom'?ibtn('custom','edit','Edit generators'):''}
      <div class="legend">${c.gens.map(g=>`<span data-g="${g}"><b style="--color:${color(c,g)}" class="${a.G.order(g)>2?'directed':''}"></b>${fword(v,g)}</span>`).join('')}</div>
      ${focus&&multi?`<div class="tools">${ibtn('prev','left','Previous orbit')}${c.focus+1} / ${a.orbits.length}${ibtn('next','right','Next orbit')}</div>`:`<span class="totals">${count(a.orbits.length,'orbit')} · ${math('|<i>S</i>| = '+a.S.length)}</span>`}
    </div>
    ${v.undo?btn('undo',v.undo.message+' · Undo','class="undo"'):''}
    <div class="trace" aria-live="polite"></div>
  </section>`;
}
function mini(v,x){
  return `<span class="mini" data-x="${x}" title="${bits(v.a,x)}">${tile(v.c,x)}</span>`;
}
function strip(v,xs){
  return xs.length?xs.map(x=>mini(v,x)).join(''):math('∅');
}
const autName=x=>math('Aut<sub><i>G</i></sub>(<i>'+x+'</i>)');
const quotient=math('<i>N</i><sub><i>G</i></sub>(<i>H</i>)/<i>H</i>');
function autProduct(aut){
  const factors=aut.classes.flatMap(({type,indices})=>{
    const m=indices.length;
    if(m===1)return type==='C1'?[]:[name(type)];
    if(type==='C1')return [name('S'+m)];
    return ['('+name(type)+' ≀ '+name('S'+m)+')'];
  });
  return factors.join(' × ')||name('C1');
}
function autFeature(a){
  const aut=a.automorphisms,order=String(aut.order);
  const result=aut.components.length===1?iso(autName('S'),aut.components[0].type):
    order.length<=7?math('|'+autName('S')+'| = '+order):'View group';
  return `<div class="aut-feature">
    ${btn('automorphisms','<span>Symmetries '+icon('help',14)+'</span>'+result,'class="feature" aria-haspopup="dialog"')}
    <div class="aut-tip" role="tooltip"><strong>Symmetries of the ${math('<i>G</i>')}-set</strong>
      <p>These are the permutations of the tiles that commute with every group button.</p>
      <p>For an orbit ${math('<i>O</i>')} with stabilizer ${math('<i>H</i>')},</p>
      <div>${autName('O')} <span class="congruent">≅</span> ${quotient}.</div>
      <p>Isomorphic orbits may also be exchanged. Click for the calculation.</p>
    </div></div>`;
}
function wreathExample(){
  return `<details class="wreath"><summary>How does the wreath product work?</summary>
    <p>Try these two four-tile orbits of ${name('D4')}. In A, one corner is purple. In B, one corner is orange. Exchanging the colors matches the tiles in A with the tiles in B and commutes with every rotation and reflection.</p>
    <p>Within each orbit, the special corner can stay put or move to the opposite corner. Those are the only choices because the reflection fixing that corner must also fix its image.</p>
    <div class="w-demo">
      <div class="w-head"><span>Original tiles</span><span>Images</span></div>
      <div class="w-images"></div>
      <div class="w-buttons">${['Half-turn A','Half-turn B','Exchange A and B','Reset'].map((label,i)=>`<button data-w="${i}">${label}</button>`).join('')}</div>
      <div class="w-status" aria-live="polite"></div>
    </div>
    <p>There are two choices inside A, two inside B, and two ways to permute the orbits. That gives <strong>2 × 2 × 2 = 8 symmetries</strong>.</p>
    <p>Try <strong>Exchange, Half-turn A, Exchange</strong>. The result is a half-turn of B alone. Conjugating by the exchange swaps the two factors, which is why the product is semidirect.</p>
    <div class="w-formula">${name('C2')} ≀ ${name('S2')} ≅ (${name('C2')} × ${name('C2')}) ⋊ ${name('S2')} ≅ ${name('D4')}</div>
    <p>In general, choose an identification of each of the ${math('<i>m</i>')} isomorphic orbits with a single model orbit. If its symmetry group is ${math('<i>A</i>')}, the independent internal symmetries form ${math('<i>A</i><sup><i>m</i></sup>')}. Permuting the orbits permutes these factors.</p>
    <div class="w-formula">${math('<i>A</i>')} ≀ ${name('Sm')} ≅ ${math('<i>A</i><sup><i>m</i></sup>')} ⋊ ${name('Sm')}</div>
    <p>This group has order |<i>A</i>|<sup><i>m</i></sup> <i>m</i>!. Different isomorphism types contribute independent factors to the full automorphism group.</p></details>`;
}
function wireWreath(v){
  const root=$('.wreath',modal);
  const originals=[[1,2,4,8],[14,13,11,7]];
  let images=originals;
  const inA=x=>weight(x)===1;
  const display=row=>row.map(x=>tile(v.c,x)).join('');
  function apply(i){
    images=i===3?originals:images.map(row=>row.map(x=>{
      if(i===2)return 15^x;
      return inA(x)===(i===0)?Algebra.move(4,false,2,x):x;
    }));
    $('.w-images',root).innerHTML=images.map((row,j)=>`<div class="w-row"><span>${j?'B':'A'}</span>${display(originals[j])}→${display(row)}</div>`).join('');
    $('.w-status',root).textContent=images.map(([x],j)=>(j?'B':'A')+' → '+(inA(x)?'A':'B')+([4,11].includes(x)?' (half-turn)':'')).join('   ·   ');
  }
  for(const button of $$('[data-w]',root))button.onclick=()=>apply(+button.dataset.w);
  root.ontoggle=()=>{if(root.open)root.scrollIntoView({block:'start'})};
  apply(3);
}
function explainAut(v){
  const {a}=v,aut=a.automorphisms;
  const rows=aut.classes.map(({indices,type,size})=>{
    const i=indices[0],{H,N}=aut.components[i];
    return `<div class="aut-row"><h3>${indices.length===1?'Orbit':'Orbits'} ${indices.map(j=>j+1).join(', ')}</h3>
      <div>${mini(v,a.orbits[i][0])} ${math('<i>H</i> = ')}${generated(v,H)} &nbsp; ${math('<i>N</i><sub><i>G</i></sub>(<i>H</i>) = ')}${generated(v,N)}</div>
      <div>${iso(quotient,type)} &nbsp; · &nbsp; ${N.size} / ${H.size} = ${size} ${size===1?'symmetry':'symmetries'} per orbit</div></div>`;
  }).join('');
  dialog(v,'Symmetries of the G-set',`<p>A <strong>G-set automorphism</strong> is a permutation of the tiles that commutes with every group button. Relabeling the vertices this way preserves each edge’s color and direction.</p>
    <div class="aut-result">${autName('S')} <span class="congruent">≅</span> ${autProduct(aut)}<div>Order ${aut.order}</div></div>
    <p>For a transitive ${math('<i>G</i>')}-set, choose a tile with stabilizer ${math('<i>H</i>')}. Its image determines the whole symmetry and can be any tile with the same stabilizer. Thus ${autName('S')} <span class="congruent">≅</span> ${quotient}, where ${math('<i>N</i><sub><i>G</i></sub>(<i>H</i>)')} is the subgroup of elements that conjugate ${math('<i>H</i>')} to itself.</p>
    ${a.orbits.length>1?'<p>Apply this formula to each orbit separately. Orbits with conjugate stabilizers are isomorphic and can be permuted among themselves. Each row below uses a representative from the first orbit listed.</p>':''}
    ${aut.classes.some(t=>t.indices.length>1)?'<p>For <i>m</i> copies with symmetry group <i>A</i>, the wreath product <i>A</i> ≀ '+name('Sm')+' combines independent symmetries of each copy with all permutations of the copies. Its order is |<i>A</i>|<sup><i>m</i></sup> <i>m</i>!.</p>':''}
    ${wreathExample()}
    ${rows}`);
  wireWreath(v);
}
function details(v){
  const {a,c}=v;
  const sizes=[...new Set(a.orbits.map(o=>o.length))];
  return `<section class="details">
    ${header('list','Action details',btn('convention',notation(c),`title="Action and notation"`))}
    <div class="features">
    <div class="feature"><span>Orbits</span><div class="sizes">${sizes.map(n=>{
      const os=a.orbits.filter(o=>o.length===n);
      return btn('size',os.length>1?os.length+' × '+n:String(n),`data-size="${n}" title="${count(os.length,'orbit')} of size ${n}"`);
    }).join('')||'—'}</div></div>
    <div class="feature inspect" data-kind="stab" tabindex="0"></div>
    <div class="feature inspect" data-kind="fix" tabindex="0"></div>
    <div class="feature" data-kind="kernel" tabindex="0" title="The intersection of all stabilizers"><span>Kernel</span><div class="collection">${math('Ker(φ) = ')+generated(v,a.kernel)}</div></div>
    <div class="feature" data-kind="points" tabindex="0" title="Tiles fixed by all of G"><span>Fixed points</span><div class="collection">${math('Fix(φ) = ')}<div class="strip">${strip(v,a.points)}</div></div></div>
    </div>
    ${autFeature(a)}
    <div class="theorem"></div>
    ${btn('toggleTables',icon('table')+(c.tablesHidden?'Show':'Hide')+' tables',`class="show-lattice" aria-expanded="${!c.tablesHidden}"`)}
    ${btn('types',icon('lattice')+(c.types?'Hide':'Show')+' G-set poset',`class="show-lattice" aria-expanded="${!!c.types}"`)}
    ${btn('lattice',icon('lattice')+(c.lattice?'Hide':'Show')+' subgroup lattice',`class="show-lattice" aria-expanded="${c.lattice}"`)}
  </section>
  <section class="properties">
    ${header('tick','Properties',ibtn('properties','help','Definitions of the properties'))}
    ${Object.entries(a.properties).map(([k,on])=>btn('properties',`${k}<span class="${on?'yes':'no'}">${on?icon('tick',14)+' Yes':'No'}</span>`,`title="${definitions[k]}"`)).join('')}
  </section>`;
}
// Corresponding nodes share positions. Use one representative per conjugacy
// class, with the two reflection classes separated as in Chapter 5.
function typeLayout(G,types){
  const sizes=[...new Set(types.map(t=>t.size))];
  const columns=G.code==='D6'?4:Math.max(2,...sizes.map(s=>types.filter(t=>t.size===s).length));
  const heights=G.code==='D6'?[0,1,1.75,2.5,3.25,4.25]:sizes.map((s,i)=>i);
  const y=i=>78+heights[i]*118;
  const pos=new Map();
  sizes.forEach((s,i)=>{
    const row=types.filter(t=>t.size===s);
    row.forEach((t,j)=>{
      let col=(columns-row.length)/2+j;
      if(row.length===3)col=[1,0,2][j];
      if(G.code==='D6')col=({1:2,2:j,3:3,4:0,6:1+j,12:1})[s];
      pos.set(t.H.key,[col*113+58,y(i)]);
    });
  });
  return {pos,sizes,y,w:113*columns,h:y(sizes.length-1)+53};
}
function cycleGlyph(G,H){
  // For cyclic and dihedral subgroups the rotation cycle and the order-two
  // reflection branches meet at the identity.
  const rotations=H.members.filter(x=>x<G.n),flips=H.members.filter(x=>x>=G.n);
  const points=[[0,flips.length?0:-13]],lines=[];
  const point=(x,y)=>points.push([x,y]);
  const line=(a,b)=>lines.push('<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'"/>');
  const radius=flips.length?9:15;
  for(let i=1;i<rotations.length;i++){
    const theta=2*Math.PI*i/rotations.length;
    point(radius*Math.sin(theta),points[0][1]+radius*(1-Math.cos(theta)));
    line(points[i-1],points[i]);
  }
  if(rotations.length>2)line(points.at(-1),points[0]);
  flips.forEach((g,i)=>{
    point((i-(flips.length-1)/2)*Math.min(17,74/flips.length),-23);
    line(points[0],points.at(-1));
  });
  return '<g transform="translate(0,-6)" stroke="currentColor" stroke-width="1.6">'+lines.join('')+points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="3.2" fill="'+(i?'currentColor':'white')+'"/>').join('')+'</g>';
}
function typeStatus(t){
  return t.present.length?'present':t.choices.some(q=>q.local)?'available':t.choices.length?'elsewhere':'missing';
}
function typeDescription(v,t){
  if(t.present.length)return count(t.present.length,'orbit')+' in this action';
  const q=t.choices[0];
  if(q)return (q.local?'Available here':'Try '+shapes[q.n].toLowerCase()+'s')+' · by '+(q.edges?'edges':'vertices');
  if(t.witness)return 'Outside the menu · try '+t.witness.n+' sides';
  return 'Unavailable with these generator motions';
}
function typePanel(v){
  const {c,a}=v,G=a.G;
  if(!c.types){v.types=null;return ''}
  const types=v.types=Algebra.transitiveTypes(c,a);
  const {pos,sizes,y,w,h}=typeLayout(G,types);
  const left=side(c.mode)==='Left';
  const lines=types.map((t,i)=>t.children.map(k=>{
    const j=types.findIndex(u=>u.H.key===k),path='M'+pos.get(t.H.key)+'L'+pos.get(k);
    const title='Collapse '+types[j].size+' cosets to '+t.size;
    return `<g class="collapse-edge" role="button" tabindex="0" data-action="collapse" data-from="${j}" data-to="${i}" aria-label="${title}"><title>${title}</title><path class="edge-hit" d="${path}"/><path class="edge-line" d="${path}"/></g>`;
  }).join('')).join('');
  const axis=(x,label,values)=>`<g class="type-axis" transform="translate(${x},0)"><text y="19">${label}</text>${values.map((n,i)=>`<text y="${y(i)+5}">${n}</text>`).join('')}</g>`;
  const nodes=types.map((t,i)=>{
    const {H}=t;
    const subgroup=c.typeLabels==='iso'?name(H.type):H.size===G.size?name(G.code):generated(v,H);
    const cycle=c.typeLabels==='cycles';
    const glyph=cycle?cycleGlyph(G,H):'';
    const small=c.typeLabels==='gens'&&Art.label(c,H).length>9;
    const boxH=cycle?88:46;
    const text=`<foreignObject x="-54" y="${cycle?16:-21}" width="108" height="${cycle?22:42}"><div class="type-name ${small?'short':''}">${subgroup}</div></foreignObject>`;
    const model=Algebra.cosetAction(G,H,left);
    const suggestion=t.witness?t.witness.n+'-gon':typeStatus(t)==='elsewhere'?
      (t.choices[0].n===c.shape?(c.edges?'Vertices':'Edges'):shapes[t.choices[0].n]):'';
    const graph=diagram({...c,abstract:true,stabs:'off',loops:true},model,range(t.size),i,'coset'+v.id).html
      .replace('class="diagram"',`class="type-graph" x="-46" y="-35" width="92" height="${suggestion?60:70}"`);
    const hint=suggestion?`<g class="type-hint" transform="translate(0,38)"><rect x="-42" y="-10" width="84" height="20" rx="8"/><text y="5">${suggestion}</text></g>`:'';
    const classBadge=H.conjugates.length>1?`<g class="class-count" transform="translate(-39,${boxH/2-2})"><rect x="-14" y="-10" width="28" height="20" rx="8"/><text y="5">×${H.conjugates.length}</text></g>`:'';
    const badge=t.present.length?`<g class="copies" transform="translate(39,-34)"><rect x="-14" y="-10" width="28" height="20" rx="8"/><text y="5">×${t.present.length}</text></g>`:'';
    const node=(dx,height,html)=>`<g transform="translate(${dx+pos.get(H.key)[0]},${pos.get(H.key)[1]})" class="type-node ${dx===54?'type-subgroup':'type-orbit'} ${typeStatus(t)}" tabindex="0" role="button" data-action="typeInfo" data-tid="${i}" aria-label="Stabilizer ${Art.label(c,H)}, class size ${H.conjugates.length}, orbit size ${t.size}. ${typeDescription(v,t)}"><rect class="type-box" x="-51" y="${-height/2}" width="102" height="${height}" rx="10"/>${html}</g>`;
    return node(54,boxH,glyph+text+classBadge)+node(104+w,80,graph+badge+hint);
  }).join('');
  const caption=types.filter(t=>t.present.length).length+' of '+types.length+' types in this action';
  return `<section class="types-panel">
    ${header('lattice','<span>'+math('<i>G</i>')+'-set poset</span>',`<div class="tools">${ibtn('largeTypes','expand','Enlarge diagrams')}${ibtn('types','close','Hide G-set poset')}</div>`)}
    <div class="type-options"><label>Subgroups <select data-field="typeLabels">${['gens','iso','cycles'].map((x,i)=>opt(x,['Generators','Isomorphism types','Cycle graphs'][i],c.typeLabels===x)).join('')}</select></label><span>${caption}</span></div>
    <p>Select a node to add or remove orbits. Select a line to watch one orbit collapse onto another.</p>
    <details class="type-help"><summary>How do the diagrams correspond?</summary>
    <p>Choose a tile with stabilizer ${math('<i>H</i>')}. Its orbit is a copy of the ${left?'left':'right'} coset action on ${math(left?'<i>G</i>/<i>H</i>':'<i>H</i>∖<i>G</i>')}. Changing the tile within its orbit conjugates the stabilizer.</p>
    <p>Follow an edge upward. For representatives ${math('<i>H</i> ≤ <i>K</i>')}, the map ${math(left?'<i>gH</i> ↦ <i>gK</i>':'<i>Hg</i> ↦ <i>Kg</i>')} collapses the larger orbit onto the smaller one. This works even when neither subgroup is normal.</p></details>
    <div class="type-key"><span class="present">In this action</span><span class="available">In this tile menu</span><span class="elsewhere">Other shapes or subdivisions</span><span class="missing">Outside this action’s menus</span></div>
    <div class="type-scroll"><svg class="type-pair" viewBox="0 0 ${w*2+112} ${h}" style="min-width:${Math.min(510,(w*2+112)*.73)}px">
      ${axis(26,'Index',sizes)}${axis(79+w,'Order',sizes.map(s=>G.size/s))}
      <text class="type-title" x="${54+w/2}" y="19">Subgroup conjugacy classes</text>
      <text class="type-title" x="${104+w*1.5}" y="19">${left?'Left cosets G/H':'Right cosets H∖G'}</text>
      <g class="type-lines" transform="translate(54,0)">${lines}</g><g class="type-lines" transform="translate(${104+w},0)">${lines}</g>
      ${nodes}</svg></div>
    <div class="type-caption">Hover over a node or tile to see its match.</div>
    <div class="type-legend"><span>Index = orbit size</span><span>Lower left · class size</span><span>Upper right · orbit copies</span> ${c.gens.map(g=>`<span style="color:${color(c,g)}">● ${fword(v,g)}</span>`).join('')}</div>
  </section>`;
}
function collapseDialog(v,small,K){
  const {c,a}=v,G=a.G,left=side(c.mode)==='Left';
  const {H,source,target,image}=Algebra.collapse(G,small,K,left);
  const colors=['#11786b','#8154b4','#b35b13','#235fab','#af3e6a','#557723','#755038','#277994'];
  const coset=(g,h)=>{
    const w=g?Art.superWord(G.word(g,c.preset==='st')):'';
    return left?w+h:h+w;
  };
  const groups=target.reps.map((_,j)=>source.reps.filter((_,i)=>image[i]===j));
  function scene(model){
    const capture=[];
    const d=diagram({...c,abstract:true,stabs:'off',loops:true,capture},model,range(model.reps.length),0,'preview');
    const scale=Math.min(590/d.w,310/d.h,2.1);
    const project=([x,y])=>[310+(x-d.origin[0]-d.w/2)*scale,165+(y-d.origin[1]-d.h/2)*scale];
    return {nodes:[...model.reps.keys()].map(i=>project(d.coords.get(i))),
      edges:capture.map(e=>({...e,points:e.points.map(project)})),r:20*scale};
  }
  const start=scene(source),end=scene(target);
  // Map each directed edge to the edge for the same generator. A single
  // double-headed edge may store the two directions in reverse order.
  const links=start.edges.map(e=>{
    const x=image[e.x],y=image[e.y];
    const to=end.edges.find(f=>f.g===e.g&&((f.x===x&&f.y===y)||(f.x===y&&f.y===x&&f.arrow!==1)));
    return {...e,to,goal:to.x===x?to.points:to.points.slice().reverse()};
  });
  const markers=c.gens.map(g=>`<marker id="proj-${g}" orient="auto-start-reverse" markerWidth="8" markerHeight="8" refX="7" refY="4" markerUnits="userSpaceOnUse"><path d="M0 0L8 4L0 8L2 4Z" fill="${color(c,g)}"/></marker>`).join('');
  const rows=groups.map((members,j)=>`<div style="--fiber:${colors[j]}">${members.map(g=>word(coset(g,'H'))).join(', ')} → ${word(coset(target.reps[j],'K'))}</div>`).join('');
  dialog(v,'Collapse '+source.reps.length+' cosets to '+target.reps.length,`<div class="collapse-demo">
    <div class="projection">${math(left?'<i>gH</i> ↦ <i>gK</i>':'<i>Hg</i> ↦ <i>Kg</i>')} &nbsp; ${math('<i>H</i> = ')}${generated(v,H)} ≤ ${math('<i>K</i> = ')}${generated(v,K)}</div>
    ${H!==small?'<p>Here we use a conjugate of '+generated(v,small)+' contained in '+math('<i>K</i>')+'.</p>':''}
    <p>Each color marks a fiber. Its ${groups[0].length} cosets merge into one. Follow the arrows to see how the generators act on the result.</p>
    <svg class="projection-graph" viewBox="0 0 620 330" role="img" aria-label="Cosets of H grouped by their image in the cosets of K"><defs>${markers}</defs>
    ${links.map(e=>`<path class="projection-link" stroke="${color(c,e.g)}" fill="none" stroke-width="2.2"/>`).join('')}
    ${image.map(j=>`<g class="projection-node"><circle fill="${colors[j]}"/><text text-anchor="middle" fill="white"></text></g>`).join('')}</svg>
    <div class="projection-key">${c.gens.map(g=>`<span style="color:${color(c,g)}">━ ${fword(v,g)}</span>`).join('')}</div>
    <div class="projection-controls"><button class="primary play-collapse">Play</button><input aria-label="Collapse progress" type="range" min="0" max="1000" value="0"><button class="reverse-collapse">Reverse</button></div>
    <div class="fiber-list">${rows}</div></div>`);
  modal.scrollTop=0;
  const demo=$('.collapse-demo',modal),nodes=$$('.projection-node',demo),paths=$$('.projection-link',demo);
  const slider=$('input',demo),play=$('.play-collapse',demo),reverse=$('.reverse-collapse',demo);
  let progress=0,frame=0,last=0,direction=1,phase=-1;
  function draw(value){
    progress=Math.max(0,Math.min(1,value));
    slider.value=Math.round(progress*1000);
    const u=Math.min(1,Math.max(0,(progress-.15)/.75)),t=u*u*(3-2*u);
    const mix=(x,y)=>x+(y-x)*t;
    const point=(p,q)=>p.map((x,k)=>mix(x,q[k]));
    const next=Number(t>.85);
    nodes.forEach((node,i)=>{
      const j=image[i],r=mix(start.r,end.r);
      node.style.display=t===1&&image.indexOf(j)!==i?'none':'';
      node.setAttribute('transform','translate('+point(start.nodes[i],end.nodes[j])+')');
      node.firstChild.setAttribute('r',r);
      const text=node.lastChild;
      if(next!==phase)text.innerHTML=Art.mathLabel(next?coset(target.reps[j],'K'):coset(source.reps[i],'H'));
      const size=r*Math.min(.94,2.85/text.textContent.length);
      text.setAttribute('font-size',size);text.setAttribute('y',size*.31);
      text.setAttribute('opacity',Math.max(0,1-Math.min(t,1-t)*5));
    });
    links.forEach((e,i)=>{
      const pts=e.points.map((p,k)=>point(p,e.goal[k]));
      const path=paths[i];
      path.style.display=t===1&&links.findIndex(link=>link.to===e.to)!==i?'none':'';
      path.setAttribute('d','M'+pts[0]+' C'+pts.slice(1).join(' '));
      if(phase!==next){
        const arrow=next?e.to.arrow:e.arrow,url='url(#proj-'+e.g+')';
        path.setAttribute('marker-start',arrow===2?url:'none');
        path.setAttribute('marker-end',arrow?url:'none');
      }
    });
    phase=next;
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=progress===1?'Replay':'Play';
  }
  function tick(now){
    if(!demo.isConnected||!modal.open)return;
    draw(progress+direction*(now-last)/3600);
    last=now;
    if(direction===1?progress===1:progress===0)pause();
    else frame=requestAnimationFrame(tick);
  }
  function run(dir){
    pause();direction=dir;
    if(dir===1&&progress===1)draw(0);
    if(dir===-1&&progress===0)draw(1);
    play.textContent='Pause';last=performance.now();frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>frame?pause():run(progress===1||progress===0?1:direction);
  reverse.onclick=()=>run(frame?-direction:-1);
  slider.oninput=()=>{draw(+slider.value/1000);pause()};
  AnimationExport.bind(demo.querySelector('.projection-controls'),()=>{
    const original=progress,playing=!!frame,back=direction<0;
    pause();
    return {name:back?'Expand cosets':'Collapse cosets',duration:3600,
      frame(t){draw(back?1-t:t);return AnimationExport.snapshot(demo.querySelectorAll('.projection-graph'))},
      restore(){draw(original);pause();if(playing&&modal.open)run(direction)}};
  });
  modal.addEventListener('close',pause,{once:true});
  draw(0);
  if(c.animate)run(1);
}
function typeInfo(v,t){
  const {a,c}=v,G=a.G,{H,choices,witness,obstruction}=t;
  const current=choices.filter(q=>q.local),available=choices.filter(q=>!q.used);
  const example=q=>`<span class="orbit-strip">${q.orbit.map(x=>tile(c,x)).join('')}</span>`;
  const menu=shapes[c.shape].toLowerCase()+'s'+(c.both?'':' by '+(c.edges?'edges':'vertices'));
  let explanation=current.length?count(current.length,'orbit')+' of this type among the '+menu+'.':'No orbit of this type among the '+menu+'.';
  const ordinary=!G.cyclic&&!G.klein&&c.map.join()===defaultMap(G).join()&&c.shape===G.n;
  if(!current.length&&ordinary&&H.members.every(g=>g<G.n)){
    const period=G.n/H.size;
    if(period===1)explanation+=' A one-step rotation fixes only solid colorings. Every reflection fixes them too.';
    else if(period<=3)explanation+=' The required rotations force a repeating block of length '+period+'. Every binary block of this length has a reflection symmetry, so the stabilizer must also contain a reflection.';
    else if(period<=5)explanation+=' Every binary coloring of this polygon has a reflection symmetry. A trivial stabilizer requires breaking all reflections.';
  }
  if(ordinary&&H.key===Algebra.key(Algebra.range(G.n))&&
    (witness||choices.some(q=>q.n===2*G.n&& !q.edges))){
    const rotation=G.n===4?'quarter-turn':'rotation by '+angleText(G,1);
    explanation+=' On a '+2*G.n+'-gon with alternating vertex colors, a '+rotation+' moves each vertex two places. It preserves the colors, while the vertical reflection exchanges them.';
  }
  let more='';
  if(witness){
    const {n,bits}=witness;
    const word=range(n).map(i=>(bits>>i)&1).join('');
    more=`<div class="witness">${Art.polygon({shape:n,edges:false},bits,true)}
      <div><h3>${n} sides work</h3><p>Color by vertices, clockwise from the vertex just left of the top. The pattern <strong>${word}</strong> has stabilizer ${generated(v,H)}.</p>
      <p>The menu stops at 8 sides. This example keeps the same generator motions.</p></div></div>`;
  }else if(obstruction!==undefined){
    more=`<p>Changing the number of sides alone cannot help. With these assigned motions, ${fword(v,obstruction)} acts as the identity on every polygon that admits them. Every stabilizer must contain it, but this subgroup does not. Try changing the generator motions.</p>`;
  }
  const destinations=[...new Set(choices.filter(q=>!q.local).map(q=>shapes[q.n].toLowerCase()+'s by '+(q.edges?'edges':'vertices')))];
  const label=q=>shapes[q.n]+' · by '+(q.edges?'edges':'vertices')+(q.missing.length?' · '+q.missing.map(g=>G.word(g)).join(', ')+' acts trivially':'');
  dialog(v,'Orbit size '+t.size,`<div class="type-detail">
    <h3>Stabilizer ${iso(generated(v,H),H.type)}</h3>
    <p>Conjugacy class size ${math('[<i>G</i> : <i>N</i><sub><i>G</i></sub>(<i>H</i>)]')} = ${G.size} / ${H.normalizer.size} = ${H.conjugates.length}</p>
    <p>Normalizer ${math('<i>N</i><sub><i>G</i></sub>(<i>H</i>) = ')+generated(v,H.normalizer)}</p>
    <p>G-set automorphism group of this orbit<br>${autName('O')} <span class="congruent">≅</span> ${iso(quotient,H.autType)}</p>
    <p>The orbit has size ${G.size} / ${H.size} = ${t.size}. ${choices.length?'The examples have this stabilizer or a conjugate of it.':''}</p>
    <p>${explanation}</p>
    ${destinations.length?'<p><strong>Try</strong> '+destinations.join(', ')+'.</p>':''}
    ${more}
    ${t.present.length?'<h3>In this action</h3>'+choices.filter(q=>q.used).map(q=>`<div class="type-example"><div>${label(q)}${example(q)}</div><button data-remove-type="${q.orbit[0]}">Remove</button></div>`).join(''):''}
    ${available.length?'<h3>Add an orbit</h3>'+available.map((q,i)=>`<button class="type-add" data-add-type="${i}"><span>${label(q)}${example(q)}</span><b>+ Add</b></button>`).join(''):''}
    ${witness?'<p>The purple vertices form the orbit of one vertex under '+math('<i>H</i>')+'. On this polygon, only the identity motion fixes that vertex. A motion preserving the coloring must send it to a purple vertex, so the stabilizer is exactly '+math('<i>H</i>')+'.</p>':''}
    </div>`);
  modal.scrollTop=0;
  for(const button of $$('[data-remove-type]',modal))button.onclick=()=>{
    const orbit=a.which[+button.dataset.removeType],before=structuredClone(c);
    c.seeds=c.seeds.filter(x=>a.which[x]!==orbit);
    v.undo={before,after:c.seeds,message:'Orbit removed'};
    modal.close();render(v,true);
  };
  for(const button of $$('[data-add-type]',modal))button.onclick=()=>{
    const q=available[+button.dataset.addType],before=structuredClone(c);
    c.shape=q.n;c.edges=q.edges;c.seeds=[...c.seeds,q.orbit[0]];
    v.undo={before,after:c.seeds,message:'Orbit added'};
    modal.close();render(v,true);
  };
}
function toggleTypesSize(v){
  const section=$('.types-panel',v.el);
  const on=section.classList.toggle('types-open');
  document.body.classList.toggle('enlarged',on);
  const button=$('[data-action=largeTypes]',section);
  button.innerHTML=icon(on?'close':'expand');
  button.title=on?'Restore diagram size':'Enlarge diagrams';
  button.setAttribute('aria-label',button.title);
}
function latticePanel(v){
  const {c,a}=v;
  return c.lattice?`<section class="lattice-panel">
    ${header('lattice','Subgroup lattice',`<div class="tools">${toggle('subClasses','Subgroup conjugacy classes',c.subClasses)}${ibtn('lattice','close','Hide subgroup lattice')}</div>`)}
    <div class="lattice-scroll">${lattice(c,a)}</div>
    <div class="sub-caption"></div><div class="lattice-footer">${toggle('exact','Exact stabilizers only',c.exact)}
    <span tabindex="0" data-kind="kernel">${math('Ker(φ) = <span class="intersection-op"><span>⋂</span><small><i>s</i> ∈ <i>S</i></small></span> stab(<i>s</i>) = ')}${generated(v,a.kernel)}</span></div>
  </section>`:'';
}

function tables(v){
  const {c,a}=v;
  if(c.tablesHidden)return '';
  const tabs=`<div class="tools"><div class="seg tabs">${['fixed','order'].map((t,i)=>btn('table',['Fixed points','Orders'][i],`data-t="${t}" aria-pressed="${c.table===t}"`)).join('')}</div>${ibtn('toggleTables','close','Hide tables')}</div>`;
  const title=c.table==='fixed'?'Fixed point table':'Order table';
  const content=kind=>{
    const fixed=kind==='fixed';
    const cls=x=>a.which[x][0]===x?'start':'';
    return `<div class="table-box">
    <div class="scroll"><table aria-label="${fixed?'Fixed point table':'Order table'}">
      <thead><tr><th>${math('<i>G</i> ∖ <i>S</i>')}</th>${a.S.map(x=>`<th class="${cls(x)}" data-x="${x}" tabindex="0">${mini(v,x)}</th>`).join('')}<th title="Number of tiles fixed">#</th></tr></thead>
      <tbody>${a.G.ids.map(g=>`<tr data-row="${g}"><th data-g="${g}" tabindex="0">${fword(v,g)}</th>${a.S.map(x=>{
        const k=a.periods[g][x];
        return `<td data-g="${g}" data-x="${x}" class="${cls(x)} ${k===1?'one':''}" title="Cycle length ${k}">${fixed?(k===1?'✓':''):k}</td>`;
      }).join('')}<th data-g="${g}">${a.fix[g].length}</th></tr>`).join('')}</tbody>
      <tfoot><tr><th title="Stabilizer order">#</th>${a.S.map(x=>`<th class="${cls(x)}" data-x="${x}">${a.stab[x].size}</th>`).join('')}<th>${a.S.length?a.orbits.length*a.G.size:0}</th></tr></tfoot>
    </table></div></div>`;
  };
  const sum=a.fix.map(f=>f.length).join(' + ');
  return `<section class="tables">
    ${header('table',title,tabs)}
    <div class="table-pair">${content(c.table)}</div>
      <div class="counting" data-action="counting" tabindex="0"><strong>Orbit counting theorem ${icon('help',14)}</strong>
      ${math('('+sum+') / '+a.G.size+' = '+a.orbits.length)}<span>${a.orbits.length===1?'orbit':'orbits'}</span></div>
    </section>`;
}
function render(v,reset=false){
  const {c,el}=v;
  const expanded=!!$('.expanded',el),typesOpen=!!$('.types-open',el);
  const scrolls=['.tiles','.stage','.scroll','.lattice-scroll'].map(q=>$$(q,el).map(t=>[t.scrollLeft,t.scrollTop]));
  if(v.undo?.after!==c.seeds)v.undo=null;
  v.a=action(c);
  el.classList.toggle('show-seams',c.lines);
  const {a}=v;
  if(c.focus>=a.orbits.length)c.focus=-1;
  if(reset){v.pin=null;v.lastX=null;v.lastG=null;c.focus=-1}
  v.hover=null;
  if(!a.which[v.lastX])v.lastX=a.S.at(-1);
  if(v.lastG==null||v.lastG>=a.G.size)v.lastG=c.gens.at(-1);
  v.rendering=true;
  el.innerHTML=(views.length>1?`<div class="compare-title"><h2>Action ${v.id?'B':'A'}</h2>${v.id?btn('copy','Copy A')+btn('remove','Keep B only'):toggle('linked','Link switchboards',linked)+btn('remove','Keep A only')}</div>`:'')+
    toolbar(v)+`<div class="columns"><div class="rail">${picker(v)}${board(v)}</div><div class="middle">${graph(v)}${typePanel(v)}${latticePanel(v)}${tables(v)}</div><div class="side">${details(v)}</div></div>`;
  ['.tiles','.stage','.scroll','.lattice-scroll'].forEach((q,i)=> $$(q,el).forEach((t,k)=>{
    if(scrolls[i][k]&&!(q==='.tiles'&&v.menu!==[c.shape,c.edges,c.both].join()))t.scrollTo(...scrolls[i][k]);
  }));
  v.rendering=false;
  v.menu=[c.shape,c.edges,c.both].join();
  if(expanded)expand(v);
  if(typesOpen&&c.types)toggleTypesSize(v);
  v.refs=$$('[data-x], [data-g], [data-seed], [data-h], [data-row], [data-size], [data-kind]',el).filter(t=>!t.closest('.inspect'));
  v.highlighted=[];
  highlight(v,v.pin);
}
function mount(){
  document.body.classList.remove('enlarged');
  workspace.classList.toggle('compare',views.length===2);
  workspace.replaceChildren(...views.map(v=>v.el));
  const c=views[0].c;
  $('#convention').innerHTML=side(c.mode)+' action'+(op(c.mode)?' of '+math('<i>G</i><sup>op</sup>'):'')+icon('down',14);
  $('#compare').innerHTML=icon('compare')+(views.length===2?'End comparison':'Compare actions');
  views.forEach(v=>render(v));
}
function orbitInfo(v,x){
  const {a}=v,H=a.stab[x],N=H.normalizer;
  const {type}=a.automorphisms.components[a.orbits.indexOf(a.which[x])];
  return `<div class="orbit-info">
    <div>Stabilizer</div><div class="collection">${math('<i>H</i> = stab(')}${mini(v,x)}${math(') = ')}${generated(v,H)}</div>
    <div>Normalizer</div><div>${math('<i>N</i><sub><i>G</i></sub>(<i>H</i>) = ')}${generated(v,N)}</div>
    <div>G-set automorphism group of this orbit</div>
    <div>${autName('O')} <span class="congruent">≅</span> ${iso(quotient,type)}</div>
  </div>`;
}
function inspector(v,x,g){
  const {a,c,el}=v;
  const st=$('[data-kind="stab"]',el), fx=$('[data-kind="fix"]',el);
  if(st.dataset.current!==String(x)){
    st.dataset.current=x;
    st.innerHTML=x==null?'<span>Stabilizer</span>—':orbitInfo(v,x);
    const size=a.which[x]?.length;
    $('.theorem',el).innerHTML=`<h3>Orbit–stabilizer theorem</h3>${size?`<div class="equation"><div>${math('|<i>G</i>|')}<strong>${a.G.size}</strong></div> = <div>${math('|orb(<i>s</i>)|')}<strong>${size}</strong></div> × <div>${math('|stab(<i>s</i>)|')}<strong>${a.stab[x].size}</strong></div></div>`:'Select a tile.'}`;
  }
  if(fx.dataset.current!==String(g)){
    fx.dataset.current=g;
    fx.innerHTML=`<span>Fixator</span><div class="collection">${math('fix('+fword(v,g)+') = ')}<div class="strip">${strip(v,a.fix[g])}</div></div>`;
  }
}
function highlight(v,d){
  const {el,a,c}=v;
  let xs=[],gs=[],h,allStabs,grouped=false;
  const x=d?.x,g=d?.g;
  if(x!=null&&a.which[x]){v.lastX=x;h=a.stab[x];xs=[x];gs=h.members}
  if(g!=null){v.lastG=g;xs=a.fix[g];gs=[g]}
  if(g!=null&&x!=null)xs=[x];
  switch(d?.kind){
    case 'kernel': gs=a.kernel.members; h=a.kernel;allStabs=new Set(a.S.map(y=>a.stab[y].key));break;
    case 'points':xs=a.points;gs=a.G.ids;break;
    case 'size':xs=a.S.filter(y=>a.which[y].length===d.n);break;
    case 'type':xs=v.types[d.n].present.flatMap(i=>a.orbits[i]);break;
    case 'blocked':xs=Algebra.subdivisionSwap(a,a.orbits[d.n]).other||[];break;
    case 'orbit':xs=a.orbits[d.n]||[];break;
    case 'h':
      h=a.G.byKey.get(d.key);gs=h.members;grouped=true;
      xs=a.S.filter(y=>c.exact?a.stab[y]===h:gs.every(i=>a.perm[i][y]===y));break;
  }
  inspector(v,v.lastX,v.lastG);
  const X=new Set(xs),B=new Set(gs);
  for(const [node,cls] of v.highlighted)node.classList.remove(cls);
  v.highlighted=[];
  const mark=(node,cls)=>{node.classList.add(cls);v.highlighted.push([node,cls])};
  if(d)for(const node of v.refs){
    const data=node.dataset;
    const isX=X.has(+(data.x??data.seed)),isG=B.has(+(data.g??data.row));
    if(data.h){
      if(allStabs?.has(data.h))mark(node,'stab-lit');
      if(data.h===h?.key)mark(node,d.kind==='kernel'?'intersection':'lit');
    }else if(node.tagName==='TD'){
      if((x!=null&&+data.x===x)||(g!=null&&+data.g===g))mark(node,'axis');
      if(isX&&isG)mark(node,'hit');
    }else if(isX||isG||data.kind&&data.kind===d.kind||data.size&&d.kind==='size'&&+data.size===d.n)mark(node,'lit');
    if(c.identical&&g!=null&&data.g!==undefined&&node.classList.contains('switch')&&a.S.every(y=>a.perm[+data.g][y]===a.perm[g][y]))mark(node,'same');
  }
  const H=d?.kind==='orbit'?a.stab[a.orbits[d.n][0]]:d?.kind==='kernel'?null:d?.kind==='type'?v.types[d.n].H:h;
  if(H)for(const node of $$('.subgroup',el)){
    if(node.dataset.h===H.normalizer.key)mark(node,'normalizer');
    if(node.dataset.h===H.key&&d?.kind==='orbit')mark(node,'lit');
  }
  if(v.types){
    const i=d?.kind==='type'?d.n:v.types.findIndex(t=>t.H.key===H?.conjugates[0]);
    const t=v.types[i];
    if(t){
      for(const node of $$('[data-tid="'+i+'"]',el))mark(node,'matched');
      const j=v.types.findIndex(k=>k.H.key===H.normalizer.conjugates[0]);
      mark($('.type-subgroup[data-tid="'+j+'"]',el),'normalizer');
      if(d?.kind==='type')for(const node of $$('.subgroup',el))if(t.H.conjugates.includes(node.dataset.h))mark(node,'lit');
    }
    $('.type-caption',el).innerHTML=t?`<div>Class size ${H.conjugates.length} · Orbit size ${t.size} · ${typeDescription(v,t)}</div>
      <div class="type-math"><span>${math('<i>H</i> = ')+generated(v,H)}</span>
      <span>${math('<i>N</i><sub><i>G</i></sub>(<i>H</i>) = ')+(H.normalizer===H?math('<i>H</i>'):generated(v,H.normalizer))}</span>
      <span>${autName('O')} <span class="congruent">≅</span> ${iso(quotient,H.autType)}</span></div>`:
      'Hover over an orbit or subgroup to see its normalizer and G-set automorphism group.';
  }
  const trace=$('.trace',el);
  let message='';
  const caption=$('.sub-caption',el);
  if(caption)caption.innerHTML=h?iso(generated(v,h),h.type)+(c.subClasses?(h.conjugates.length===1?' · Normal subgroup':' · Class size '+h.conjugates.length):''):(c.subClasses?'Each dashed outline encloses one conjugacy class. Singletons are normal.':'Hover over a subgroup to see its type.');
  if(d?.kind==='type')message=generated(v,v.types[d.n].H)+' · '+typeDescription(v,v.types[d.n]);
  else if(d?.kind==='blocked')message=Algebra.subdivisionSwap(a,a.orbits[d.n]).reason;
  else if(d?.kind==='orbit'){
    const {type}=a.automorphisms.components[d.n];
    message='Orbit '+(d.n+1)+' symmetries &nbsp; '+autName('O')+' <span class="congruent">≅</span> '+iso(quotient,type);
  }else if(grouped)message=iso(generated(v,h),h.type)+'<span class="fixed-count">'+count(xs.length,'tile')+(c.exact?' with this stabilizer':' fixed by this subgroup')+'</span>';
  else if(g!=null && x!=null)message=notation(c,fword(v,g),mini(v,x))+' = '+mini(v,a.perm[g][x])+' · Cycle length '+a.periods[g][x];
  else if(g!=null)message=fword(v,g)+' &nbsp; '+motionText(v,g)+' · Fixes '+xs.length+' of '+a.S.length;
  else if(x!=null&&a.which[x])message=mini(v,x)+' '+math('<i>H</i> = stab(<i>s</i>) = ')+generated(v,h)+' · Orbit size '+a.which[x].length+
    ' · '+math('<i>N</i><sub><i>G</i></sub>(<i>H</i>) = ')+generated(v,h.normalizer)+
    '<span class="orbit-aut">G-set automorphism group of this orbit &nbsp; '+autName('O')+' <span class="congruent">≅</span> '+iso(quotient,a.automorphisms.components[a.orbits.indexOf(a.which[x])].type)+'</span>';
  else if(d?.kind==='points')message=count(xs.length,'tile')+' fixed by every group element';
  else if(d?.kind==='kernel')message=math('Ker(φ) = ')+generated(v,a.kernel)+' · Intersection of all stabilizers';
  trace.innerHTML=(v.pin?ibtn('unpin','close','Clear pin'):'')+(message||'Hover over a tile or group element. Click a tile to pin it.');
}
function linkable(v){return linked&&views.length===2&&views[1-v.id].c.group===v.c.group}
function show(v,d){
  if(!v?.a||v.rendering||!v.el.isConnected)return;
  v.hover=d;
  highlight(v,d||v.pin);
  if(linkable(v)){
    const other=views[1-v.id];
    highlight(other,d?.g!=null?{g:d.g}:other.pin);
  }
}
function inspectTarget(node,v){
  const t=node.closest?.('[data-x],[data-g],[data-seed],[data-h],[data-kind],[data-size],[data-orbit],[data-blocked],[data-tid]');
  if(!t)return null;
  const data=t.dataset;
  if(data.tid!=null)return {kind:'type',n:+data.tid};
  if(data.kind==='stab')return v.lastX==null?null:{x:v.lastX};
  if(data.kind==='fix')return {g:v.lastG};
  if(data.kind)return {kind:data.kind};
  if(data.h)return {kind:'h',key:data.h};
  if(data.blocked!=null)return {kind:'blocked',n:+data.blocked};
  if(data.orbit)return {kind:'orbit',n:+data.orbit};
  if(data.size)return {kind:'size',n:+data.size};
  if(data.seed!=null)return v.a.which[+data.seed]?{x:+data.seed}:null;
  return {...(data.g!=null?{g:+data.g}:{}),...(data.x!=null?{x:+data.x}:{})};
}
function stopAnimation(v){
  v.playback=null;
  $('.switch.playing',v.el)?.classList.remove('playing');
  for(const target of $$('.moving',v.el))target.getAnimations({subtree:true}).forEach(anim=>anim.cancel());
}
async function animate(v,g){
  const {a,c,el}=v;
  if(!c.animate)return;
  stopAnimation(v);
  const token=v.playback={},G=a.G;
  // Expand the displayed word. Left actions apply its rightmost letter first.
  const steps=!g?[0]:G.klein?G.paths(G.standard).get(g):
    c.preset==='st'?G.paths(G.st).get(g):
    [...Array(g%G.n).fill(1),...(g>=G.n?[G.n]:[])];
  if(side(c.mode)==='Left')steps.reverse();
  const nodes=$$('.node',el);
  if(!nodes.length)return;
  let continuing=false;
  for(const step of steps){
    const key=$('.switch[data-g="'+step+'"]',el);
    key.classList.add('playing');
    let last;
    for(const node of nodes){
      const x=+node.dataset.x,y=a.perm[step][x],positions=v.layouts[a.orbits.indexOf(a.which[x])];
      const [u,w]=positions.get(x),[i,j]=positions.get(y),dx=i-u,dy=j-w;
      const target=$('.moving',node),n=Algebra.family(x).shape,motion=a.byShape.get(n)[step];
      const angle=-360*(motion%n>n/2?motion%n-n:motion%n)/n;
      const rotate=d=>'rotate('+d+'deg)';
      const travel=t=>{
        const arc=4*t*(1-t)*.18;
        const move='translate('+(dx*t+dy*arc)+'px,'+(dy*t-dx*arc)+'px) ';
        if(!motion)return move+'scale('+(1+.12*Math.sin(Math.PI*t))+')';
        if(motion<n)return move+rotate(angle*t);
        return move+rotate(-angle/2)+' scaleX('+(1-2*t)+') '+rotate(angle/2);
      };
      const timing={duration:820};
      if(motion)for(const digit of $$('text',target))digit.animate([{opacity:0},{opacity:0}],timing);
      last=target.animate([0,.5,1,1].map((t,k)=>({transform:travel(t),offset:[0,.4,.8,1][k],easing:k?'ease-out':'ease-in'})),timing);
    }
    // The complete set of tiles is unchanged after each permutation. Restart
    // from the stationary drawing so each step matches a separate press.
    AnimationExport.watch('Polygon action',()=>AnimationExport.snapshot(el.querySelectorAll('.stage svg.diagram')),950,continuing);
    continuing=true;
    try{await last.finished}catch{return}
    if(v.playback!==token||v.a!==a||!el.isConnected)return;
    key.classList.remove('playing');
  }
  v.playback=null;
}

function physicalName(id){
  const n=Algebra.compatible([id])[0];
  return motionName(n,Algebra.local(n,[id])[0]);
}
function motionName(shape,i){
  if(i===0)return 'Identity';
  if(i<shape)return i*2===shape?'Half-turn':'Rotate '+(i*360%shape===0?i*360/shape+'°':i+' × 360°/'+shape)+' CCW';
  if(i===shape)return 'Reflect across vertical axis';
  if((i-shape)*2===shape)return 'Reflect across horizontal axis';
  const axis=(i-shape)*180/shape;
  if(axis===45||axis===135)return 'Reflect across '+(axis===45?'↗':'↘')+' diagonal ('+axis+'° CW from vertical)';
  return 'Reflect · '+(Number.isInteger(axis)?axis+'°':(i-shape)+' × 180°/'+shape)+' CW from vertical';
}
function dialog(v,title,content,confirm,confirmText='Apply'){

  modal.classList.toggle('show-seams',v.c.lines);
  modal.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${title}</h2>${ibtn('close','close','Close')}</div><div class="body">${content}</div>${confirm?`<div class="dialog-foot">${btn('close','Cancel')}${btn(confirm,confirmText,'class="primary"')}</div>`:''}`;
  if(!modal.open)modal.showModal();
}
function cycles(v){
  const {c,a}=v;
  dialog(v,'Permutation cycles',`<p>Each cycle follows one button until the starting tile returns. Its length is the entry in the order table.</p>
    <div class="custom">${a.G.ids.map(g=>btn('cycle',fword(v,g),`data-cycle="${g}"`)).join('')}</div>
    <div id="cycles"></div>`);
  const draw=g=>{
    for(const b of $$('[data-cycle]',modal))b.setAttribute('aria-pressed',+b.dataset.cycle===g);
    const seen=new Set(),parts=[];
    for(const x of a.S)if(!seen.has(x)){
      const route=[];
      for(let y=x;!seen.has(y);y=a.perm[g][y]){
        seen.add(y);
        route.push(mini(v,y));
      }
      parts.push('<span class="cycle">('+route.join(' ')+')</span>');
    }
    $('#cycles').innerHTML=`<h3>${math('φ('+fword(v,g)+')')} · ${motionText(v,g)}</h3><div class="cycle-list">${parts.join('')||'Empty set'}</div>`;
  };
  for(const b of $$('[data-cycle]',modal))b.onclick=()=>draw(+b.dataset.cycle);
  draw(v.lastG);
}
function mapping(v){
  const {a,c}=v,G=a.G,all=Algebra.choices(G);
  const selected=c.map.slice();
  const controls=G.standard.map((g,i)=>`<label>${word(G.word(g))} <select data-map="${i}"></select></label>`).join('');
  dialog(v,'Customize action',`<p>Assign one rigid motion per generator of ${name(c.group)}. ${c.allowIdentity?'Unavailable generator motions act as the identity on the affected shapes.':'It applies to every shape.'} Only choices satisfying the group relations are available.</p>
    ${c.mode!=='r'?'<p>Set the base right action below. The preview uses your current action convention.</p>':''}
    <div class="motion-controls">${controls}</div>
    ${btn('defaults','Restore natural motions','class="mint"')}
    <div id="preview"></div>
    ${toggle('identical','Highlight buttons with the same permutation',c.identical)}
    <p class="muted">CW means clockwise and CCW means counterclockwise. A motion can preserve a shape and still change its coloring.</p>`,'apply-map');
  function update(){
    $$('[data-map]',modal).forEach((el,i)=>{
      const valid=[...new Set(all.filter(pair=>!i||pair[0]===selected[0]).map(pair=>pair[i]))].sort((x,y)=>x-y);
      if(!valid.includes(selected[i]))selected[i]=valid.at(-1);
      el.innerHTML=valid.map(j=>opt(j,physicalName(j),j===selected[i])).join('');
    });
    const preview={...c};configure(preview,c.group,selected);
    const result=action(preview);
    const lost=c.seeds.length-preview.seeds.length;
    $('#preview').innerHTML=`<strong>Compatible shapes</strong><div>${result.allowed.map(n=>{const missing=Algebra.resolve(n,G,selected,c.allowIdentity).missing;return shapes[n]+(missing.length?' ('+missing.map(g=>word(G.word(g))).join(', ')+' → identity)':'')}).join(', ')}</div>${lost?'<p>Applying these motions removes '+count(lost,'incompatible selection')+'.</p>':''}<h3>${side(c.mode)} action of ${groupTitle(c)} on ${count(result.S.length,'tile')}</h3><p>${math('Ker(φ) = ')}${generated(v,result.kernel)} &nbsp; &nbsp; ${math('|φ(<i>G</i>)| = ')}${G.size/result.kernel.size}</p><p>Buttons on the ${shapes[preview.shape].toLowerCase()}</p><div class="motion-list">${G.ids.map(g=>`<div>${fword(v,g)} <span>${motionName(preview.shape,result.moves[g])}</span></div>`).join('')}</div>`;
  }
  modal.onchange=e=>{if(e.target.hasAttribute('data-map')){selected[+e.target.dataset.map]=+e.target.value;update()}};
  $('[data-action="defaults"]',modal).onclick=()=>{selected.splice(0,2,...defaultMap(G));update()};
  $('[data-action="apply-map"]',modal).onclick=()=>{
    c.identical=$('[data-field=identical]',modal).checked;modal.close();applyMotions(v,c.group,selected);
  };
  update();
}
function custom(v){
  const {a,c}=v;
  dialog(v,'Choose generators',`<p>Choose elements generating the entire group ${groupTitle(c)}. The action graph uses one edge color per generator.</p>
    <div class="custom">${a.G.ids.slice(1).map(g=>btn('generator',word(a.G.word(g)),`data-gen="${g}" aria-pressed="${c.gens.includes(g)}"`)).join('')}</div><p id="validation"></p>`,'apply-custom');
  const apply=$('[data-action="apply-custom"]',modal);
  const picked=()=>$$('[data-gen][aria-pressed=true]',modal).map(t=>+t.dataset.gen);
  function update(){
    const n=a.G.paths(picked()).size;
    apply.disabled=n!==a.G.size;
    $('#validation').textContent=n+' of '+a.G.size+' elements generated.'+(apply.disabled?' Choose additional elements.':'');
  }
  for(const b of $$('[data-gen]',modal))b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');update()};
  apply.onclick=()=>{c.gens=picked();c.preset='custom';modal.close();render(v,true)};
  update();
}
function choose(v){
  const {a,c}=v;
  const visited=new Set(),orbits=[];
  for(const x of a.tiles)if(!visited.has(x)){
    const orbit=[...new Set(a.perm.map(p=>p[x]))];
    for(const y of orbit)visited.add(y);
    orbits.push(orbit);
  }
  // Keep the two subdivisions separate, even for solid-color tiles.
  orbits.sort((u,w)=>(u[0]&256)-(w[0]&256)||u.length-w.length);
  const rows=orbits.map((orbit,i)=>{
    const x=orbit[0],edges=!!(x&256);
    const heading=!i||edges!==!!(orbits[i-1][0]&256);
    return `${heading?'<h3>'+shapes[c.shape]+' · By '+(edges?'edges':'vertices')+'</h3>':''}
      <label class="orbit-option">
        <input type="checkbox" aria-label="Orbit ${i+1}, ${count(orbit.length,'tile')}" ${a.which[x]?'checked':''}>
        <span class="orbit-strip">${orbit.map(y=>tile(c,y)).join('')}</span>
        <span>${count(orbit.length,'tile')}</span>
      </label>`;
  }).join('');
  dialog(v,'Select orbits',`<p>Check the orbits you want in the graph. Uncheck any you want to remove.</p>
    <div class="orbit-bulk">${btn('check-all','Check all')+btn('uncheck-all','Uncheck all')}</div>
    <div class="orbit-options">${rows}</div>`,'update-orbits','Update');
  const boxes=$$('.orbit-option input',modal);
  const tally=document.createElement('output');
  $('.dialog-foot',modal).prepend(tally);
  function refresh(){
    let selected=0,tiles=0;
    boxes.forEach((box,i)=>{if(box.checked){selected++;tiles+=orbits[i].length}});
    tally.textContent=count(selected,'orbit')+' · '+count(tiles,'tile');
  }
  $('.orbit-options',modal).onchange=refresh;
  for(const k of ['check-all','uncheck-all']){
    $('[data-action="'+k+'"]',modal).onclick=()=>{
      for(const box of boxes)box.checked=k==='check-all';
      refresh();
    };
  }
  refresh();
  $('[data-action="update-orbits"]',modal).onclick=()=>{
    // Preserve every explicit seed in retained orbits and other menus.
    const remove=new Set(),add=[];
    boxes.forEach((box,i)=>{
      const orbit=orbits[i];
      if(box.checked&&!a.which[orbit[0]])add.push(orbit[0]);
      if(!box.checked&&a.which[orbit[0]])for(const x of orbit)remove.add(x);
    });
    modal.close();
    if(!remove.size&&!add.length)return;
    const before=structuredClone(c);
    c.seeds=c.seeds.filter(x=>!remove.has(x)).concat(add);
    v.undo={before,after:c.seeds,message:'Orbits updated'};
    render(v,true);
  };
}
function display(v){
  const {c}=v;
  dialog(v,'Graph display',`<div class="preferences">
    ${toggle('digits','Label regions with 0 and 1',c.digits)}
    ${toggle('lines','Show subdivision lines',c.lines)}
    ${toggle('loops','Show self-loops',c.loops)}
    ${toggle('animate','Animate the switchboard',c.animate)}
    <label>Stabilizer labels <select data-field="stabs">${opt('off','Off',c.stabs==='off')+opt('gens','Generators at each tile',c.stabs==='gens')+opt('type','Isomorphism type per orbit',c.stabs==='type')}</select></label>
    </div><p>Choose a tile to pin its stabilizer. Choose a size below a component to focus on its orbit.</p>`,'apply-display');
  $('[data-action="apply-display"]',modal).onclick=()=>{
    $$('[data-field]',modal).forEach(t=>c[t.dataset.field]=t.type==='checkbox'?t.checked:t.value);
    modal.close();render(v);
  };
}
const modes=[
 ['r','Right action','Read products left to right. Pressing r then f applies rf. Each generator makes its assigned motion.'],
 ['l','Equivalent left action','Read products right to left. The g button uses the original motion of g⁻¹. A rotation reverses direction and a reflection stays the same.'],
 ['lop','Left action of the opposite group','Keep the motion of each underlying element and reverse multiplication. Pressing r then f now gives fr in the opposite group.'],
 ['rop','Right action of the opposite group','Read products left to right in the opposite group. Each underlying element acts by its original inverse motion.']
];
function convention(v){
  const {c}=v;
  dialog(v,'Actions and notation',`<p>Start with the right action of ${math('<i>G</i>')}. In the opposite group ${math('<i>G</i><sup>op</sup>')}, the product written ${word('rf')} is the original ${word('fr')}. The switchboard labels use the selected multiplication.</p>
    <div class="modes">${modes.map(([id,title,text])=>`<label><input type="radio" name="mode" value="${id}" ${id===c.mode?'checked':''}><span><strong>${title}</strong>${text}</span></label>`).join('')}</div>
    <div id="convention-example"></div>
    <h3>Notation</h3><div class="notations"></div>
    <p class="muted">The examples use dihedral generators. In both reading directions, s = f and t = fr, so st = r. These settings apply to both actions in a comparison.</p>`,'apply-convention');
  const mode=()=>$('[name=mode]:checked',modal).value;
  function refresh(){
    const notationValue=$('[name=notation]:checked',modal)?.value??c.notation;
    const G=v.a.G, next=Algebra.motions(c.shape,G,Algebra.resolve(c.shape,G,c.map,c.allowIdentity).pair,mode());
    const button=G.standard[0], row=G.klein||G.cyclic?[button]:[button,G.n+1];
    $('#convention-example').innerHTML='<strong>On this '+shapes[c.shape].toLowerCase()+'</strong>'+row.map(g=>'<div>'+word(G.word(g))+' &nbsp; '+motionName(c.shape,next[g])+'</div>').join('');
    $('.notations').innerHTML=['phi','dot','plain'].map(opt=>`<label><input type="radio" name="notation" value="${opt}" ${notationValue===opt?'checked':''}>${notation({...c,mode:mode(),notation:opt})}</label>`).join('');
  }
  refresh();
  modal.onchange=e=>{if(e.target.name==='mode')refresh()};
  $('[data-action="apply-convention"]',modal).onclick=()=>{
    views.forEach(w=>{w.c.mode=mode();w.c.notation=$('[name=notation]:checked',modal).value;w.pin=null});
    modal.close();mount();
  };
}
function explain(v,k){
  const {c,a}=v;
  if(k==='properties')dialog(v,'Properties of this action',Object.entries(definitions).map(([name,def])=>`<h3>${name} · ${a.properties[name]?'Yes':'No'}</h3><p>${def}</p>`).join(''));
  if(k==='counting')dialog(v,'Orbit counting theorem',`<p>Count the pairs ${math('(<i>g</i>, <i>s</i>)')} for which ${notation(c)} = ${word('s')}. Each checkmark counts one such pair.</p>
    <p>Each row counts a fixator and each column counts a stabilizer. By the orbit–stabilizer theorem, the columns of one orbit contain exactly ${math('|<i>G</i>|')} checkmarks altogether.</p><p>Here there are ${a.orbits.length*a.G.size} checkmarks across ${a.G.size} rows. The average is ${a.orbits.length}, the number of orbits.</p>
    <h3>Reading the order table</h3><p>An entry is the least positive ${math('<i>k</i>')} for which ${notation(c,'<i>g</i><sup><i>k</i></sup>')} = ${word('s')}. Entries equal to 1 correspond to checkmarks. The margins count these entries.</p>`);
  if(k==='help')dialog(v,'Exploring a group action',`<h3>Build the set</h3><p>By vertices, By edges and Both filter the menu. Choose Select orbits to check or uncheck several orbits, then click Update. Other menus keep their selections. Use the two arrows beside an orbit size to swap that orbit’s subdivision. Swap twice to return to your original selection. The arrows are disabled if the other orbit is already present or the colorings would no longer form one complete orbit. Hover over disabled arrows to see why. Use × beside an orbit size to remove that orbit. All and None apply to the visible menu. Orange is 0 and purple is 1. Green borders show your selections. Blue borders show the other tiles in their orbits. Teal rings link highlighted items across panels. Together these form the smallest invariant set containing your selection, its ${math('<i>G</i>')}-closure.</p>
    <h3>Change the group</h3><p>Changing groups restores the standard motions and keeps compatible selections. A 90° turn preserves squares and octagons. A half-turn also permits rectangles and hexagons. Use Customize action to change the motions.</p>
    <h3>Explore the graph</h3><p>Hover over a switchboard button to see the tiles it fixes. Press it to play the motion. Hover over a graph tile to see its stabilizer. Click to pin a highlight and use Escape to release it. Edges follow the selected generators. Involutions have undirected edges between distinct tiles. All self-loops have arrows.</p>
    <h3>Read the tables</h3><p>Rows give fixators and columns give stabilizers. A full row belongs to Ker(φ) and a full column belongs to Fix(φ). The order table gives the length of the cycle through each tile. Click the orbit counting theorem for details.</p>
    <h3>G-set poset</h3><p>Choose Show G-set poset in Action details. Hover over either diagram to highlight matching orbits. Select a node to add an example, see which shape to try, or inspect a larger polygon outside the menu.</p>
    <h3>Compare actions</h3><p>The second view starts as a copy. Swap individual orbits to compare subdivisions. Edit either action independently. Linked switchboards press the same button on both sides when the groups agree.</p>`);
}


function configure(c,code,map){
  const G=group(code),allowed=Algebra.permitted(G,map,c.allowIdentity);
  if(c.group!==code){c.gens=[...G.standard];c.preset='rf'}
  c.group=code;c.map=map;
  c.seeds=c.seeds.filter(x=>allowed.includes(Algebra.family(x).shape));
  if(!allowed.includes(c.shape))c.shape=c.seeds.length?Algebra.family(c.seeds[0]).shape:allowed.includes(G.n)?G.n:allowed[0];
}
function applyMotions(v,code,map,allowIdentity=v.c.allowIdentity){
  const before=structuredClone(v.c);
  v.c.allowIdentity=allowIdentity;
  configure(v.c,code,map);
  const lost=before.seeds.length-v.c.seeds.length;
  v.undo=lost?{before,after:v.c.seeds,message:count(lost,'incompatible selection')+' removed'}:null;
  render(v,true);
}
function pin(v,d){
  v.pin=JSON.stringify(v.pin)===JSON.stringify(d)?null:d;
  highlight(v,v.pin);
}
function single(c){
  views=[makeView(c,0)];mount();
}
function compare(){
  if(views.length>1)return single(views[0].c);
  const b=structuredClone(views[0].c);b.focus=-1;
  views.push(makeView(b,1));mount();
}
function expand(v){
  const section=$('.graph',v.el);
  section.classList.toggle('expanded');
  const on=section.classList.contains('expanded');
  document.body.classList.toggle('enlarged',on);
  const b=$('[data-action=expand]',section);
  b.innerHTML=icon(on?'close':'expand');b.title=on?'Close':'Enlarge action graph';
  b.setAttribute('aria-label',b.title);
}
document.addEventListener('click',e=>{
  const target=e.target;
  const button=target.closest('[data-action]');
  const k=button?.dataset.action;
  if(k==='rotations'){
    const panel=$('#turns');
    panel.hidden=!panel.hidden;
    button.setAttribute('aria-expanded',!panel.hidden);
    return;
  }
  if(button?.disabled||target.closest('.blocked-swap'))return;
  if(k==='open-turn'){begin(button.dataset.code,null,+button.dataset.shape,+button.dataset.step,+button.dataset.f);return}
  if(k==='open-shape'){begin(button.dataset.code,null,+button.dataset.shape);return}
  if(k==='example'){const n=+button.dataset.example;begin('D'+2*n,n);
    showExample(name('D'+2*n)+' on '+shapes[n].toLowerCase()+'s',word('r')+' turns '+360/n+'°. How many turns bring the tile back?');
    window.scrollTo(0,0);return}
  if(k==='chapter'){
    const n=+button.dataset.chapter,c=chapterExample(n);
    c.allowIdentity=$('[data-field=introIdentity]',workspace).checked;
    document.body.classList.remove('choosing');
    single(c);
    showExample(chapterTitle(n),chapterQuestion(n));
    window.scrollTo(0,0);return;
  }
  if(k==='begin'){begin(button.dataset.group);return}
  if(!views.length)return;
  if(k==='close'||target===modal){modal.close();return}
  if(target.closest('dialog'))return;
  const v=viewOf(target),{c,a}=v;
  const seed=target.closest('[data-seed]');
  if(seed){
    const x=+seed.dataset.seed;
    c.seeds=a.seeds.has(x)?c.seeds.filter(y=>y!==x):[...c.seeds,x];
    render(v,true);return;
  }
  const orbit=target.closest('[data-orbit]');
  if(orbit){c.focus=c.focus<0?+orbit.dataset.orbit:-1;render(v);return}
  switch(k){
    case 'reset':start();break;
    case 'convention':convention(v);break;
    case 'compare':compare();break;
    case 'remove':single(c);break;
    case 'copy':v.c=structuredClone(views[0].c);render(v,true);break;
    case 'shape':if(!v.id)showExample();c.shape=+button.dataset.n;render(v,true);break;
    case 'family':Object.assign(c,Algebra.family(+button.dataset.base),{both:false});render(v,true);break;
    case 'division':
      c.both=button.dataset.edges==='2';c.edges=button.dataset.edges==='1';
      render(v,true);break;
    case 'swap':
    case 'drop':{
      const orbit=a.orbits[+button.dataset.index],before=structuredClone(c);
      const destination=orbit[0]^256;
      if(k==='swap'){
        const swap=Algebra.subdivisionSwap(a,orbit);
        if(swap.reason)return;
        c.seeds=swap.seeds;
        Object.assign(c,Algebra.family(destination));
        v.pin=null;v.lastX=destination;
      }else c.seeds=c.seeds.filter(x=>!orbit.includes(x));
      v.undo={before,after:c.seeds,message:k==='drop'?'Orbit removed':'Subdivision swapped'};
      render(v,k==='drop');
      if(k==='swap'){
        const selected=$('[data-seed="'+destination+'"]',v.el);
        const menu=selected.closest('.tiles');
        menu.scrollTop+=selected.getBoundingClientRect().top-menu.getBoundingClientRect().top-menu.clientHeight/3;
      }
      break;
    }
    case 'undo':v.c=v.undo.before;v.undo=null;render(v,true);break;
    case 'clear':c.seeds=[];render(v,true);break;
    case 'all':case 'none':
      c.seeds=c.seeds.filter(x=>!a.tiles.includes(x)).concat(k==='all'?a.tiles:[]);
      render(v,true);break;
    case 'select':choose(v);break;
    case 'explainIdentity':
      dialog(v,'Unavailable motions',`<p><strong>Off</strong> · A faded shape lacks at least one of the assigned symmetries.</p>
      <p><strong>On</strong> · Teal shapes still admit every assigned motion. On gray shapes, a generator with an unavailable motion acts as the identity. All other buttons follow from products of those generators.</p>
      <p>For example, a quarter-turn cannot preserve a heptagon. With the usual ${name('D4')} generators, ${word('r')} acts as the identity on heptagons and ${word('f')} still reflects them. A coloring that changes under reflection has a two-tile orbit.</p>
      <p>Shapes stay faded if this substitution violates a group relation. Turning the option off removes any incompatible selections, with Undo available.</p>`);break;
    case 'mapping':mapping(v);break;
    case 'cycles':cycles(v);break;
    case 'custom':custom(v);break;
    case 'display':display(v);break;
    case 'collapse':collapseDialog(v,v.types[+button.dataset.from].H,v.types[+button.dataset.to].H);break;
    case 'typeInfo':typeInfo(v,v.types[+button.dataset.tid]);break;
    case 'largeTypes':toggleTypesSize(v);break;
    case 'types':
      if($('.types-open',v.el))toggleTypesSize(v);
      c.types=!c.types;render(v);
      if(c.types)$('.types-panel',v.el).scrollIntoView({block:'nearest'});
      break;
    case 'lattice':c.lattice=!c.lattice;render(v);break;
    case 'toggleTables':c.tablesHidden=!c.tablesHidden;render(v);break;
    case 'table':c.table=button.dataset.t;render(v);break;
    case 'expand':expand(v);break;
    case 'unpin':views.forEach(w=>{w.pin=null;highlight(w,null)});break;
    case 'automorphisms':explainAut(v);break;
    case 'help':case 'properties':case 'counting':explain(v,k);break;
    case 'prev':case 'next':
      c.focus=(c.focus+a.orbits.length+(k==='prev'?-1:1))%a.orbits.length;render(v);break;
    default:{
      const d=inspectTarget(target,v);
      if(!d)return;
      if(button?.dataset.size){
        const options=a.orbits.map((o,i)=>o.length===d.n?i:-1).filter(i=>i>=0);
        c.focus=options.find(i=>i>c.focus)??-1;render(v);return;
      }
      pin(v,d);
      if(d.g!=null&&d.x==null){
        if(target.closest('.switch'))animate(v,d.g);
        if(linkable(v)){
          const w=views[1-v.id];w.pin=v.pin;highlight(w,w.pin);
          if(target.closest('.switch'))animate(w,d.g);
        }
      }
    }
  }
});
document.addEventListener('change',e=>{
  const t=e.target,k=t.dataset.field;
  if(!k||t.closest('dialog'))return;
  if(k==='introIdentity'){
    start(t.checked,$('#turns').hidden?null:{code:$('[data-field=introGroup]').value,step:+$('[data-field=introTurn]').value,f:+$('[data-field=introFlip]')?.value});
    $('[data-field=introIdentity]',workspace).focus({preventScroll:true});
    return;
  }
  if(k==='introGroup'||k==='introTurn'||k==='introFlip'){
    const code=$('[data-field=introGroup]').value;
    const step=k==='introGroup'?1:+$('[data-field=introTurn]').value;
    const f=k==='introGroup'?Algebra.turn:+$('[data-field=introFlip]')?.value;
    $('#motions').innerHTML=rotationOptions(code,step,$('[data-field=introIdentity]').checked,f);
    $('[data-field="'+k+'"]').focus({preventScroll:true});
    return;
  }
  const v=viewOf(t),{c,a}=v;
  switch(k){
    case 'linked':linked=t.checked;break;
    case 'allowIdentity':applyMotions(v,c.group,c.map,t.checked);break;
    case 'typeLabels':c.typeLabels=t.value;render(v);break;
    case 'subClasses':c.subClasses=t.checked;render(v);break;
    case 'animate':case 'exact':
      c[k]=t.checked;
      if(k==='animate'&&!c.animate)stopAnimation(v);
      break;
    case 'group':if(!v.id)showExample();applyMotions(v,t.value,defaultMap(group(t.value)));break;
    case 'focus':c.focus=+t.value;render(v);break;
    case 'preset':
      if(t.value==='custom'){t.value=c.preset;custom(v);return}
      c.preset=t.value;c.gens=[...(c.preset==='rf'?a.G.standard:a.G.st)];render(v);break;
  }
});
function track(e){
  const option=e.target.closest('.shape-choice');
  if(option){
    const caption=$('.choice-reason',option.closest('.choice-row'));
    caption.textContent=option.dataset.reason;
    return;
  }
  const v=viewOf(e.target);
  if(!v?.a||modal.open)return;
  const d=inspectTarget(e.target,v);
  if(JSON.stringify(d)!==JSON.stringify(v.hover))show(v,d);
}
workspace.addEventListener('mouseover',track);
workspace.addEventListener('focusin',track);
workspace.addEventListener('mouseout',e=>{
  const row=e.target.closest('.choice-row');
  if(row&&!e.target.closest('.shape-choice')?.contains(e.relatedTarget))$('.choice-reason',row).textContent=$('.shape-choice:focus-visible',row)?.dataset.reason||'';
  const el=e.target.closest('article');
  if(el&&!el.contains(e.relatedTarget))show(viewOf(el),null);
});
workspace.addEventListener('focusout',e=>{
  const row=e.target.closest('.choice-row');
  if(row&&!row.contains(e.relatedTarget))$('.choice-reason',row).textContent='';
  if(!workspace.contains(e.relatedTarget))show(viewOf(e.target),null);
});
document.addEventListener('keydown',e=>{
  if(modal.open)return;
  if(e.key==='Escape'){
    const panel=$('.types-open');
    if(panel){toggleTypesSize(viewOf(panel));return}
    const g=$('.expanded');
    if(g)expand(viewOf(g));else views.forEach(v=>{v.pin=null;show(v,null)});
  }
  if(['Enter',' '].includes(e.key)&&e.target.matches('[tabindex="0"]:not(button)')){
    e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  }
});
modal.addEventListener('close',()=>{modal.onchange=null});
for(const t of $$('[data-icon]'))t.innerHTML=icon(t.dataset.icon,19);
start();
})();
