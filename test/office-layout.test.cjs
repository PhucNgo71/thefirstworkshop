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
 assert.equal(ids.length,26);
 const niro=ctx2().niro;for(const [,k] of js.matchAll(/niro\('(d\d\d)'/g)){assert.ok(fs.existsSync(`dist/assets/layout/niro-${k}.jpg`),k);assert.ok(niro.colourSchemes.some(s=>s.code===k.toUpperCase()),k);}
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
