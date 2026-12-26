const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync('dist/'+file,'utf8');
const js = read('spaces.js');
const app = read('app.js');
const env = vm.createContext({window:{tfwPricing:require('../dist/pricing.js')},URLSearchParams});
for(const f of ['product-details','product-gallery','sls-collection','carpet-colours','carpet-collection','planner-prices']) {
  vm.runInContext(read(f+'.js'),env);
}
const evaluate = (a,b) => js.slice(js.indexOf(a),js.indexOf(b,js.indexOf(a)+a.length));
const {layouts,link,productsById,thumbs,alternate}=vm.runInContext(
  app.slice(0,app.indexOf('let cart='))+
  evaluate('const layouts =','const get =')+
  evaluate('const productsById =','const language =')+
  evaluate('const link =','function openFrom')+
  evaluate('const alternate =','function preview')+
  '({layouts,link,productsById,thumbs,alternate})',env);
const asset = src => assert.ok(src.startsWith('assets/') && fs.existsSync('dist/'+src),src);
test('All six bilingual spaces use local images, linked products and valid planning selections',()=>{
  assert.deepEqual(Array.from(layouts,s=>s.key),['home','work','meet','focus','connect','finish']);
  for(const s of layouts) {
    for(const field of ['title','copy','label','alt']) assert.ok(s[field].length===2 && s[field].every(Boolean));
    asset('assets/products/'+s.image);
    for(const [id,x,y] of s.pins){
      assert.ok(s.picks.includes(id));
      assert.ok(x>0 && x<100 && y>0 && y<100);
    }
    for(const id of s.picks){
      assert.ok(productsById.has(id) && env.window.tfwPlannerNames[id],id);
      asset(thumbs[id] || productsById.get(id).image);
    }
    const url=new URL(link(s.picks,s.zone,s.team),'https://example.com/');
    assert.equal(url.searchParams.get('items'),s.picks.join(','));
    assert.equal(url.searchParams.get('zone'),s.zone);
    assert.equal(url.searchParams.get('team'),s.key==='home'?'1':null);
  }
});
test('Hover photos are local, distinct and belong to the product catalogue',()=>{
  for(const [id,src] of Object.entries(alternate)){
    assert.ok(productsById.has(id),id);
    asset(src);
  }
  for(const [id,p] of productsById) if(p.scope==='Flooring Solutions'){
    const [cover,second]=env.window.productDetails[id].images;
    if(second) {
      asset(second);
      assert.notEqual(cover,second);
    }
  }
});
test('Home office detail links retain the one-person workspace for product variants',()=>{
  const makeLink=vm.runInNewContext(app.slice(app.indexOf('function detailPlanLink'),app.indexOf('function openProductDetail'))+'; detailPlanLink',{
    detailOpener:null,returnSection:'#shop',window:{productDiscovery:{homeActive:()=>true}}
  });
  assert.equal(makeLink('anchor-headrest'),'plan.html?team=1&items=anchor-headrest');
});

test('Graph room and both product previews show Wilkhahn 005487 with matching controls',()=>{
  const meeting=layouts.find(s=>s.key==='meet');
  const src='assets/products/wilkhahn-graph-005487.webp';
  assert.equal('assets/products/'+meeting.image,src);
  for(const id of ['graph-table','graph-chair']) assert.equal(alternate[id],src);
  for(const [w,h] of [[278,174],[366,229],[675,490],[1060,560],[1420,610]]){
    const img={naturalWidth:2048,naturalHeight:2048,style:{}};
    const scene={clientWidth:w,clientHeight:h,querySelector:()=>img};
    const pins={children:meeting.pins.map(()=>({style:{},classList:{toggle(){}}}))};
    vm.runInNewContext(evaluate('function setSceneImage(', 'if (window.ResizeObserver)')+
      'setSceneImage(img,src); positionPins();',
      {layouts,current:layouts.indexOf(meeting),scene,pins,src,img,photo:f=>'assets/products/'+f});
    const anchor=parseFloat(img.style.objectPosition.split(' ')[1])/100;
    pins.children.forEach((pin,i)=>{
      assert.equal(pin.hidden,false);
      const [,x,y]=meeting.pins[i];
      assert.ok(Math.abs(parseFloat(pin.style.left)-w*x/100)<1);
      assert.ok(Math.abs(parseFloat(pin.style.top)-(h-w)*anchor-w*y/100)<1);
    });
  }
});
