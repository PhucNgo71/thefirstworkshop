const {isDeepStrictEqual} = require('node:util');
const {APPROVED_STORE} = require('./blob-store.cjs');
const {OrderError} = require('./orders.cjs');
const {AdminError} = require('./admin-orders.cjs');

const PREFIX = 'plan-inquiries/v1/';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const NOTICE = 'plan-b2b-v1';

function field(value, max, error) {
  if (typeof value !== 'string' || value.length > max || /[\x00-\x1f\x7f]/.test(value)) throw new OrderError(error);
  return value.trim();
}

function normalize(input, catalog) {
  if (input?.type !== 'plan-inquiry' || input.website) throw new OrderError('INVALID_PLAN');
  if (typeof input.requestId !== 'string' || !UUID.test(input.requestId.toLowerCase())) throw new OrderError('INVALID_REQUEST_ID');
  if (input.consent !== true) throw new OrderError('PRIVACY_CONSENT_REQUIRED');
  const phone = field(input.contact?.phone, 40, 'INVALID_CONTACT');
  const email = field(input.contact?.email, 254, 'INVALID_CONTACT').toLowerCase();
  if (!/^\+?[0-9 ().-]+$/.test(phone) || !/^\d{9,15}$/.test(phone.replace(/\D/g, '')) ||
      !/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(email)) throw new OrderError('INVALID_CONTACT');
  if (![1,30,50,100,200,300].includes(input.teamSize) || !['vi','en'].includes(input.language) ||
      !Number.isFinite(input.areaM2) || input.areaM2 <= 0 || input.areaM2 > 100000) throw new OrderError('INVALID_PLAN');
  if (!Array.isArray(input.items) || !input.items.length || input.items.length > 160) throw new OrderError('INVALID_ITEMS');
  const items = input.items.map(item => {
    if (typeof item?.id !== 'string' || !Object.hasOwn(catalog, item.id) ||
        !['pcs','m2'].includes(item.unit) || !Number.isFinite(item.quantity) || item.quantity <= 0 ||
        item.quantity > 100000 || (item.unit === 'pcs' && !Number.isInteger(item.quantity))) throw new OrderError('INVALID_ITEMS');
    return {id:item.id, quantity:item.quantity, unit:item.unit, note:field(item.note ?? '', 400, 'INVALID_ITEMS')};
  });
  return {requestId:input.requestId.toLowerCase(), contact:{phone,email}, teamSize:input.teamSize,
    areaM2:input.areaM2, language:input.language, items};
}

// Inquiries are private leads. Neither orders, payment status nor weekly sales exports use this prefix.
function planInquiries(env = process.env, sdk = require('@vercel/blob')) {
  const options = () => ({storeId:APPROVED_STORE, abortSignal:AbortSignal.timeout(12000)});
  const path = id => PREFIX + id + '.json';
  function ready() {
    if (env.VERCEL_ENV !== 'production' || env.BLOB_STORE_ID !== APPROVED_STORE) throw new OrderError('STORAGE_UNAVAILABLE',503);
  }
  async function read(id) {
    const result = await sdk.get(path(id), {...options(), access:'private', useCache:false});
    if (!result || result.statusCode !== 200 || result.blob.size > 100000) throw new Error('INQUIRY_UNAVAILABLE');
    const raw = await new Response(result.stream).text();
    if (Buffer.byteLength(raw) > 100000) throw new Error('INVALID_INQUIRY');
    const record = JSON.parse(raw);
    const q = record.inquiry;
    if (record.schemaVersion !== 1 || q?.requestId !== id || !q.contact?.phone || !q.contact.email ||
        !Array.isArray(q.items) || !Number.isFinite(Date.parse(q.createdAt))) throw new Error('INVALID_INQUIRY');
    return q;
  }
  async function submit(input, catalog) {
    const request = normalize(input, catalog);
    ready();
    const {requestId} = request;
    const createdAt = new Date().toISOString();
    const inquiry = {...request,createdAt,items:request.items.map(item=>({...item,name:catalog[item.id].name}))};
    const record = {schemaVersion:1, consent:{accepted:true,noticeVersion:NOTICE,purpose:'b2b-pricing',recordedAt:createdAt}, inquiry};
    try {
      await sdk.put(path(requestId), JSON.stringify(record), {...options(), access:'private', contentType:'application/json',
        allowOverwrite:false, addRandomSuffix:false, cacheControlMaxAge:60});
    } catch {
      // Recover a lost acknowledgement without a second record or overwriting another request.
      let prior;
      try {prior = await read(requestId);} catch {throw new OrderError('STORAGE_UNAVAILABLE',503);}
      const {createdAt:timestamp, items, ...fields} = prior;
      const previous = {...fields, items:items.map(({name,...item})=>item)};
      if (!isDeepStrictEqual(previous, request)) throw new OrderError('REQUEST_CONFLICT',409);
    }
    return {ok:true,requestId};
  }
  async function list(cursor) {
    ready();
    if (cursor !== undefined && (typeof cursor !== 'string' || cursor.length > 4096 || /[\r\n]/.test(cursor))) throw new AdminError('INVALID_CURSOR');
    const page = await sdk.list({...options(), prefix:PREFIX, limit:25, ...(cursor ? {cursor} : {})});
    if (page.hasMore && !page.cursor) throw new AdminError('INVALID_STORAGE_PAGE',503);
    const inquiries = [];
    const ids = page.blobs.map(blob=>blob.pathname.match(/^plan-inquiries\/v1\/([a-f0-9-]+)\.json$/)?.[1]).filter(id=>id && UUID.test(id));
    for (let i=0; i<ids.length; i+=5) {
      const batch = await Promise.allSettled(ids.slice(i,i+5).map(read));
      for (const entry of batch) if (entry.status === 'fulfilled') inquiries.push(entry.value);
    }
    return {inquiries, cursor:page.hasMore?page.cursor:null, hasMore:!!page.hasMore, unreadableCount:page.blobs.length-inquiries.length};
  }
  return {submit,list};
}
module.exports = {planInquiries};
