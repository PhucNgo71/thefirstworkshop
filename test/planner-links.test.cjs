const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const js=fs.readFileSync('dist/office-layout.js','utf8');
const catalog=require('../server/catalog.json');
const context={window:{}};
for(const source of ['planner-prices','carpet-colours']){
  vm.runInNewContext(fs.readFileSync('dist/'+source+'.js','utf8'),context);
}
const code=[
  ['const P = window.tfwPlannerPrices','const vnd ='],
  ['const DW =','function floorLayer('],
  ['let rows = [];','// Mỗi nhóm bắt đầu trống'],
  ['const MSG =','const zoneIcons ='],
  ['const homeThumbnails=','function budgetThumbnail('],
  ['const subtotal=','function render('],
  ['const params=new URLSearchParams','applyPlanLanguage();\nbuildScene(']
].map(([a,b])=>{
  const start=js.indexOf(a),end=js.indexOf(b,start);
  assert.ok(start>=0 && end>start,a);
  return js.slice(start,end);
}).join('\n');
const script=new vm.Script(code+`
  const plan=layout();
  rows=count(plan).concat(floorRows(plan));
  showLinkedItems();
  ({S, linkedItems, rows, finishes, plan, total:subtotal(rows), showLinkedItems, HOME_MODELS, budgetDescription,
    workstationLevels, selectLevel, restoreWorkstation, previousLayouts, subtotal, zoneChoices,
    productImage, photoTag, recoverPhoto, HOME_EXTRAS,
    switchWorkspace, toggle, update:()=>count(layout()).concat(floorRows(layout()))});

`);
function open(search='',en=true){
  const elements={};
  const state=script.runInNewContext({...context,location:{search},en,URLSearchParams,
    $: id => elements[id]??={}, tr:s=>s, locale:()=>en?'en-GB':'vi-VN'});
  return {...state,elements,find:id=>state.rows.find(r=>r.id===id)};
}

test('Direct catalog links replace a default, show its zone, and preserve the other rooms',()=>{
  const link=open('?team=50&items=vox');
  assert.equal(link.S.sel,'work');
  assert.equal(link.find('vox').q,50);
  assert.equal(link.find('niro').q,20); // Meeting chairs remain.
  assert.equal(link.total-open('?team=50').total,50*(catalog.vox.price-catalog.niro.price));
  const room=open('?zone=meet&items=graph-table%2Cvox&team=50');
  assert.equal(room.S.sel,'meet');
  assert.equal(room.find('graph-table').q,2);
  assert.equal(room.find('vox').q,20);
  assert.equal(room.find('niro').q,50);
  assert.equal(room.find('kissen'),undefined);
  assert.equal(room.elements.resetLink.href,'?team=50');
  assert.equal(open('?items=framery-one-compact').S.sel,'phone');
  assert.equal(open('?items=daeha-dm3-500').S.sel,'train');
});

test('Graph meeting solution replaces meeting seats without charging for default Niro seats too',()=>{
  const link=open('?team=50&items=graph-table,graph-chair&zone=meet');
  assert.equal(link.find('graph-chair').q,20);
  assert.equal(link.find('graph-chair').p,null);
  assert.equal(link.find('graph-table').q,2);
  assert.equal(link.find('niro').q,50);
  assert.ok(link.plan.seq.room.every(id=>id==='graph-chair'));
  assert.equal(link.total,open('?team=50').total-20*catalog.niro.price+2*catalog['graph-table'].price);
});

test('Imported extras use the exact catalog variant and never add fake furniture or quote prices',()=>{
  const link=open('?team=50&items=screen-fabric-1400,anchor-headrest,worldone-headrest,spiralis-e60,anchor-headrest',false);
  const expected=['screen-fabric-1400','anchor-headrest','worldone-headrest','spiralis-e60'];
  assert.deepEqual([...link.linkedItems],expected);
  for(const id of expected){
    assert.equal(link.find(id).extra,true);
    assert.equal(link.find(id).q,1);
    assert.ok(!Object.values(link.plan.seq).flat().includes(id));
  }
  assert.equal(link.find('spiralis-e60').p,null);
  assert.equal(link.total-open('?team=50').total,2750000+5775000+16850000);
  assert.match(link.elements.linkedExtras.textContent,/Chỉ trong dự toán/);
  assert.equal(link.elements.linkedExtras.href,'#budget-screen-fabric-1400');
  link.rows.length=0;
  link.showLinkedItems();
  assert.equal(link.elements.linkedItems.hidden,true);
});

test('The selected carpet is an area-based, quote-only floor finish with a local swatch',()=>{
  const link=open('?items=patina,spiralis-e60&team=50&zone=work');
  assert.equal(link.finishes.work.id,'patina');
  assert.ok(fs.existsSync('dist/'+link.find('patina').floor));
  assert.ok(link.find('patina').q>0 && link.find('patina').q<link.plan.W*link.plan.H/1e6);
  assert.equal(link.total,open('?team=50').total);
  assert.match(link.elements.linkedPlan.textContent,/Patina/);
  assert.match(link.elements.linkedExtras.textContent,/SPIRALIS/);
  assert.equal(open('?items=retrofit&zone=phone').finishes.work.id,'retrofit');
  assert.equal(open('?items=retrofit&zone=meet').finishes.meet.id,'retrofit');
});

test('Every public catalog ID maps to one positive quantity, a carpet area or an extra',()=>{
  for(const id of Object.keys(context.window.tfwPlannerNames)){
    const link=open('?team=50&items='+encodeURIComponent(id));
    assert.equal(link.rows.filter(r=>r.id===id && r.q>0).length,1,id);
    assert.equal(link.find(id).p||0,catalog[id].price||0,id);
  }
});

test('Product handoff ignores invalid input and respects the picker capacity',()=>{
  const link=open('?team=123&items=constructor,__proto__,%3Csvg%3E,unknown&zone=toString');
  assert.equal(link.linkedItems.length,0);
  assert.equal(link.S.n,30);
  assert.equal(link.total,open().total);
  assert.equal(link.S.sel,'work');
  const multi=open('?team=30&items=kissen,graph-table,lux,meeting&zone=meet');
  assert.equal(multi.S.pick.mtab.length,3);
  assert.equal(multi.plan.q.meet,3);
  for(const id of multi.S.pick.mtab) assert.equal(multi.find(id).q,1);
});

test('Home solution includes a single desk, a single seat, and the requested optional arm',()=>{
  for(const en of [true,false]) {
    const link=open('?team=1&items=niro,sls470,m2pro&zone=work',en);
    assert.equal(link.S.n,1);
    assert.equal(link.plan.W*link.plan.H,8e6);
    assert.equal(link.plan.zones.length,0);
    assert.ok(Object.values(link.plan.q).every(n=>n===0));
    assert.deepEqual(Array.from(link.rows,r=>[r.id,r.q]),[['sls470',1],['niro',1],['m2pro',1]]);
    assert.equal(link.total,33990000);
    assert.equal(link.elements.resetLink.href,'?team=1');
    assert.match(link.elements.linkedPlan.textContent,/M2 Pro/);
    assert.ok(link.find('m2pro').shown);
    assert.match(link.elements.linkedPlan.textContent,/Niro/);
    assert.equal(open('?team=1',en).total,26400000);
  }
});
test('Home seating and desks replace defaults and permit a single item or no items',()=>{
  const link=open('?team=1');
  for(const [key,ids] of Object.entries(link.HOME_MODELS)) {
    for(const id of ids) {
      const chosen=open('?team=1&items='+id);
      assert.equal(chosen.rows.length,2,id);
      for(const row of chosen.rows) assert.doesNotMatch(chosen.budgetDescription(row),/undefined|null/,id);
      assert.deepEqual([...chosen.S.pick[key]],[id]);
      assert.equal(chosen.find(id).q,1);
      assert.equal(chosen.find(id).p||0,catalog[id].price||0,id);
    }
  }
  link.toggle('desk','fa5c-d-rectangle');
  link.toggle('chair','anchor-headrest');
  assert.deepEqual(Array.from(link.update(),r=>r.p),[4500000,5775000]);
  link.toggle('chair','anchor-headrest');
  assert.deepEqual(Array.from(link.update(),r=>r.id),['fa5c-d-rectangle']);
  link.toggle('desk','fa5c-d-rectangle');
  assert.equal(link.update().length,0);
});
test('Switching between a corporate layout and home keeps selections and floor areas separate',()=>{
  const link=open('?team=50&items=graph-chair,graph-table,m2pro,patina&zone=meet');
  const original=Array.from(link.rows,r=>[r.id,r.q]);
  link.switchWorkspace(1);
  assert.deepEqual(Array.from(link.update(),r=>[r.id,r.q]),[['sls470',1],['niro',1]]);
  link.toggle('chair','worldone-headrest');
  link.S.extra['us-pd']=2;
  link.switchWorkspace(50);
  assert.deepEqual(Array.from(link.update(),r=>[r.id,r.q]),original);
  link.switchWorkspace(1);
  assert.deepEqual(Array.from(link.update(),r=>[r.id,r.q]),[['sls470',1],['worldone-headrest',1],['us-pd',2]]);
  const floor=open('?team=1&items=warp-weft&zone=meet');
  assert.equal(floor.S.sel,'work');
  assert.equal(floor.find('warp-weft').q,8);
  assert.equal(floor.total,26400000);
});

test('Home accessories use real catalogue prices, clear the door and stay synchronized when the desk is removed',()=>{
  const link=open('?team=1&items=us-pd,m2pro,screen-fabric-1400');
  assert.equal(link.total,39740000);
  assert.equal(link.rows.length,5);
  assert.ok(link.rows.every(row=>row.q===1));
  const {accessories}=link.plan;
  assert.equal(Object.keys(accessories).length,3);
  const [x,y]=accessories['us-pd'];
  assert.ok(x-200>1090 && x+200<3200 && y-225>0 && y+225<2500);
  link.toggle('desk','sls470');
  const rows=link.update();
  assert.ok(rows.find(row=>row.id==='us-pd').shown);
  assert.ok(!rows.find(row=>row.id==='m2pro').shown);
  assert.ok(!rows.find(row=>row.id==='screen-fabric-1400').shown);
  assert.equal(rows.reduce((sum,r)=>sum+r.q*r.p,0),21040000);
});

test('All picker models and home accessories use local photos, with same-model backups for SLS desks',()=>{
  const {productImage,photoTag,recoverPhoto,zoneChoices,HOME_MODELS,HOME_EXTRAS}=open('?team=30',false);
  const ids=new Set([...Object.values(zoneChoices).flatMap(groups=>groups.flatMap(group=>group[2])),
    ...Object.values(HOME_MODELS).flat(),...Object.keys(HOME_EXTRAS)]);
  for(const id of ids) {
    const src=productImage(id);
    assert.ok(src.startsWith('assets/') && fs.statSync('dist/'+src).size>0, id);
    assert.ok(photoTag(id).includes('data-model="'+id+'"'), id);
  }
  const backups={sls470bench:'sls-670-bench-cutout.png',sls470:'sls-670-desk-actiforce.jpg','sls-470-pro':'sls-470-pro-cutout.png'};
  for(const [id,name] of Object.entries(backups)) {
    const frame={dataset:{}};
    const img={dataset:{model:id},style:{},src:productImage(id),getAttribute(){return this.src},closest(){return frame}};
    recoverPhoto({target:img});
    assert.equal(img.src,'assets/products/'+name);
    assert.ok(fs.statSync('dist/'+img.src).size>0);
    assert.equal(img.style.visibility,undefined);
    recoverPhoto({target:img});
    assert.equal(img.style.visibility,'hidden');
    assert.equal(frame.dataset.unavailable,'Chưa tải được ảnh');
  }
});

test('Workstation levels increase the estimate at every team size and price a shared bench only once',()=>{
  for(const n of [1,30,50,100,200,300]){
    const link=open('?team='+n);
    const levels=link.workstationLevels();
    assert.deepEqual(Array.from(levels,l=>l.key),['budget','mid','high','outstanding']);
    const mid=levels[1];
    assert.equal(mid.selected,true);
    assert.equal(mid.desk,n===1?'sls470':'sls470bench');
    assert.equal(link.selectLevel('mid'),false);
    assert.equal(link.selectLevel('unknown'),false);
    assert.equal(link.previousLayouts.length,0);
    const models=n===1?link.HOME_MODELS:Object.fromEntries(link.zoneChoices.work.map(([key,,ids])=>[key,ids]));
    const meetingSeats=link.plan.q.meet*10;
    let previous=0;
    for(const {key,desk,chair,cost} of levels){
      assert.ok(models.desk.includes(desk) && models.chair.includes(chair));
      const seats=desk==='sls470bench'?2:1;
      assert.equal(cost,catalog[desk].price/seats+catalog[chair].price);
      assert.equal(link.selectLevel(key),true);
      assert.deepEqual(Array.from(link.workstationLevels().filter(l=>l.selected),l=>l.key),[key]);
      const rows=link.update();
      const qty=id=>rows.find(r=>r.id===id)?.q??0;
      assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
      assert.equal(qty(desk),n/seats);
      assert.equal(qty(chair),n+(chair==='niro'?meetingSeats:0));
      assert.equal(qty('niro'),meetingSeats+(chair==='niro'?n:0));
      const total=link.subtotal(rows);
      assert.equal(total,link.total+n*(cost-mid.cost));
      assert.ok(total>previous,n+' people, '+key);
      previous=total;
    }
    for(const key of ['high','mid','budget','mid']){
      link.restoreWorkstation(link.previousLayouts.pop().workstation);
      assert.equal(link.workstationLevels().find(l=>l.selected).key,key);
    }
    assert.deepEqual(link.update(),link.rows);
  }
});

test('Changing a workstation preserves other zones and extras, and undo restores custom quantities and splits',()=>{
  const link=open('?team=50&zone=meet&items=graph-table,patina,m2pro');
  const {S}=link;
  S.pick.desk=['sls470bench','sls-470-pro'];
  S.split.desk={sls470bench:15,'sls-470-pro':10};
  S.q.meet=3;
  S.own={sls470bench:2,niro:3};
  S.extra.anchor=2;
  S.extra.m2pro=4;
  const before=link.update();
  const otherRows=rows=>rows.filter(r=>!['sls470bench','sls-470-pro','niro','fa5c-d-rectangle','anchor'].includes(r.id));
  assert.ok(!link.workstationLevels().some(l=>l.selected));
  assert.equal(link.selectLevel('budget'),true);
  const budget=link.update();
  assert.deepEqual(otherRows(budget),otherRows(before));
  assert.equal(link.finishes.meet.id,'patina');
  assert.equal(S.sel,'meet');
  assert.equal(S.q.meet,3);
  assert.equal(budget.find(r=>r.id==='niro').q,33);
  assert.deepEqual(Array.from(budget.filter(r=>r.id==='anchor'),r=>r.q),[50]);
  assert.equal(S.split.desk,undefined);
  assert.equal(S.own.sls470bench,undefined);
  link.restoreWorkstation(link.previousLayouts.pop().workstation);
  assert.deepEqual(link.update(),before);
  assert.equal(S.extra.anchor,2);
  assert.equal(S.split.desk.sls470bench,15);
  assert.equal(S.own.sls470bench,2);
});

test('Manual changes to a home workstation supersede its level undo history',()=>{
  const link=open('?team=1&items=m2pro');
  link.selectLevel('outstanding');
  assert.equal(link.previousLayouts.length,1);
  link.toggle('chair','vox');
  assert.equal(link.previousLayouts.length,0);
  assert.ok(!link.workstationLevels().some(l=>l.selected));
  assert.equal(link.update().find(r=>r.id==='m2pro').shown,true);
});
