const {test}=require('node:test');
const assert=require('node:assert/strict');
const A=require('../algebra.js');
const base={shape:4,edges:false,group:'D4',mode:'r',seeds:[0,5,3],map:A.defaultMap(A.group('D4'))};
test('Chapter 5 squares and the two rectangle subdivisions',()=>{
  const a=A.action(base);
  assert.deepEqual(a.orbits.map(o=>o.length),[1,2,4]);
  assert.deepEqual(a.fix.map(f=>f.length),[7,1,3,1,3,3,3,3]);
  assert.deepEqual(a.periods[1].filter(Boolean).sort(),[1,2,2,4,4,4,4]);
  assert.deepEqual(a.stab[5].members,[0,2,5,7]);
  assert.deepEqual(a.kernel.members,[0]);
  assert.deepEqual(a.points,[0]);
  const b=A.action({...base,edges:true,seeds:base.seeds.map(x=>x+256)});
  assert.deepEqual(a.fix.map(f=>f.length),b.fix.map(f=>f.length));
  assert.deepEqual(b.stab[261].members,[0,2,4,6]);
  for(const shape of [2,4])for(const edges of [true,false]){
    const c=A.action({...base,group:'V4',shape,edges,map:A.defaultMap(A.group('V4')),seeds:a.S.map(x=>x+A.offset(shape,edges))});
    assert.deepEqual(c.orbits.map(o=>o.length),edges?[1,1,1,4]:[1,2,2,2]);
  }
});
test('Nonfaithful actions and changing closure',()=>{
  for(const [shape,group,map,order] of [[3,'D6',[1,3],2],[4,'D8',[1,4],2],[4,'C8',[1,0],2],[4,'C4',[2,0],2],[4,'D4',[2,4],2],[2,'D6',[1,2],3]]){
    const a=A.action({...base,shape,group,map:A.physical(shape,map),seeds:A.range(1<<A.regions(shape)).map(x=>x+A.offset(shape,false))});
    assert.equal(a.kernel.size,order);
  }
  const c={...base,shape:6,map:A.physical(6,[1,6]),group:'D6',seeds:[11+A.offset(6,false)]};
  assert.equal(A.action(c).S.length,12);
  assert.equal(A.action({...c,group:'C6',map:A.physical(6,[1,0])}).S.length,6);
});
test('Valid assignments respect multiplication under all four conventions',()=>{
  for(const code of A.codes){
    const G=A.group(code);
    if(!G.cyclic)assert.equal(G.mul(...G.st),1);
    assert.equal(G.paths(G.standard).size,G.size);
    for(const H of G.subgroups)for(const alt of [false,true]){
      assert.equal(A.key(G.paths(G.generators(H,alt)).keys()),H.key);
    }
    for(let shape=2;shape<=8;shape++){
      const M=A.motionGroup(shape);
      const maps=A.assignments(shape,G);
      assert.ok(A.choices(G).some(p=>String(p)===String(A.defaultMap(G))));
      for(const pair of maps)for(const mode of ['r','l','rop','lop']){
        const f=A.motions(shape,G,pair,mode);
        assert.equal(f[0],0);
        for(const i of G.ids)for(const j of G.ids){
          assert.equal(f[G.mul(i,j)],mode[0]==='l'?M.mul(f[j],f[i]):M.mul(f[i],f[j]));
        }
      }
    }
  }
});
test('Rigid motion permutations, all tiles and both subdivisions',()=>{
  for(let shape=2;shape<=8;shape++)for(const edges of [true,false]){
    const M=A.motionGroup(shape);
    for(const x of A.range(1<<A.regions(shape)))for(const g of M.ids){
      const y=A.move(shape,edges,g,x);
      assert.equal(A.weight(x),A.weight(y));
      for(const h of M.ids)assert.equal(A.move(shape,edges,h,y),A.move(shape,edges,M.mul(g,h),x));
    }
    for(const code of A.codes){
      const G=A.group(code);
      const a=A.action({shape,edges,group:code,mode:'r',map:A.physical(shape,A.assignments(shape,G).at(-1)),seeds:A.range(1<<A.regions(shape)).map(x=>x+A.offset(shape,edges))});
      assert.equal(a.fix.reduce((n,f)=>n+f.length,0),G.size*a.orbits.length);
      assert.equal(new Set(a.S).size,a.tiles.length);
      for(const x of a.S){
        assert.equal(a.stab[x].size*a.which[x].length,G.size);
        for(const g of G.ids)assert.equal(G.order(g)%a.periods[g][x],0);
      }
    }
  }
});
test('A single motion assignment applies to all tile families',()=>{
  assert.deepEqual(A.compatible(base.map),[4,8]);
  assert.deepEqual(A.compatible(A.defaultMap(A.group('D3'))),[3,6]);
  assert.throws(()=>A.action({...base,seeds:[A.offset(7,false)]}),/incompatible/);
  const square=1,oct=A.offset(8,false)+1;
  const a=A.action({...base,seeds:[square,oct]});
  assert.equal(a.byShape.get(4)[1],1);
  assert.equal(a.byShape.get(8)[1],2);
  for(const code of A.codes){
    const G=A.group(code);
    for(const pair of A.choices(G)){
      const allowed=A.compatible(pair);
      assert.ok(allowed.length);
      const action=A.action({...base,group:code,map:pair,shape:allowed[0],seeds:allowed.map(n=>A.offset(n,true)+1)});
      const distinct=new Set([...action.byShape].map(([n,moves])=>String(A.physical(n,moves))));
      assert.equal(distinct.size,1);
    }
  }
});
test('Subgroup classes partition each lattice and agree with the normalizer index',()=>{
  for(const code of A.codes){
    const G=A.group(code);
    const classes=G.subgroups.filter(H=>H.conjugates[0]===H.key);
    assert.deepEqual(classes.flatMap(H=>H.conjugates).sort(),G.subgroups.map(H=>H.key).sort());
    for(const H of G.subgroups){
      const normalizer=G.ids.filter(g=>H.members.every(h=>H.members.includes(G.mul(G.mul(g,h),G.inverse(g)))));
      assert.equal(normalizer.length*H.conjugates.length,G.size);
      for(const key of H.conjugates)assert.deepEqual(G.byKey.get(key).conjugates,H.conjugates);
    }
  }
});
test('Unavailable defining generators act as identity only when the relations hold',()=>{
  const x=A.offset(7,false)+2;
  const a=A.action({...base,allowIdentity:true,seeds:[x,1]});
  assert.equal(a.which[x].length,2);
  assert.equal(a.perm[1][x],x);
  assert.notEqual(a.perm[4][x],x);
  assert.equal(a.perm[5][x],a.perm[4][x]);
  assert.equal(a.which[1].length,4);
  assert.notEqual(a.perm[1][1],1);
  const invalid=A.resolve(3,A.group('D3'),A.physical(6,[2,7]),true);
  assert.equal(invalid.available,false);
  for(const code of A.codes){
    const G=A.group(code);
    for(const pair of A.choices(G))for(let n=2;n<=8;n++){
      const resolved=A.resolve(n,G,pair,true);
      if(!resolved.available)continue;
      const moves=A.motions(n,G,resolved.pair,'r'),M=A.motionGroup(n);
      for(const g of G.ids)for(const h of G.ids)assert.equal(moves[G.mul(g,h)],M.mul(moves[g],moves[h]));
    }
  }
});
test('Automorphisms distinguish repeated and nonisomorphic orbits',()=>{
  const example=A.action(base).automorphisms;
  assert.deepEqual(example.components.map(t=>t.type),['C1','C2','C2']);
  assert.equal(example.order,4n);
  // The one-purple and one-orange corner orbits are isomorphic.
  const copies=A.action({...base,seeds:[1,14]}).automorphisms;
  assert.equal(copies.classes.length,1);
  assert.equal(copies.order,8n);
  // A corner and a side have nonconjugate stabilizers.
  const distinct=A.action({...base,seeds:[1,3]}).automorphisms;
  assert.equal(distinct.classes.length,2);
  assert.equal(distinct.order,4n);
});
test('Each stabilizer has its own normalizer, determined by equal left and right cosets',()=>{
  for(const code of A.codes){
    const G=A.group(code);
    for(const H of G.subgroups){
      const expected=G.ids.filter(g=>A.key(H.members.map(h=>G.mul(g,h)))===A.key(H.members.map(h=>G.mul(h,g))));
      assert.deepEqual(H.normalizer.members,expected);
    }
  }
});
test('Subdivision swaps preserve all seeds, orbit order and closure on a round trip',()=>{
  let blocked=0,swapped=0;
  for(const group of A.codes){
    const map=A.defaultMap(A.group(group));
    for(const shape of A.compatible(map)){
      const c={...base,group,map,shape,both:true};
      const all=A.action({...c,seeds:A.range(1<<A.regions(shape)).map(i=>A.offset(shape,false)+i)});
      for(const o of all.orbits){
        const seeds=[...new Set([o[0],A.offset(shape,false),o.at(-1)])];
        const a=A.action({...c,seeds}),i=a.orbits.indexOf(a.which[o[0]]);
        const swap=A.subdivisionSwap(a,a.orbits[i]);
        if(swap.reason){blocked++;continue}
        const b=A.action({...c,seeds:swap.seeds});
        assert.deepEqual(new Set(b.S),new Set(a.S.map(x=>o.includes(x)?x^256:x)));
        const back=A.subdivisionSwap(b,b.orbits[i]);
        assert.deepEqual(back.seeds,seeds);
        assert.deepEqual(A.action({...c,seeds:back.seeds}).orbits,a.orbits);
        const occupied=A.action({...c,seeds:[...seeds,o[0]^256]});
        assert.equal(A.subdivisionSwap(occupied,occupied.which[o[0]]).other,occupied.which[o[0]^256]);
        swapped++;
      }
    }
  }
  assert.ok(blocked&&swapped);
});

test('Orbit types distinguish current examples, other shapes and larger polygons',()=>{
  for(const [n,seeds,total,present,local] of [[4,[0,5,3],8,3,5],[6,[0,21,9,1],10,4,7]]){
    const group='D'+n,G=A.group(group),c={...base,group,shape:n,both:true,map:A.defaultMap(G),seeds:seeds.map(x=>A.offset(n,n===6)+x)};
    const a=A.action(c),types=A.transitiveTypes(c,a);
    assert.equal(types.length,total);
    assert.equal(types.filter(t=>t.present.length).length,present);
    assert.equal(types.filter(t=>t.choices.some(q=>q.local)).length,local);
    const rotations=types.find(t=>t.H.key===A.key(A.range(n)));
    if(n===4)assert.deepEqual(rotations.choices.map(q=>q.n),[8]);
    else assert.deepEqual(types.filter(t=>t.witness).map(t=>t.witness.n),[12,12,12]);
    for(const t of types){
      assert.equal(t.choices.filter(q=>q.used).length,t.present.length);
      for(const q of t.choices){
        const b=A.action({...c,seeds:[q.orbit[0]]});
        assert.equal(b.stab[q.orbit[0]].conjugates[0],t.H.key);
        assert.equal(b.S.length,t.size);
      }
    }
  }
});
test('Every poset edge gives an equivariant collapse with equal fibers',()=>{
  for(const code of A.codes){
    const G=A.group(code);
    for(const K of G.subgroups)for(const h of K.below)for(const left of [false,true]){
      const {source,target,image,H}=A.collapse(G,G.byKey.get(h.conjugates[0]),K,left);
      for(const j of target.reps.keys())assert.equal(image.filter(x=>x===j).length,K.size/H.size);
      for(const g of G.ids)for(const i of source.reps.keys())
        assert.equal(image[source.perm[g][i]],target.perm[g][image[i]]);
    }
  }
});
test('Both coset actions have stabilizer H and respect the product',()=>{
  for(const code of A.codes){
    const G=A.group(code);
    for(const H of G.subgroups)for(const left of [true,false]){
      const {perm}=A.cosetAction(G,H,left);
      assert.deepEqual(G.ids.filter(g=>perm[g][0]===0),H.members);
      for(const g of G.ids)for(const h of G.ids)
        assert.deepEqual(perm[left?G.mul(h,g):G.mul(g,h)],perm[g].map(x=>perm[h][x]));
    }
  }
});
test('Every larger polygon witness has exactly the stated stabilizer',()=>{
  for(const group of A.codes){
    const G=A.group(group);
    for(const map of A.choices(G)){
      const shape=A.compatible(map)[0],c={...base,shape,group,map,seeds:[]};
      for(const t of A.transitiveTypes(c,A.action(c))){
        if(t.choices.length)continue;
        if(t.obstruction!==undefined){
          assert.ok(!t.H.members.includes(t.obstruction));
          continue;
        }
        assert.ok(t.witness);
        const {bits,n}=t.witness;
        const moves=A.motions(n,G,A.local(n,map),c.mode);
        assert.deepEqual(G.ids.filter(g=>A.move(n,false,moves[g],bits)===bits),t.H.members);
        if(group==='D5'&&map.join()===A.defaultMap(G).join())assert.equal(n,10);
      }
    }
  }
});
