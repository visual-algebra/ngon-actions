const Art = (() => {
  const {range,regions}=Algebra;
  const tau=2*Math.PI;
  const p=(a,r=1)=>[r*Math.cos(a),r*Math.sin(a)];
  const add=([x,y],[u,v])=>[x+u,y+v];
  const fmt=([x,y])=>x.toFixed(2)+','+y.toFixed(2);
  const mid=([x,y],[u,v])=>[(x+u)/2,(y+v)/2];
  const plus=(pos,a,r)=>add(pos,p(a,r));
  const palette=['#d23939','#1967c5','#09915b','#9850ae','#cc7102','#008caa','#7b6d15','#425182','#832850','#6f9909','#795232','#4a4adc','#108b82','#ad5d89','#6240a5','#ad630f'];
  function color(c,g){
    const G=Algebra.group(c.group);
    if(g===G.n)return palette[1];
    if(!G.cyclic&&!G.klein&&g===2*G.n-1)return palette[2];
    if(G.klein&&g===3)return palette[2];
    if(g===1)return palette[0];
    const extras=c.gens.filter(i=>i!==1&&(G.cyclic||![G.n,2*G.n-1].includes(i)));
    return palette[3+extras.indexOf(g)]||palette[0];
  }
  function vertices(shape,R=46) {
    const n=regions(shape), a=-Math.PI/2-(n%2?0:Math.PI/n);
    if(shape===2)return [[-30,-46],[30,-46],[30,46],[-30,46]].map(v=>v.map(k=>k*R/46));
    return range(n).map(i=>p(a+i*tau/n,shape===4?R*1.36:R));
  }
  function shapeIcon(shape,edges=null){
    const v=vertices(shape,39);
    return '<svg viewBox="-53 -53 106 106" class="shape" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="6.4" stroke-linejoin="round" d="M'+v.map(fmt).join('L')+'Z'+(edges===null?'':v.map((z,i)=>'M0,0L'+fmt(edges?z:mid(z,v[(i+1)%v.length]))).join(''))+'"/></svg>';
  }
  const tileCache=new Map();
  function tile(c,x,digits=false){
    c=Algebra.family(x);x=x&255;
    return polygon(c,x,digits);
  }
  function polygon(c,x,digits=false){
    const key=[c.shape,+c.edges,x,+digits].join('-');
    if(tileCache.has(key))return tileCache.get(key);
    const v=vertices(c.shape), n=v.length, prev=i=>v[(i+n-1)%n], next=i=>v[(i+1)%n];
    const shift=c.shape===3?10:0;
    let paths='',nums='';
    v.forEach((z,i)=>{
      const pts=c.edges?[z,next(i)]:[mid(prev(i),z),z,mid(z,next(i))];
      const bit=x>>i&1;
      paths+='<path class="bit'+bit+'" d="M0,0L'+pts.map(fmt).join('L')+'Z"/>';
      if(digits){
        const [u,w]=c.edges?mid(z,next(i)).map(k=>k*.69):z.map(k=>k*(n>4?.62:.51));
        nums+='<text x="'+u+'" y="'+w+'" dy=".33em" fill="'+(bit?'white':'#322638')+'" font-size="'+(n>5?20:c.edges?21:25)+'">'+bit+'</text>';
      }
    });
    paths+='<path class="seams" d="'+v.map((z,i)=>'M0,0L'+fmt(c.edges?z:mid(z,next(i)))).join('')+'"/>';
    const result='<svg class="tile" viewBox="-51 -51 102 102" aria-hidden="true"><g transform="translate(0 '+shift+')">'+paths+'<path class="rim" d="M'+v.map(fmt).join('L')+'Z"/>'+nums+'</g></svg>';
    tileCache.set(key,result);
    return result;
  }
  const superWord=w=>w.replace(/\^(\d)/g,(_,n)=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[n]);
  function mathLabel(str){
    return str.replace(/[rfsthv]+|[¹²³⁴⁵⁶⁷⁸]/g,t=>{
      const n='⁰¹²³⁴⁵⁶⁷⁸'.indexOf(t);
      return n<0?'<tspan font-family="Letter">'+t+'</tspan>':'<tspan font-size="71%" dx=".12em" dy="-.68em">'+n+'</tspan><tspan dy=".483em">​</tspan>';
    });
  }
  function label(c,h){
    const G=Algebra.group(c.group), alt=c.preset==='st';
    return h.size===1?'{'+G.word(0)+'}':'⟨'+G.generators(h,alt).map(g=>superWord(G.word(g,alt))).join(', ')+'⟩';
  }
  // First try the generator cycles, then two matching rings, then a
  // path/cycle of involutions. Every tile gets a stable center.
  function layout(c,a,o){
    const N=o.length, coords=new Map(), dirs=new Map(), {perm}=a;
    const step=c.stabs==='gens'?(c.preset==='st'?94:121):91;
    let curved=-1;
    function place(x,P,d){coords.set(x,P);dirs.set(x,d)}
    if(N===1)place(o[0],[0,0],-Math.PI/2);
    else if(N===2)o.forEach((x,i)=>place(x,[(i-.5)*step*1.2,0],i?0:Math.PI));
    else{
      const cycles=c.gens.map(g=>{
        const route=[o[0]];
        while(perm[g][route.at(-1)]!==route[0])route.push(perm[g][route.at(-1)]);
        return route;
      });
      const full=cycles.findIndex(seq=>seq.length===N);
      const half=cycles.findIndex(seq=>seq.length*2===N&&N>=6);
      const ring=(seq,r,sign=-1,phase=0)=>seq.forEach((x,i)=>{
        const theta=phase-Math.PI/2+sign*i*tau/seq.length;
        place(x,p(theta,r),theta);
      });
      if(full>=0){
        curved=c.gens[full];
        const seq=cycles[full], flip=c.gens.find(g=>a.G.order(g)===2);
        const k=flip===undefined?0:seq.indexOf(perm[flip][seq[0]]);
        ring(seq,step/(2*Math.sin(Math.PI/N)),-1,Math.PI*k/N);
      }else if(half>=0&&c.gens.some(g=>!cycles[half].includes(perm[g][o[0]]))){
        const row=cycles[half],g=c.gens.find(g=>!row.includes(perm[g][o[0]]));
        const r=step/(2*Math.sin(Math.PI/row.length));
        ring(row,r+step);ring(row.map(x=>perm[g][x]),r);
        curved=c.gens[half];
      }else{
        const neighbors=x=>[...new Set(c.gens.map(g=>perm[g][x]))].filter(y=>y!==x);
        const end=o.find(x=>neighbors(x).length===1), route=[end??o[0]];
        if(o.every(x=>neighbors(x).length<=2)){
          while(route.length<N){
            const next=neighbors(route.at(-1)).find(y=>!route.includes(y));
            if(next===undefined)break;
            route.push(next);
          }
        }
        for(const x of route)for(const y of neighbors(x))if(!route.includes(y))route.push(y);
        if(end!==undefined&&route.length<=6&&o.every(x=>neighbors(x).length<=2)){
          route.forEach((x,i)=>place(x,[step*i,0],i?0:Math.PI));
        }else ring(route,step/(2*Math.sin(Math.PI/N)));
      }
    }
    return {coords,dirs,curved};
  }
  // Reserve space along the Bezier curves, including the ends where markers sit.
  // Work in SVG coordinates so placement is independent of zoom and screen size.
  function reserveCurve(blocks,A,B,C,D){
    const count=Math.ceil((Math.hypot(A[0]-B[0],A[1]-B[1])+Math.hypot(B[0]-C[0],B[1]-C[1])+
      (D?Math.hypot(C[0]-D[0],C[1]-D[1]):0))/4);
    for(let i=0;i<=count;i++){
      const t=i/count,s=1-t;
      const at=k=>D?s*s*s*A[k]+3*s*s*t*B[k]+3*s*t*t*C[k]+t*t*t*D[k]:
        s*s*A[k]+2*s*t*B[k]+t*t*C[k];
      const gap=i<3||i>count-3?8:5;
      blocks.push([at(0),at(1),gap,gap]);
    }
  }
  function placeLabel(blocks,[u,v],str,above){
    // Half extents of the label, including a little room for italic overhang.
    const w=2+[...str].reduce((sum,ch)=>sum+('⟨⟩, '.includes(ch)?3:'¹²³⁴⁵⁶⁷⁸'.includes(ch)?3.8:4.8),0);
    const h=11,sign=above?-1:1;
    let best,score=Infinity;
    function tryBox(dx,dy){
      const x=u+dx,y=v+dy;
      const distance=Math.hypot(dx,dy);
      if(distance>=score)return;
      let cost=distance;
      for(const [cx,cy,hw,hh] of blocks){
        const overlap=Math.min(w+hw-Math.abs(x-cx),h+hh-Math.abs(y-cy));
        if(overlap>0)cost+=100+overlap;
        if(cost>=score)return;
      }
      best=[x,y,w,h];score=cost;
    }
    // Prefer centered labels, then slide clear of incident arrows before
    // moving to the side of a tile. Test both directions for every offset.
    for(const gap of [39,45,53,62,72,84]){
      for(const shift of [0,5,10,15,20,26,34,44,56]){
        for(const dy of [sign*gap,-sign*gap]){
          tryBox(shift,dy);
          if(shift)tryBox(-shift,dy);
        }
      }
      for(const dx of [gap+w-h,h-gap-w]){
        for(const dy of [0,10,-10,20,-20,32,-32])tryBox(dx,dy);
      }
      if(score<=gap)break;
    }
    blocks.push(best);
    return best;
  }
  function diagram(c,a,o,idx,uid){
    c={...c,...Algebra.family(o[0])};
    const {coords,dirs,curved}=layout(c,a,o);
    const all=[...coords.values()], xs=all.map(q=>q[0]), ys=all.map(q=>q[1]);
    const margin=c.stabs==='gens'?58:39;
    const x0=Math.min(...xs)-margin,y0=Math.min(...ys)-margin;
    const W=Math.max(...xs)+margin-x0,H=Math.max(...ys)+margin-y0;
    const blocks=c.stabs==='gens'?all.map(([x,y])=>[x,y,27,27]):null;
    const paths=[],loops=new Map(o.map(x=>[x,[]])),pairs=new Map();
    const marker=g=>uid+'-'+idx+'-'+g;
    const tipSize=c.abstract?19:8;
    const defs=c.gens.map(g=>'<marker id="'+marker(g)+'" viewBox="0 0 8 8" markerWidth="'+tipSize+'" markerHeight="'+tipSize+'" refX="6.7" refY="3.5" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M0 0L7 3.5L0 7L1.5 3.5Z" fill="'+color(c,g)+'"/></marker>').join('');
    const edge=(g,d,arrow)=>paths.push('<path d="'+d+'" stroke="'+color(c,g)+'" '+(arrow?'marker-end="url(#'+marker(g)+')"':'')+(arrow===2?' marker-start="url(#'+marker(g)+')"':'')+'/>');
    for(const g of c.gens)for(const x of o){
      const y=a.perm[g][x];
      // In the poset an exchange is a single undirected edge, even when
      // the corresponding element has order greater than two in G.
      const arrow=a.perm[g][y]!==x?1:c.abstract||a.G.order(g)<=2?0:2;
      if(x===y){if(c.loops)loops.get(x).push(g);continue}
      if(arrow!==1&&x>y)continue;
      const k=Math.min(x,y)+'-'+Math.max(x,y);
      if(!pairs.has(k))pairs.set(k,[]);
      pairs.get(k).push({x,y,g,arrow});
    }
    const clearance=angle=>(c.shape===4?21/Math.max(Math.abs(Math.cos(angle)),Math.abs(Math.sin(angle))):c.shape===2?Math.min(15/Math.abs(Math.cos(angle)),22/Math.abs(Math.sin(angle))):22)+3;
    for(const entries of pairs.values())entries.forEach(({x,y,g,arrow},i)=>{
      const A=coords.get(x),B=coords.get(y), theta=Math.atan2(B[1]-A[1],B[0]-A[0]);
      let bend=(i-(entries.length-1)/2)*(x<y?1:-1)*Math.min(30,90/entries.length);
      if(curved>=0&&g!==curved&&entries.length===2)bend=0;
      if(g===curved){
        const radius=Math.hypot(...A);
        const side=Math.sign(A[0]*B[1]-A[1]*B[0]);
        bend=-side*(entries.length>1?17:Math.min(21,1.15*(radius-Math.hypot(...mid(A,B)))));
      }
      const Q=plus(mid(A,B),theta+Math.PI/2,bend);
      const tip=(P,extra)=>{
        const d=Math.atan2(Q[1]-P[1],Q[0]-P[0]);
        return plus(P,d,clearance(d)+extra);
      };
      const start=tip(A,arrow===2?2:0),end=tip(B,arrow?2:0);
      if(blocks)reserveCurve(blocks,start,Q,end);
      if(c.capture){
        const third=P=>P.map((z,i)=>(z+2*Q[i])/3);
        c.capture.push({g,x,y,arrow,points:[start,third(start),third(end),end]});
      }
      edge(g,'M'+fmt(start)+' Q'+fmt(Q)+' '+fmt(end),arrow);
    });
    let nodes='',labels='',extraX=0,extraY=0;
    for(const x of o){
      const A=coords.get(x),list=loops.get(x),dir=dirs.get(x);
      list.forEach((g,i)=>{
        const spread=list.length===2?1.25:tau/list.length;
        let d=dir+(i-(list.length-1)/2)*spread;
        if(o.length===2&&list.length<=2)d=-Math.PI/2+i*Math.PI;
        const outward=r=>plus(A,d,r);
        const radius=clearance(d);
        const end=t=>plus(A,d+t,clearance(d+t)-1);
        const control=w=>plus(outward(radius+34),d+Math.PI/2,w);
        const curve=[end(-.23),control(-24),control(24),end(.23)];
        if(blocks)reserveCurve(blocks,...curve);
        if(c.capture)c.capture.push({g,x,y:x,arrow:1,points:curve});
        edge(g,'M'+fmt(curve[0])+' C'+curve.slice(1).map(fmt).join(' '),true);
      });
      const [u,v]=A;
      if(c.abstract){
        nodes+='<circle cx="'+u+'" cy="'+v+'" r="17" fill="currentColor"/>';
        continue;
      }
      nodes+='<g transform="translate('+u+' '+v+')" data-x="'+x+'" tabindex="0" role="button" aria-label="Tile '+bits(a,x)+'" class="node"><rect x="-25" y="-25" width="50" height="50" rx="7"/><g class="moving">'+tile(c,x,c.digits).replace('<svg ','<svg x="-23" y="-23" width="46" height="46" ')+'</g></g>';
    }
    // All loops must be present before placing the first label.
    if(blocks)for(const x of o){
      const L=label(c,a.stab[x]),dir=dirs.get(x);
      const above=loops.get(x).length?Math.sin(dir)>.5:o.length>2&&Math.sin(dir)<-.4;
      const [cx,cy,hw,hh]=placeLabel(blocks,coords.get(x),L,above);
      extraX=Math.max(extraX,hw+6-Math.min(cx-x0,x0+W-cx));
      extraY=Math.max(extraY,hh+6-Math.min(cy-y0,y0+H-cy));
      labels+='<text class="glabel" x="'+cx+'" y="'+(cy+4.5)+'">'+mathLabel(L)+'</text>';
    }
    // Pad the outside of loops without shrinking diagrams that have none.
    const pad=[...loops.values()].some(l=>l.length)&&margin<55?21:0;
    const w=W+2*(pad+extraX),h=H+2*(pad+extraY);
    return {w,h,origin:[x0-pad-extraX,y0-pad-extraY],html:'<svg class="diagram" viewBox="'+[x0-pad-extraX,y0-pad-extraY,w,h].join(' ')+'" style="aspect-ratio:'+w+'/'+h+'"><defs>'+defs+'</defs>'+nodes+'<g class="links">'+paths.join('')+'</g>'+labels+'</svg>',coords};
  }
  function bits(a,x){return (x&255).toString(2).padStart(regions(Algebra.family(x).shape),'0').split('').reverse().join('')}
  function lattice(c,a){
    const {subgroups}=a.G;
    const orders=[...new Set(subgroups.map(H=>H.size))].reverse();
    const levels=orders.map(n=>subgroups.filter(H=>H.size===n));
    // Group adjacent subgroups beneath their parents. A long chain can
    // otherwise run through an entire row of unrelated reflections.
    // Normalize the 645 × 430 square layout to the original 600-unit width.
    // Keep labels and their hit areas at the published scale.
    const square=a.G.code==='D4', scale=square?600/645:1;
    const step=square?100*scale:83;
    const triangle=a.G.code==='D3';
    // Small Groups coordinates, indexed from the bottom level upwards.
    const pent=a.G.code==='D5',hex=a.G.code==='D6';
    const columns=pent?[[3.27],[1.55,2.41,3.27,4.13,4.99],[0],[3.27]]:
      hex?[[2],[2,2.6,3.2,3.8,4.4,5.1,5.8],[0],[4.4,5.1,5.8],[0,1,2],[2]]:null;
    const compactHex=hex&&c.preset!=='st';
    const box=H=>compactHex?(H.gens.length===2?68:50):Math.max(50,label(c,H).length*9+16);
    const unit=columns?Math.max(pent?84:96,...levels.flatMap((row,i)=>
      row.length<2?[]:[(Math.max(...row.map(box))+(compactHex?0:10))/(pent ? .86 : i===1 ? .6 : i===3 ? .7 : 1)])):0;
    const pos=new Map(),h=columns?86+unit*(pent?3.1*161/108:5*1.299):triangle?394:levels.length*step+30*scale;
    const w=columns?100+unit*(pent?4.99:5.8):Math.max(triangle?380:square?480:320,...levels.map(row=>row.length*(Math.max(...row.map(box))+(c.subClasses?20:9))));
    for(let i=levels.length-2;i>0;i--){
      const above=levels[i+1];
      const score=H=>{
        const parents=above.filter(K=>K.below.includes(H));
        return parents.reduce((s,k)=>s+above.indexOf(k),0)/Math.max(1,parents.length);
      };
      levels[i].sort((a,b)=>score(a)-score(b));
    }
    if(a.G.code==='D4'){
      levels[2].sort((u,v)=>[4,1,5].indexOf(u.gens.at(-1))-[4,1,5].indexOf(v.gens.at(-1)));
      levels[1].sort((u,v)=>[4,6,2,7,5].indexOf(u.gens[0])-[4,6,2,7,5].indexOf(v.gens[0]));
    }
    if(hex){
      const order=[3,6,10,8,9,7,11];
      levels[1].sort((u,v)=>order.indexOf(u.gens[0])-order.indexOf(v.gens[0]));
      for(const i of [3,4])levels[i].sort((u,v)=>u.gens.at(-1)-v.gens.at(-1));
    }
    // Keep every conjugacy class contiguous before drawing its boundary.
    if(c.subClasses)for(const row of levels){
      const order=[...new Set(row.map(H=>H.conjugates[0]))];
      row.sort((a,b)=>order.indexOf(a.conjugates[0])-order.indexOf(b.conjugates[0]));
    }
    // Match the D₃ interval of Dic₆. Rows here run from bottom to top.
    const y=i=>columns?h-39-unit*(pent?[0,1.35,1.75,3.1][i]*161/108:i*1.299):triangle?67+288*[1,4/7,1/3,0][i]:h-39*scale-i*step;
    levels.forEach((row,i)=>row.forEach((H,j)=>{
      const column=H.size===3?0:H.size===2?8+5*j:6;
      const x=columns?50+unit*columns[i][j]:triangle?w/2+16*(column-9):(j+.5)*w/row.length;
      const inset=a.G.code==='D8'&&H.gens[0]===2&&H.gens.length===2;
      pos.set(H,[60+(inset?x+(H.gens[1]===8?1:-1)*w/36:x),y(i)]);
    }));
    if(a.G.code==='D4'){
      levels[2].forEach((H,j)=>pos.get(H)[0]=pos.get(levels[1][j+1])[0]);
    }
    const rail=(title,x,values)=>'<g class="axis"><text x="'+x+'" y="20">'+title+'</text>'+values.map((m,i)=>'<text x="'+x+'" y="'+(y(i)+5)+'">'+m+'</text>').join('')+'</g>';
    const scales=rail('Index',28,orders.map(m=>a.G.size/m))+rail('Order',w+92,orders);
    const lines=subgroups.map(H=>H.below.map(K=>'<path d="M'+fmt(pos.get(H))+'L'+fmt(pos.get(K))+'"/>').join('')).join('');
    const outlines=c.subClasses?subgroups.filter(H=>H.key===H.conjugates[0]).map(H=>{
      const members=H.conjugates.map(k=>a.G.byKey.get(k));
      const left=Math.min(...members.map(K=>pos.get(K)[0]-box(K)/2))-5;
      const right=Math.max(...members.map(K=>pos.get(K)[0]+box(K)/2))+5;
      return '<rect class="class-ring" data-class-size="'+members.length+'" x="'+left+'" y="'+(pos.get(H)[1]-22)+'" width="'+(right-left)+'" height="44" rx="20"/>';
    }).join(''):'';
    const nodes=subgroups.map(H=>{
      const str=label(c,H),width=box(H);
      return '<g role="button" tabindex="0" class="subgroup" data-h="'+H.key+'" transform="translate('+pos.get(H)+')"><rect x="'+(-width/2)+'" y="-17" width="'+width+'" height="34" rx="11"/><text dy=".34em">'+mathLabel(str)+'</text></g>';
    }).join('');
    const width=w+120;
    const cap=square?';max-height:'+350*h/362+'px':hex?';max-height:510px':'';
    return '<svg class="lattice" style="min-width:'+width*.70+'px'+cap+'" viewBox="0 0 '+width+' '+h+'">'+scales+'<g class="covers">'+lines+'</g>'+nodes+outlines+'</svg>';
  }
  return {mathLabel,superWord,color,tile,polygon,shapeIcon,label,bits,diagram,lattice};
})();

