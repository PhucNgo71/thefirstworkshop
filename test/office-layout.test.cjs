const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const js=fs.readFileSync('dist/office-layout.js','utf8');
const catalog=require('../server/catalog.json');
const ctx2=()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync('dist/product-details.js','utf8'),c);return c.window.productDetails;};
test('Office layout uses catalog prices and existing images',()=>{
 const ctx={window:{}};vm.runInNewContext(fs.readFileSync('dist/planner-prices.js','utf8'),ctx);
 for(const [id,price] of Object.entries(ctx.window.tfwPlannerPrices))assert.equal(price,catalog[id].price,id);
 const ids=[...js.matchAll(/^  '?([\w-]+)'?: \{n: /gm)].map(m=>m[1]);
 assert.equal(ids.length,30);
 const art=vm.runInNewContext(js.slice(js.indexOf('const chairArt ='),js.indexOf('const SIZES ='))+';chairArt');
 assert.ok(ctx2().niro.colourSchemes.some(s=>'niro-'+s.code.toLowerCase()===art.niro.t));
 for(const [id,item] of Object.entries(art))assert.ok(fs.existsSync('dist/assets/layout/'+item.t+'.jpg'),id);
 for(const id of ids)assert.ok(catalog[id],id);
 for(const [,name] of js.matchAll(/(?:t: |ph: \[|[?:,] \[)'([\w-]+)'(?! \+)/g))if(name.includes('-')&&!catalog[name])assert.ok(fs.existsSync(`dist/assets/layout/${name}.jpg`),name);
});
test('Phonebooths stay clear of entrances, with an aisle between clusters of at most two',()=>{
 const code=js.slice(js.indexOf('const DW ='),js.indexOf('function layout()'));
 const {boothSides,boothSpan,boothPoints}=vm.runInNewContext(code+';({boothSides,boothSpan,boothPoints})');
 for(const side of [null,true,false])for(let n=1;n<=20;n++)for(const shift of [0,50,100]){
   const depth=Math.max(6490,...boothSides(n,side).map(boothSpan));
   const pts=boothPoints({W:24000,H:6100+depth+1200,top:6100,lower:false,phones:n},side,shift);
   assert.equal(pts.length,n);
   if(side===null&&n>1)assert.equal(new Set(pts.map(p=>p.x)).size,2);
   for(const x of [750,23250]){
     const a=pts.filter(p=>p.x===x);
     for(let i=0;i<a.length;i++){
       assert.ok(a[i].y>=6775 && a[i].y<=6100+depth-675);
       if(i)assert.ok(a[i].y-a[i-1].y>=1349.99);
       if(i>1)assert.ok(a[i].y-a[i-2].y>=3799.99);
     }
   }
 }
});

test('Meeting rooms span the perimeter and core, opposite focus and lounge, without double-counting flooring',()=>{
 const code=js.slice(js.indexOf('const SIZES ='),js.indexOf('const colour ='))+
   js.slice(js.indexOf('const DW ='),js.indexOf('/* ---- Ký hiệu'))+
   js.slice(js.indexOf('function areas('),js.indexOf('const sqm ='));
 const {S,layout,floorAreas,boothPoints,BAND,MAIN}=vm.runInNewContext(code+';({S,layout,floorAreas,boothPoints,BAND,MAIN})');
 for(const n of [30,50,100,200,300])for(const clustered of [true,false])for(const leftSide of [null,true,false]){
   Object.assign(S,{n,clustered,leftSide});
   const l=layout(), rooms=l.zones.filter(z=>z.k==='meet');
   assert.equal(rooms[0].y,0);
   assert.equal(rooms.reduce((count,z)=>count+z.count,0),l.q.meet);
   assert.equal(rooms.length>1,l.q.meet>1);
   for(const z of rooms.slice(1)){
     assert.equal(z.w+2*MAIN,l.spine);
     assert.ok(z.y>=l.top && z.y+BAND+MAIN<=l.H-BAND);
   }
   for(const k of ['focus','lounge'])assert.equal(l.zones.find(z=>z.k===k).y,l.H-BAND);
   assert.equal([...floorAreas(l).values()].reduce((a,b)=>a+b),l.W*l.H);
   const pts=boothPoints(l,leftSide,S.shift);
   for(const x of new Set(pts.map(p=>p.x)))assert.ok(Math.abs(Math.max(...pts.filter(p=>p.x===x).map(p=>p.y))+675+MAIN+BAND-l.H)<.01);
 }
});

test('Shuffle preserves capacity and area with extra desks and individual chairs',()=>{
 const code=js.slice(js.indexOf('const SIZES ='),js.indexOf('const colour ='))+
   js.slice(js.indexOf('const DW ='),js.indexOf('/* ---- Ký hiệu'));
 const {S,layout,shuffleVariant}=vm.runInNewContext(code+';({S,layout,shuffleVariant})');
 S.pick.desk=['sls470bench']; S.pick.chair=['niro'];
 S.own={sls470bench:1,niro:1};
 for(const n of [30,50,100,200,300]){
   S.n=n; S.variant=0;
   const base=layout();
   assert.equal(base.extraDesks.length,2);
   assert.equal(base.extraChairs.length,1);
   assert.equal(base.pairs,n/2+1);
   for(let i=0;i<8;i++){
     const next=shuffleVariant(base,S.variant);
     assert.notEqual(next,S.variant);
     S.variant=next;
     const l=layout();
     assert.equal(l.W*l.H,base.W*base.H);
     assert.deepEqual(l.seq,base.seq);
     assert.equal(l.zones.filter(z=>z.k==='meet').reduce((sum,z)=>sum+z.count,0),l.q.meet);
   }
 }
});

function layoutControls(){
 const code=[
   ['const previousLayouts =','const chairSize ='],
   ['function moveBooths(','// One pass through'],
   ["$('sizes').onclick","$('opts').onclick"],
   ["$('startBlank').onclick",'const hl ='],
   ['function showLayout(','function applyPlanLanguage(']
 ].map(([start,end])=>js.slice(js.indexOf(start),js.indexOf(end))).join('\n');
 const controls={}, walkers=[];
 const $=id=>controls[id]??={id,focus(){},querySelector(){},querySelectorAll(){return [];}};
 const S={n:50,variant:0,clustered:true,leftSide:null,shift:100,sel:'phone',pick:{chair:['niro']},q:{},split:{}};
 const draw=()=>({q:{meet:2,train:3,phone:S.q.phone??3},bays:[{y:0}],r:1,core:0,shift:S.shift});
 const history=vm.runInNewContext(code+';({previousLayouts,forgetZoneCounts})',{
   S,$,KEY:{phone:'phone'},calm:true,draw,LAY:draw(),placePeople:l=>walkers.push(l.shift),callout(){},buildScene(){},render(){this.LAY=draw();}
 });
 const move=value=>{ $('boothShift').value=String(value); $('boothShift').oninput(); };
 return {S,$,history:history.previousLayouts,forget:history.forgetZoneCounts,walkers,move,click:id=>$(id).onclick()};
}

test('Undo steps through layout edits while preserving the current zone, models and quantities',()=>{
 const {S,history,click}=layoutControls();
 const settings=()=>[S.variant,S.clustered,S.leftSide,S.shift];
 const snapshots=[];
 for(const id of ['sideLeft','boothCenter','rowsMode','shufflePlan','sideRight','sideAuto','clusters']){
   snapshots.push(settings());
   click(id);
   assert.notDeepEqual(settings(),snapshots.at(-1),id);
   if(id!=='shufflePlan')click(id);
   assert.equal(history.length,snapshots.length,id+' must skip redundant changes');
 }
 S.sel='meet'; S.pick.chair=['vox']; S.own={vox:2}; S.q={meet:3};
 for(const expected of snapshots.reverse()){
   click('undoPlan');
   assert.deepEqual(settings(),expected);
   assert.equal(S.sel,'meet');
   assert.deepEqual(S.pick.chair,['vox']);
   assert.deepEqual(S.own,{vox:2});
   assert.deepEqual(S.q,{meet:3});
 }
 assert.equal(history.length,0);
});

test('Board quantity undo restores the model split without overwriting later product edits',()=>{
 const {S,$,history,click,forget}=layoutControls();
 S.split.phone={spod3:2,compact:1};
 const add=()=> $('zoneCount').onclick({target:{closest:()=>({dataset:{q:'1'}})}});
 add();
 assert.equal(S.q.phone,4);
 assert.equal(S.split.phone,undefined);
 click('undoPlan');
 assert.equal('phone' in S.q,false);
 assert.deepEqual(S.split.phone,{spod3:2,compact:1});
 click('sideLeft');
 add();
 forget('phone');
 assert.equal(history.length,1);
 click('undoPlan');
 assert.equal(S.q.phone,4);
 assert.equal(S.leftSide,null);
});

test('One booth drag is one undo step with people redrawn on each input',()=>{
 const {S,$,history,walkers,move,click}=layoutControls();
 const slider=$('boothShift');
 move(80); move(65); move(20);
 slider.onpointerup(); slider.onchange(); slider.onblur();
 assert.deepEqual(walkers,[80,65,20]);
 assert.equal(history.length,1);
 assert.equal($('undoPlan').disabled,false);
 move(35); move(20); slider.onpointerup();
 assert.equal(history.length,1);
 move(21); slider.onchange(); // keyboard
 click('undoPlan'); assert.equal(S.shift,20);
 click('undoPlan'); assert.equal(S.shift,100);
});

test('Layout undo history is bounded and cleared on team changes or starting blank',()=>{
 const {S,$,history,move,click}=layoutControls();
 for(let i=0;i<40;i++)click(i%2?'sideLeft':'sideRight');
 assert.equal(history.length,30);
 move(40);
 $('sizes').onclick({target:{closest:()=>({dataset:{n:'100'}})}});
 $('boothShift').onchange();
 assert.equal(S.n,100);
 assert.equal(history.length,0);
 click('rowsMode'); move(80);
 click('startBlank'); $('boothShift').onblur();
 assert.equal(history.length,0);
});

test('The visual carpet chooser is separate from desktop finishes and chair choices',()=>{
 const html=fs.readFileSync('dist/plan.html','utf8');
 assert.doesNotMatch(js+html,/data-chair=/);
 assert.deepEqual([...html.matchAll(/data-finish="(\w+)"/g)].map(m=>m[1]),['oak','white','grey']);
 for(const id of ['floorCollections','floorPatterns','floorColours','floorSearch'])assert.ok(html.includes('id="'+id+'"'),id);
});

function carpetPicker(){
 const ctx={window:{},locale:()=>'en-GB',Z:{work:'Work area',meet:'Meeting room'}};
 vm.runInNewContext(fs.readFileSync('dist/carpet-colours.js','utf8'),ctx);
 const code=js.slice(js.indexOf('const carpets ='),js.indexOf('function floorLayer('))+
   js.slice(js.indexOf('const subtotal='),js.indexOf('\n',js.indexOf('const subtotal=')));
 return vm.runInNewContext(code+';({carpets,carpetFinish,finishes,floorRows,subtotal})',ctx);
}

test('Every carpet design and colour resolves to its own named local swatch',()=>{
 const {carpets,carpetFinish}=carpetPicker();
 for(const [id,designs] of Object.entries(carpets)){
   assert.equal(carpetFinish(id).image,designs[0].colors[0].image);
   for(const [i,group] of designs.entries())for(const [j,colour] of group.colors.entries()){
     const finish=carpetFinish(id,i,j);
     assert.equal(finish.id,id);
     assert.equal(finish.name,colour.name);
     assert.equal(finish.image,colour.image);
     assert.ok(fs.existsSync('dist/'+finish.image),finish.image);
   }
 }
 assert.equal(carpetFinish('divided-glass',1,1).design,'Cascade');
 for(const args of [['unknown'],['divided-glass',-1],['divided-glass',0,-1],['divided-glass',0,999]]){
   assert.equal(carpetFinish(...args),null);
 }
});

test('Estimates combine matching carpet swatches, split different colours and keep carpet quote-only',()=>{
 const {carpetFinish,finishes,floorRows,subtotal}=carpetPicker();
 const plan={W:6000,H:4000,zones:[{k:'meet',w:2000,h:2000},{k:'meet',w:2000,h:1000}]};
 finishes.work=carpetFinish('divided-glass',0,0);
 finishes.meet=carpetFinish('divided-glass',0,1);
 const rows=floorRows(plan);
 assert.equal(rows.length,2);
 for(const [key,area,label] of [['work',18,'Work area'],['meet',6,'Meeting room']]){
   const row=rows.find(r=>r.floor===finishes[key].image);
   assert.equal(row.id,'divided-glass');
   assert.equal(row.q,area);
   assert.ok(row.note.includes(finishes[key].name));
   assert.ok(row.note.includes(label));
   assert.ok(row.note.includes(area+' m²'));
   assert.ok(!row.p);
 }
 assert.equal(subtotal(rows),0);
 finishes.meet=carpetFinish('divided-glass',0,0);
 const combined=floorRows(plan);
 assert.equal(combined.length,1);
 assert.equal(combined[0].q,plan.W*plan.H/1e6);
 assert.match(combined[0].note,/Work area/);
 assert.match(combined[0].note,/Meeting room/);
 delete finishes.meet;
 assert.equal(floorRows(plan)[0].q,18);
});

test('Planner header covers every layout size and zone and loads the desk illustration',()=>{
 const html=fs.readFileSync('dist/plan.html','utf8');
 const data=js.slice(js.indexOf('const Z ='),js.indexOf('const MAX ='))+
   js.slice(js.indexOf('const zoneIcons ='),js.indexOf("$('tabs').innerHTML"));
 const {Z,SIZES,zoneIcons}=vm.runInNewContext(data+';({Z,SIZES,zoneIcons})');
 assert.deepEqual([...html.matchAll(/data-n="(\d+)"/g)].map(m=>m[1]),Object.keys(SIZES));
 assert.deepEqual(Object.keys(zoneIcons),Object.keys(Z));
 const sketch=html.match(/class="deskSketch" src="([^"]+)"/)[1];
 assert.ok(fs.existsSync('dist/'+sketch));
});

test('Pinned estimate keeps its original team and compares against the current budget',()=>{
 const elements={};
 const $=id=>elements[id]??={setAttribute(k,v){this[k]=String(v);}};
 const ctx={$,S:{n:50,q:{},own:{},extra:{}},SUGGEST:{},finishes:{},calm:true,
   en:true,vnd:n=>n.toLocaleString('en-GB')+' ₫',NOTE:'',TOT:'2,319,240,000 ₫'};
 const refresh=vm.runInNewContext(js.slice(js.indexOf('let reference=null;'),js.indexOf('function render('))+';budgetView',ctx);
 refresh(2319240000,false,728.64);
 assert.equal($('perSeat').textContent,'46,384,800 ₫');
 assert.equal($('perSqm').textContent,ctx.vnd(Math.round(2319240000/728.64)));
 $('pinBudget').onclick();
 assert.equal($('perSqm').textContent,ctx.vnd(Math.round(2319240000/728.64)));
 assert.equal($('pinBudget')['aria-pressed'],'true');
 ctx.S.n=300;
 ctx.TOT='11,914,320,000 ₫';
 refresh(11914320000,false,3030.5);
 assert.equal($('perSeat').textContent,'39,714,400 ₫');
 assert.equal($('perSqm').textContent,ctx.vnd(Math.round(11914320000/3030.5)));
 assert.equal($('budgetDelta').textContent,'2,319,240,000 ₫ · 50 people\nUp 9,595,080,000 ₫');
 ctx.en=false;
 refresh(11914320000,false,3030.5);
 assert.equal($('pinLabel').textContent,'Bỏ ghim');
 $('pinBudget').onclick();
 assert.equal($('budgetDelta').textContent,'');
 ctx.TOT='Chưa chọn sản phẩm';
 refresh(0,true,3030.5);
 assert.equal($('pinBudget').disabled,true);
 assert.equal($('perSeat').textContent,'—');
 assert.equal($('perSqm').textContent,'—');
 ctx.S.n=1;
 ctx.HOME_SUGGEST={};
 ctx.tr=t=>t;
 refresh(26400000,false,8);
 assert.equal($('perSqm').textContent,'3,300,000 ₫');
});

function planningGeometry() {
 const code=[
   ['const PROD =','const vnd ='],
   ['const DW =','const sqm ='],
   ['function floorLayer(','const zoneKey ='],
   ['function glassRoom(','// Mỗi nhóm bắt đầu trống']
 ].map(([start,end])=>js.slice(js.indexOf(start),js.indexOf(end))).join('\n');
 const controls={};
 const $=id=>controls[id]??={style:{},clientWidth:1200,clientHeight:680,setAttribute(){},querySelectorAll(){return [];}};
 const P=Object.fromEntries(Object.entries(catalog).map(([id,p])=>[id,p.price]));
 const api=vm.runInNewContext(code+';({S,SUGGEST,MAX,draw,stations,circulation,peopleRoutes,boothPoints,count,floorAreas,doorX,chairSize,AISLE,DW,DD,GAP,SIDE})',
   {P,$,window:{},en:true,innerWidth:1440,locale:()=>'en-GB',tr:t=>t,m1:n=>n/1000,stopTour(){}});
 api.S.pick={...api.SUGGEST};
 return {...api,svg:()=>$('svg').innerHTML};
}

// Strict intersections allow two objects to share an edge, but no interior area.
const overlaps=(a,b)=>a.x<b.x+b.w-.01 && b.x<a.x+a.w-.01 && a.y<b.y+b.h-.01 && b.y<a.y+a.h-.01;
function verifySpace(l,api,context){
 const {DW,DD,GAP,SIDE,AISLE}=api;
 const desks=api.stations(l).map(({x,y})=>({x:x-DW/2,y:y-DD-SIDE,w:DW,h:2*(DD+SIDE)+GAP}));
 const booths=api.boothPoints(l,l.side,l.shift).map(({x,y})=>({x:x-500,y:y-610,w:1000,h:1220}));
 assert.equal(desks.length,l.pairs,context);
 assert.equal(booths.length,l.q.phone,context);
 const boxes=[...l.zones,...booths,...desks];
 for(const [i,a] of boxes.entries()){
   assert.ok(a.x>=0 && a.y>=0 && a.x+a.w<=l.W+.01 && a.y+a.h<=l.H+.01,context);
   for(let j=0;j<i;j++)if(overlaps(a,boxes[j]))assert.fail(context+' overlap '+JSON.stringify([a,boxes[j]]));
 }
 for(const [i,a] of desks.entries())for(let j=0;j<i;j++){
   const b=desks[j];
   if(Math.abs(a.x-b.x)<DW) assert.ok(Math.abs(a.y-b.y)>=a.h+AISLE-.01,context);
 }
 const areas=api.floorAreas(l);
 assert.ok(Math.abs([...areas.values()].reduce((a,b)=>a+b)-l.W*l.H)<.01,context);
 assert.ok(areas.get('work')>=desks.length*DW*(2*(DD+SIDE)+GAP),context);
}

// Read the symbols actually drawn, including the translation of perimeter rooms.
function renderedItems(api) {
 const items=[];
 const sizes={'precinct-focus-workpod':[920,840],'precinct-meet-booth':[2170,1435]};
 for(const chunk of api.svg().split('<g data-offset="').slice(1)){
   const offset=parseFloat(chunk);
   for(const [,id,x,y,angle,rw,rh] of chunk.matchAll(/<g class="item" data-p="([^"]+)" transform="translate\(([\d.]+) ([\d.]+)\) rotate\((-?\d+)\)"><g class="model">(?:<rect [^>]*?width="([\d.]+)" height="([\d.]+)")?/g)){
     let [w,h]=rw?[+rw,+rh]:sizes[id]||api.chairSize(id);
     if(+angle%180)[w,h]=[h,w];
     items.push({id,x:+x-w/2,y:offset+(+y)-h/2,w,h});
   }
 }
 return items;
}
// Sweep a 540 mm wide visitor along each segment, including both endpoints.
const visitorRadius=270;
function tooClose(a,b,clearance){
 const dx=Math.max(0,a.x-b.x-b.w,b.x-a.x-a.w);
 const dy=Math.max(0,a.y-b.y-b.h,b.y-a.y-a.h);
 return dx*dx+dy*dy<clearance*clearance;
}
function verifyPath(points,l,api,items,context){
 const segments=[];
 for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1], [xx,yy]=points[i];
   assert.ok(x===xx||y===yy,context+' diagonal');
   const segment={x:Math.min(x,xx),y:Math.min(y,yy),w:Math.abs(xx-x),h:Math.abs(yy-y)};
   const hit=items.find(it=>tooClose(segment,it,visitorRadius));
   if(hit)assert.fail(context+' blocked '+JSON.stringify([segment,hit]));
   for(const room of l.zones.filter(z=>z.k==='meet'||z.k==='train')){
     if(!overlaps(room,segment))continue;
     assert.ok(!room.island && x===xx && segment.y+segment.h>room.y+room.h,context);
     assert.equal(x,api.doorX(room.x,room.w/(room.count||1)),context+' missed door');
   }
   segments.push(segment);
 }
 return segments;
}
function verifyPeople(l,api,items,count,context){
 const paths=api.peopleRoutes(l,count), occupied=[];
 const planters=api.stations(l).filter(p=>p.planter).map(({x,y})=>({
   id:'planter',x:x-api.DW/2-475,y:y-610,w:420,h:1220
 }));
 const obstacles=items.concat(planters);
 assert.ok(paths.length>=count && paths.length<=count+4,context+' walker count');
 for(const [index,{points}] of paths.entries()){
   const label=context+' walker '+index;
   assert.ok(points.length>=2 && points.some(([x,y])=>x!==points[0][0]||y!==points[0][1]),label+' stationary');
   for(const [x,y] of points)assert.ok(x>=visitorRadius && x<=l.W-visitorRadius && y>=visitorRadius && y<=l.H-visitorRadius,label+' outside plan');
   // Each person reverses on the same path. Check every pair regardless of timing.
   const segments=verifyPath(points,l,api,obstacles,label);
   if(index>=count) assert.ok(segments.reduce((length,s)=>length+s.w+s.h,0)>=2500,label+' short internal walk');
   for(const s of segments){
     const other=occupied.find(t=>tooClose(s,t,2*visitorRadius));
     if(other)assert.fail(label+' crossing paths '+JSON.stringify([s,other]));
   }
   occupied.push(...segments);
 }
}
function verifyTour(l,api,context){
 const items=renderedItems(api).sort((a,b)=>a.x-b.x);
 for(const [i,it] of items.entries()){
   assert.ok(it.x>=0 && it.y>=0 && it.x+it.w<=l.W && it.y+it.h<=l.H,context+' '+it.id);
   for(let j=i+1;j<items.length && items[j].x<it.x+it.w;j++){
     if(overlaps(it,items[j]))assert.fail(context+' furniture collision '+JSON.stringify([it,items[j]]));
   }
 }
 for(const row of api.count(l)){
   const units=items.filter(it=>it.id===row.id).length;
   assert.equal(units,row.q*(row.id==='sls470bench'?2:1),context+' '+row.id);
   assert.equal(row.p,catalog[row.id].price||null,context+' '+row.id);
 }
 const {stops,route,north}=api.circulation(l);
 const expected=['work',...Object.keys(l.q).filter(k=>l.q[k])];
 assert.deepEqual(Array.from(stops,s=>s.key).sort(),expected.sort(),context);
 let previous;
 for(const stop of stops){
   const points=route(previous,stop);
   if(!previous)assert.deepEqual([...points[0]],[0,north],context);
   else assert.deepEqual(route(stop,previous),points.slice().reverse(),context);
   verifyPath(points,l,api,items,context+' route '+stop.key);
   previous=stop;
 }
 for(const count of [3,4,5,6])verifyPeople(l,api,items,count,context+' walkers='+count);
}
test('Adding a fourth phone booth changes the 50-person estimate by the displayed unit price',()=>{
 const {S,draw,count}=planningGeometry();
 const sum=vm.runInNewContext(js.slice(js.indexOf('const subtotal='),js.indexOf('function render('))+';subtotal');
 S.n=50;
 const initial=sum(count(draw()));
 S.q.phone=4;
 assert.equal(sum(count(draw()))-initial,catalog.spod3.price);
});

test('Office plans add walkers inside desk aisles as the team grows',()=>{
 const api=planningGeometry();
 for(const [n,perimeter,extra] of [[30,3,1],[50,4,2],[100,5,3],[200,6,4],[300,6,4]]){
   for(const clustered of [true,false]){
     Object.assign(api.S,{n,clustered});
     const l=api.draw(), walks=api.peopleRoutes(l,perimeter).slice(perimeter);
     assert.equal(walks.length,extra,'team '+n+' clustered='+clustered);
     const {left,right}=api.circulation(l);
     for(const {points} of walks) for(const [x,y] of points){
       assert.ok(x>left && x<right && y>=l.top && y<=l.H-l.bot,'internal walk stays in desk area');
     }
   }
 }
});
test('Seated people follow real furniture in every room, including shuffled and central meeting rooms',()=>{
  const api=planningGeometry(), {S}=api;
  for(const n of [30,50,100,200,300]) for(const variant of [0,5,10,17,23]){
    Object.assign(S,{n,variant});
    const l=api.draw(), items=renderedItems(api);
    const seated=l.occupants;
    assert.deepEqual([...new Set(seated.map(p=>p.zone))].sort(),['focus','lounge','meet','pantry','phone','train','work']);
    assert.equal(new Set(seated.map(p=>p.x+','+p.y)).size,seated.length);
    for(const {x,y,rot,zone} of seated){
      const inside=items.find(it=>it.x<=x && it.x+it.w>=x && it.y<=y && it.y+it.h>=y);
      assert.ok(inside,'missing seat in '+zone);
      assert.ok([0,90,180,270].includes(rot));
      if(zone==='lounge'||zone==='phone')continue;
      assert.equal(inside.x+inside.w/2,x);
      assert.equal(inside.y+inside.h/2,y);
      if(zone==='focus')continue;
      // Every chair faces a real table, including seats at the two short ends.
      const tx=x+[0,480,0,-480][rot/90],ty=y+[-480,0,480,0][rot/90];
      assert.ok(items.some(it=>it.w>=800 && it.x<=tx && it.x+it.w>=tx && it.y<=ty && it.y+it.h>=ty),'missing table in '+zone);
    }
    for(const z of l.zones.filter(z=>z.k==='meet')){
      const width=z.w/z.count;
      for(let i=0;i<z.count;i++){
        const x=z.x+i*width;
        const inRoom=seated.filter(p=>p.zone==='meet' && p.x>x && p.x<x+width && p.y>z.y && p.y<z.y+z.h);
        assert.ok(inRoom.length>=2 && inRoom.length<10);
      }
    }
  }
});
test('No people are seated on deleted or placeholder furniture, or in the one-person room',()=>{
  const api=planningGeometry(), {S}=api;
  S.n=50;
  S.pick.chair=[];S.pick.pod=[];S.pick.pchair=[];S.pick.mchair=[];
  const {occupants}=api.draw();
  assert.ok(!occupants.some(p=>['work','meet','focus','pantry'].includes(p.zone)));
  S.pick.chair=['worldone'];
  S.own={worldone:-48};
  assert.ok(api.draw().occupants.filter(p=>p.zone==='work').length<=2);
  S.n=1;
  assert.equal(api.draw().occupants.length,0);
});
test('Layout fits all seated workstations, keeps tours and walkers clear and draws quoted items across sizes and shuffles',()=>{
 const api=planningGeometry(), {S,MAX}=api;
 const none=Object.fromEntries(Object.keys(MAX).map(k=>[k,0]));
 const cases=[30,50,100,200,300].map(n=>({n,q:{},own:{}}));
 cases.push({n:30,q:none,own:{}},{n:30,q:{...none,phone:7},own:{}},
   {n:50,q:MAX,own:{sls470bench:2,niro:3}},{n:300,q:MAX,own:{}});
 for(const config of cases)for(const clustered of [true,false])for(const [leftSide,shift] of [[null,100],[true,0],[false,50]]){
   Object.assign(S,config,{clustered,leftSide,shift});
   S.pick.phone=leftSide===null?['spod3']:['framery-one-premium'];
   let base;
   for(const variant of [0,7,9,14,16,23]){
     S.variant=variant;
     const l=api.draw();
     const context=JSON.stringify({n:S.n,q:S.q,clustered,leftSide,variant});
     verifySpace(l,api,context);
     verifyTour(l,api,context);
     const budget=api.count(l).reduce((total,row)=>total+row.p*row.q,0);
     base??=[l.W,l.H,budget];
     assert.deepEqual([l.W,l.H,budget],base,context);
   }
 }
});

test('All worktops change together without recolouring other furniture or changing the estimate',()=>{
  for(const n of [1,30,50,100,200,300]){
    const api=planningGeometry();
    api.S.n=n;
    if(n===1)api.S.pick.desk=['sls470'];
    const rows=api.count(api.draw());
    const outlines=()=>api.svg().replace(/<rect class="deskSurface"[^>]+>|<path class="deskGrain"[^>]+>/g,'');
    const initial=outlines();
    for(const [key,fill] of Object.entries({white:'#ffffff',grey:'#cbd0d2',oak:'#ecdcc0'})){
      api.S.deskFinish=key;
      assert.deepEqual(api.count(api.draw()),rows);
      const surfaces=[...api.svg().matchAll(/<rect class="deskSurface"[^>]*fill="([^"]+)"/g)];
      assert.equal(surfaces.length,n);
      assert.ok(surfaces.every(m=>m[1]===fill));
      assert.equal(outlines(),initial);
    }
  }
});
test('FA5C-D previews wood grain or white only, and an empty layout has no surfaces',()=>{
  const api=planningGeometry();
  api.S.n=1;
  api.S.pick.desk=['fa5c-d-rectangle'];
  api.S.deskFinish='grey';
  api.draw();
  assert.match(api.svg(),/class="deskSurface"[^>]*fill="#ecdcc0"/);
  api.S.deskFinish='white';
  api.draw();
  assert.match(api.svg(),/class="deskSurface"[^>]*fill="#ffffff"/);
  api.S.pick.desk=[];
  api.draw();
  assert.doesNotMatch(api.svg(),/deskSurface|deskGrain/);
});

test('The home desk and chair fit both positions and leave the entry clear',()=>{
  const api=planningGeometry();
  api.S.n=1;
  api.S.pick.desk=['sls470'];
  for(const variant of [0,1]) {
    api.S.variant=variant;
    const room=api.draw();
    const items=renderedItems(api);
    assert.deepEqual(items.map(it=>it.id),['sls470','niro']);
    assert.ok(!overlaps(items[0],items[1]));
    for(const item of items) {
      assert.ok(item.x>=0 && item.y>=0 && item.x+item.w<=room.W && item.y+item.h<=room.H);
      assert.ok(!overlaps(item,{x:240,y:room.H-850,w:850,h:850}));
    }
    const seat=items[1];
    assert.ok(variant?seat.x>=1000:room.H-seat.y-seat.h>=1000);
    assert.equal([...api.floorAreas(room).values()].reduce((a,b)=>a+b),8e6);
    assert.equal(api.count(room).length,2);
  }
  api.S.pick.desk=[];
  api.draw();
  assert.deepEqual(renderedItems(api).map(it=>it.id),['niro']);
});
