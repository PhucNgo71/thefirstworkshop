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
