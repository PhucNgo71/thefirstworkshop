const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', 'dist', file), 'utf8');
const app = read('app.js');
const navigation = app.slice(app.indexOf('let activeProductId='), app.indexOf('function showToast('));

function harness() {
  const elements = new Map(), listeners = {}, frames = [];
  const document = {body:{style:{}}};
  const $ = selector => {
    if (!elements.has(selector)) {
      const classes = new Set();
      elements.set(selector, {
        isConnected:true, dataset:{}, style:{setProperty(){}},
        classList:{
          add:name=>classes.add(name), remove:name=>classes.delete(name),
          contains:name=>classes.has(name), toggle:(name,on)=>on?classes.add(name):classes.delete(name)
        },
        setAttribute(name,value){this[name]=value;},
        removeAttribute(name){delete this[name];},
        focus(){document.activeElement=this;}
      });
    }
    return elements.get(selector);
  };
  const panel = $('#productDetail'), opener = $('.product-title');
  panel.inert = true;
  opener.focus();
  const location = new URL('https://example.test/?lang=en#shop');
  const ctx = vm.createContext({
    $, $$:()=>[], document, location, requestAnimationFrame:fn=>frames.push(fn),
    window:{addEventListener:(type,fn)=>{listeners[type]=fn;}, productImageUrl:url=>url},
    history:{replaceState(_state,_title,url){location.href=new URL(url,location).href;}},
    products:[{id:'niro',name:'Niro'},{id:'vox',name:'VOX'}],
    manufacturerOverrides:{}, priceText:()=>'', money:String, productImageScale:()=>84,
    renderPricedOptions(){}
  });
  vm.runInContext(navigation,ctx);
  const visit = hash => { location.hash=hash; listeners.hashchange(); };
  const paint = () => frames.splice(0).forEach(run=>run());
  return {ctx, $, document, location, panel, opener, visit, paint};
}

test('Back closes the product and preserves the destination anchor; Forward restores the correct product', () => {
  assert.match(read('index.html'), /<section\b(?=[^>]*id="productDetail")(?=[^>]*\binert\b)[^>]*>/);
  const {ctx,$,document,location,panel,opener,visit,paint} = harness();
  ctx.openProductDetail('niro');
  assert.equal(location.hash,'#product-niro');
  paint();
  assert.equal(panel.inert,false);
  assert.equal(panel['aria-hidden'],'false');
  assert.equal(document.activeElement,$('#closeProductDetail'));
  visit('#workspace-solutions');
  paint();
  assert.equal(location.hash,'#workspace-solutions');
  assert.equal(panel.classList.contains('open'),false);
  assert.equal(panel.inert,true);
  assert.equal(panel['aria-hidden'],'true');
  assert.equal(document.body.style.overflow,'');
  assert.equal(document.activeElement,opener);
  visit('#product-niro');
  paint();
  assert.equal(panel.classList.contains('open'),true);
  assert.equal($('#detailTitle').textContent,'Niro');
  visit('#product-vox');
  paint();
  assert.equal($('#detailTitle').textContent,'VOX');
  ctx.closeProductDetail();
  assert.equal(location.href,'https://example.test/?lang=en#shop');
  assert.equal(document.activeElement,opener);
});

test('Back before the first animation frame cannot move focus into closed product details', () => {
  const {ctx,document,panel,opener,visit,paint} = harness();
  ctx.openProductDetail('niro');
  visit('#shop');
  paint();
  assert.equal(document.activeElement,opener);
  assert.equal(panel.inert,true);
  assert.equal(panel.classList.contains('open'),false);
});

test('Leaving a product behind a cart or checkout keeps the foreground focus and scroll lock', () => {
  for (const overlay of ['#cartDrawer','#checkout']) {
    const {ctx,$,document,panel,visit,paint} = harness();
    ctx.openProductDetail('vox');
    paint();
    $(overlay).classList.add('open');
    $(overlay).focus();
    visit('#shop');
    assert.equal(panel.inert,true);
    assert.equal(document.activeElement,$(overlay));
    assert.equal(document.body.style.overflow,'hidden');
  }
});
