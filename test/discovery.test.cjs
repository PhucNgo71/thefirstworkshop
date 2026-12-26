const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const read = file => readFileSync(require.resolve('../dist/' + file + '.js'),'utf8');

function catalogModel() {
  // Load the same product data, prices and translations as the shop, before DOM setup.
  const env = vm.createContext({
    window: {tfwPricing:require('../dist/pricing.js')},
    activeSort:'featured',
    localStorage: {getItem(){}},
    document: {addEventListener(){}}
  });
  for (const file of ['product-details','product-gallery','dress-collection','sls-collection','carpet-colours',
    'carpet-collection','specification-translations','detail-translations']) {
    vm.runInContext(read(file),env);
  }
  const app=read('app'), lang=read('i18n'), script=read('discovery');
  vm.runInContext(app.slice(0,app.indexOf('let cart=')) +
    app.match(/^const money=.*$/m)[0] +
    app.slice(app.indexOf('const armCardImages='),app.indexOf('function renderProducts(')),env);
  vm.runInContext(lang.slice(0,lang.indexOf('function applyLanguage(')),env);
  return vm.runInContext(script.slice(0,script.indexOf('  const byId =')) +
    script.slice(script.indexOf('  let english,'),script.indexOf('  const icons=')) +
    script.slice(script.indexOf('  const recommendations ='),script.indexOf('  function updateFilters(')) +
    script.slice(script.indexOf('  function compareDetails('),script.indexOf('  function renderComparison(')) +
    'return {products,catalog,spaces,normalize,brandName,matchesPrice,matchesSpace,toggleSelection,' +
    'filterBy: options => { Object.assign(state,options); return filter(products); },' +
    'details: (id,en) => { english=en; return compareDetails(catalog.get(id)); }}; })()',env);
}

test('Every product is discoverable by need, including all featured solutions',()=>{
  const {catalog,products,spaces,matchesSpace}=catalogModel();
  assert.equal(catalog.size,products.length);
  for(const p of products) assert.ok(Object.keys(spaces).some(key=>matchesSpace(p,key)), p.id);
  const featured={
    work:['niro','sls470','m2pro'],
    meet:['graph-table','graph-chair'],
    focus:['precinct-focus-workpod','precinct-focus-lounge','framery-one-compact'],
    connect:['samy-a','trung-luong','oscar-coffee-table'],
    finish:['warp-weft','spiralis-e60'],
    home:['niro','sls470','m2pro','cherry-pd-m1']
  };
  for(const [key,ids] of Object.entries(featured)) {
    for(const id of ids) assert.ok(matchesSpace(catalog.get(id).p,key),id);
  }
  for(const id of ['graph-chair','sls470bench','graph-table','cableriser','cabletray']) {
    assert.equal(matchesSpace(catalog.get(id).p,'home'),false,id);
  }
});

test('Price filters use VAT-inclusive starting prices and keep quotations out of numeric ranges',()=>{
  const {products,matchesPrice}=catalogModel();
  const ranges=['low','mid','high','premium'];
  for(const p of products) {
    assert.equal(matchesPrice(p,'quote'),p.contactOnly,p.id);
    assert.equal(matchesPrice(p,'listed'),!p.contactOnly,p.id);
    assert.equal(ranges.filter(range=>matchesPrice(p,range)).length,p.contactOnly?0:1,p.id);
  }
  for(const [price,range] of [[4999999,'low'],[5000000,'mid'],[10000000,'high'],[20000000,'premium']]) {
    assert.ok(matchesPrice({price,contactOnly:false},range));
  }
});

test('Brand, need, price and accent-insensitive search work together without changing sort order',()=>{
  const {brandName,normalize,filterBy,products}=catalogModel();
  assert.equal(brandName('TFW Collection'),'thefirstworkshop');
  assert.equal(brandName('Actiforce · SLS Collection'),'Actiforce');
  assert.equal(normalize('GHẾ / Đệm'), 'ghe dem');
  assert.deepEqual(Array.from(filterBy({space:'home'}).slice(0,3),p=>p.id),['niro','sls470','m2pro']);
  const result=filterBy({query:'ghe niro',brand:'Zenith',space:'work',price:'mid'});
  assert.deepEqual(Array.from(result,p=>p.id),['niro']);
  assert.equal(filterBy({price:'quote'}).length,0);
  const subset=filterBy({query:'',brand:'',space:'finish',price:''});
  assert.deepEqual(Array.from(subset),Array.from(products).filter(p=>subset.includes(p)));
});

test('Selections survive filtering, cap at three and can be individually removed',()=>{
  const {toggleSelection,filterBy,details}=catalogModel();
  let selected=[];
  for(const id of ['niro','graph-chair','flex','m2pro']) selected=toggleSelection(selected,id);
  assert.deepEqual([...selected],['niro','graph-chair','flex']);
  filterBy({space:'finish'});
  assert.equal(details(selected[0],true).name,details('niro',false).name);
  selected=toggleSelection(selected,'graph-chair');
  assert.deepEqual([...toggleSelection(selected,'m2pro')],['niro','flex','m2pro']);
});

test('Comparison uses real catalogue values, units, images and localized labels',()=>{
  const {details,catalog}=catalogModel();
  for(const [id,item] of catalog) {
    for(const en of [true,false]){
      const row=details(id,en);
      assert.ok(row.name && row.image && row.type && row.features,id);
      if(item.p.contactOnly) assert.equal(row.price,en?'On request':'Liên hệ báo giá',id);
      else assert.equal(Number(row.price.replace(/\D/g,'')),item.p.price,id);
    }
  }
  assert.match(details('framery-four',true).dimensions,/External dimensions/);
  assert.match(details('retrofit',true).dimensions,/Tile size/);
  assert.match(details('retrofit',false).dimensions,/Kích thước/);
  assert.match(details('niro',true).dimensions,/Seat height/);
  assert.match(details('m2pro',false).image,/arm-card-m2pro/);
});
