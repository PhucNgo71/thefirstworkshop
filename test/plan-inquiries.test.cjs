const test = require('node:test');
const assert = require('node:assert/strict');
const {createHandler:publicHandler} = require('../api/orders.js');
const {createHandler:adminHandler} = require('../api/admin-orders.js');
const {APPROVED_STORE} = require('../server/blob-store.cjs');
const {planInquiries} = require('../server/plan-inquiries.cjs');
const catalog = require('../server/catalog.json');

const env = {VERCEL_ENV:'production', BLOB_STORE_ID:APPROVED_STORE, ORDER_CHECKOUT_ENABLED:'true', ORDER_ABUSE_PROTECTION_VERIFIED:'true'};
const id = '3b784d98-8ebd-45bf-b40f-d4802d2f01e4';
const pathname = 'plan-inquiries/v1/'+id+'.json';
function request() {
  return {type:'plan-inquiry', requestId:id, consent:true, language:'vi',
    contact:{phone:'+84 (903).017-000',email:'TEST@example.com'},
    teamSize:50, areaM2:589.2075, items:[
      {id:'niro',quantity:50,unit:'pcs',note:'Zenith'},
      {id:'furnipower-pixel',quantity:50,unit:'pcs'},
      {id:'salt-lake',quantity:34.75,unit:'m2',note:'Phòng họp'}]};
}
function memory() {
  const db = new Map();
  const sdk = {
    async put(key,value,opts) {
      assert.deepEqual([opts.storeId,opts.access,opts.allowOverwrite,opts.addRandomSuffix],[APPROVED_STORE,'private',false,false]);
      if (db.has(key)) throw Error('exists');
      db.set(key,value);
    },
    async get(key,opts) {
      assert.equal(opts.access,'private');
      assert.equal(opts.useCache,false);
      const value = db.get(key);
      return value && {statusCode:200,blob:{size:Buffer.byteLength(value)},stream:new Response(value).body};
    },
    async list(opts) {
      assert.equal(opts.prefix,'plan-inquiries/v1/');
      assert.equal(opts.storeId,APPROVED_STORE);
      return {blobs:[...db.keys()].map(pathname=>({pathname})),hasMore:false};
    }
  };
  return {db,sdk,inquiries:planInquiries(env,sdk)};
}
async function invoke(handler, options={}) {
  const res = {headers:{},setHeader(key,value){ this.headers[key]=value; },status(code){this.code=code;return this;},json(body){this.body=body;}};
  await handler({method:'POST', headers:{origin:'https://tfw.space','content-type':'application/json'},body:request(),...options},res);
  return res;
}
test('B2B saves one private lead including the consent version, not an order or client-supplied prices',async()=>{
  const {inquiries,db} = memory();
  const body=request();
  body.contact.name='not needed';
  body.items[0].name='fake name';
  body.items[0].price=1;
  const res=await invoke(publicHandler({env,inquiries}),{body:JSON.stringify(body)});
  assert.equal(res.code,201);
  assert.deepEqual(res.body,{ok:true,requestId:id});
  assert.equal(res.headers['Cache-Control'],'no-store');
  assert.deepEqual([...db.keys()],[pathname]);
  const saved=JSON.parse(db.get(pathname));
  assert.deepEqual(saved.inquiry.contact,{phone:body.contact.phone,email:'test@example.com'});
  assert.deepEqual(saved.consent,{accepted:true,noticeVersion:'plan-b2b-v1',purpose:'b2b-pricing',recordedAt:saved.inquiry.createdAt});
  assert.deepEqual(saved.inquiry.items[0],{id:'niro',name:catalog.niro.name,quantity:50,unit:'pcs',note:'Zenith'});
  assert.equal(saved.inquiry.items[2].quantity,34.75);
});
test('public endpoint respects method, origin, JSON, byte cap, checkout, production, test and abuse gates',async()=>{
  const {db,sdk,inquiries}=memory();
  const origin='https://tfw.space';
  for (const [options,code] of [
    [{method:'GET'},405],[{headers:{origin:'https://example.com'}},403],
    [{headers:{origin,'content-type':'text/plain'}},415],[{body:'x'.repeat(24001)},413]
  ]) assert.equal((await invoke(publicHandler({env,inquiries}),options)).code,code);
  const body={...request(),customer:{email:'test@example.com',name:'TEST fake'}};
  for (const overrides of [{ORDER_CHECKOUT_ENABLED:'false'},{ORDER_TEST_EMAIL:'test@example.com'},
    {ORDER_ABUSE_PROTECTION_VERIFIED:'false'},{VERCEL_ENV:'preview'},{BLOB_STORE_ID:'other-store'}]) {
    const settings={...env,...overrides};
    const res=await invoke(publicHandler({env:settings,inquiries:planInquiries(settings,sdk)}),{body});
    assert.equal(res.code,503);
  }
  assert.equal(db.size,0);
});
test('validate explicit consent, both contact channels, plan and line items before writing',async()=>{
  const {db,inquiries}=memory();
  const body=request();
  const invalidContact=contact=>({contact:{...body.contact,...contact}});
  const invalidItem=item=>({items:[{...body.items[0],...item}]});
  for (const change of [{consent:false},{consent:'true'},{requestId:'../orders'},{teamSize:42},{language:'fr'},
    {areaM2:0},{areaM2:Infinity},{items:[]},{items:Array(161).fill(body.items[0])},
    invalidContact({phone:''}),invalidContact({email:''}),invalidContact({email:'bad@address'}),
    invalidContact({phone:'000--123'}),invalidContact({phone:'+1234567890123456'}),invalidContact({phone:'123456789\n'}),
    invalidItem({id:'__proto__'}),invalidItem({id:'no-such-id'}),invalidItem({quantity:0}),
    invalidItem({quantity:1.5}),invalidItem({unit:'box'}),invalidItem({note:'x'.repeat(401)})]) {
    await assert.rejects(inquiries.submit({...body,...change},catalog),err=>err.status===400);
  }
  assert.equal(db.size,0);
});
test('lost write response and same input recover one record, changed input conflicts, failed writes never report success',async()=>{
  const {sdk,db,inquiries}=memory();
  const put=sdk.put;
  sdk.put=async(...args)=>{await put(...args);throw Error('ack lost');};
  const result=await inquiries.submit(request(),catalog);
  assert.deepEqual(await inquiries.submit(request(),catalog),result);
  const changed=request();
  changed.contact.email='other@example.com';
  const conflict=await invoke(publicHandler({env,inquiries}),{body:changed});
  assert.equal(conflict.code,409);
  assert.deepEqual(conflict.body,{error:'REQUEST_CONFLICT'});
  assert.equal(db.size,1);
  assert.equal(JSON.parse(db.get(pathname)).inquiry.contact.email,'test@example.com');
  sdk.put=async()=>{throw Error('not available');};
  const failed=await invoke(publicHandler({env,inquiries}),{body:{...request(),requestId:'2'+id.slice(1)}});
  assert.equal(failed.code,503);
  assert.deepEqual(failed.body,{error:'STORAGE_UNAVAILABLE'});
});
test('only authenticated admin can list leads, keeping pagination and broken records separate from orders',async()=>{
  const {sdk,inquiries}=memory();
  await inquiries.submit(request(),catalog);
  let reads=0;
  sdk.list=async opts=>{
    reads++;
    assert.equal(opts.prefix,'plan-inquiries/v1/');
    assert.equal(opts.cursor,'next');
    return {blobs:[{pathname},{pathname:'orders/v1/'+id+'.json'},{pathname:pathname.replace(id,'1'+id.slice(1))}],hasMore:true,cursor:'after'};
  };
  const options={method:'GET',query:{view:'plan-inquiries',cursor:'next'}};
  const denied=await invoke(adminHandler({auth:async()=>null,inquiries}),options);
  assert.equal(denied.code,401);
  assert.equal(reads,0);
  const handler=adminHandler({auth:async()=>({id:'owner'}),inquiries});
  const res=await invoke(handler,options);
  assert.equal(res.headers['Cache-Control'],'private, no-store, max-age=0');
  assert.equal(res.code,200);
  assert.equal(res.body.inquiries.length,1);
  assert.equal(res.body.inquiries[0].contact.email,'test@example.com');
  assert.equal(res.body.unreadableCount,2);
  assert.equal(res.body.cursor,'after');
  assert.equal(res.body.hasMore,true);
  assert.equal((await invoke(handler,{method:'GET',query:{view:'plan-inquiries',cursor:['unsafe']}})).code,400);
  assert.equal(reads,1);
});
