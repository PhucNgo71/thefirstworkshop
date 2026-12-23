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
