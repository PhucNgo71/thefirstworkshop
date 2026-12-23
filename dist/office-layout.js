(() => {
const $ = id => document.getElementById(id);
const P = window.tfwPlannerPrices || {}, NAMES = window.tfwPlannerNames || {};
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const title = id => PROD[id] ? PROD[id].n : NAMES[id] || id;
const A = 'assets/layout/';
// id: mã sản phẩm trên tfw.space. Không có giá trong catalog = liên hệ báo giá.
const PROD = {
  sls470bench: {n: 'SLS 670 BENCH PRO', d: 'Bàn đôi nâng hạ, 2 mặt 1400 × 700 mm', t: 't-sls-670-bench-cutout'},
  sls470: {n: 'SLS 670 PRO', d: 'Bàn nâng hạ, mặt 1400 × 700 mm', t: 't-sls-670-desk-actiforce'},
  'sls-470-pro': {n: 'SLS 470 PRO', d: 'Bàn nâng hạ, mặt 1400 × 700 mm', t: 't-sls-470-pro-cutout'},
  niro: {n: 'Niro', d: 'Zenith'},
  worldone: {n: 'WORLD LM', d: 'Humanscale'},
  wichair: {n: 'WiChair', d: 'Wilkhahn'},
  vox: {n: 'VOX', d: 'Zenith'},
  khyn: {n: 'KHYN', d: 'Zenith'},
  'daeha-dm3-500': {n: 'DM3-500', d: 'thefirstworkshop, xếp lồng'},
  dress01: {n: 'Dress-1', d: 'Ghế khách'},
  luno: {n: 'Luno', d: 'Ghế bọc đệm'},
  jac: {n: 'JAC Stool', d: 'Ghế quầy'},
  lux: {n: 'Lux', d: 'Bàn họp 3200 × 1200 mm', t: 't-lux-f-f-0102a-0', w: 3200, rx: 90, f: '#ecdcc0'},
  meeting: {n: 'Genese', d: 'Bàn họp, dài tới 2960 mm', t: 't-genese', w: 2960, rx: 60, f: '#eceae5'},
  'graph-table': {n: 'Graph Table', d: 'Wilkhahn, kích thước theo cấu hình', t: 't-graph-table', w: 3200, rx: 560, f: '#c99a6b'},
  shirly: {n: 'Shirly', d: 'Bàn gập có bánh xe, 1200 × 600 mm', t: 't-shirly', f: '#ffffff'},
  'kissen-folding': {n: 'Kissen Folding Table', d: 'Zenith, bàn gập có bánh xe', t: 't-kissen-folding', f: '#dcb88a'},
  'teddy-tables': {n: 'Teddy Tables', d: 'Zenith, kích thước theo cấu hình', t: 't-teddy', w: 1000, h: 1000, rx: 30, f: '#d3a874'},
  kissen: {n: 'Kissen Tables', d: 'Zenith, kích thước theo cấu hình', t: 't-kissen', w: 1600, h: 900, rx: 200, f: '#ecdcc0'},
  noah800: {n: 'Noah 800', d: 'Bàn tròn thấp, Ø800 mm, cao 350 mm', t: 't-noah', w: 800, h: 800, rx: 400, f: '#3a3e40'},
  'precinct-focus-workpod': {n: 'PRECINCT FOCUS Workpod', d: 'Ghế có vách và bàn, 920 × 840 mm', t: 't-precinct-focus-high-cutout'},
  'precinct-focus-lounge': {n: 'PRECINCT FOCUS Lounge', d: 'Bản Solo, 820 × 685 mm', t: 't-precinct-focus-lounge-main'},
  spod3: {n: 'S POD 3.0 PLUS', d: '1 người, 1000 × 1000 mm', t: 't-spod3', w: 1000},
  'framery-one-compact': {n: 'FRAMERY ONE COMPACT', d: '1 người, 1030 × 1000 mm', t: 't-framery-one-compact', w: 1030},
  'framery-one-premium': {n: 'FRAMERY ONE', d: '1 người, 1220 × 1000 mm', t: 't-framery-one', w: 1220},
  'precinct-meet-booth': {n: 'PRECINCT MEET Booth', d: 'Bản Medium, 2170 × 1435 mm', t: 't-precinct-meet-booth-main'}
};
// Màu ghế: s = mặt ngồi, b = tựa lưng trên mặt bằng; dot = chấm màu; t = ảnh nhỏ
const niro = (k, n, dot, s, b) => ({k, n, dot, s, b, t: 'niro-' + k});
const COL = {
  niro: [
    niro('d34', 'Dark Olive Green', '#585e4a', '#687844', '#454b38'),
    niro('d01', 'Silent Black', '#1d2225', '#3b4144', '#15191b'), niro('d02', 'Snow White', '#ffffff', '#e3e4e2', '#a9adac'),
    niro('d36', 'Dusk Blue', '#192f3d', '#34506e', '#192f3d'), niro('d37', 'Mustard Yellow', '#ce8f22', '#e0a83a', '#ae7512'),
    niro('d38', 'Spicy Orange', '#ff6424', '#f4eee2', '#ff6424'), niro('d39', 'Mocha Peach', '#a87965', '#d09a88', '#a06d58'), niro('d47', 'Wine Red', '#792f38', '#a04c5b', '#662530')
  ],
  worldone: [{k: 'grey', n: 'Xám', dot: '#a8a39e', s: '#b3aea9', b: '#2b2d2d', t: 't-worldone-grey-seat'}],
  vox: [{k: 'black', n: 'Đen', dot: '#33373a', s: '#3d4246', b: '#7b8083', t: 't-vox'}],
  khyn: [{k: 'grey', n: 'Xám', dot: '#a5a8a7', s: '#c3c6c4', b: '#4b5053', t: 't-khyn'}],
  'daeha-dm3-500': [{k: 'grey', n: 'Xám', s: '#a9a6ab', b: '#d5d5d6', t: 't-dm3'}],
  dress01: [{k: 'green', n: 'Xanh', s: '#6f8a72', b: '#4d6650', t: 't-dress01'}],
  luno: [{k: 'std', n: 'theo mẫu', s: '#b9a48c', b: '#8c7760', t: 't-luno'}],
  jac: [{k: 'grey', n: 'Xám xanh', s: '#a9b3ab', b: '#808b83', t: 't-jac'}],
  wichair: [
    {k: 'oak', n: 'Gỗ sồi, khung xanh mint', dot: 'linear-gradient(135deg,#d9b48f 50%,#a8bba0 50%)', s: '#dcb994', b: '#8fa886', t: 't-wilkhahn-wichair-oak-cutout'},
    {k: 'grey', n: 'Xám', dot: '#8e9494', s: '#a2a8a8', b: '#6a7171', t: 't-wichair-grey'},
    {k: 'black', n: 'Đen', dot: '#26292b', s: '#43484b', b: '#17191a', t: 't-wichair-main'}
  ]
};
const TOPS = [{k: 'oak', n: 'Sồi', dot: '#e3cfa9', f: '#ecdcc0', e: '#8d7a58'}, {k: 'white', n: 'Trắng', dot: '#ffffff', f: '#ffffff', e: '#8f9691'}, {k: 'grey', n: 'Xám nhạt', dot: '#c4c8c6', f: '#cdd1cf', e: '#7e8581'}];
const Z = {work: 'Khu làm việc', meet: 'Phòng họp', train: 'Training', focus: 'Góc tập trung', phone: 'Phonebooth', lounge: 'Góc trao đổi', pantry: 'Pantry'};
// Gợi ý cho từng quy mô: rooms = phòng họp 10 chỗ, focus = chỗ tập trung, phone = phonebooth, lounge = booth trao đổi, train = bàn training 2 chỗ, pantry = bàn 4 chỗ
const SIZES = {
  30: {meet: 1, train: 4, focus: 4, phone: 2, lounge: 1, pantry: 2},
  50: {meet: 2, train: 6, focus: 6, phone: 3, lounge: 2, pantry: 2},
  100: {meet: 3, train: 10, focus: 8, phone: 6, lounge: 3, pantry: 4},
  200: {meet: 5, train: 14, focus: 14, phone: 10, lounge: 5, pantry: 5},
  300: {meet: 6, train: 16, focus: 20, phone: 14, lounge: 6, pantry: 6}
};
const MAX = {meet: 8, train: 24, focus: 24, phone: 20, lounge: 8, pantry: 10};
const S = {leftSide:null, shift:50, n: 30, pick: Object.fromEntries(['desk', 'chair', 'mtab', 'mchair', 'ttab', 'tchair', 'pod', 'phone', 'booth', 'ptab', 'pchair'].map(k => [k, []])), show: {}, split: {}, on: {}, q: {}, own: {}, extra: {}, sel: 'work', top: 'oak', col: {niro: 'd34', worldone: 'grey', wichair: 'oak', vox: 'black', khyn: 'grey', 'daeha-dm3-500': 'grey', dress01: 'green', luno: 'std', jac: 'grey'}};
// Bộ gợi ý, chỉ dùng khi người xem bấm nút; mặc định chưa chọn mẫu nào
const SUGGEST = {desk: ['sls470bench'], chair: ['niro'], pod: ['precinct-focus-workpod'], phone: ['spod3'], booth: ['precinct-meet-booth'], mtab: ['lux'], mchair: ['niro'], ttab: ['shirly'], tchair: ['daeha-dm3-500'], ptab: ['teddy-tables'], pchair: ['dress01']};
const PICKS = 3; // số mẫu tối đa được phối trong một nhóm
const KEY = {meet: 'mtab', train: 'ttab', focus: 'pod', phone: 'phone', lounge: 'booth', pantry: 'ptab'};
// Chia n vị trí cho các mẫu đã chọn, mỗi mẫu một cụm liền nhau. split = số lượng từng mẫu do người dùng tự sửa
function deal(key, n) {
  const ids = S.pick[key], cut = S.split[key]; if (!ids.length) return Array(n).fill('');
  const ok = cut && ids.reduce((a, id) => a + (cut[id] || 0), 0) === n;
  return ids.flatMap((id, i) => Array(ok ? cut[id] || 0 : Math.floor(n / ids.length) + (i < n % ids.length ? 1 : 0)).fill(id));
}
const colour = id => COL[id].find(c => c.k === S.col[id]);
const top = () => TOPS.find(c => c.k === S.top);
const thumb = id => COL[id] ? colour(id).t : PROD[id].t;
const dots = (attr, list, on) => `<div class="dots">${list.map(c => `<button type="button" ${attr} data-c="${c.k}" aria-pressed="${on === c.k}" aria-label="${c.n}" title="${c.n}"><i style="background:${c.dot}"></i></button>`).join('')}</div>`;
const price = id => P[id] > 0 ? P[id] : null;
const vnd = v => v.toLocaleString('vi-VN') + ' ₫';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const each = (q, f) => document.querySelectorAll(q).forEach(f);
const m1 = mm => (mm / 1000).toFixed(1).replace('.', ',');

/* ---- Bố trí, đơn vị mm ---- */
const DW = 1400, DD = 700, GAP = 25, SIDE = 635, AISLE = 1100, EDGE = 1200, MAIN = 1500, BAND = 4600;
const BLOCK = 6, CROSS = 1400; // tối đa 6 bàn liền nhau, rồi tới lối đi ngang
const BOOTH_STRIP = 1500, PITCH = 1350;
// Alternate sides by default. Keep at least an aisle between groups of at most two.
function boothSides(n,side) {
  const left = side===null ? Math.floor(n/2) : side ? n : 0;
  return [left,n-left];
}
function boothSpan(n) {
  return n*PITCH + Math.max(0,(n<=2?n:Math.ceil(n/2))-1)*AISLE;
}
function boothPoints(l,side,shift) {
  const depth=l.H-l.top-(l.lower?BAND+MAIN:EDGE), pts=[];
  boothSides(l.phones,side).forEach((n,j)=>{
    if (!n) return;
    const capacity=boothSpan(n)<=depth && n*PITCH+(n-1)*AISLE<=depth ? 1 : 2;
    const groups=Math.ceil(n/capacity), free=depth-n*PITCH-(groups-1)*AISLE;
    const spacing=groups>1 ? free*.65/(groups-1) : 0;
    const stagger=side===null && l.phones>1 ? (j?-.28:.28) : 0;
    const start=l.top+(free-spacing*(groups-1))*Math.max(0,Math.min(1,shift/100+stagger));
    for(let i=0;i<n;i++) pts.push({x:j?l.W-750:750,y:start+(i+.5)*PITCH+Math.floor(i/capacity)*(AISLE+spacing),rot:j?90:-90});
  });
  return pts;
}
function layout() {
  const pairs = S.n / 2, slots = pairs, seats = 10, tbl = 3200, q = {}, w = {};
  Object.keys(MAX).forEach(k => { q[k] = S.q[k] ?? SIZES[S.n][k]; S.on[k] = q[k] > 0; });
  const sides=boothSides(q.phone,S.leftSide), strip=sides.filter(Boolean).length*BOOTH_STRIP;
  const boothDepth=Math.max(...sides.map(boothSpan));
  const pc = q.focus > 1 ? Math.ceil(q.focus / 2) : 1;
  w.meet = q.meet * (tbl + 2700); w.focus = pc * 1250 + 1100; w.train = Math.ceil(q.train / 2) * 1700 + 1500; w.pantry = q.pantry * 2250 + 1700; w.lounge = q.lounge * 2170 + (q.lounge - 1) * 900 + 1500;
  const has = ks => ks.filter(k => S.on[k]), sum = ks => ks.reduce((t, k) => t + w[k], 0);
  const work = c => c * (DW + GAP) - GAP + (Math.ceil(c / BLOCK) - 1) * CROSS;
  // Keep the same floor plan and area across screen sizes.
  const target = 1.5;
  // Một dải khu chức năng phía trên, hoặc chia hai dải trên và dưới; thử mọi cách chia, chọn cách gọn nhất. Phòng kính luôn ở dải trên.
  const all = has(['meet', 'train', 'focus', 'lounge', 'pantry']), room = ['meet', 'train'], free = all.filter(k => !room.includes(k)), plans = [];
  for (let bits = 0; bits < 1 << free.length; bits++) plans.push([all.filter(k => room.includes(k) || !(bits >> free.indexOf(k) & 1)), free.filter((k, i) => bits >> i & 1)]);
  let best = null;
  plans.forEach(([a, b]) => {
    if (b.length && !a.length) return;
    const top = a.length ? BAND + MAIN : EDGE, bot = b.length ? BAND + MAIN : EDGE;
    for (let c = 1; c <= Math.min(slots, 36); c++) {
      const r = Math.ceil(slots / c), W = Math.max(sum(a), sum(b), work(c) + 2 * EDGE + strip), H = top + Math.max(boothDepth, r * (2 * DD + GAP + 2 * SIDE) + (r - 1) * AISLE) + bot;
      const score = Math.abs(Math.log(W / H / target)) + (r * c - slots) / slots * .5 + W * H / (S.n * 6e6) * .9;
      if (!best || score < best.score) best = {score, c, r, W, H, a, b, top};
    }
  });
  const {c, r, W, H, a, b, top} = best, zones = [];
  const row = (ks, y) => { let x = 0, slack = W - sum(ks); ks.forEach((k, i) => { const add = i === ks.length - 1 ? slack : Math.round(slack / (ks.length - i)); slack -= add; zones.push({k, x, y, w: w[k] + add, h: BAND}); x += w[k] + add; }); };
  row(a, 0); row(b, H - BAND);
  return {W, H, c, r, zones, top, upper: a.length > 0, lower: b.length > 0, pairs, seats, tbl, q, pc, strip, boothDepth, offsetY: (H-top-(b.length ? BAND+MAIN : EDGE)-r*(2*DD+GAP+2*SIDE)-(r-1)*AISLE)/2, pods: q.focus, phones: q.phone, booths: q.lounge, workW: work(c), seq: {desk: deal('desk', pairs), chair: deal('chair', pairs), mtab: deal('mtab', q.meet), ttab: deal('ttab', q.train), tchair: deal('tchair', q.train), ptab: deal('ptab', q.pantry), pchair: deal('pchair', q.pantry), room: deal('mchair', q.meet), pod: deal('pod', q.focus), phone: deal('phone', q.phone), booth: deal('booth', q.lounge)}};
}

/* ---- Ký hiệu mặt bằng ---- */
const L = '#23302a', OAK = '#ecdcc0', OAK2 = '#d9c39d';
const g = (x, y, rot, body, id) => `<g class="item" data-p="${id || ''}" transform="translate(${x} ${y}) rotate(${rot})"><g class="model">${body}</g></g>`;
const BLANK = '#f0f2ee', EDGEC = '#b4bbb5'; // nét trống khi chưa chọn mẫu
const chair = (x, y, rot, id) => { const c = id ? colour(id) : {s: BLANK, b: EDGEC}; return g(x, y, rot, `<rect x="-245" y="-240" width="490" height="450" rx="150" fill="${c.s}" stroke="${c.b}" stroke-width="14"/><path d="M-265 -40Q-300 270 0 275Q300 270 265 -40" fill="none" stroke="${c.b}" stroke-width="66" stroke-linecap="round"/>`, id); };
const desk = (x, y, rot, id) => g(x, y, rot, `<rect x="-700" y="-350" width="1400" height="700" rx="22" fill="${id ? top().f : BLANK}" stroke="${id ? top().e : EDGEC}" stroke-width="12"/><rect x="-280" y="-270" width="560" height="44" rx="12" fill="${id ? '#23302a' : EDGEC}" opacity=".55"/>`, id);
const table = (x, y, id, h, blank) => { const p = PROD[id] || {...blank, f: BLANK}, w = p.w || 1200; h = p.h || h; return g(x, y, 0, `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${p.rx || 20}" fill="${p.f}" stroke="${id ? L : EDGEC}" stroke-width="14"/>`, id); };
const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#7d9a76" stroke="#466343" stroke-width="12">${[0, 51, 103, 154, 206, 257, 309].map(a => `<path transform="rotate(${a})" d="M0 0C-120 -120 -90 -300 0 -370C90 -300 120 -120 0 0Z"/>`).join('')}<circle r="55" fill="#466343"/></g>`;
const ghost = (x, y, rot, w, h, rx) => g(x, y, rot, `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${rx}" fill="${BLANK}" stroke="${EDGEC}" stroke-width="16"/>`, '');
const pod = (x, y, rot, id) => !id ? ghost(x, y, rot, 900, 840, 90) : id === 'precinct-focus-workpod'
  ? g(x, y, rot, `<path d="M-460 420V-360Q-460 -420 -400 -420H400Q460 -420 460 -360V420H380V-340H-380V420Z" fill="#6b2f35"/><rect x="-350" y="-310" width="700" height="690" rx="130" fill="#a98370"/><rect x="60" y="-20" width="380" height="330" rx="120" fill="${OAK}" stroke="${L}" stroke-width="12"/>`, id)
  : g(x, y, rot, `<path d="M-410 342V-290Q-410 -342 -360 -342H360Q410 -342 410 -290V342H335V-265H-335V342Z" fill="#c08a90"/><rect x="-310" y="-240" width="620" height="560" rx="110" fill="#93323d"/>`, id);
// Phonebooth nhìn từ trên: vỏ, sàn, bàn nhỏ, ghế, cửa kính phía trước
const phone = (x, y, rot, id) => { if (!id) return ghost(x, y, rot, 1000, 1000, 60); const w = PROD[id].w, h = w / 2, white = id !== 'spod3'; return g(x, y, rot, `<rect x="${-h}" y="-500" width="${w}" height="1000" rx="${white ? 170 : 40}" fill="${white ? '#ffffff' : '#30353a'}" stroke="${L}" stroke-width="18"/><rect x="${-h + 85}" y="-415" width="${w - 170}" height="850" rx="${white ? 110 : 16}" fill="${white ? '#d9b48f' : '#a9b0b2'}"/><rect x="${h - 400}" y="-330" width="300" height="560" rx="50" fill="${OAK}" stroke="${L}" stroke-width="10"/><circle cx="${-h + 300}" cy="-40" r="150" fill="#4a5054"/><path d="M${-h + 120} 470H${h - 120}" stroke="#9cc4cf" stroke-width="50" stroke-linecap="round"/>`, id); };
const booth = (x, y, id) => !id ? ghost(x, y, 0, 2170, 1435, 110) : g(x, y, 0, `<path d="M-1085 717V-640Q-1085 -717 -1010 -717H1010Q1085 -717 1085 -640V717H1005V-637H-1005V717Z" fill="#b98a3e"/><rect x="-985" y="-610" width="560" height="1290" rx="120" fill="#a9612c"/><rect x="425" y="-610" width="560" height="1290" rx="120" fill="#a9612c"/><rect x="-400" y="-560" width="800" height="1200" rx="90" fill="${OAK}" stroke="${L}" stroke-width="16"/>`, 'precinct-meet-booth');

const carpets = window.carpetColours;
const finishes = {};
function areas(l) {
  const y = l.upper ? BAND : 0;
  return [{k:'work',x:0,y,w:l.W,h:l.H-y-(l.lower ? BAND : 0)}, ...l.zones];
}
const sqm = q => q.toLocaleString('vi-VN',{maximumFractionDigits:2}) + ' m²';
const amount = r => r.floor ? sqm(r.q) : r.q;
function floorRows(l) {
  const groups = new Map();
  for (const z of areas(l)) {
    const f = finishes[z.k];
    if (!f) continue;
    if (!groups.has(f.image)) groups.set(f.image,{id:f.id, floor:f.image, q:0, places:[]});
    const row = groups.get(f.image), m = z.w*z.h/1e6;
    row.q += m;
    row.places.push(Z[z.k] + ' ' + sqm(m));
    row.note = f.design + ' · ' + f.name + ' · ' + row.places.join(', ');
  }
  return [...groups.values()];
}
function floorLayer(l) {
  return areas(l).map(z => {
    const f = finishes[z.k];
    if (!f) return '';
    return '<defs><pattern id="rug-'+z.k+'" patternUnits="userSpaceOnUse" width="1800" height="1800"><image width="1800" height="1800" href="'+esc(f.image)+'" preserveAspectRatio="xMidYMid slice"/></pattern></defs><rect x="'+z.x+'" y="'+z.y+'" width="'+z.w+'" height="'+z.h+'" fill="url(#rug-'+z.k+')" opacity=".52" pointer-events="none"/>';
  }).join('');
}
const zoneKey = () => S.sel === 'phone' ? 'work' : S.sel;
const collection = $('floorCollection'), design = $('floorDesign');
collection.innerHTML = Object.keys(carpets).map(id => `<option value="${id}">${esc(title(id))}</option>`).join('');
function showColors() {
  const id = collection.value, d = carpets[id][design.value];
  $('samples').innerHTML = d.colors.map((c,i)=>`<button type="button" data-i="${i}" aria-pressed="${finishes[zoneKey()]?.image===c.image}"><img loading="lazy" src="${esc(c.image)}" alt="">${esc(c.name)}</button>`).join('');
}
function designs(i=0) {
  design.innerHTML = carpets[collection.value].map((d,n)=>`<option value="${n}">${esc(d.design)}</option>`).join('');
  design.value = i;
  showColors();
}
collection.onchange = () => designs();
design.onchange = showColors;
let prevZone;
function floorPanel(l) {
  const k = zoneKey(), z = areas(l).find(a=>a.k===k), f = finishes[k];
  $('floorPicker').hidden = !z;
  if (!z) return;
  const previews = f ? [f] : [carpets.retrofit[0].colors[0],carpets.patina[0].colors[3],carpets['natural-supply'][0].colors[2]];
  $('floorLabel').innerHTML = '<span class="mini">' + previews.map(c=>'<img alt="" src="'+esc(c.image)+'">').join('')+'</span><span><b>Thảm · '+Z[k]+'</b><small>'+sqm(z.w*z.h/1e6)+(f?' · '+esc(f.name):' · Chọn bộ sưu tập và màu sắc')+'</small></span>';
  $('clearFloor').disabled = $('allFloor').disabled = !f;
  if (prevZone !== k) {
    prevZone = k;
    if (f) collection.value = f.id;
    designs(f ? f.index : 0);
  } else showColors();
}
$('samples').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = collection.value, index = +design.value, d = carpets[id][index];
  finishes[zoneKey()] = {id,index,design:d.design,...d.colors[b.dataset.i]};
  render();
  unfoldFloor();
  $('samples').querySelector('[aria-pressed=true]').focus({preventScroll:true});
};
$('clearFloor').onclick = () => { delete finishes[zoneKey()]; render(); };
$('allFloor').onclick = () => { for (const z of areas(LAY)) finishes[z.k] = finishes[zoneKey()]; render(); unfoldFloor(true); };

function draw() {
  stopTour();
  const l = layout(), {W, H} = l, wall = 130, pad = 0;
  const small = innerWidth <= 760, box = small ? Math.max($('svg').clientWidth, W / 1000 * 13) : $('svg').clientWidth || 800, vw = W + 2 * wall + pad, vh = H + 2 * wall + pad;
  $('svg').style.height = small ? Math.min(560, Math.ceil(box * (vh + 20) / (vw + 20)) + 18) + 'px' : '';
  const scale = Math.max(vw / box, vh / ($('svg').clientHeight || 600)), fs = Math.min(780, (small ? 11.5 : Math.max(13, Math.min(15, box / 45))) * scale), short = small, ly = Math.min((short ? 140 : 300) + fs * .7, 760);
  let s = '', items = '';
  const label = (x, y, t) => `<text class="lab" x="${x}" y="${y}" font-size="${fs}" >${t}</text>`;
  const zone = (k, x, y, w, h, body, lab) => `<g class="z${S.sel === k ? ' on' : ''}" data-z="${k}"><rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}"/><g class="body">${body}</g>${lab}</g>`;
  // Tường, cửa ra vào, cửa sổ
  s += `<rect x="${-wall}" y="${-wall}" width="${W + 2 * wall}" height="${H + 2 * wall}" fill="${L}"/><rect class="floor" width="${W}" height="${H}" fill="#fbfbf8"/>`;
  s += floorLayer(l);
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${L}" stroke-width="18"/>` + (w > h ? `<path d="M${x} ${y + h / 2}h${w}" stroke="${L}" stroke-width="12"/>` : `<path d="M${x + w / 2} ${y}v${h}" stroke="${L}" stroke-width="12"/>`);
  const nw = Math.max(2, Math.round(W / 3200)), ws = W / nw;
  for (let i = 0; i < nw; i++) s += win(i * ws + 350, H, ws - 700, wall);
  const dy = l.upper ? BAND + 250 : 150;
  s += `<rect x="${-wall - 5}" y="${dy}" width="${wall + 5}" height="1000" fill="#fdfdfb"/><path d="M0 ${dy}h1000A1000 1000 0 0 1 0 ${dy + 1000}" fill="none" stroke="${L}" stroke-width="16"/>`;
  // Khu làm việc
  const startX = (W - l.strip - l.workW) / 2 + (S.leftSide || (S.leftSide===null && l.phones>1) ? BOOTH_STRIP : 0);
  const x0 = startX + DW / 2; let k = 0;
  for (let r = 0; r < l.r; r++) for (let c = 0; c < l.c; c++) {
    if (k >= l.pairs) continue;
    const x = x0 + c * (DW + GAP) + Math.floor(c / Math.ceil(l.c / Math.ceil(l.c / BLOCK))) * CROSS, y = l.top + l.offsetY + SIDE + DD + r * (2 * DD + GAP + 2 * SIDE + AISLE);
    items += chair(x, y - DD - 190, 180, l.seq.chair[k]) + chair(x, y + DD + GAP + 190, 0, l.seq.chair[k]) + desk(x, y - DD / 2, 180, l.seq.desk[k]) + desk(x, y + GAP + DD / 2, 0, l.seq.desk[k]);
    k++;
  }
  // Keep the entrance and circulation bands clear on either side.
  const travel = H - l.top - (l.lower ? BAND+MAIN : EDGE) - l.boothDepth;
  const points=boothPoints(l,S.leftSide,S.shift);
  $('sideAuto').setAttribute('aria-pressed',S.leftSide===null);
  $('boothControls').hidden = S.sel!=='phone' || !l.phones;
  $('sideLeft').setAttribute('aria-pressed',S.leftSide===true);
  $('sideRight').setAttribute('aria-pressed',S.leftSide===false);
  $('boothShift').disabled = $('boothCenter').disabled = travel<=0;
  $('boothShift').value = travel>0 ? S.shift : 50;
  for (let i=0;i<l.phones;i++) {
    const {x,y,rot}=points[i];
    items += '<g class="z'+(S.sel==='phone'?' on':'')+'" data-z="phone"><rect class="hit" x="'+(x-600)+'" y="'+(y-PITCH/2)+'" width="1200" height="'+PITCH+'"/>'+phone(x,y,rot,l.seq.phone[i])+'</g>';
  }
  s += zone('work', 0, l.upper ? BAND : 0, W, H - (l.upper ? BAND : 0) - (l.lower ? BAND : 0), items, label(startX, l.top - fs * .55, Z.work));
  // Các khu phía trên
  l.zones.forEach(z => {
    const mark = s.length, cx = z.x + z.w / 2, cy = z.h / 2 + 200; let b = '', lb = '';
    if (z.k === 'meet') {
      const n = l.seats / 2, sp = l.tbl / n, rw = z.w / l.q.meet; let glassW = '';
      for (let m = 0; m < l.q.meet; m++) {
        const mx = z.x + rw * (m + .5), a = z.x + rw * m, e = a + rw;
        for (let i = 0; i < n; i++) { const x = mx - l.tbl / 2 + sp * (i + .5); b += chair(x, cy - 840, 180, l.seq.room[m]) + chair(x, cy + 840, 0, l.seq.room[m]); }
        b += table(mx, cy, l.seq.mtab[m], 1200, {w: 3200, rx: 90});
        glassW += `<path d="M${a} ${z.h - 40}H${e - 1300}M${a} ${z.h + 40}H${e - 1300}M${e - 400} ${z.h - 40}H${e}M${e - 400} ${z.h + 40}H${e}M${e - 40} 0V${z.h}M${e + 40} 0V${z.h}"/><path d="M${e - 400} ${z.h}V${z.h - 900}A900 900 0 0 0 ${e - 1300} ${z.h}"/>`;
      }
      b += `<g fill="none" stroke="${L}" stroke-width="14">${glassW}</g>`;
      lb = label(z.x + (short ? 160 : 300), ly, Z.meet);
    } else if (z.k === 'train') {
      const n = l.q.train, tc = Math.ceil(n / 2), e = z.x + z.w;
      b += `<rect x="${cx - 900}" y="60" width="1800" height="70" fill="${L}" opacity=".5"/>`;
      for (let i = 0; i < n; i++) {
        const back = i >= tc, x = cx - 250 + ((back ? i - tc : i) - (tc - 1) / 2) * 1700, y = back ? 3000 : 1420;
        b += chair(x - 290, y + 520, 0, l.seq.tchair[i]) + chair(x + 290, y + 520, 0, l.seq.tchair[i]) + table(x, y, l.seq.ttab[i], 600);
      }
      b += `<g fill="none" stroke="${L}" stroke-width="14"><path d="M${z.x} ${z.h - 40}H${e - 1300}M${z.x} ${z.h + 40}H${e - 1300}M${e - 400} ${z.h - 40}H${e}M${e - 400} ${z.h + 40}H${e}M${e - 40} 0V${z.h}M${e + 40} 0V${z.h}M${z.x} 0V${z.h}"/><path d="M${e - 400} ${z.h}V${z.h - 900}A900 900 0 0 0 ${e - 1300} ${z.h}"/></g>`;
      lb = label(z.x + (short ? 160 : 300), ly, Z.train);
    } else if (z.k === 'pantry') {
      const n = l.q.pantry, px = z.x + (z.w - 900) / 2;
      // Quầy bếp chỉ để hình dung, không nằm trong báo giá
      b += `<g stroke="#8a918b" stroke-width="12"><rect x="${z.x + z.w - 700}" y="500" width="620" height="3500" fill="#dfe2dd"/><rect x="${z.x + z.w - 610}" y="900" width="430" height="600" rx="60" fill="#fff"/><path d="M${z.x + z.w - 700} 2900h620" fill="none"/></g>`;
      for (let i = 0; i < n; i++) {
        const x = px + (i - (n - 1) / 2) * 2250, id = l.seq.ptab[i], c = l.seq.pchair[i], p = PROD[id] || {w: 1000, h: 1000, rx: 30}, wide = p.w > 1200, h = p.h / 2 + 190, w = p.w / 2 + 190;
        b += wide ? [-1, 1].map(k => chair(x + k * 380, cy - h, 180, c) + chair(x + k * 380, cy + h, 0, c)).join('') : chair(x, cy - h, 180, c) + chair(x, cy + h, 0, c) + chair(x - w, cy, 90, c) + chair(x + w, cy, 270, c);
        b += table(x, cy, id, p.h, p);
      }
      lb = label(z.x + (short ? 160 : 300), ly, Z.pantry);
    } else if (z.k === 'focus') {
      const rw = l.pc * 1250; b += `<rect x="${cx - rw / 2 - 150}" y="${cy - 1650}" width="${rw + 300}" height="3300" rx="160" fill="#e9ede5"/>`;
      for (let i = 0; i < l.pods; i++) { const row = i < l.pc ? 0 : 1, cnt = row ? l.pods - l.pc : l.pc, j = row ? i - l.pc : i; b += pod(cx + (j - (cnt - 1) / 2) * 1250, cy + (row ? 1100 : -1100), row ? 180 : 0, l.seq.pod[i]); }
      lb = label(z.x + (short ? 160 : 300), ly, Z.focus);
    } else {
      const rw = l.booths * 2170 + (l.booths - 1) * 900; b += `<rect x="${cx - rw / 2 - 300}" y="${cy - 1250}" width="${rw + 600}" height="2700" rx="160" fill="#f1ebdf"/>`;
      for (let i = 0; i < l.booths; i++) b += booth(cx - rw / 2 + 1085 + i * 3070, cy, l.seq.booth[i]);
      s += plant(z.x + z.w - 420, z.h - 420, .85); lb = label(z.x + (short ? 160 : 300), ly, Z.lounge);
    }
    const glass = b.indexOf('<g fill="none"');
    if (glass > 0) { s += b.slice(glass); b = b.slice(0, glass); }
    s += zone(z.k, z.x, 0, z.w, z.h, b, lb);
    if (z.y) s = s.slice(0, mark) + `<g transform="translate(0 ${z.y})">${s.slice(mark)}</g>`;
  });
  if (!l.lower) s += plant(W - 420, H - 420, .85) + plant(420, H - 420, .75);
  $('svg').innerHTML = `<svg viewBox="${-wall - 20} ${-wall - 20} ${vw + 20} ${vh + 20}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mặt bằng ${m1(W)} × ${m1(H)} m cho ${S.n} người" style="${small ? `width:${box}px` : ''}" font-family="Arial,Helvetica,sans-serif">${s}</svg>`;
  // Leave a clear gutter even for narrow adjacent rooms with long labels.
  $('svg').querySelectorAll('.lab').forEach(text=>{
    const key = text.closest('[data-z]').dataset.z;
    const room = l.zones.find(zone=>zone.k===key);
    if (!room) return;
    const available = room.w - 2*(+text.getAttribute('x')-room.x);
    const baseSize = Math.min(fs,560);
    text.setAttribute('font-size',baseSize);
    if (text.getComputedTextLength()>available) text.textContent = text.textContent.replace(/^Góc /,'').replace(/^./,c=>c.toUpperCase());
    const width = text.getComputedTextLength();
    if (width>available) text.setAttribute('font-size',baseSize*available/width);
  });
  $('size').textContent = `Khoảng ${Math.round(W * H / 1e6).toLocaleString('vi-VN')} m²`;
  return l;
}

/* ---- Số lượng ---- */
let rows = [];
function count(l) {
  const r = [], add = (id, q, note) => { const old = r.find(x => x.id === id); if (old) old.q += q; else r.push({id, q, note, p: price(id)}); };
  const tally = a => a.reduce((o, id) => { o[id] = (o[id] || 0) + 1; return o; }, {});
  const d = tally(l.seq.desk), c = tally(l.seq.chair);
  S.pick.desk.forEach(id => add(id, (d[id] || 0) * (id === 'sls470bench' ? 1 : 2), `Mặt bàn 1400 × 700 mm, màu ${top().n}`));
  S.pick.chair.forEach(id => add(id, (c[id] || 0) * 2, `${PROD[id].d}, màu ${colour(id).n}`));
  const chairs = (key, seq, per) => { const n = tally(seq); S.pick[key].forEach(id => add(id, (n[id] || 0) * per, `${PROD[id].d}, màu ${colour(id).n}`)); };
  Object.keys(KEY).filter(z => S.on[z]).forEach(z => {
    const n = tally(l.seq[KEY[z]]); S.pick[KEY[z]].forEach(id => add(id, n[id] || 0));
    if (z === 'meet') chairs('mchair', l.seq.room, l.seats);
    if (z === 'train') chairs('tchair', l.seq.tchair, 2);
    if (z === 'pantry') chairs('pchair', l.seq.pchair, 4);
  });
  // Số lượng sale sửa tay cho bàn, ghế; món thêm ngoài mặt bằng
  r.forEach(x => { if (S.own[x.id] != null) { x.q = S.own[x.id]; x.own = true; } });
  Object.keys(S.extra).forEach(id => r.push({id, q: S.extra[id], note: 'Thêm ngoài mặt bằng', p: price(id), extra: true}));
  return r;
}
// Mỗi nhóm bắt đầu trống: hiện các mẫu đã chọn và một ô "Chọn" mở bảng mẫu
const GROUP = {}, money = id => price(id) ? vnd(price(id)) : 'Liên hệ';
function choice(title, key, ids) {
  GROUP[key] = {title, ids}; const on = S.pick[key], more = on.length < Math.min(PICKS, ids.length), name = title.toLowerCase();
  return `<div class="og"><h3>${title}${on.length ? `<small>${on.length}/${Math.min(PICKS, ids.length)} mẫu</small>` : ''}</h3><div class="ch">${on.map(id => `<div class="card on"><span class="im"><img src="${A + thumb(id)}.jpg" alt=""><button type="button" class="rm" data-rm="${id}" data-key="${key}" aria-label="Bỏ ${PROD[id].n}">×</button></span><b>${PROD[id].n}</b><span class="pr">${money(id)}</span>${COL[id] && COL[id].length > 1 ? dots(`data-chair="${id}" data-key="${key}"`, COL[id], S.col[id]) : ''}</div>`).join('')}${more ? `<button type="button" class="addt" data-add="${key}"><i>+</i>${on.length ? 'Thêm mẫu' : 'Chọn ' + name}</button>` : ''}</div>${key === 'desk' && on.length ? `<div class="top-c"><span>Mặt bàn: ${top().n}</span>${dots('data-top', TOPS, S.top)}</div>` : ''}</div>`;
}
let OPEN = null;
function picker() {
  const {title, ids} = GROUP[OPEN], on = S.pick[OPEN], full = on.length >= PICKS;
  $('ptitle').textContent = 'Chọn ' + title.toLowerCase(); $('pinfo').textContent = MSG[OPEN] || `Tối đa ${Math.min(PICKS, ids.length)} mẫu, đã chọn ${on.length}`;
  $('pgrid').innerHTML = ids.map(id => { const sel = on.includes(id), lock = !sel && full; return `<div class="card${lock ? ' lock' : ''}"><button type="button" class="pk" data-k="${OPEN}" data-id="${id}" aria-pressed="${sel}"${lock ? ' aria-disabled="true"' : ''}><span class="im"><img src="${A + thumb(id)}.jpg" alt=""></span><b>${PROD[id].n}</b><span>${money(id)}</span></button>${COL[id] && COL[id].length > 1 ? dots(`data-chair="${id}"`, COL[id], sel ? S.col[id] : '') : ''}</div>`; }).join('');
}
function openPicker(key) { OPEN = key; MSG[key] = ''; S.show[S.sel] = key; picker(); $('pdlg').showModal(); }
const MSG = {};
// Thêm hoặc bỏ một mẫu, không quá PICKS mẫu
function toggle(key, id, keep) {
  const on = S.pick[key]; MSG[key] = '';
  S.show[S.sel] = key; if (on.includes(id)) { if (keep) return true; S.pick[key] = on.filter(x => x !== id); }
  else { if (on.length >= PICKS) { MSG[key] = `Đã đủ ${PICKS} mẫu. Bỏ bớt một mẫu để chọn mẫu khác.`; return false; } S.pick[key] = [...on, id]; }
  delete S.split[key]; delete S.own[id]; S.show[S.sel] = key; if (!Object.values(KEY).includes(key)) S.own = {};
  const z = Object.keys(KEY).find(k => KEY[k] === key); if (z && LAY.q[z] && LAY.q[z] < S.pick[key].length) S.q[z] = S.pick[key].length;
  return true;
}
function panel() {
  $('tabs').innerHTML = Object.keys(Z).map(k => `<button type="button" data-z="${k}" aria-pressed="${S.sel === k}" class="${k !== 'work' && !S.on[k] ? 'off' : ''}">${Z[k]}</button>`).join('');
  callout();
  const SEATS = ['niro', 'worldone', 'wichair', 'vox', 'khyn'];
  const Q = {
    work: () => choice('Bàn làm việc', 'desk', ['sls470bench', 'sls470', 'sls-470-pro']) + choice('Ghế làm việc', 'chair', SEATS),
    meet: () => choice('Bàn họp', 'mtab', ['lux', 'meeting', 'graph-table']) + choice('Ghế phòng họp', 'mchair', SEATS) + stepper('Số phòng, mỗi phòng 10 chỗ'),
    train: () => choice('Bàn training', 'ttab', ['shirly', 'kissen-folding']) + choice('Ghế training', 'tchair', ['daeha-dm3-500', 'dress01', 'luno']) + stepper('Số bàn, mỗi bàn 2 chỗ'),
    focus: () => choice('Kiểu chỗ ngồi', 'pod', ['precinct-focus-workpod', 'precinct-focus-lounge']) + stepper('Số lượng'),
    phone: () => choice('Mẫu phonebooth', 'phone', ['spod3', 'framery-one-compact', 'framery-one-premium']) + stepper('Số lượng'),
    lounge: () => choice('Mẫu booth', 'booth', ['precinct-meet-booth']) + stepper('Số lượng'),
    pantry: () => choice('Bàn pantry', 'ptab', ['teddy-tables', 'kissen', 'noah800']) + choice('Ghế pantry', 'pchair', ['dress01', 'jac', 'luno']) + stepper('Số bàn, mỗi bàn 4 chỗ')
  };
  $('opts').innerHTML = Q[S.sel]();
}
const stepper = title => { const q = LAY.q[S.sel]; return `<div class="og"><h3>${title}</h3><div class="qty"><button type="button" data-q="-1" aria-label="Bớt"${q < 1 ? ' disabled' : ''}>−</button><output>${q}</output><button type="button" data-q="1" aria-label="Thêm"${q >= MAX[S.sel] ? ' disabled' : ''}>+</button></div></div>`; };
let LAY = null;
// Hình món đang chọn đặt ngay trên mặt bằng, có đường chỉ tới vị trí gần nhất của món đó
function connector(route,x,y,r) {
  return '<g class="thread"><path class="edge" d="'+route+'"/><path class="wire" pathLength="1" d="'+route+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'"/></g>';
}
function callout() {
  const ids = S.pick[S.show[S.sel] || {work: 'chair', meet: 'mchair'}[S.sel] || KEY[S.sel]], stage = $('calls').parentElement, o = stage.getBoundingClientRect(), svg = $('svg'), lead = $('lead');
  const f = svg.querySelector('.floor').getBoundingClientRect(), small = innerWidth <= 760, touch = S.on[S.sel] && S.sel !== 'work' && S.sel !== 'phone' ? svg.querySelector(`[data-z="${S.sel}"] rect`).getBoundingClientRect() : null;
  const atRight = touch && touch.right > f.right - 4, left = S.sel === "phone" ? S.leftSide : !!touch && !atRight && touch.left < f.left + 4, elbow = !!touch && !atRight && !left;
  const zone = svg.querySelector(`[data-z="${S.sel}"] rect`), zr = zone && zone.getBoundingClientRect(), low = zr && zr.bottom > f.bottom - 4;
  let list = ids.map(id => {
    const pts = [...svg.querySelectorAll(`[data-z="${S.sel}"] .item[data-p="${id}"]`)].map(n => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    if (!pts.length) return null;
    // Điểm chỉ: món gần cạnh phía hình nhất; khu ở giữa thì lấy hàng gần lối đi
    const p = elbow ? pts.reduce((a, b) => (low ? b[1] < a[1] - 2 : b[1] > a[1] + 2) || (Math.abs(b[1] - a[1]) <= 2 && b[0] > a[0]) ? b : a) : pts.reduce((a, b) => (left ? b[0] < a[0] - 2 : b[0] > a[0] + 2) || (Math.abs(b[0] - a[0]) <= 2 && b[1] > a[1]) ? b : a);
    return {id, p};
  }).filter(Boolean);
  if (!small) list = list.sort((a, b) => elbow ? b.p[0] - a.p[0] : a.p[1] - b.p[1]);
  document.body.classList.toggle('nocall', !list.length);
  const key = list.map(c => thumb(c.id)).join();
  if ($('calls').dataset.key !== key) {
    $('calls').dataset.key = key;
    $('calls').innerHTML = list.map(c => { const name = COL[c.id] ? `${PROD[c.id].n} ${colour(c.id).n}` : PROD[c.id].n; return `<div class="call"><img src="${A + thumb(c.id)}.jpg" alt=""><span>${name}</span></div>`; }).join('');
    if (!calm) [...$('calls').children].forEach(n => n.animate([{opacity: 0}, {opacity: 1}], {duration: 260}));
  }
  const m = list.length, base = parseFloat(getComputedStyle(stage).getPropertyValue('--cpx')) || Math.max(120, Math.min(210, innerWidth * .145));
  const d = small ? Math.min(112, (o.width - 24) / 3 - 14) : Math.min(base, (o.height - 20) / (m || 1) - 48);
  const nodes = [...$('calls').children]; nodes.forEach(n => { n.style.width = (small ? d : base) + 'px'; n.style.setProperty('--d', d + 'px'); });
  lead.innerHTML = ''; if (small) { nodes.forEach((n, i) => { n.style.left = o.width / 2 + (i - (m - 1) / 2) * (d + 14) - d / 2 + 'px'; n.style.top = f.bottom - o.top + 16 + 'px'; }); return; }
  // Hình luôn nằm ngoài mặt bằng, xếp dọc, đường chỉ không đè lên hình khác
  const bend = i => low ? zr.top - 14 - i * 7 : zr.bottom + 14 + i * 7, H = nodes.map(n => n.offsetHeight), total = H.reduce((a, b) => a + b, 0) + (m - 1) * 10;
  const want = m === 1 ? (elbow ? bend(0) : list[0].p[1]) - o.top - d / 2 : (m ? list.reduce((a, c) => a + c.p[1], 0) / m : 0) - o.top - total / 2;
  let y = Math.max(10, Math.min(o.height - total - 10, want)), out = '';
  nodes.forEach((n, i) => {
    const x = (left ? f.left - base - 30 : f.right + 30) - o.left, cy = y + d / 2, ex = left ? x + base / 2 + d / 2 - 1 : x + base / 2 - d / 2 + 1, px = list[i].p[0] - o.left, py = list[i].p[1] - o.top;
    n.style.left = x + 'px'; n.style.top = y + 'px'; y += H[i] + 10;
    const by = bend(i) - o.top, gx = f.right - o.left + 8 + i * 6;
    const dx = ex-px, dir = Math.sign(by-py), radius = Math.min(12,Math.abs(by-py)/2,Math.abs(cy-by)/2);
    const end = Math.abs(by-cy)<3 ? 'L'+ex+' '+cy :
      'H'+(gx-radius)+'Q'+gx+' '+by+' '+gx+' '+(by+Math.sign(cy-by)*radius)+
      'V'+(cy-Math.sign(cy-by)*radius)+'Q'+gx+' '+cy+' '+(gx+radius)+' '+cy+'H'+ex;
    const route = elbow
      ? 'M'+px+' '+py+'V'+(by-dir*12)+'Q'+px+' '+by+' '+(px+12)+' '+by+end
      : 'M'+px+' '+py+'C'+(px+dx*.45)+' '+py+' '+(ex-dx*.45)+' '+cy+' '+ex+' '+cy;
    out += connector(route,px,py,4);
  });
  lead.innerHTML = out;
}
// Animate inner groups so the SVG positioning and hit targets stay fixed.
const play = (node, frames, duration, delay=0) => {
  if (calm || !node) return;
  return node.animate(frames,{duration,delay,easing:'cubic-bezier(.22,.75,.24,1)',fill:'backwards'});
};
function buildScene(svg,overview=false) {
  if(calm) return;
  const floor = svg.querySelector('.floor');
  const frame = floor.cloneNode(false);
  frame.setAttribute('class','draftLine');
  frame.setAttribute('pathLength','1');
  frame.setAttribute('fill','none');
  frame.setAttribute('stroke','#66856a');
  frame.setAttribute('stroke-width','45');
  frame.setAttribute('stroke-dasharray','1');
  frame.setAttribute('pointer-events','none');
  svg.append(frame);
  play(frame,[{strokeDashoffset:1},{strokeDashoffset:0,opacity:1,offset:.78},{strokeDashoffset:0,opacity:0}],930).onfinish=()=>frame.remove();
  const items = [...svg.querySelectorAll('.item > .model')];
  const parts = items.length>130 ? [...svg.querySelectorAll('.z > .body')] : items;
  parts.forEach((el,i)=>play(el,[{opacity:0,transform:'translateY(-135px) scale(.84)'},{opacity:1,transform:'translateY(0) scale(1)'}],400,70+330*i/parts.length));
  svg.querySelectorAll('.lab').forEach(el=>play(el,[{opacity:0},{opacity:1}],350,220));
  if (!overview) return;
  const pins = svg.querySelectorAll('.photoPin');
  pins.forEach((pin,i)=>{
    const start = 340+i*340/pins.length;
    play(pin.querySelector('.badge'),[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1.045)',offset:.76},{transform:'scale(1)'}],370,start+120);
  });
  play($('overview'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],260);
  [...$('overviewItems').children].slice(0,10).forEach((el,i)=>play(el,[{opacity:0,transform:'translateX(14px)'},{opacity:1,transform:'none'}],320,150+i*45));
}
function unfoldFloor(all=false) {
  $('svg').querySelectorAll('[fill^="url(#rug-"]').forEach((el,i)=>{
    if (all || el.getAttribute('fill')==='url(#rug-'+zoneKey()+')')
      play(el,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],540,i*35);
  });
}
function moveBooths(left,shift) {
  const positions = () => [...$('svg').querySelectorAll('[data-z="phone"]>.item')];
  const before = positions().map(el=>el.getBoundingClientRect());
  const flipped = S.leftSide!==left;
  S.leftSide=left; S.shift=shift; render();
  if(calm) return;
  const scale = $('svg').querySelector('svg').getScreenCTM().a;
  positions().forEach((el,i)=>{
    const b = el.getBoundingClientRect();
    const dx = (before[i].x-b.x)/scale, dy=(before[i].y-b.y)/scale;
    play(el.parentElement,[{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate(0,0)'}],flipped?520:310,i*10);
  });
}

// One pass through the layout. Animate the existing SVG without changing the plan.
let tour = null;
function stopTour() {
  if (!tour) return;
  const {button, animations,controls,host,svg,timer} = tour;
  clearTimeout(timer);
  tour.gallery.remove();
  controls.remove();
  host.classList.remove('walking');
  svg.classList.remove('touring');
  svg.querySelectorAll('.tourFocus').forEach(el=>el.classList.remove('tourFocus'));
  tour = null;
  animations.forEach(a=>a.cancel());
  button.textContent = '▷ Chạy mô phỏng';
  button.setAttribute('aria-pressed','false');
}
function lightZone(svg,key,delay=0,duration=850) {
  const motions = [];
  const animate = (el,frames,ms,offset=0)=>{
    if (el) motions.push(el.animate(frames,{duration:ms,delay:delay+offset,easing:'ease-in-out'}));
  };
  const zones = [...svg.querySelectorAll('.z[data-z="'+key+'"]')];
  zones.forEach(zone=>{
    animate(zone.querySelector(':scope > .hit'),[
      {fill:'transparent'},{fill:'#68975a40',offset:.32},{fill:'#68975a30',offset:.7},{fill:'transparent'}
    ],duration);
    const models = [...zone.querySelectorAll('.model')].filter(n=>n.closest('.z')===zone);
    if(models.length>100) {
      animate(zone.querySelector(':scope > .body'),[{opacity:1},{opacity:.65},{opacity:1}],duration*.6);
    } else models.forEach((el,i)=>animate(el,[
      {opacity:.35,transform:'translateY(85px) scale(.94)'},{opacity:1,transform:'translateY(0) scale(1)'}
    ],duration*.5,duration*.36*i/models.length));
  });
  svg.querySelectorAll('.photoPin[data-area="'+key+'"] .badge').forEach(el=>{
    animate(el,[{transform:'scale(1)'},{transform:'scale(1.08)',offset:.35},{transform:'scale(1.08)',offset:.7},{transform:'scale(1)'}],duration);
    animate(el.firstElementChild,[{stroke:'#dce2da'},{stroke:'#235234',strokeWidth:3},{stroke:'#dce2da'}],duration);
  });
  return motions;
}
function showZoneProducts(state,key) {
  const {svg, gallery}=state;
  const products=new Map();
  for (const item of svg.querySelectorAll('.item[data-p]')) {
    const id=item.dataset.p;
    if (!id || item.closest('.z').dataset.z!==key || !rows.some(r=>r.id===id && r.q && !r.extra)) continue;
    if (!products.has(id)) products.set(id,{item,qty:0});
    products.get(id).qty+=id==='sls470bench' ? .5 : 1;
  }
  gallery.querySelectorAll('.leaving').forEach(el=>el.remove());
  const old=gallery.firstElementChild;
  if(old) {
    if(calm) old.remove();
    else {
      old.classList.add('leaving');
      play(old,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.82)'}],180).onfinish=()=>old.remove();
    }
  }
  const group=document.createElement('div');
  group.className='zonePhotos';
  group.style.setProperty('--cols',Math.min(3,products.size||1));
  group.style.setProperty('--rows',Math.max(1,Math.ceil(products.size/2)));
  gallery.append(group);
  if (!products.size) {
    group.innerHTML='<span>Chưa chọn sản phẩm cho khu này</span>';
    return;
  }
  const entries=[...products];
  entries.forEach(([id,{qty}])=>{
    const fig=document.createElement('figure');
    const count=S.own[id]==null?' × '+qty:'';
    fig.innerHTML='<img src="'+A+thumb(id)+'.jpg" alt=""><figcaption>'+esc(title(id))+count+'</figcaption>';
    group.append(fig);
  });
  if(calm) return;
  [...group.children].forEach((fig,i)=>{
    const from=entries[i][1].item.getBoundingClientRect(), to=fig.getBoundingClientRect();
    const dx=from.left+from.width/2-to.left-to.width/2;
    const dy=from.top+from.height/2-to.top-to.height/2;
    play(fig,[
      {opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(.12)'},
      {opacity:1,transform:'scale(1.03)',offset:.83},
      {opacity:1,transform:'scale(1)'}
    ],540,100+i*60);
  });
}

function toggleTour(button,svg) {
  if(tour) {stopTour();return;}
  const overview = button.id==='tourOverview';
  const keys = Object.keys(Z).filter(k=>svg.querySelector('.z[data-z="'+k+'"]'));
  if(!keys.length) return;
  const host = overview ? $('overview').querySelector('header') : button.parentElement;
  const controls = document.createElement('div');
  controls.className='walk';
  controls.innerHTML='<div role="status"></div><div class="walkBtns"><button aria-label="Khu trước">‹</button><button>Tạm dừng</button><button aria-label="Khu tiếp theo">›</button></div>';
  host.classList.add('walking');
  host.prepend(controls);
  const [prev,pause,next] = controls.querySelectorAll('button');
  const q = LAY.q;
  const info = {work:S.n+' chỗ làm việc',meet:q.meet+' phòng · '+(q.meet*LAY.seats)+' chỗ',train:q.train+' bàn · '+q.train*2+' chỗ',focus:q.focus+' chỗ cá nhân',phone:q.phone+' buồng'+(S.leftSide===null?'':S.leftSide?' · bên trái':' · bên phải'),lounge:q.lounge+' cụm trao đổi',pantry:q.pantry+' bàn · '+q.pantry*4+' chỗ'};
  const gallery=document.createElement('div');
  gallery.className='tourGallery';
  (overview?svg.closest('.overview-body'):svg.closest('.stage')).append(gallery);
  const state = tour = {button,controls,host,svg,gallery,animations:[],index:0,paused:false};
  button.textContent = 'Kết thúc';
  button.setAttribute('aria-pressed','true');
  svg.classList.add('touring');
  if (overview) {
    $('overview').scrollTop=0;
    $('overviewMap').classList.remove('zoom');
    $('overviewMap').querySelector('button').textContent='Phóng to sơ đồ';
  } else {
    const stage = $('svg').closest('.stage');
    const limit = innerHeight - $('bar').offsetHeight;
    if (stage.getBoundingClientRect().bottom > limit || host.getBoundingClientRect().top < 0)
      host.scrollIntoView({block:'start',behavior:calm?'instant':'smooth'});
  }
  function schedule(){
    clearTimeout(state.timer);
    if (!state.paused) state.timer=setTimeout(()=>{
      if (tour!==state) return;
      if(state.index===keys.length-1) stopTour();
      else show(state.index+1);
    },3000);
  }
  function show(index) {
    state.index=index;
    const key=keys[index];
    controls.firstElementChild.innerHTML='<b>'+ (index+1)+' / '+keys.length+'　'+Z[key]+'</b><span>'+info[key]+'</span>';
    svg.querySelectorAll('.z,.photoPin').forEach(el=>el.classList.toggle('tourFocus',(el.dataset.z||el.dataset.area)===key));
    state.animations.forEach(a=>a.cancel());
    state.animations=calm?[]:lightZone(svg,key,0,850);
    const box=svg.parentElement;
    if(box.scrollWidth>box.clientWidth+2){
      const r=svg.querySelector('.tourFocus > .hit').getBoundingClientRect();
      box.scrollTo({left:box.scrollLeft+r.left-box.getBoundingClientRect().left+(r.width-box.clientWidth)/2,behavior:calm?'instant':'smooth'});
    }
    showZoneProducts(state,key);
    schedule();
  }
  pause.onclick=()=>{
    state.paused=!state.paused;
    pause.textContent=state.paused?'Tiếp tục':'Tạm dừng';
    schedule();
  };
  prev.onclick=()=>show((state.index+keys.length-1)%keys.length);
  next.onclick=()=>show((state.index+1)%keys.length);
  show(0);
}
$('tourPlan').onclick = e=>toggleTour(e.currentTarget,$('svg').querySelector('svg'));
$('tourOverview').onclick = e=>toggleTour(e.currentTarget,$('overviewMap').querySelector('svg'));
$('overview').addEventListener('close',stopTour);

function render() {
  $('nOut').textContent = S.n; each('#sizes button', b => b.setAttribute('aria-pressed', +b.dataset.n === S.n));
  const l = LAY = draw(); panel(); floorPanel(l); rows = count(l).concat(floorRows(l));
  $('list').innerHTML = rows.map(r => r.floor ? `<li><img src="${esc(r.floor)}" alt=""><b>${amount(r)}</b><div><b>${esc(title(r.id))}</b><span>${esc(r.note)}</span></div><span class="p">Liên hệ báo giá</span></li>` : `<li data-p="${r.id}">${PROD[r.id] ? `<img src="${A + thumb(r.id)}.jpg" alt="">` : '<i></i>'}<input class="q" type="number" min="0" max="9999" inputmode="numeric" value="${r.q}" data-id="${r.id}" aria-label="Số lượng ${esc(title(r.id))}"><div><b>${esc(title(r.id))}</b><span>${r.note || PROD[r.id].d}${r.own ? '. Số lượng sửa tay' : ''}</span></div><span class="p">${r.p ? vnd(r.p * r.q) : 'Liên hệ báo giá'}</span></li>`).join('');
  const t = rows.reduce((a, r) => a + (r.p || 0) * r.q, 0), c = rows.filter(r => !r.p && r.q).length;
  const none = !Object.values(S.pick).some(a => a.length) && !rows.length, left = Object.keys(LEFT).filter(k => !S.pick[k].length && (LEFT[k][1] === 'work' || S.on[LEFT[k][1]])).map(k => LEFT[k][0]);
  document.body.classList.toggle('none', none); each('.go', b => { b.disabled = !rows.some(r => r.q > 0); });
  $('left').textContent = none ? 'Chưa chọn sản phẩm nào. Bấm các ô dấu cộng để chọn.' : left.length ? 'Chưa chọn: ' + left.join(', ') + '.' : '';
  $('suggest').hidden = !left.length; $('suggest').textContent = none ? 'Dùng bộ gợi ý của thefirstworkshop' : 'Điền phần còn lại theo gợi ý';
  TOT = none ? 'Chưa chọn sản phẩm' : !t && c ? 'Liên hệ báo giá' : vnd(t); NOTE = none ? '' : !t && c ? 'Giá sẽ được xác nhận theo lựa chọn.' : 'Đã gồm 10% VAT, chưa gồm vận chuyển' + (c && !none ? ` và ${c} mẫu báo giá riêng` : '');
  each('.tot', e => { e.textContent = TOT; }); each('.note', e => { e.textContent = NOTE; });
}
let TOT = '', NOTE = '';
const LEFT = {desk: ['bàn làm việc', 'work'], chair: ['ghế làm việc', 'work'], mtab: ['bàn họp', 'meet'], mchair: ['ghế phòng họp', 'meet'], ttab: ['bàn training', 'train'], tchair: ['ghế training', 'train'], pod: ['chỗ tập trung', 'focus'], phone: ['phonebooth', 'phone'], booth: ['booth trao đổi', 'lounge'], ptab: ['bàn pantry', 'pantry'], pchair: ['ghế pantry', 'pantry']};
$('sizes').onclick = e => { const b = e.target.closest('[data-n]'); if (b && S.n !== +b.dataset.n) {
    S.n = +b.dataset.n; S.q = {}; S.own = {}; S.split = {}; render();
    if (!calm) {
      buildScene($('svg').querySelector('svg'));
      $('svg').querySelector('svg').animate([{opacity:.45,transform:'scale(.97)'}, {opacity:1,transform:'scale(1)'}], {duration:320,easing:'ease-out'});
      $('size').animate([{opacity:0,transform:'translateY(5px)'}, {opacity:1,transform:'translateY(0)'}], {duration:260});
    }
  } };
const pick = e => { const z = e.target.closest('[data-z]'); if (z) { const tab = z.closest('#tabs'); S.sel = z.dataset.z; render(); if (!calm) lightZone($('svg').querySelector('svg'),S.sel,0,620); if (tab) tab.querySelector(`[data-z="${S.sel}"]`).focus(); } };
$('sideAuto').onclick = () => moveBooths(null,S.shift);
$('sideLeft').onclick = () => { moveBooths(true,S.shift); };
$('sideRight').onclick = () => { moveBooths(false,S.shift); };
$('boothCenter').onclick = () => { moveBooths(S.leftSide,50); };
$('boothShift').oninput = e => { S.shift=+e.target.value; LAY=draw(); callout(); };
$('svg').onclick = pick; $('tabs').onclick = pick;
$('opts').onclick = e => {
  const q = e.target.closest('[data-q]');
  if (q) { const k = S.sel; S.q[k] = LAY.q[k] + +q.dataset.q; delete S.split[KEY[k]]; render(); ($('opts').querySelector(`[data-q="${q.dataset.q}"]:not(:disabled)`) || $('opts').querySelector('[data-q]:not(:disabled)')).focus(); return; }
  const add = e.target.closest('[data-add]'); if (add) { openPicker(add.dataset.add); return; }
  const rm = e.target.closest('[data-rm]'); if (rm) { toggle(rm.dataset.key, rm.dataset.rm); render(); const back = $('opts').querySelector(`[data-add="${rm.dataset.key}"]`); if (back) back.focus(); return; }
  colourClick(e, $('opts'));
};
function colourClick(e, root) {
  const d = e.target.closest('[data-c]'); if (!d) return false;
  const id = d.dataset.chair, c = d.dataset.c;
  if (id) { const key = OPEN || d.dataset.key; if (toggle(key, id, true)) S.col[id] = c; } else S.top = c;
  render(); if (OPEN) picker(); const back = root.querySelector(id ? `[data-chair="${id}"][data-c="${c}"]` : `[data-top][data-c="${c}"]`); if (back) back.focus(); return true;
}
$('pgrid').onclick = e => { if (colourClick(e, $('pgrid'))) return; const b = e.target.closest('[data-k]'); if (!b) return; toggle(OPEN, b.dataset.id); render(); picker(); $('pgrid').querySelector(`[data-id="${b.dataset.id}"]`).focus(); };
$('pdone').onclick = () => $('pdlg').close();
$('pdlg').onclick = e => { if (e.target === $('pdlg')) $('pdlg').close(); };
$('pdlg').onclose = () => { const key = OPEN; OPEN = null; const back = $('opts').querySelector(`[data-add="${key}"]`) || $('opts').querySelector('button'); if (back) back.focus(); };
$('suggest').onclick = () => { Object.keys(SUGGEST).forEach(k => { if (!S.pick[k].length) S.pick[k] = [...SUGGEST[k]]; }); render(); buildScene($('svg').querySelector('svg')); };
const hl = id => { $('svg').classList.toggle('dim', !!id); $('svg').querySelectorAll('.item').forEach(n => n.classList.toggle('hl', n.dataset.p === id)); };
$('list').onmouseover = e => { const li = e.target.closest('li'); hl(li && li.dataset.p); }; $('list').onmouseleave = () => hl('');
let rz, planWidth=innerWidth;
addEventListener('resize', () => {
  if (innerWidth===planWidth && innerWidth<=760) return;
  planWidth=innerWidth;
  clearTimeout(rz);
  rz=setTimeout(render,120);
});
// Sửa số lượng trong danh sách: khu chức năng thì vẽ lại mặt bằng, bàn ghế thì chỉ đổi báo giá
const zoneOf = id => Object.keys(KEY).find(z => S.pick[KEY[z]].includes(id));
$('list').onchange = e => {
  const id = e.target.dataset.id; if (!id) return;
  const v = Math.max(0, Math.min(9999, Math.round(+e.target.value) || 0)), z = zoneOf(id);
  if (id in S.extra) { if (v) S.extra[id] = v; else delete S.extra[id]; }   else if (z) { // sửa riêng từng mẫu trong khu, các mẫu còn lại giữ nguyên
    const k = KEY[z], cut = Object.fromEntries(S.pick[k].map(x => [x, rows.find(r => r.id === x && !r.extra)?.q || 0])), rest = Object.values(cut).reduce((a, b) => a + b, 0) - cut[id];
    cut[id] = Math.min(v, MAX[z] - rest); S.split[k] = cut; S.q[z] = rest + cut[id];
  } else S.own[id] = v;
  render(); const back = $('list').querySelector(`[data-id="${id}"]`); if (back) back.focus();
};
$('cat').innerHTML = Object.keys(NAMES).filter(id=>!carpets[id]).map(id => `<option value="${esc(NAMES[id])}">${price(id) ? vnd(price(id)) : 'Liên hệ'}</option>`).join('');
$('add').onsubmit = e => {
  e.preventDefault(); const s = $('more').value.trim().toLowerCase(); if (!s) return;
  const ids = Object.keys(NAMES), hit = ids.find(id => NAMES[id].toLowerCase() === s) || ids.filter(id => NAMES[id].toLowerCase().includes(s))[0];
  if (!hit) { $('addMsg').textContent = 'Không có sản phẩm này trong danh mục.'; return; }
  if (carpets[hit]) { $('floorPicker').open = true; collection.value = hit; designs(); collection.focus(); return; }
  const row = rows.find(r => r.id === hit && !r.extra);
  if (row) { $('addMsg').textContent = `${title(hit)} đã có trong danh sách, hãy sửa số lượng ở trên.`; return; }
  S.extra[hit] = (S.extra[hit] || 0) + 1; $('more').value = ''; $('addMsg').textContent = `Đã thêm ${title(hit)}.`; render();
};
const quoteText = () => { const c = $('qcus').value.trim(), by = $('qby').value.trim(), tel = $('qtel').value.trim(); return [`BÁO GIÁ TẠM TÍNH · Văn phòng ${S.n} người`, $('qdate').textContent, ...(c ? ['Khách hàng: ' + c] : []), ...(tel ? ['Liên hệ: ' + tel] : []), ...(by ? ['Người tư vấn: ' + by] : []), '', ...rows.filter(r => r.q).map(r => `- ${amount(r)} × ${title(r.id)}${r.note && !r.extra ? ' (' + r.note + ')' : ''}: ${r.p ? vnd(r.p * r.q) : 'liên hệ'}`), '', `Tổng tạm tính: ${TOT} (${NOTE.toLowerCase().replace('vat', 'VAT')})`].join('\n'); };
const setMail = () => { $('mail').href = `mailto:hi@tfw.space?subject=${encodeURIComponent(`Báo giá tạm tính văn phòng ${S.n} người`)}&body=${encodeURIComponent(quoteText())}`; };
const openQuote = () => {
  stopTour();
  $('qdate').textContent = `Văn phòng ${S.n} người, ngày ${new Date().toLocaleDateString('vi-VN')}`;
  const svg = photoMap('quote'); $('qplan').replaceChildren(svg);
  const total = rows.reduce((a, r) => a + (r.p || 0) * r.q, 0), net = Math.round(total / 1.1);
  $('qrows').innerHTML = rows.filter(r => r.q).map(r => `<tr><td><b>${esc(title(r.id))}</b>${r.note && !r.extra ? `<span>${esc(r.note)}</span>` : PROD[r.id] ? `<span>${PROD[r.id].d}</span>` : ''}</td><td>${amount(r)}</td><td>${r.p ? vnd(r.p) : 'Liên hệ'}</td><td>${r.p ? vnd(r.p * r.q) : 'Liên hệ'}</td></tr>`).join('');
  $('qsum').innerHTML = !total ? '<strong>Liên hệ báo giá</strong>' : `<span>Trước VAT</span><b>${vnd(net)}</b><span>VAT 10%</span><b>${vnd(total - net)}</b><span>Tổng tạm tính</span><strong>${vnd(total)}</strong>`;
  setMail(); $('dlg').showModal(); $('dlg').scrollTop = 0;
};
$('qcus').oninput = $('qtel').oninput = $('qby').oninput = setMail;
function photoMap(prefix) {
  const map = $('svg').querySelector('svg').cloneNode(true);
  map.removeAttribute('style');
  map.querySelector('.draftLine')?.remove();
  map.querySelectorAll('pattern').forEach(pattern=>{
    const id = pattern.id;
    pattern.id = prefix + id;
    map.querySelector('[fill="url(#'+id+')"]').setAttribute('fill','url(#'+pattern.id+')');
  });
  map.querySelectorAll('.on').forEach(g=>g.classList.remove('on'));
  const {W,H,zones} = LAY, groups = new Map();
  for (const node of map.querySelectorAll('.item[data-p]')) {
    const id = node.dataset.p, k = node.closest('[data-z]').dataset.z;
    const row = rows.find(r=>r.id===id && !r.extra && !r.floor && r.q);
    if (!row) continue;
    const key = k + ':' + id, z = zones.find(a=>a.k===k);
    const [x,y] = node.getAttribute('transform').match(/-?[\d.]+/g).map(Number);
    if (!groups.has(key)) groups.set(key,{id,k,x,y:y+(z?.y||0),upper:z && !z.y,points:[],n:0,own:row.own});
    groups.get(key).points.push({x,y:y+(z?.y||0)});
    groups.get(key).n += id==='sls470bench' ? .5 : 1;
  }
  const pins = [...groups.values()];
  if (!pins.length) return map;
  const m = W/100, up = pins.some(p=>p.upper)?16*m:2*m, down = pins.some(p=>!p.upper)?16*m:2*m;
  map.setAttribute('viewBox',[-2*m,-up,W+4*m,H+up+down].join(' '));
  for (const upper of [true,false]) {
    const line = pins.filter(p=>!!p.upper===upper).sort((a,b)=>a.x-b.x);
    const size = Math.min(11*m,W/line.length*.89), cy = upper ? -8.5*m : H+8.5*m;
    line.forEach((p,i)=>{
      const cx = W*(i+.5)/line.length, r = size/2;
      const distance = a=>Math.hypot(a.x-cx,a.y-cy);
      Object.assign(p,p.points.sort((a,b)=>distance(a)-distance(b))[0]);
      map.insertAdjacentHTML('beforeend',`<g class="photoPin" data-area="${p.k}" data-product="${p.id}"><title>${esc(Z[p.k]+' · '+title(p.id))}</title>
        ${connector('M'+cx+' '+(cy+(upper?r:-r))+' C'+cx+' '+(upper?m:-m+H)+' '+p.x+' '+(upper?m:H-m)+' '+p.x+' '+p.y,p.x,p.y,m*.57)}
        <g transform="translate(${cx-r} ${cy-r}) scale(${size/100})">
        <g class="badge"><rect width="100" height="100" rx="5" fill="white" stroke="#dce2da"/>
        <image href="${A+thumb(p.id)}.jpg" x="4" y="4" width="92" height="92"/>
        ${p.own?'':`<rect x="52" y="76" width="48" height="24" rx="4" fill="#f2f4ef"/><text x="76" y="94" font-size="17" font-weight="600" fill="#173e27" text-anchor="middle">×${p.n}</text>`}
        </g></g></g>`);
    });
  }
  return map;
}
function openOverview() {
  stopTour();
  const selected = rows.filter(r => r.q > 0);
  const map = photoMap('summary');
  $('overviewMap').replaceChildren(map);
  $('overviewMap').classList.remove('zoom');
  const zoom = document.createElement('button');
  zoom.textContent = 'Phóng to sơ đồ';
  zoom.onclick = () => { zoom.textContent = $('overviewMap').classList.toggle('zoom') ? 'Thu nhỏ' : 'Phóng to sơ đồ'; };
  $('overviewMap').append(zoom);
  $('overviewInfo').textContent = S.n + ' người · ' + $('size').textContent;
  $('overviewCount').textContent = 'Sản phẩm đã chọn (' + selected.length + ')';
  $('overviewItems').replaceChildren(...selected.map(r => {
    const li = document.createElement('li');
    const src = r.floor || (PROD[r.id] ? A + thumb(r.id) + '.jpg' : window.tfwPlannerImages[r.id]);
    const info = r.note || PROD[r.id]?.d || '';
    li.innerHTML = '<img alt=""><div><b>' + esc(title(r.id)) + '</b><small>' + esc(info) +
      (r.own ? ' · Số lượng sửa tay' : '') + '</small><span>' +
      (r.p ? vnd(r.p * r.q) : 'Liên hệ báo giá') + '</span></div><strong>' + (r.floor ? amount(r) : '× ' + r.q) + '</strong>';
    const img = li.querySelector('img');
    img.onerror = () => { img.style.visibility = 'hidden'; };
    if (src) img.src = src;
    return li;
  }));
  map.setAttribute('role','group');
  const pins = [...map.querySelectorAll('.photoPin')];
  const cards = [...$('overviewItems').children];
  let pinned;
  const highlight = id => {
    map.classList.toggle('inspecting',!!id);
    pins.forEach(pin=>pin.classList.toggle('activePin',pin.dataset.product===id));
    cards.forEach((card,i)=>card.classList.toggle('activeCard',selected[i].id===id));
  };
  pins.forEach(pin=>{
    const id = pin.dataset.product;
    pin.setAttribute('role','button');
    pin.setAttribute('tabindex','0');
    pin.setAttribute('aria-label',pin.querySelector('title').textContent);
    pin.onclick = ()=>{
      stopTour();
      pinned = pinned===id ? null : id; highlight(pinned);
      if (!pinned) return;
      cards[selected.findIndex(r=>r.id===id)].scrollIntoView({block:'center',behavior:calm?'instant':'smooth'});
    };
    pin.onkeydown = e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pin.onclick();}};
    pin.onpointermove = e=>{ if(e.pointerType==="mouse") highlight(id); };
    pin.onfocus = ()=>{if(pin.matches(":focus-visible")) highlight(id);};
    pin.onblur = ()=>highlight(pinned);
    pin.onmouseleave = ()=>highlight(pinned);
  });
  cards.forEach((card,i)=>{
    const id = selected[i].id;
    if (!pins.some(pin=>pin.dataset.product===id)) return;
    card.onpointermove = e=>{if(e.pointerType==="mouse") highlight(id);};
    card.onmouseleave = ()=>highlight(pinned);
  });
  map.onclick = e=>{if(!e.target.closest('.photoPin')) {pinned=null;highlight(null);}};
  $('overview').showModal();
  $('overview').scrollTop = 0;
  buildScene(map,true);
}
each('.bar .go, .total .go', b => { b.onclick = openOverview; });
$('editPlan').onclick = () => $('overview').close();
$('quotePlan').onclick = openQuote;
new IntersectionObserver(e => $('bar').classList.toggle('hide', e[0].isIntersecting), {rootMargin: '0px 0px -120px'}).observe(document.querySelector('.total'));
$('close').onclick = () => $('dlg').close();
$('zalo').onclick = () => { navigator.clipboard?.writeText(quoteText()).then(() => { $('sent').textContent = 'Đã chép nội dung. Dán vào khung chat Zalo của thefirstworkshop để gửi.'; }, () => { $('sent').textContent = 'Trình duyệt không cho chép tự động. Hãy bấm Sao chép rồi dán vào Zalo.'; }); };
$('print').onclick = () => window.print();
$('copy').onclick = async () => { let ok = true; try { await navigator.clipboard.writeText(quoteText()); } catch (x) { ok = false; } $('copy').textContent = ok ? 'Đã sao chép' : 'Chưa sao chép được'; setTimeout(() => { $('copy').textContent = 'Sao chép'; }, 1800); };
render();
buildScene($('svg').querySelector('svg'));
})();
