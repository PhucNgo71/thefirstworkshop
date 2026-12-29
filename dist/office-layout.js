(() => {
const $ = id => document.getElementById(id);
const dictionary = {
  "Tại nhà":"Home office", "Chọn bàn ghế cho góc làm việc của bạn. Thử hai cách đặt bàn và xem chi phí thay đổi theo từng món.":"Pick a desk and chair for your home office. Try two desk positions and see how each item changes your budget.",
  "Góc làm việc tại nhà": "Home office", "1 người": "1 person",
  "Chọn bàn và ghế hoặc bỏ những món bạn đã có.": "Choose a desk and chair, or remove what you already own.",
  "Thêm vào dự toán": "Add to estimate", "Bên cửa sổ": "By the window", "Sát tường": "Against the wall",
  "Dự toán":"Estimate", "Trung bình mỗi người":"Average per person", "Tự chọn từ đầu":"Start from scratch",
  "Trung bình mỗi m²":"Average per m²",
  "Chọn số người, thử vài cách bố trí và xem dự toán thay đổi khi bạn chọn nội thất. Giá do đội ngũ thefirstworkshop cập nhật.": "Try different layouts for your team. See your budget change as you pick furniture, using our latest prices.",
  "Nhận tư vấn và báo giá chi tiết": "Get advice and a detailed quote",
  "Số người":"Team size",
  "Mức đầu tư":"Budget level",
  "Bàn ghế cho mỗi người · Đã gồm VAT":"Desk and chair per person · VAT included",
  "Đổi bố trí":"Shuffle", "Hoàn tác":"Undo",
  "Bố trí bàn":"Desk layout", "Theo nhóm":"Team clusters", "Theo dãy":"Rows",
  "Thảm":"Carpet",
  "Mặt bằng văn phòng — thefirstworkshop": "Office planner — thefirstworkshop",
  "Nhập số người, xem mặt bằng văn phòng gợi ý cùng ảnh sản phẩm thật, số lượng và giá tạm tính.": "Choose your team size to preview an office layout, explore products and estimate costs.",
  "Về cửa hàng": "Back to shop",
  "người": "people",
  "Khu vực": "Zones",
  "Mô phỏng": "Start tour",
  "Bố trí phonebooth": "Phone booth layout",
  "Phía đặt phonebooth": "Booth placement",
  "Hai bên": "Both sides",
  "Bên trái": "Left",
  "Bên phải": "Right",
  "Trên": "Top",
  "Dưới": "Bottom",
  "Dịch các cụm phonebooth từ trên xuống dưới": "Move phone booths up or down",
  "Căn giữa": "Centre",
  "Mặt bằng": "Floor plan",
  "Về dự toán mẫu": "Reset to sample estimate",
  "Chọn sản phẩm": "Choose products",
  "Khu làm việc gồm cả lối đi và buồng gọi.": "The work area includes aisles and phone booths.",
  "Bộ sưu tập": "Collections",
  "Bộ sưu tập trước": "Previous collections",
  "Bộ sưu tập tiếp theo": "Next collections",
  "Họa tiết": "Pattern",
  "Màu thảm": "Carpet colours",
  "Tìm theo tên hoặc mã màu": "Search by colour name or code",
  "Tìm tên hoặc mã màu": "Colour name or code",
  "Không tìm thấy màu phù hợp. Hãy thử tên hoặc mã khác.": "No matching colours. Try a different name or code.",
  "Xem trên sơ đồ": "View on plan",
  "Thiết kế": "Design",
  "Áp dụng cho toàn sàn": "Apply to all zones",
  "Bỏ thảm khu này": "Remove carpet from this zone",
  "Màu và họa tiết minh họa. Diện tích ước tính chưa gồm hao hụt. Thảm được báo giá riêng.": "Colours and patterns are illustrative. Estimated areas exclude cutting waste. Carpet is quoted separately.",
  "Sản phẩm đã chọn": "Selected products",
  "Kích thước phòng, bàn ghế và lối đi trên sơ đồ là ước tính. thefirstworkshop sẽ kiểm tra lại theo cấu hình và mặt bằng thực tế.": "Room sizes, furniture footprints and aisles are estimates. thefirstworkshop will check them against your chosen specifications and actual space.",
  "Thêm sản phẩm khác": "Add another product",
  "Gõ tên, ví dụ M2 Pro": "Enter a product name, e.g. M2 Pro",
  "Thêm": "Add",
  "Tạm tính": "Estimated total",
  "Xem tổng thể": "View plan",
  "Mặt bằng tổng thể": "Plan overview",
  "Chỉnh sửa": "Edit plan",
  "Ngân sách tạm tính": "Estimated budget",
  "Xem báo giá tạm →": "View estimate →",
  "Xong": "Done",
  "Báo giá tạm tính": "Cost estimate",
  "Bạn cần mua số lượng lớn?": "Buying in bulk?",
  "Để lại số điện thoại và email hoặc": "Leave your phone number and email or",
  "liên hệ qua Zalo": "contact us on Zalo",
  "để nhận báo giá B2B.": "for B2B pricing.",
  "Để lại thông tin": "Leave your details",
  "Số điện thoại": "Phone number",
  "Tôi đồng ý để thefirstworkshop lưu thông tin liên hệ, quy mô văn phòng và danh sách sản phẩm để tư vấn giá B2B.": "I agree that thefirstworkshop may store my contact details, office size and product list to discuss B2B pricing with me.",
  "Chính sách bảo mật": "Privacy policy",
  "Gửi yêu cầu": "Request B2B pricing",
  "Thông tin trên báo giá (tùy chọn)": "Personalise this estimate (optional)",
  "Mua số lượng lớn? Liên hệ thefirstworkshop để nhận báo giá B2B.": "Buying in bulk? Contact thefirstworkshop for B2B pricing.",
  "Khách hàng": "Customer",
  "Tên hoặc công ty": "Name or company",
  "Điện thoại hoặc email": "Phone or email",
  "Để thefirstworkshop liên hệ lại": "How we can reach you",
  "Người tư vấn": "Consultant",
  "Nếu đã có": "Optional",
  "Sản phẩm": "Product",
  "SL": "Qty",
  "Đơn giá": "Unit price",
  "Thành tiền": "Total",
  "Đây là báo giá tạm tính của thefirstworkshop. Đơn giá đã gồm 10% VAT. Chưa gồm vận chuyển và các mẫu ghi \"Liên hệ\". Mặt bằng chỉ để tham khảo. thefirstworkshop sẽ xác nhận giá và thời gian giao hàng.": "Unit prices include 10% VAT. This estimate excludes delivery and items marked “On request”. The floor plan is for reference. thefirstworkshop will confirm final prices and delivery times.",
  "Gửi cho thefirstworkshop qua Zalo": "Share via Zalo",
  "Gửi email cho thefirstworkshop": "Email thefirstworkshop",
  "In hoặc lưu PDF": "Print or save PDF",
  "Sao chép": "Copy",
  "Đóng": "Close",
  "Khi bấm Zalo, nội dung được chép sẵn, bạn chỉ cần dán vào khung chat.": "Select Zalo to copy the estimate, then paste it into the chat.",
  "Bàn đôi nâng hạ, 2 mặt 1400 × 700 mm": "Height-adjustable bench, two 1,400 × 700 mm tops",
  "Bàn nâng hạ, mặt 1400 × 700 mm": "Height-adjustable desk, 1,400 × 700 mm top",
  "thefirstworkshop, xếp lồng": "thefirstworkshop nesting chair",
  "Ghế khách": "Guest chair",
  "Ghế bọc đệm": "Upholstered chair",
  "Ghế quầy": "Bar stool",
  "Bàn họp 3200 × 1200 mm": "Meeting table, 3,200 × 1,200 mm",
  "Bàn họp, dài tới 2960 mm": "Meeting table, up to 2,960 mm long",
  "Wilkhahn, kích thước theo cấu hình": "Wilkhahn, dimensions vary by configuration",
  "Bàn gập có bánh xe, 1200 × 600 mm": "Folding table on castors, 1,200 × 600 mm",
  "Zenith, bàn gập có bánh xe": "Zenith folding table on castors",
  "Zenith, kích thước theo cấu hình": "Zenith, dimensions vary by configuration",
  "Bàn tròn thấp, Ø800 mm, cao 350 mm": "Low round table, Ø800 mm, 350 mm high",
  "Ghế có vách và bàn, 920 × 840 mm": "Seat with privacy screen and desk, 920 × 840 mm",
  "Bản Solo, 820 × 685 mm": "Solo, 820 × 685 mm",
  "1 người, 1000 × 1000 mm": "Single occupancy, 1,000 × 1,000 mm",
  "1 người, 1030 × 1000 mm": "Single occupancy, 1,030 × 1,000 mm",
  "1 người, 1220 × 1000 mm": "Single occupancy, 1,220 × 1,000 mm",
  "Bản Medium, 2170 × 1435 mm": "Medium, 2,170 × 1,435 mm",
  "Xám": "Grey",
  "Đen": "Black",
  "Xanh": "Green",
  "theo mẫu": "As shown",
  "Xám xanh": "Blue-grey",
  "Gỗ sồi, khung xanh mint": "Oak, mint green frame",
  "Sồi": "Oak",
  "Vân gỗ": "Wood grain",
  "Màu mặt bàn": "Desk finish",
  "Xem thử màu mặt bàn": "Preview desk finishes",
  "Trắng": "White",
  "Xám nhạt": "Light grey",
  "Khu làm việc": "Work area",
  "Phòng họp": "Meeting",
  "Góc tập trung": "Focus",
  "Buồng gọi": "Phone booths",
  "Đào tạo": "Training",
  "Góc trao đổi": "Lounge",
  "Cable Riser / Sâu Điện": "Cable Riser",
  "Cable Tray / Máng Điện": "Cable Tray",
  "Meeting Table Genese / Bàn Họp": "Genese Meeting Table",
  "Thêm ngoài mặt bằng": "Not shown on the plan",
  "Liên hệ": "On request",
  "Thêm mẫu": "Add model",
  "Chọn ": "Choose ",
  "Bàn làm việc": "Desks",
  "Ghế làm việc": "Office chairs",
  "Bàn họp": "Meeting tables",
  "Ghế phòng họp": "Meeting chairs",
  "Số phòng, mỗi phòng 10 chỗ": "Rooms · 10 seats each",
  "Bàn đào tạo": "Training tables",
  "Ghế đào tạo": "Training chairs",
  "Số bàn, mỗi bàn 2 chỗ": "Tables · 2 seats each",
  "Kiểu chỗ ngồi": "Focus seating",
  "Số lượng": "Quantity",
  "Mẫu buồng gọi": "Phone booths",
  "Mẫu booth": "Meeting booths",
  "Bàn pantry": "Pantry tables",
  "Ghế pantry": "Pantry chairs",
  "Số bàn, mỗi bàn 4 chỗ": "Tables · 4 seats each",
  "Kết thúc": "End tour",
  "Phóng to sơ đồ": "Zoom in",
  "Thu nhỏ": "Zoom out",
  "Tiếp tục": "Resume",
  "Tạm dừng": "Pause",
  ". Số lượng sửa tay": ". Custom quantity",
  " · Số lượng sửa tay": " · Custom quantity",
  "Chưa chọn sản phẩm nào. Bấm các ô dấu cộng để chọn.": "Select + to add products.",
  "Chưa chọn: ": "Still to choose: ",
  "Dùng bộ gợi ý của thefirstworkshop": "Use thefirstworkshop’s suggestions",
  "Điền phần còn lại theo gợi ý": "Fill remaining zones with suggestions",
  "Chưa chọn sản phẩm": "No products selected",
  "Liên hệ báo giá": "Request a quote",
  "Giá sẽ được xác nhận theo lựa chọn.": "Prices depend on your selection.",
  "Đã gồm 10% VAT, chưa gồm vận chuyển": "Includes 10% VAT. Excludes delivery",
  "bàn làm việc": "desks",
  "ghế làm việc": "office chairs",
  "bàn họp": "meeting tables",
  "ghế phòng họp": "meeting chairs",
  "bàn training": "training tables",
  "ghế training": "training chairs",
  "chỗ tập trung": "focus seating",
  "phonebooth": "phone booths",
  "booth trao đổi": "meeting booths",
  "bàn pantry": "pantry tables",
  "ghế pantry": "pantry chairs",
  "Không có sản phẩm này trong danh mục.": "No matching product found.",
  "Khách hàng: ": "Customer: ",
  "Liên hệ: ": "Contact: ",
  "Người tư vấn: ": "Consultant: ",
  "liên hệ": "on request",
  " người · ": " people · ",
  "Sản phẩm đã chọn (": "Selected products (",
  "Đã chép nội dung. Dán vào khung chat Zalo của thefirstworkshop để gửi.": "Estimate copied. Paste it into your Zalo chat with thefirstworkshop.",
  "Trình duyệt không cho chép tự động. Hãy bấm Sao chép rồi dán vào Zalo.": "Select Copy, then paste the estimate into Zalo.",
  "Đã sao chép": "Copied",
  "Chưa sao chép được": "Could not copy",
  " · Chọn bộ sưu tập": " · Choose a collection"
};
let en=false;
try { en=localStorage.getItem('tfw-language')==='en'; } catch {}
const tr = vi => en ? dictionary[vi] ?? vi : vi;
const locale = () => en ? 'en-GB' : 'vi-VN';
// Remember original static labels only. Never translate user input or product codes.
const bindings=[];
function bindText(obj,key) {
  const vi=obj[key];
  if (typeof vi!=='string') return;
  const label=vi.trim().replace(/\s+/g,' ');
  if (!Object.hasOwn(dictionary,label)) return;
  bindings.push(()=>{obj[key]=en ? vi.replace(vi.trim(),dictionary[label]) : vi;});
}
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while (walker.nextNode()) bindText(walker.currentNode,'nodeValue');
bindText(document,'title');
bindText(document.querySelector('meta[name="description"]'),'content');
document.querySelectorAll('[aria-label],[placeholder]').forEach(el=>{
  for (const attr of el.attributes) if(['aria-label','placeholder'].includes(attr.name)) bindText(attr,'value');
});

const P = window.tfwPlannerPrices || {}, NAMES = window.tfwPlannerNames || {};
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const title = id => {
  const name = PROD[id] ? PROD[id].n : NAMES[id] || id;
  return en ? name : name.replace(/ — With headrest$/, ' · Có tựa đầu');
};
const A = 'assets/layout/';
// id: mã sản phẩm trên tfw.space. Không có giá trong catalog = liên hệ báo giá.
const PROD = {
  sls470bench: {n: 'SLS 670 BENCH PRO', d: 'Bàn đôi nâng hạ, 2 mặt 1400 × 700 mm', t: 't-sls-670-bench-cutout'},
  sls470: {n: 'SLS 670 PRO', d: 'Bàn nâng hạ, mặt 1400 × 700 mm', t: 't-sls-670-desk-actiforce'},
  'sls-470-pro': {n: 'SLS 470 PRO', d: 'Bàn nâng hạ, mặt 1400 × 700 mm', t: 't-sls-470-pro-cutout'},
  'fa5c-d-rectangle': {n: 'FA5C-D Rectangle', d: 'thefirstworkshop'},
  anchor: {n: 'Anchor', d: 'thefirstworkshop', art: {s:'#494d50', b:'#25292b'}},
  'hag-capisco-puls': {n: 'HÅG Capisco Puls 8020', d: 'Flokk', art: {s:'#353538', b:'#171719'}},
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
  'graph-chair': {n: 'Graph Chair', d: 'Wilkhahn'},
  'graph-table': {n: 'Graph Table', d: 'Wilkhahn, kích thước theo cấu hình', t: 't-graph-table', w: 3200, rx: 560, f: '#c99a6b'},
  shirly: {n: 'Shirly', d: 'Bàn gập có bánh xe, 1200 × 600 mm', t: 't-shirly', f: '#ffffff'},
  'kissen-folding': {n: 'Kissen Folding Table', d: 'Zenith, bàn gập có bánh xe', t: 't-kissen-folding', f: '#dcb88a'},
  'teddy-tables': {n: 'Teddy Tables', d: 'Zenith, kích thước theo cấu hình', t: 't-teddy', w: 1600, h: 900, rx: 30, f: '#d3a874'},
  kissen: {n: 'Kissen Tables', d: 'Zenith, kích thước theo cấu hình', t: 't-kissen', w: 1600, h: 900, rx: 200, f: '#ecdcc0'},
  noah800: {n: 'Noah 800', d: 'Bàn tròn thấp, Ø800 mm, cao 350 mm', t: 't-noah', w: 800, h: 800, rx: 400, f: '#3a3e40'},
  'precinct-focus-workpod': {n: 'PRECINCT FOCUS Workpod', d: 'Ghế có vách và bàn, 920 × 840 mm', t: 't-precinct-focus-high-cutout'},
  'precinct-focus-lounge': {n: 'PRECINCT FOCUS Lounge', d: 'Bản Solo, 820 × 685 mm', t: 't-precinct-focus-lounge-main'},
  spod3: {n: 'S POD 3.0 PLUS', d: '1 người, 1000 × 1000 mm', t: 't-spod3', w: 1000},
  'framery-one-compact': {n: 'FRAMERY ONE COMPACT', d: '1 người, 1030 × 1000 mm', t: 't-framery-one-compact', w: 1030},
  'framery-one-premium': {n: 'FRAMERY ONE', d: '1 người, 1220 × 1000 mm', t: 't-framery-one', w: 1220},
  'precinct-meet-booth': {n: 'PRECINCT MEET Booth', d: 'Bản Medium, 2170 × 1435 mm', t: 't-precinct-meet-booth-main'}
};
// Illustration only. A product selection never specifies a finish.
const chairArt = {
  'niro': {s: '#687844', b: '#454b38', t: 'niro-d34'},
  'worldone': {s: '#b3aea9', b: '#2b2d2d', t: 't-worldone-grey-seat'},
  'vox': {s: '#3d4246', b: '#7b8083', t: 't-vox'},
  'khyn': {s: '#c3c6c4', b: '#4b5053', t: 't-khyn'},
  'daeha-dm3-500': {s: '#a9a6ab', b: '#d5d5d6', t: 't-dm3'},
  'dress01': {s: '#6f8a72', b: '#4d6650', t: 't-dress01'},
  'luno': {s: '#b9a48c', b: '#8c7760', t: 't-luno'},
  'jac': {s: '#a9b3ab', b: '#808b83', t: 't-jac'},
  'graph-chair': {s: '#78625b', b: '#4e3d37', t: 't-graph-chair'},
  'wichair': {s: '#dcb994', b: '#8fa886', t: 't-wilkhahn-wichair-oak-cutout'}
};
const Z = {work: 'Khu làm việc', meet: 'Phòng họp', train: 'Đào tạo', focus: 'Góc tập trung', phone: 'Buồng gọi', lounge: 'Góc trao đổi', pantry: 'Pantry'};
// Gợi ý cho từng quy mô: rooms = phòng họp 10 chỗ, focus = chỗ tập trung, phone = phonebooth, lounge = booth trao đổi, train = bàn training 2 chỗ, pantry = bàn 4 chỗ
const SIZES = {
  1: {meet: 0, train: 0, focus: 0, phone: 0, lounge: 0, pantry: 0},
  30: {meet: 1, train: 4, focus: 4, phone: 2, lounge: 1, pantry: 2},
  50: {meet: 2, train: 6, focus: 6, phone: 3, lounge: 2, pantry: 2},
  100: {meet: 3, train: 10, focus: 8, phone: 6, lounge: 3, pantry: 4},
  200: {meet: 5, train: 14, focus: 14, phone: 10, lounge: 5, pantry: 5},
  300: {meet: 6, train: 16, focus: 20, phone: 14, lounge: 6, pantry: 6}
};
const MAX = {meet: 8, train: 24, focus: 24, phone: 20, lounge: 8, pantry: 10};
const S = {variant:0,clustered:true,leftSide:null, shift:100, n: 30, deskFinish:'oak', pick: Object.fromEntries(['desk', 'chair', 'mtab', 'mchair', 'ttab', 'tchair', 'pod', 'phone', 'booth', 'ptab', 'pchair'].map(k => [k, []])), show: {}, split: {}, on: {}, q: {}, own: {}, extra: {}, sel: 'work'};
// Bộ sản phẩm dùng cho dự toán mẫu và gợi ý.
const SUGGEST = {desk: ['sls470bench'], chair: ['niro'], pod: ['precinct-focus-workpod'], phone: ['spod3'], booth: ['precinct-meet-booth'], mtab: ['kissen'], mchair: ['niro'], ttab: ['shirly'], tchair: ['daeha-dm3-500'], ptab: ['teddy-tables'], pchair: ['dress01']};
const HOME_SUGGEST = {desk:['sls470'],chair:['niro']};
const PICKS = 3; // số mẫu tối đa được phối trong một nhóm
const KEY = {meet: 'mtab', train: 'ttab', focus: 'pod', phone: 'phone', lounge: 'booth', pantry: 'ptab'};
// Chia n vị trí cho các mẫu đã chọn, mỗi mẫu một cụm liền nhau. split = số lượng từng mẫu do người dùng tự sửa
function deal(key, n) {
  const ids = S.pick[key], cut = S.split[key]; if (!ids.length) return Array(n).fill('');
  const ok = cut && ids.reduce((a, id) => a + (cut[id] || 0), 0) === n;
  return ids.flatMap((id, i) => Array(ok ? cut[id] || 0 : Math.floor(n / ids.length) + (i < n % ids.length ? 1 : 0)).fill(id));
}
const colour = id => chairArt[id] || PROD[id]?.art || {s:'#939da3', b:'#455157'};
const price = id => P[id] > 0 ? P[id] : null;
const vnd = v => v.toLocaleString(locale()) + ' ₫';
const reduceMotion = () => document.documentElement.dataset.motion !== 'on';
let calm = reduceMotion();
window.addEventListener('motionchange', () => {
  calm = reduceMotion();
  if (calm) stopTour();
});
const each = (q, f) => document.querySelectorAll(q).forEach(f);
const m1 = mm => (mm / 1000).toLocaleString(locale(),{maximumFractionDigits:3});

/* ---- Bố trí, đơn vị mm ---- */
const DW = 1400, DD = 700, GAP = 25, SIDE = 700, AISLE = 1100, EDGE = 1200, MAIN = 1500, BAND = 4800;
const PITCH_DESK=2*DD+GAP+2*SIDE+AISLE;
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
    const stagger=side===null && !l.lower && l.phones>1 ? (j?-.28:.28) : 0;
    const start=l.top+(free-spacing*(groups-1))*Math.max(0,Math.min(1,shift/100+stagger));
    for(let i=0;i<n;i++) pts.push({x:j?l.W-750:750,y:start+(i+.5)*PITCH+Math.floor(i/capacity)*(AISLE+spacing),rot:j?90:-90});
  });
  return pts;
}
// Only the board's own controls participate in undo. Keep unrelated product edits.
const previousLayouts = [];
let boothDragStart = null;
function layoutSettings() {
  const {variant,clustered,leftSide,shift}=S;
  return {variant,clustered,leftSide,shift};
}
function rememberLayout(before=layoutSettings()) {
  previousLayouts.push(before);
  if(previousLayouts.length>30)previousLayouts.shift();
}
function forgetZoneCounts(zone) {
  // An explicit selection or item count supersedes older splits in that zone.
  for(let i=previousLayouts.length-1;i>=0;i--) {
    if(previousLayouts[i].quantity?.zone===zone) previousLayouts.splice(i,1);
  }
}
function clearLayoutHistory() {
  boothDragStart=null;
  previousLayouts.length=0;
}
// Select a different zoning strategy, then vary orientation and bench distribution.
function variantMask(l) {
  if(l.home) return 1;
  return (l.q.meet && l.q.train ? 1 : 0) |
    ([l.q.focus,l.q.pantry,l.q.lounge].filter(Boolean).length>1 ? 2 : 0) |
    (l.core%l.r && l.r>1 ? 4 : 0) |
    (l.bays.some(b=>!b.y) || l.spine ? 24 : 0);
}
function shuffleVariant(l,current) {
  const mask=variantMask(l);
  const options=Array.from({length:24},(_,i)=>i).filter(i=>(i&mask)===i && i!==(current&mask));
  const change=options.filter(i=>(i>>3)!==((current&mask)>>3));
  const pool=change.length?change:options;
  const recent=previousLayouts.filter(({variant},i)=>variant!==(previousLayouts[i+1]?.variant??current)).slice(-5);
  const fresh=pool.filter(i=>!recent.some(v=>(v.variant&mask)===i));
  const choices=fresh.length?fresh:pool;
  return choices.length?choices[Math.floor(Math.random()*choices.length)]:current;
}
// All plan dimensions are in mm. For configurable ranges use a planning
// envelope, not the height of the seat or a catalogue photograph's aspect ratio.
const chairSize = id => ({
  worldone:[654,635], vox:[720,630], khyn:[730,700],
  'daeha-dm3-500':[500,580], dress01:[465,545], luno:[640,520],
  jac:[500,500],
  // Wilkhahn Graph 302/7, 30 range product information p. 12.
  'graph-chair':[620,640]
})[id] || [700,700];
const meetingWidth = id => id==='meeting' ? 2960 : 3200;
const TRAIN_PITCH = 1500;
function trainingPlan(n) {
  const cols = Math.ceil(n/2), split = cols>=3 ? 900 : 0;
  return {cols, width:cols*TRAIN_PITCH+2200+split,
    center(i) {
      const col=i%cols;
      return 1100+(col+.5)*TRAIN_PITCH+(col>=Math.ceil(cols/2)?split:0);
    }};
}
function bankWidth(n,block,cross) {
  return n>0 ? n*(DW+GAP)-GAP+(Math.ceil(n/block)-1)*cross : 0;
}
function stations(l) {
  const result=[];
  const place=(n,mid,y)=>{
    const blocks=Math.ceil(n/l.block), x0=mid-bankWidth(n,l.block,l.cross)/2+DW/2;
    for(let i=0;i<n;i++){
      const group=Math.floor(i*blocks/n);
      const planter=l.block===3 && i>0 && group!==Math.floor((i-1)*blocks/n);
      result.push({x:x0+i*(DW+GAP)+group*l.cross,y,planter});
    }
  };
  // Balance a partial row across the two banks instead of stranding the last desks.
  for(let row=0;row<l.r;row++){
    const order=l.variant&4 ? l.r-1-row : row;
    const n=Math.floor(l.core/l.r)+Number(order<l.core%l.r);
    const y=l.top+l.offsetY+SIDE+DD+row*PITCH_DESK;
    if(!l.spine) place(n,l.axis,y);
    else {
      const left=Math.floor(n*l.leftCols/l.c+(row%2 ? .49 : .5));
      place(left,l.axis-l.workW/2+l.leftWidth/2,y);
      place(n-left,l.axis+l.workW/2-l.rightWidth/2,y);
    }
  }
  for(const bay of l.bays) place(bay.n,bay.x+bay.w/2,bay.y+BAND/2);
  return result;
}
// A 3.2 × 2.5 m example room with an 850 mm door and one 1.4 × 0.7 m desk.
// The two positions leave at least 1 m behind the chair for the approach.
function homeLayout() {
  const q={...SIZES[1]};
  S.on=Object.fromEntries(Object.keys(q).map(k=>[k,false]));
  const table=S.pick.desk[0], seat=S.pick.chair[0];
  const side=S.variant===1, offset=DD/2+chairSize(seat)[1]/2;
  const accessories={};
  if(S.extra['us-pd']) accessories['us-pd']=side?[2750,270,90]:[2730,475,0];
  if(table && S.extra.m2pro) accessories.m2pro=side?[2998,1250,90]:[1750,202,0];
  if(table && S.extra['screen-fabric-1400']) accessories['screen-fabric-1400']=side?[3116,1250,90]:[1750,84,0];
  return {home:true,W:3200,H:2500,zones:[],q,phones:0,top:0,boothDepth:0,accessories,
    desk:side?[2750,1250,90]:[1750,450,0],
    chair:side?[2750-offset,1250,90]:[1750,450+offset,0],
    seq:{desk:table?[table]:[],chair:seat?[seat]:[]}};
}
function layout() {
  if(S.n===1) return homeLayout();
  const standard = S.n / 2, extraDesks=[], extraChairs=[];
  for (const [id,delta] of Object.entries(S.own)) {
    if(delta<=0) continue;
    if(S.pick.desk.includes(id)) extraDesks.push(...Array(delta*(id==='sls470bench'?2:1)).fill(id));
    else if(['chair','mchair','tchair','pchair'].some(k=>S.pick[k].includes(id))) extraChairs.push(...Array(delta).fill(id));
  }
  const pairs=standard+Math.ceil(Math.max(extraDesks.length,extraChairs.length)/2);
  const seats=10, q={};
  for (const k of Object.keys(MAX)) {
    q[k]=S.q[k] ?? SIZES[S.n][k];
    S.on[k]=q[k]>0;
  }
  const sides=boothSides(q.phone,S.leftSide), strip=sides.filter(Boolean).length*BOOTH_STRIP;
  const boothDepth=Math.max(...sides.map(boothSpan));
  const pc=Math.ceil(q.focus/2), training=trainingPlan(q.train);
  const middle=Math.floor(q.meet/2), perimeter=q.meet-middle;
  const mtab=deal('mtab',q.meet), tbl=Math.max(0,...mtab.map(meetingWidth));
  // Four seats along each side and a chair at either end. Leave 1.1 m
  // beyond a 700 mm deep chair. Both perimeter and interior rooms use this module.
  const roomWidth=tbl+2*(700+AISLE), spine=middle?roomWidth+2*MAIN:0;
  const w={
    meet:perimeter*roomWidth,train:training.width,
    focus:pc*1250+2*AISLE,pantry:q.pantry*2450+2400,
    lounge:q.lounge*2170+(q.lounge-1)*AISLE+2*AISLE
  };
  const has=keys=>keys.filter(k=>S.on[k]), sum=keys=>keys.reduce((n,k)=>n+w[k],0);
  const a=has(['meet','train']), b=has(['focus','pantry','lounge']);
  if(S.variant&1) a.reverse();
  if(S.variant&2) b.reverse();
  const top=a.length?BAND+MAIN:EDGE, bot=b.length?BAND+MAIN:EDGE;
  const middleDepth=middle?middle*BAND+(middle-1)*MAIN:0;
  const block=S.clustered?3:BLOCK, cross=S.clustered?1950:CROSS;
  const bank=n=>bankWidth(n,block,cross);
  const work=c=>middle?2*bank(c/2)+spine:bank(c);
  // Fill useful frontage with workstations rather than stretching enclosed rooms.
  function capacity(space) {
    let n=0;
    while(n<pairs && bank(n+1)+2*EDGE<=space) n++;
    return n>=2?n:0;
  }
  let best=null;
  for(let c=middle?2:1;c<=Math.min(pairs+1,36);c+=middle?2:1){
    const W=Math.max(sum(a),sum(b),work(c)+2*EDGE+strip);
    const upperPairs=a.length?Math.min(capacity(W-sum(a)),Math.floor(pairs/3)):0;
    const lowerPairs=b.length?Math.min(capacity(W-sum(b)),Math.floor(pairs/4)):0;
    const core=pairs-upperPairs-lowerPairs, r=Math.ceil(core/c);
    const H=top+Math.max(boothDepth,middleDepth,r*PITCH_DESK-AISLE)+bot;
    const score=Math.abs(Math.log(W/H/1.36))*.55+(r*c-core)/pairs*.65+W*H/(S.n*6e6);
    if(!best||score<best.score)best={score,c,r,W,H,core,upperPairs,lowerPairs};
  }
  const {c,r,W,H,core,upperPairs,lowerPairs}=best,zones=[],bays=[];
  const style=S.variant>>3;
  function edge(keys,y,n) {
    if(!keys.length)return;
    const free=W-sum(keys);
    // Keep the two classroom walls fixed. The quiet and social zones are open.
    const gap=y && !n?0:free;
    // Separate room clusters, group them by the entrance, or free the entrance side.
    const between=y ? (style===1 && keys.length===3 ? 2 : 1)
                    : (style===1 ? keys.length : style===2 ? 0 : 1);
    let x=0;
    for(let i=0;i<=keys.length;i++){
      if(i===between && gap){
        bays.push({x,y,n,w:gap});
        x+=gap;
      }
      if(i===keys.length)break;
      const k=keys[i],width=w[k]+(free-gap)/keys.length;
      zones.push({k,x,y,w:width,h:BAND});
      x+=width;
    }
  }
  edge(a,0,upperPairs);edge(b,H-BAND,lowerPairs);
  if(perimeter)Object.assign(zones.find(z=>z.k==='meet'),{first:0,count:perimeter});
  const axis=(W+(sides[0]?BOOTH_STRIP:0)-(sides[1]?BOOTH_STRIP:0))/2;
  // Only shift the spine when both desk banks can keep their full aisles.
  let leftCols=c/2;
  if(style && middle){
    for(let d=1;d<=Math.floor(c/4);d++){
      const small=c/2-d,big=c/2+d;
      if(bank(small)+bank(big)<=work(c)-spine){
        leftCols=style===1?small:big;
        break;
      }
    }
  }
  const leftWidth=middle?bank(leftCols):0,rightWidth=middle?bank(c-leftCols):0;
  const centerX=axis+(leftWidth-rightWidth)/2;
  const slack=H-top-bot-middleDepth;
  const centerY=top+slack*[.5,.15,.85][style];
  for(let i=0;i<middle;i++){
    zones.push({k:'meet',first:perimeter+i,count:1,island:true,w:roomWidth,h:BAND,
      x:centerX-roomWidth/2,y:centerY+i*(BAND+MAIN)});
  }
  return {W,H,c,r,standard,extraDesks,extraChairs,block,cross,spine,zones,top,bot,core,bays,axis,training,style,leftCols,leftWidth,rightWidth,variant:S.variant,
    upper:!!a.length,lower:!!b.length,pairs,seats,tbl,q,pc,strip,boothDepth,side:S.leftSide,shift:S.shift,
    offsetY:(H-top-bot-r*PITCH_DESK+AISLE)/2,
    pods:q.focus,phones:q.phone,booths:q.lounge,workW:work(c),
    seq:{desk:deal('desk',standard),chair:deal('chair',standard),mtab,
      ttab:deal('ttab',q.train),tchair:deal('tchair',q.train),ptab:deal('ptab',q.pantry),pchair:deal('pchair',q.pantry),
      room:deal('mchair',q.meet),pod:deal('pod',q.focus),phone:deal('phone',q.phone),booth:deal('booth',q.lounge)}};
}

const doorX=(x,w)=>x+w-900;
// Clockwise walking loop. A stop connects to a real aisle or doorway via a short spur.
function circulation(l) {
  const sides=boothSides(l.phones,l.side);
  const left=EDGE/2+(sides[0]?BOOTH_STRIP:0),right=l.W-EDGE/2-(sides[1]?BOOTH_STRIP:0);
  const north=l.top-(l.upper?MAIN:EDGE)/2, south=l.H-l.bot+(l.lower?MAIN:EDGE)/2;
  const width=right-left,height=south-north, length=2*(width+height);
  const stops=[], corners=[[left,north],[right,north],[right,south],[left,south]];
  const offsets=[0,width,width+height,2*width+height];
  function land(key,x,atTop,y) {
    const door=atTop?north:south;
    const lane=Math.max(left,Math.min(right,x));
    const d=atTop?lane-left:width+height+right-lane;
    const spur=[[lane,door]];
    if(x!==lane)spur.push([x,door]);
    if(y!==door)spur.push([x,y]);
    stops.push({key,d,spur});
  }
  const firstBay=l.bays.find(b=>!b.y && b.n);
  if(firstBay)land('work',firstBay.x+firstBay.w/2,true,BAND-510);
  else stops.push({key:'work',d:width+height*.28,spur:[[right,north+height*.28]]});
  for(const z of l.zones) {
    if(z.island)continue;
    const end=z.x+z.w;
    if(!z.y)land(z.k,doorX(z.x,z.w/(z.count||1)),true,BAND-590);
    else if(z.k==='pantry')land(z.k,end-1200,false,z.y+BAND/2);
    else if(z.k==='focus')land(z.k,z.x+540,false,z.y+BAND/2);
    else if(z.k==='lounge')land(z.k,z.x+z.w/2+(l.booths-1)*(2170+AISLE)/2,false,z.y+1060);
  }
  const booths=boothPoints(l,l.side,l.shift);
  if(booths.length){
    const p=booths[booths.length-1], west=p.x<l.W/2;
    stops.push({key:'phone',d:west?length-(p.y-north):width+p.y-north,spur:[[west?left:right,p.y]]});
  }
  stops.sort((a,b)=>a.d-b.d);
  const entrance={d:0,spur:[[left,north],[0,north]]};
  function route(from,to) {
    const a=from||entrance, points=a.spur.slice().reverse();
    // Reverse the same route when the user steps back.
    const forward=!from || to.d>=a.d;
    const order=forward?[0,1,2,3]:[3,2,1,0];
    for(const i of order)if(offsets[i]>Math.min(a.d,to.d) && offsets[i]<Math.max(a.d,to.d))points.push(corners[i]);
    points.push(...to.spur);
    return points.filter(([x,y],i)=>!i || x!==points[i-1][0] || y!==points[i-1][1]);
  }
  return {stops,route,north,south,left,right};
}

// Divide the actual circulation loop into separate walks. Prefer a doorway or
// a workstation at either end, leaving a gap between neighbouring walkers.
function peopleRoutes(l,count) {
  const {left,right,north,south,route,stops}=circulation(l);
  const width=right-left,height=south-north,perimeter=2*(width+height);
  const step=perimeter/count;
  function aisle(d) {
    const p=d<width ? [left+d,north] :
      d<width+height ? [right,north+d-width] :
      d<2*width+height ? [right-(d-width-height),south] : [left,north+perimeter-d];
    return {d,spur:[p]};
  }
  const paths=Array.from({length:count},(_,i)=>{
    const start=i*step+900, end=(i+1)*step-900;
    const nearby=stops.filter(s=>s.d>=start && s.d<=end);
    const from=nearby.find(s=>s.d<start+step*.26) || aisle(start);
    const to=nearby.find(s=>s.d>end-step*.26) || aisle(end);
    return {points:route(from,to)};
  });
  // Keep internal walks between the perimeter lanes. A single bank with
  // only one row has no lengthwise aisles, but may have gaps between clusters.
  const extra=Math.min(4,count-2), bottom=l.H-l.bot;
  const across=x=>paths.push({points:[[x,l.top],[x,bottom]]});
  if(l.r===1 && !l.spine){
    const row=stations(l).slice(0,l.core), gaps=[];
    for(let i=1;i<row.length;i++){
      const a=row[i-1].x+DW/2, b=row[i].x-DW/2-(row[i].planter?530:0);
      if(b-a>=AISLE) gaps.push((a+b)/2);
    }
    const n=Math.min(extra,gaps.length);
    for(let i=0;i<n;i++) across(gaps[Math.floor((i+.5)*gaps.length/n)]);
    return paths;
  }
  // Walk down the centre of selected row gaps. Turn along the outside
  // of the meeting rooms, in opposite directions on the two banks.
  const west=l.axis-l.workW/2, east=west+l.workW;
  const banks=l.spine?[[west,west+l.leftWidth],[east,east-l.rightWidth]]:[[west,east]];
  banks.forEach(([outer,inner],side)=>{
    const dir=side?-1:1;
    const start=outer+dir*450, end=inner+dir*(l.spine?MAIN/2:-450);
    const n=Math.min(l.r-1,Math.ceil((extra-side)/banks.length));
    if(!n || Math.abs(start-end)<2500){
      if(l.spine && side<extra) across(end);
      return;
    }
    for(let i=0;i<n;i++){
      const row=1+Math.floor((i+.5)*(l.r-1)/n);
      const y=l.top+l.offsetY+row*PITCH_DESK-AISLE/2;
      const points=[[start,y],[end,y]];
      if(l.spine && i===(side?n-1:0)) points.push([end,side?bottom:l.top]);
      paths.push({points});
    }
  });
  return paths;
}

/* ---- Ký hiệu mặt bằng ---- */
const L = '#26463e', OAK = '#ecdcc0', OAK2 = '#d9c39d';
const g = (x, y, rot, body, id) => `<g class="item" data-p="${id || ''}" transform="translate(${x} ${y}) rotate(${rot})"><g class="model">${body}</g></g>`;
const BLANK = '#f0f2ee', EDGEC = '#b4bbb5'; // nét trống khi chưa chọn mẫu
const drawChair = (x,y,rot,id) => {
  const c = id ? colour(id) : {s: BLANK, b: EDGEC};
  const [w,d] = chairSize(id);
  return g(x,y,rot,`<g transform="scale(${w/600} ${d/600})"><rect x="-248" y="-300" width="496" height="518" rx="125" fill="${c.s}"/><path d="M-270 -90V130Q-270 270 0 270T270 130V-90" stroke="${c.b}" stroke-width="60" fill="none" stroke-linecap="round"/></g>`,id);
};
// This finish only affects the plan illustration. It does not add a sales option.
const deskFinishes = {
  oak:   {name:'Sồi', fill:OAK, edge:'#8d7a58'},
  white: {name:'Trắng', fill:'#ffffff', edge:'#909fa4'},
  grey:  {name:'Xám nhạt', fill:'#cbd0d2', edge:'#748187'}
};
function deskTone(id) {
  const key = id==='fa5c-d-rectangle' && S.deskFinish==='grey' ? 'oak' : S.deskFinish;
  return deskFinishes[key] || deskFinishes.oak;
}
const drawDesk = (x, y, rot, id) => {
  const tone = deskTone(id);
  const grain = S.n===1 && id ? `<path class="deskGrain" fill="none" stroke="#bc9357" stroke-width="5" opacity="${tone===deskFinishes.oak ? .28 : 0}" d="M-681 -296 Q-350 -312 -110 -302 T681 -296 M-681 -184 Q-510 -204 -401 -180 T-52 -177 T681 -189 M-680 -80 Q-379 -107 -172 -85 T255 -89 T680 -80 M-680 22 Q-416 2 -169 23 T222 20 T680 25 M-680 157 Q-405 133 -184 153 T260 153 T680 164 M-680 283 Q-350 295 -100 276 T680 273"/>` : '';
  return g(x, y, rot, `<rect ${id?'class="deskSurface" ':''}x="-700" y="-350" width="1400" height="700" rx="22" fill="${id ? tone.fill : BLANK}" stroke="${id ? tone.edge : EDGEC}" stroke-width="12"/>${grain}<rect x="-280" y="-270" width="560" height="44" rx="12" fill="${id ? '#23302a' : EDGEC}" opacity=".55"/>`, id);
};
const table = (x, y, id, h, blank, footprint) => { const p = PROD[id] || {...blank, f: BLANK}, w = footprint?.w || p.w || 1200; h = footprint?.h || p.h || h; return g(x, y, 0, `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${p.rx || 20}" fill="${p.f}" stroke="${id ? L : EDGEC}" stroke-width="14"/>`, id); };
const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#7d9a76" stroke="#466343" stroke-width="12">${[0, 51, 103, 154, 206, 257, 309].map(a => `<path transform="rotate(${a})" d="M0 0C-120 -120 -90 -300 0 -370C90 -300 120 -120 0 0Z"/>`).join('')}<circle r="55" fill="#466343"/></g>`;
const ghost = (x, y, rot, w, h, rx) => g(x, y, rot, `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${rx}" fill="${BLANK}" stroke="${EDGEC}" stroke-width="16"/>`, '');
const pod = (x, y, rot, id) => !id ? ghost(x, y, rot, 900, 840, 90) : id === 'precinct-focus-workpod'
  ? g(x, y, rot, `<path d="M-460 420V-360Q-460 -420 -400 -420H400Q460 -420 460 -360V420H380V-340H-380V420Z" fill="#6b2f35"/><rect x="-350" y="-310" width="700" height="690" rx="130" fill="#a98370"/><rect x="60" y="-20" width="380" height="330" rx="120" fill="${OAK}" stroke="${L}" stroke-width="12"/>`, id)
  : g(x, y, rot, `<path d="M-410 342V-290Q-410 -342 -360 -342H360Q410 -342 410 -290V342H335V-265H-335V342Z" fill="#c08a90"/><rect x="-310" y="-240" width="620" height="560" rx="110" fill="#93323d"/>`, id);
// Phonebooth nhìn từ trên: vỏ, sàn, bàn nhỏ, ghế, cửa kính phía trước
const phone = (x, y, rot, id) => { if (!id) return ghost(x, y, rot, 1000, 1000, 60); const w = PROD[id].w, h = w / 2, white = id !== 'spod3'; return g(x, y, rot, `<rect x="${-h}" y="-500" width="${w}" height="1000" rx="${white ? 170 : 40}" fill="${white ? '#ffffff' : '#30353a'}" stroke="${L}" stroke-width="18"/><rect x="${-h + 85}" y="-415" width="${w - 170}" height="850" rx="${white ? 110 : 16}" fill="${white ? '#d9b48f' : '#a9b0b2'}"/><rect x="${h - 400}" y="-330" width="300" height="560" rx="50" fill="${OAK}" stroke="${L}" stroke-width="10"/><circle cx="${-h + 300}" cy="-40" r="150" fill="#4a5054"/><path d="M${-h + 120} 470H${h - 120}" stroke="#9cc4cf" stroke-width="50" stroke-linecap="round"/>`, id); };
const booth = (x, y, id) => !id ? ghost(x, y, 180, 2170, 1435, 110) : g(x, y, 180, `<path d="M-1085 717V-640Q-1085 -717 -1010 -717H1010Q1085 -717 1085 -640V717H1005V-637H-1005V717Z" fill="#b98a3e"/><rect x="-985" y="-610" width="560" height="1290" rx="120" fill="#a9612c"/><rect x="425" y="-610" width="560" height="1290" rx="120" fill="#a9612c"/><rect x="-400" y="-560" width="800" height="1200" rx="90" fill="${OAK}" stroke="${L}" stroke-width="16"/>`, 'precinct-meet-booth');

const carpets = window.carpetColours;
const finishes = {};
function areas(l) {
  return [{k:'work',x:0,y:0,w:l.W,h:l.H}, ...l.zones];
}
// Count the open office and shared aisles once, including work bays at the perimeter.
function floorAreas(l) {
  const totals = new Map();
  for (const z of areas(l)) {
    const size = z.w*z.h;
    totals.set(z.k,(totals.get(z.k)||0)+size);
    if (z.k!=='work') totals.set('work',totals.get('work')-size);
  }
  return totals;
}
const sqm = q => q.toLocaleString(locale(),{maximumFractionDigits:2}) + ' m²';
const amount = r => r.floor ? sqm(r.q) : r.q;
function carpetFinish(id,designIndex=0,colourIndex=0) {
  const pattern=carpets[id]?.[designIndex];
  const swatch=pattern?.colors?.[colourIndex];
  if(!swatch?.image) return null;
  return {id,designIndex,colourIndex,design:pattern.design.split(' - ').at(-1),name:swatch.name,image:swatch.image};
}
function floorRows(l) {
  const groups = new Map();
  for (const [k,size] of floorAreas(l)) {
    const f = finishes[k];
    if (!f) continue;
    // One line per finish. Some swatches in the same collection share a product code.
    if (!groups.has(f.image)) groups.set(f.image,{id:f.id, floor:f.image, q:0, places:[]});
    const row = groups.get(f.image), m = size/1e6;
    row.q += m;
    row.places.push(Z[k] + ' ' + sqm(m));
    row.note = [f.design,f.name,row.places.join(', ')].join(' · ');
  }
  return [...groups.values()];
}
function floorLayer(l) {
  return areas(l).map((z,index) => {
    const f = finishes[z.k];
    const base = z.k!=='work' ? '<rect x="'+z.x+'" y="'+z.y+'" width="'+z.w+'" height="'+z.h+'" fill="white"/>' : '';
    if (!f) return z.k!=='work' && finishes.work
      ? base+'<rect class="zoneTint" data-zone="'+z.k+'" x="'+z.x+'" y="'+z.y+'" width="'+z.w+'" height="'+z.h+'"/>' : '';
    const pattern = z.k+'-'+index;
    return base+'<defs><pattern id="rug-'+pattern+'" patternUnits="userSpaceOnUse" width="1800" height="1800"><image width="1800" height="1800" href="'+esc(f.image)+'" preserveAspectRatio="xMidYMid slice"/></pattern></defs><rect x="'+z.x+'" y="'+z.y+'" width="'+z.w+'" height="'+z.h+'" fill="url(#rug-'+pattern+')" opacity=".52" pointer-events="none"/>';
  }).join('');
}
const zoneKey = () => S.sel === 'phone' ? 'work' : S.sel;
const floorPicker=$('floorPicker'), rail=$('floorCollections'), colours=$('floorColours');
const floorSearch=$('floorSearch'), patterns=$('floorPatterns');
const coverPhotos={
  retrofit:'retrofit-catalogue.jpg','building-blocks':'building-blocks-room-5.webp',
  'natural-supply':'natural-supply-brochure-1.jpg',airborn:'airborn-room-0.webp',
  'heavy-meta':'heavy-meta-brochure-1.jpg','living-facades':'living-facades-catalogue.jpg',
  patina:'patina-room-0.webp','moments-in-time':'moments-in-time-catalogue.jpg',
  'pattern-play':'pattern-play-catalogue.jpg',coastline:'coastline-2.jpg',passage:'passage-1.png',
  'topography-2':'topography-2-1.webp','warp-weft':'warp-weft-7.webp',revelation:'revelation-3.webp',
  'salt-lake':'salt-lake-8.webp','divided-glass':'divided-glass-34.webp'
};
const floorIds=[...new Set([...Object.keys(coverPhotos),...Object.keys(carpets)])].filter(id=>carpetFinish(id));
const carpetName=id=>title(id).replace(/ Collection$/i,'');
const splitColour=name=>[name.slice(0,name.indexOf(' ')),name.slice(name.indexOf(' ')+1)];
function applyCarpet(id,designIndex,colourIndex) {
  const finish=carpetFinish(id,designIndex,colourIndex);
  if(!finish) return;
  finishes[zoneKey()]=finish;
  render();
  unfoldFloor();
  $('floorFeedback').textContent=Z[zoneKey()]+' · '+carpetName(id)+' · '+finish.design+' · '+finish.name;
}
function railControls() {
  const expanded=rail.classList.contains('expanded'), canScroll=rail.scrollWidth>rail.clientWidth+2;
  $('floorExpand').textContent=expanded?(en?'Show less':'Thu gọn'):(en?'View all':'Xem tất cả')+' ('+floorIds.length+')';
  $('floorExpand').setAttribute('aria-expanded',expanded);
  $('floorExpand').hidden=!expanded&&!canScroll;
  $('floorPrev').hidden=$('floorNext').hidden=expanded||!canScroll;
  $('floorPrev').disabled=rail.scrollLeft<=2;
  $('floorNext').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
}
function revealCollection() {
  const active=rail.querySelector('[aria-pressed=true]');
  if(active&&!rail.classList.contains('expanded')) {
    const card=active.getBoundingClientRect(), bounds=rail.getBoundingClientRect();
    if(card.left<bounds.left-1 || card.right>bounds.right+1)
      rail.scrollLeft+=card.left-bounds.left-(bounds.width-card.width)/2;
  }
  railControls();
}
function fillCollections() {
  if(rail.childElementCount) return;
  rail.innerHTML=floorIds.map(id=>{
    const image=coverPhotos[id]?'assets/products/milliken-'+coverPhotos[id]:carpetFinish(id).image;
    return `<button type="button" data-collection="${esc(id)}" aria-pressed="false"><img src="${esc(image)}" loading="lazy" alt=""><span>${esc(carpetName(id))}</span></button>`;
  }).join('');
}
// Show whole rows without a second vertical scroll area inside the page.
function limitColours() {
  if(colours.hidden||!colours.clientWidth) return;
  const more=$('floorMore'), count=colours.childElementCount;
  const limit=2*getComputedStyle(colours).gridTemplateColumns.split(' ').length;
  const expanded=more.getAttribute('aria-expanded')==='true';
  for(let i=0;i<count;i++) colours.children[i].hidden=!expanded && i>=limit;
  more.hidden=count<=limit;
  more.textContent=expanded?(en?'Show fewer colours':'Thu gọn bảng màu'):
    (en?'View all '+count+' colours':'Xem tất cả '+count+' màu');
}
$('floorMore').onclick=()=>{
  const more=$('floorMore'), expanding=more.getAttribute('aria-expanded')!=='true';
  const firstHidden=colours.querySelector('[hidden]');
  more.setAttribute('aria-expanded',expanding);
  limitColours();
  if(expanding) firstHidden?.focus({preventScroll:true});
  else if(colours.getBoundingClientRect().top<0) $('floorPalette').scrollIntoView({block:'start'});
};
function renderColours(f) {
  const query=floorSearch.value.toLowerCase().trim();
  const key=[f.id,query?'all':f.designIndex,query].join(':');
  if(colours.dataset.key!==key) {
    const tiles=[];
    carpets[f.id].forEach((group,d)=>{
      if(!query && d!==f.designIndex) return;
      group.colors.forEach((colour,c)=>{
        const swatch=carpetFinish(f.id,d,c);
        if(query && !(swatch.name+' '+swatch.design).toLowerCase().includes(query)) return;
        const [code,name]=splitColour(swatch.name);
        const desc=esc(swatch.design+' · '+swatch.name);
        tiles.push(`<button type="button" data-pattern="${d}" data-colour="${c}" aria-label="${desc}" title="${desc}">
          <img src="${esc(swatch.image)}" loading="lazy" alt=""><span>${esc(name)}</span><small>${esc(code)}</small></button>`);
      });
    });
    colours.innerHTML=tiles.join('');
    colours.dataset.key=key;
    $('floorEmpty').hidden=tiles.length>0;
    colours.hidden=!tiles.length;
    colours.style.setProperty('--matches',tiles.length);
    $('floorMore').setAttribute('aria-expanded',false);
    limitColours();
  }
  for(const tile of colours.children) {
    const chosen=+tile.dataset.pattern===f.designIndex && +tile.dataset.colour===f.colourIndex;
    tile.setAttribute('aria-pressed',chosen);
  }
}
function renderPalette(f) {
  $('floorTexture').src=f.image;
  const [code,name]=splitColour(f.name);
  $('floorColourName').textContent=name;
  $('floorColourCode').textContent=code;
  $('floorName').textContent=carpetName(f.id);
  if(patterns.dataset.collection!==f.id) {
    patterns.innerHTML=carpets[f.id].map((group,i)=>
      `<button type="button" data-pattern="${i}">${esc(group.design.split(' - ').at(-1))}</button>`).join('');
    patterns.dataset.collection=f.id;
  }
  for(const button of patterns.children) button.setAttribute('aria-pressed',+button.dataset.pattern===f.designIndex);
  patterns.hidden=patterns.childElementCount<2;
  renderColours(f);
}
function floorPanel(l) {
  const k=zoneKey(), sizes=floorAreas(l), z=sizes.get(k), f=finishes[k];
  floorPicker.hidden=!z;
  if(!z) return;
  const previews=f?[f]:[carpetFinish('retrofit'),carpetFinish('patina',0,3),carpetFinish('natural-supply',0,2)];
  $('floorLabel').innerHTML='<span class="mini">'+previews.filter(Boolean).map(c=>'<img alt="" src="'+esc(c.image)+'">').join('')+
    '</span><span><b>'+tr('Thảm')+' · '+Z[k]+'</b><small>'+sqm(z/1e6)+(f?' · '+esc(carpetName(f.id)+' · '+f.name):tr(' · Chọn bộ sưu tập'))+'</small></span>';
  if(!floorPicker.open) return;
  fillCollections();
  const zones=$('floorZones');
  zones.hidden=l.home;
  if(!l.home) {
    const keys=Object.keys(Z).filter(key=>sizes.has(key));
    if(zones.dataset.keys!==keys.join()) {
      zones.innerHTML=keys.map(key=>`<button type="button" data-area="${key}"><span></span></button>`).join('');
      zones.dataset.keys=keys.join();
    }
    for(const button of zones.children) {
      const area=button.dataset.area;
      button.setAttribute('aria-pressed',area===k);
      button.firstElementChild.textContent=Z[area];
      button.title=Z[area]+' · '+sqm(sizes.get(area)/1e6)+(finishes[area]?' · '+finishes[area].name:'');
      button.classList.toggle('hasFinish',!!finishes[area]);
    }
  }
  $('floorWorkNote').hidden=l.home||k!=='work';
  $('clearFloor').textContent=l.home?(en?'Remove carpet':'Bỏ thảm'):tr('Bỏ thảm khu này');
  $('floorActions').hidden=$('floorPalette').hidden=!f;
  $('allFloor').disabled=!!f&&[...sizes.keys()].every(area=>finishes[area]?.image===f.image);
  const context=k+':'+(f?.id||'');
  if(rail.dataset.context!==context) {
    floorSearch.value='';
    rail.dataset.context=context;
    for(const button of rail.children) button.setAttribute('aria-pressed',button.dataset.collection===f?.id);
    revealCollection();
  }
  if(f) renderPalette(f);
  railControls();
}
floorPicker.ontoggle=()=>{ if(floorPicker.open) floorPanel(LAY); };
rail.onscroll=railControls;
new ResizeObserver(()=>{if(floorPicker.open) {revealCollection();limitColours();}}).observe(rail);
$('floorExpand').onclick=()=>{
  rail.classList.toggle('expanded');
  revealCollection();
};
for(const [id,dir] of [['floorPrev',-1],['floorNext',1]]) $(id).onclick=()=>{
  const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
  rail.scrollBy({left:dir*step*Math.max(1,Math.round(rail.clientWidth/step)),behavior:calm?'instant':'smooth'});
};
rail.onclick=e=>{
  const button=e.target.closest('button');
  if(!button) return;
  const id=button.dataset.collection;
  const expanded=rail.classList.contains('expanded');
  rail.classList.remove('expanded');
  if(finishes[zoneKey()]?.id!==id) applyCarpet(id);
  revealCollection();
  if(expanded && rail.getBoundingClientRect().top<0) rail.scrollIntoView({block:'start',behavior:calm?'instant':'smooth'});
};
patterns.onclick=e=>{
  const button=e.target.closest('button'),f=finishes[zoneKey()];
  if(!button||!f) return;
  floorSearch.value='';
  if(+button.dataset.pattern!==f.designIndex) applyCarpet(f.id,+button.dataset.pattern);
  else renderColours(f);
};
floorSearch.oninput=()=>renderColours(finishes[zoneKey()]);
colours.onclick=e=>{
  const button=e.target.closest('button'),f=finishes[zoneKey()];
  if(!button||!f) return;
  const {pattern,colour}=button.dataset;
  if(+pattern===f.designIndex && +colour===f.colourIndex) return;
  applyCarpet(f.id,+pattern,+colour);
};
$('floorZones').onclick=e=>{
  const button=e.target.closest('button');
  if(!button||button.dataset.area===zoneKey()) return;
  const top=floorPicker.getBoundingClientRect().top;
  S.sel=button.dataset.area;
  render();
  window.scrollBy({top:floorPicker.getBoundingClientRect().top-top,behavior:'instant'});
};
$('clearFloor').onclick=()=>{
  delete finishes[zoneKey()];
  render();
  $('floorFeedback').textContent=en?'Carpet removed.':'Đã bỏ thảm.';
  $('floorLabel').focus({preventScroll:true});
};
$('allFloor').onclick=()=>{
  for(const z of areas(LAY)) finishes[z.k]=finishes[zoneKey()];
  render();
  unfoldFloor(true);
  $('floorFeedback').textContent=en?'Carpet applied to all zones.':'Đã áp dụng cho toàn sàn.';
};
$('viewFloor').onclick=()=>{
  $('svg').scrollIntoView({block:'center',behavior:calm?'instant':'smooth'});
  unfoldFloor();
};

// Sliding glass doors leave a clear approach on both sides of the opening.
function glassRoom(x,w,h,island=false){
  const end=x+w, gate=doorX(x,w);
  return `<g fill="none" stroke="${L}" stroke-width="24" pointer-events="none">
    <path d="M${x} 0v${h}H${gate-500}M${gate+500} ${h}H${end}V0${island?'H'+x:''}"/>
    <path d="M${x+62} 0V${h-62}H${gate-500}M${gate+500} ${h-62}H${end-62}V0" stroke-width="16"/>
    <path d="M${gate-1500} ${h-108}h1000" stroke-width="55" stroke="#639990"/>
  </g>`;
}
function drawHome(l,win,wall,desk,chair) {
  const {W,H}=l;
  const timber=finishes.work?'':Array.from({length:12},(_,i)=>
    `<path d="M0 ${200*(i+1)}h${W} M${500+i%3*530} ${200*i}v200" fill="none" stroke="#e6dbca" stroke-width="6"/>`
  ).join('');
  const shell=timber+win(930,-wall,1640,wall)+
    `<rect x="240" y="${H}" width="850" height="${wall+1}" fill="#fff"/>
    <path d="M240 ${H}v-850a850 850 0 0 1 850 850" stroke="${L}" stroke-width="11" fill="none"/>`+
    plant(420,440,.88);
  let items='';
  if(l.seq.desk.length) {
    items+=desk(...l.desk,l.seq.desk[0]);
    const [x,y,rot]=l.desk;
    items+=`<g transform="translate(${x} ${y}) rotate(${rot})" pointer-events="none">
      <rect x="-190" y="100" width="380" height="130" fill="#fefdfa" rx="18" stroke="#938874" stroke-width="6"/>
      <path d="M-171 140H170M-171 170H170M-72 202H72" stroke="#c9c4b7" stroke-width="14"/>
      <rect x="240" y="116" width="68" height="111" fill="#fefdfa" rx="34" stroke="#938874" stroke-width="6"/>
      <g transform="translate(-495 -15) rotate(-9)"><rect x="-108" y="-145" width="215" height="290" rx="7" fill="#799c9b"/><path d="M-86 -145V145" stroke="#527d7c" stroke-width="8"/></g>
    </g>`;
  }
  // Show the first unit at the station. Additional units remain in the estimate.
  for(const [id,[x,y,angle]] of Object.entries(l.accessories)){
    const models={
      'us-pd':'<rect x="-200" y="-225" width="400" height="450" rx="18" fill="#fcfdfb" stroke="#8e9c98" stroke-width="10"/><path d="M-194 181h388M-60 201H60" stroke="#83948b" stroke-width="12" stroke-linecap="round"/>',
      'screen-fabric-1400':'<rect x="-700" y="-18" width="1400" height="36" rx="14" fill="#67818f" stroke="#344b5b" stroke-width="8"/>',
      m2pro:'<rect x="146" y="-102" width="86" height="70" rx="10" fill="#354643"/><path d="M190 -72L98 41 0 0" fill="none" stroke="#1a332d" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/><circle cx="98" cy="41" r="14" fill="#8da49a"/><rect x="-280" y="-22" width="560" height="44" rx="10" fill="#182620"/>'
    };
    items+=g(x,y,angle,models[id],id);
  }
  if(l.seq.chair.length) items+=chair(...l.chair,l.seq.chair[0]);
  return shell+'<g data-offset="0" class="z" data-z="work"><rect class="hit" width="'+W+'" height="'+H+'"/><g class="body">'+items+'</g></g>';
}
function draw() {
  stopTour();
  const l = layout(), {W, H} = l, wall = l.home?75:130, pad = 0;
  // Apply reductions to individual symbols, including both halves of each bench.
  const remaining = Object.fromEntries(count(l).filter(r=>r.own).map(r=>[r.id,r.q*(r.id==='sls470bench'?2:1)]));
  const limited = fn => (x,y,rot,id) => id && id in remaining && remaining[id]-- <= 0 ? '' : fn(x,y,rot,id);
  const renderChair = limited(drawChair), desk = limited(drawDesk);
  // Record only seats that survive quantity edits. The illustrations live
  // outside the furniture SVG, so they never become line items or hit targets.
  l.occupants=[];
  const seats=[];
  const chair=(x,y,rot,id)=>{
    const shape=renderChair(x,y,rot,id);
    seats.push(id && shape ? {x,y,rot,reach:chairSize(id)[1]/2} : null);
    return shape;
  };
  function seatGroup(zone,offset,indices) {
    for(const i of indices) {
      const seat=seats[i];
      if(seat) l.occupants.push({...seat,zone,y:seat.y+offset});
    }
    seats.length=0;
  }
  // Pick one seat in each section, staggered so opposite desks look different.
  function scatter(zone,offset,limit) {
    const valid=seats.flatMap((seat,i)=>seat?[i]:[]);
    const n=Math.min(valid.length,limit);
    const indices=Array.from({length:n},(_,i)=>valid[Math.floor((i+[.24,.78,.52,.35,.87][i%5])*valid.length/n)]);
    seatGroup(zone,offset,indices);
  }
  // Keep the common team sizes fully visible beside the vertical booth control.
  // Preserve a scrollable 10 px per metre for larger plans.
  const travel = H - l.top - (l.lower ? BAND+MAIN : EDGE) - l.boothDepth;
  $('boothPosition').hidden=S.sel!=='phone'||!l.phones||travel<=0;
  const small = innerWidth <= 760, available = $('svg').clientWidth || 800;
  const box = small && S.n>50 ? Math.max(available,W/100) : available, vw = W + 2 * wall + pad, vh = H + 2 * wall + pad;
  $('svg').style.overflowX = small && box<=available ? 'hidden' : '';
  $('svg').style.height = small ? Math.min(560, Math.ceil(box * (vh + 20) / (vw + 20)) + 18) + 'px' : '';
  const scale = Math.max(vw / box, vh / ($('svg').clientHeight || 600)), fs = Math.min(780, (small ? 11.5 : Math.max(13, Math.min(15, box / 45))) * scale), short = small, ly = Math.min((short ? 140 : 300) + fs * .7, 760);
  let s = '', items = '';
  const label = (x, y, t) => `<text class="lab" x="${x}" y="${y}" font-size="${fs}" >${t}</text>`;
  const zone = (k, x, y, w, h, body, lab, offset=0) => `<g data-offset="${offset}" class="z${S.sel === k ? ' on' : ''}" data-z="${k}"><rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}"/><g class="body">${body}</g>${lab}</g>`;
  // Tường, cửa ra vào, cửa sổ
  s += `<rect x="${-wall}" y="${-wall}" width="${W + 2 * wall}" height="${H + 2 * wall}" fill="${L}"/><rect class="floor" width="${W}" height="${H}" fill="${l.home?'#f9f4ea':'#fbfbf8'}"/>`;
  // Colour only uncarpeted zones.
  for (const a of areas(l)) {
    if (l.home || finishes[a.k]) continue;
    s += '<rect class="zoneTint" data-zone="'+a.k+'" x="'+(a.x+55)+'" y="'+(a.y+55)+'" width="'+(a.w-110)+'" height="'+(a.h-110)+'" rx="'+(a.k==='work'?0:320)+'"/>';
  }
  s += floorLayer(l);
  $('clusters').setAttribute('aria-pressed',S.clustered);
  $('rowsMode').setAttribute('aria-pressed',!S.clustered);
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${L}" stroke-width="18"/>` + (w > h ? `<path d="M${x} ${y + h / 2}h${w}" stroke="${L}" stroke-width="12"/>` : `<path d="M${x + w / 2} ${y}v${h}" stroke="${L}" stroke-width="12"/>`);
  if (l.home) {
    s+=drawHome(l,win,wall,desk,renderChair);
  } else {
  const nw = Math.max(2, Math.round(W / 3200)), ws = W / nw;
  for (let i = 0; i < nw; i++) s += win(i * ws + 350, H, ws - 700, wall);
  const dy = l.top-(l.upper?MAIN:EDGE)/2-500;
  s += `<rect x="${-wall - 5}" y="${dy}" width="${wall + 5}" height="1000" fill="#fdfdfb"/><path d="M0 ${dy}h1000A1000 1000 0 0 1 0 ${dy + 1000}" fill="none" stroke="${L}" stroke-width="16"/>`;
  // Khu làm việc
  const startX=l.axis-l.workW/2;
  let k=0;
  function workstation(x,y,side,seat,top) {
    const rot=side?0:180, dir=side?1:-1, edge=y+(side?GAP:0);
    const surface=top!=null ? desk(x,edge+dir*DD/2,rot,top) : '';
    const seatShape=seat!=null ? chair(x,edge+dir*(DD+chairSize(seat)[1]/2),rot,seat) : '';
    if(seat!=null && (!top || !surface)) seats[seats.length-1]=null;
    return seatShape+surface;
  }
  for (const {x,y,planter} of stations(l)) {
    if(planter){
      const px=x-DW/2-265;
      items+='<rect x="'+(px-210)+'" y="'+(y-610)+'" width="420" height="1220" rx="150" fill="#bed3c1"/>';
      for(const off of [-380,0,380]) items+=plant(px,y+off,.57);
    }
    for(let side=0;side<2;side++){
      const idx=2*(k-l.standard)+side;
      items+=idx<0 ? workstation(x,y,side,l.seq.chair[k],l.seq.desk[k])
                   : workstation(x,y,side,l.extraChairs[idx],l.extraDesks[idx]);
    }
    k++;
  }
  scatter('work',0,Math.round(Math.sqrt(S.n)*1.35));
  // Keep the entrance and circulation bands clear on either side.
  const points=boothPoints(l,l.side,l.shift);
  $('sideAuto').setAttribute('aria-pressed',S.leftSide===null);
  $('boothControls').hidden = S.sel!=='phone' || !l.phones;
  $('sideLeft').setAttribute('aria-pressed',S.leftSide===true);
  $('sideRight').setAttribute('aria-pressed',S.leftSide===false);
  $('boothShift').disabled = $('boothCenter').disabled = travel<=0;
  $('boothShift').value = travel>0 ? S.shift : 50;
  for (let i=0;i<l.phones;i++) {
    const {x,y,rot}=points[i];
    const id=l.seq.phone[i];
    if(id && i%4===0) l.occupants.push({zone:'phone',x:x+Math.sign(rot)*40,y:y+Math.sign(rot)*(300-PROD[id].w/2),rot:rot+90});
    items += '<g class="z'+(S.sel==='phone'?' on':'')+'" data-z="phone"><rect class="hit" x="'+(x-600)+'" y="'+(y-PITCH/2)+'" width="1200" height="'+PITCH+'"/>'+phone(x,y,rot,l.seq.phone[i])+'</g>';
  }
  s += zone('work', 0, 0, W, H, items, label(startX, l.top - fs * .55, Z.work));
  // Các khu phía trên
  l.zones.forEach(z => {
    const mark = s.length, cx = z.x + z.w / 2, cy = z.h / 2; let b = '', lb = '';
    if (z.k === 'meet') {
      const rw=z.w/z.count;
      for(let j=0;j<z.count;j++) {
        const m=z.first+j, a=z.x+j*rw, mx=a+rw/2;
        const id=l.seq.mtab[m], width=meetingWidth(id), seat=l.seq.room[m];
        const half=chairSize(seat)[1]/2;
        for(let i=0;i<4;i++){
          const x=mx+(i-1.5)*width/4;
          b+=chair(x,cy-600-half,180,seat)+chair(x,cy+600+half,0,seat);
        }
        b+=chair(mx-width/2-half,cy,90,seat)+chair(mx+width/2+half,cy,270,seat);
        b+=table(mx,cy,id,1200,{w:width,rx:90},{w:width,h:1200});
        // Paired chairs on the long sides, then the two ends.
        seatGroup('meet',z.y,id ? [[0,3,6,8],[1,2,5,9],[0,3,4,7,9]][m%3] : []);
        s+=glassRoom(a,rw,z.h,z.island);
      }
      lb=label(z.x+230,ly,Z.meet);
    } else if (z.k === 'train') {
      s+=glassRoom(z.x,z.w,z.h);
      b+=`<rect x="${cx-900}" y="60" width="1800" height="70" fill="${L}" opacity=".5"/>`;
      for(let i=0;i<l.q.train;i++){
        const x=z.x+l.training.center(i), y=i<l.training.cols?1250:2750;
        const seat=l.seq.tchair[i], seatY=y+300+chairSize(seat)[1]/2;
        b+=chair(x-335,seatY,0,seat)+chair(x+335,seatY,0,seat)+table(x,y,l.seq.ttab[i],600);
      }
      scatter('train',z.y,Math.min(5,Math.ceil(l.q.train/2)));
      lb=label(z.x+230,ly,Z.train);
    } else if (z.k === 'pantry') {
      const n = l.q.pantry, px = z.x + (z.w - 1150) / 2;
      // Quầy bếp chỉ để hình dung, không nằm trong báo giá
      b += `<g stroke="#8a918b" stroke-width="12"><rect x="${z.x + z.w - 700}" y="500" width="620" height="3500" fill="#dfe2dd"/><rect x="${z.x + z.w - 610}" y="900" width="430" height="600" rx="60" fill="#fff"/><path d="M${z.x + z.w - 700} 2900h620" fill="none"/></g>`;
      for (let i = 0; i < n; i++) {
        const x = px + (i - (n - 1) / 2) * 2450, id = l.seq.ptab[i], c = l.seq.pchair[i], p = PROD[id] || {w: 1000, h: 1000, rx: 30}, wide = p.w > 1200, h = (p.h+chairSize(c)[1])/2, w = (p.w+chairSize(c)[1])/2;
        b += wide ? [-1, 1].map(k => chair(x + k * 380, cy - h, 180, c) + chair(x + k * 380, cy + h, 0, c)).join('') : chair(x, cy - h, 180, c) + chair(x, cy + h, 0, c) + chair(x - w, cy, 90, c) + chair(x + w, cy, 270, c);
        b += table(x, cy, id, p.h, p);
        seatGroup('pantry',z.y,!id ? [] : i%3===0 ? [0,wide?3:1] : i%3===1 ? [2] : []);
      }
      lb = label(z.x + (short ? 160 : 300), ly, Z.pantry);
    } else if (z.k === 'focus') {
      const rw = l.pc * 1250; b += `<rect x="${cx - rw / 2 - 150}" y="${cy - 1650}" width="${rw + 300}" height="3300" rx="160" fill="#e9ede5"/>`;
      for(let i=0;i<l.pods;i++) {
        const row=i>=l.pc, cnt=row?l.pods-l.pc:l.pc, j=row?i-l.pc:i;
        const x=cx+(j-(cnt-1)/2)*1250, y=cy+(row?1100:-1100), rot=row?180:0;
        b+=pod(x,y,rot,l.seq.pod[i]);
        // The opening of a workpod is opposite the back of an office chair.
        if(l.seq.pod[i]) seats.push({x,y,rot:(rot+180)%360});
      }
      scatter('focus',z.y,Math.min(5,Math.ceil(l.pods/3)));
      lb = label(z.x + (short ? 160 : 300), ly, Z.focus);
    } else {
      const rw = l.booths * 2170 + (l.booths - 1) * AISLE; b += `<rect x="${cx - rw / 2 - 300}" y="${cy - 1250}" width="${rw + 600}" height="2700" rx="160" fill="#f1ebdf"/>`;
      for(let i=0;i<l.booths;i++) {
        const x=cx-rw/2+1085+i*(2170+AISLE);
        b+=booth(x,cy,l.seq.booth[i]);
        if(l.seq.booth[i] && i%2===0) for(const side of [-1,1])
          l.occupants.push({zone:'lounge',x:x+side*705,y:z.y+cy+side*95,rot:side<0?90:270,reach:305});
      }
      s += plant(z.x + z.w - 420, z.h - 420, .85); lb = label(z.x + (short ? 160 : 300), ly, Z.lounge);
    }
    s += zone(z.k, z.x, 0, z.w, z.h, b, lb, z.y);
    if (z.y) s = s.slice(0, mark) + `<g transform="translate(0 ${z.y})">${s.slice(mark)}</g>`;
  });

  }
  $('svg').innerHTML = `<svg viewBox="${-wall - 20} ${-wall - 20} ${vw + 20} ${vh + 20}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${tr('Mặt bằng')} ${m1(W)} × ${m1(H)} m ${en?'for':'cho'} ${l.home?tr('1 người'):S.n+' '+tr('người')}" style="${small && box>available ? `width:${box}px` : ''}" font-family="Arial,Helvetica,sans-serif">${s}</svg>`;
  // Leave a clear gutter even for narrow adjacent rooms with long labels.
  $('svg').querySelectorAll('.lab').forEach(text=>{
    const key = text.closest('[data-z]').dataset.z;
    const room = l.zones.find(zone=>zone.k===key && zone.y===Number(text.parentNode.dataset.offset));
    if (!room) return;
    const available = room.w - 2*(+text.getAttribute('x')-room.x);
    const baseSize = Math.min(fs,560);
    text.setAttribute('font-size',baseSize);
    if (text.getComputedTextLength()>available) text.textContent = text.textContent.replace(/^Góc /,'').replace(/^./,c=>c.toUpperCase());
    const width = text.getComputedTextLength();
    if (width>available) text.setAttribute('font-size',baseSize*available/width);
  });
  $('size').textContent = `${en?'Approx.':'Khoảng'} ${Math.round(W * H / 1e6).toLocaleString(locale())} m²`;
  return l;
}

/* ---- Số lượng ---- */
let rows = [];
function count(l) {
  const r = [], add = (id, q, note) => { const old = r.find(x => x.id === id); if (old) old.q += q; else r.push({id, q, note, p: price(id)}); };
  const tally = a => a.reduce((o, id) => { o[id] = (o[id] || 0) + 1; return o; }, {});
  const d = tally(l.seq.desk), c = tally(l.seq.chair);
  S.pick.desk.forEach(id => add(id, (d[id] || 0) * (l.home || id === 'sls470bench' ? 1 : 2), en?'1,400 × 700 mm top':'Mặt bàn 1400 × 700 mm'));
  S.pick.chair.forEach(id => add(id, (c[id] || 0) * (l.home ? 1 : 2), PROD[id]?.d || ''));
  const chairs = (key, seq, per) => { const n = tally(seq); S.pick[key].forEach(id => add(id, (n[id] || 0) * per, PROD[id].d)); };
  Object.keys(KEY).filter(z => S.on[z]).forEach(z => {
    const n = tally(l.seq[KEY[z]]); S.pick[KEY[z]].forEach(id => add(id, n[id] || 0));
    if (z === 'meet') chairs('mchair', l.seq.room, l.seats);
    if (z === 'train') chairs('tchair', l.seq.tchair, 2);
    if (z === 'pantry') chairs('pchair', l.seq.pchair, 4);
  });
  // Số lượng sale sửa tay cho bàn, ghế; món thêm ngoài mặt bằng
  r.forEach(x => { if (S.own[x.id] != null) { x.base=x.q; x.q = Math.max(0,x.q+S.own[x.id]); x.own = true; } });
  for (const id of Object.keys(S.extra)) {
    const spare = l.home && S.pick.desk.includes('sls470') && ['cabletray','cableriser'].includes(id);
    const note = spare ? (en?'Extra unit. The desk includes one.':'Mua thêm ngoài bộ bàn đã có sẵn một chiếc.') : tr('Thêm ngoài mặt bằng');
    const shown = !!l.accessories?.[id];
    const description = !shown ? note : S.extra[id]===1 ? (en?'Home office':'Góc làm việc tại nhà')
      : (en?'One shown on plan. All units included in total.':'Sơ đồ minh họa một chiếc. Tổng tiền tính theo toàn bộ số lượng.');
    r.push({id, q:S.extra[id], note:description, p:price(id), extra:true, shown});
  }
  return r;
}
// Mỗi nhóm bắt đầu trống: hiện các mẫu đã chọn và một ô "Chọn" mở bảng mẫu
const GROUP = {}, money = id => price(id) ? vnd(price(id)) : tr('Liên hệ');
function choice(title, key, ids) {
  GROUP[key] = {title, ids}; const on = S.pick[key], more = on.length < Math.min(PICKS, ids.length), name = title.toLowerCase();
  return `<div class="og"><h3>${title}${on.length ? `<small>${on.length}/${Math.min(PICKS, ids.length)} ${en?'selected':'mẫu'}</small>` : ''}</h3><div class="ch">${on.map(id => `<div class="card on"><span class="im">${photoTag(id)}<button type="button" class="rm" data-rm="${id}" data-key="${key}" aria-label="${en?'Remove':'Bỏ'} ${PROD[id].n}">×</button></span><b>${PROD[id].n}</b><span class="pr">${money(id)}</span></div>`).join('')}${more ? `<button type="button" class="addt" data-add="${key}"><i>+</i>${on.length ? tr('Thêm mẫu') : tr('Chọn ') + name}</button>` : ''}</div></div>`;
}
let OPEN = null;
function picker() {
  const {title:groupTitle, ids} = GROUP[OPEN], on = S.pick[OPEN], full = S.n!==1 && on.length >= PICKS;
  $('ptitle').textContent = tr('Chọn ') + groupTitle.toLowerCase(); $('pinfo').textContent = MSG[OPEN] || (en ? `${on.length} selected · Up to ${Math.min(PICKS, ids.length)}` : `Tối đa ${Math.min(PICKS, ids.length)} mẫu, đã chọn ${on.length}`);
  if(S.n===1) $('pinfo').textContent=en?'Choose one model.':'Chọn một mẫu.';
  $('pgrid').innerHTML = ids.map(id => { const sel = on.includes(id), lock = !sel && full; return `<div class="card${lock ? ' lock' : ''}"><button type="button" class="pk" data-k="${OPEN}" data-id="${id}" aria-pressed="${sel}"${lock ? ' aria-disabled="true"' : ''}><span class="im">${photoTag(id)}</span><b>${esc(title(id))}</b><span>${money(id)}</span></button></div>`; }).join('');
}
function openPicker(key) { OPEN = key; MSG[key] = ''; S.show[S.sel] = key; picker(); $('pdlg').showModal(); }
const MSG = {};
// Thêm hoặc bỏ một mẫu, không quá PICKS mẫu
function toggle(key, id) {
  const on = S.pick[key]; MSG[key] = '';
  S.show[S.sel] = key; if (on.includes(id)) { S.pick[key] = on.filter(x => x !== id); }
  else if(S.n===1) { S.pick[key]=[id]; delete S.extra[id]; }
  else { if (on.length >= PICKS) { MSG[key] = en ? `Limit of ${PICKS} models reached. Remove one to choose another.` : `Đã đủ ${PICKS} mẫu. Bỏ bớt một mẫu để chọn mẫu khác.`; return false; } S.pick[key] = [...on, id]; }
  if(key==='desk' || key==='chair') forgetWorkstations();
  delete S.split[key]; delete S.own[id]; S.show[S.sel] = key;
  const z = Object.keys(KEY).find(k => KEY[k] === key);
  if (z) forgetZoneCounts(z);
  if (z && LAY.q[z] && LAY.q[z] < S.pick[key].length) S.q[z] = S.pick[key].length;
  return true;
}
// Product links use the same models and limits as the picker. The first matching
// zone is the default when a model can serve more than one purpose.
const SEATS = ['niro', 'worldone', 'wichair', 'vox', 'khyn'];
const zoneChoices = {
  work: [
    ['desk', 'Bàn làm việc', ['sls470bench', 'sls470', 'sls-470-pro','fa5c-d-rectangle']],
    ['chair', 'Ghế làm việc', [...SEATS,'anchor','hag-capisco-puls']]
  ],
  meet: [
    ['mtab', 'Bàn họp', ['kissen', 'lux', 'meeting', 'graph-table']],
    ['mchair', 'Ghế phòng họp', [...SEATS, 'graph-chair']]
  ],
  train: [
    ['ttab', 'Bàn đào tạo', ['shirly', 'kissen-folding']],
    ['tchair', 'Ghế đào tạo', ['daeha-dm3-500', 'dress01', 'luno']]
  ],
  focus: [['pod', 'Kiểu chỗ ngồi', ['precinct-focus-workpod', 'precinct-focus-lounge']]],
  phone: [['phone', 'Mẫu buồng gọi', ['spod3', 'framery-one-compact', 'framery-one-premium']]],
  lounge: [['booth', 'Mẫu booth', ['precinct-meet-booth']]],
  pantry: [
    ['ptab', 'Bàn pantry', ['teddy-tables', 'kissen', 'noah800']],
    ['pchair', 'Ghế pantry', ['dress01', 'jac', 'luno']]
  ]
};
// Single desks in the Home collection share the 1,400 × 700 mm retail top.
// Lesser-used seating models use a generic 700 mm planning allowance.
const HOME_MODELS = {
  desk:['sls470','sls-470-pro','sls770','sls1050','fa5c-d-rectangle'],
  chair:[...SEATS,'anchor','anchor-headrest','worldone-headrest','hag-capisco-puls','hag-capisco',
    'daeha-dm3-500','k10m','tori','at-chair','freedom','liberty','smart-chair','world-chair']
};
const HOME_EXTRAS = {
  m2pro: ['Tay màn hình M2 Pro', 'M2 Pro monitor arm'],
  'us-pd': ['Tủ di động US-PD', 'US-PD pedestal'],
  'screen-fabric-1400': ['Vách ngăn bọc vải', 'Fabric desk screen']
};
// The middle option keeps the existing sample. An office bench serves two people.
function workstationLevels() {
  const sample=S.n===1?HOME_SUGGEST:SUGGEST;
  const sets={
    budget:['fa5c-d-rectangle','anchor'],
    mid:[sample.desk[0],sample.chair[0]],
    high:['sls470','worldone'],
    outstanding:['sls470','hag-capisco-puls']
  };
  return Object.entries(sets).map(([key,[desk,chair]])=>{
    const table=price(desk), seat=price(chair);
    const cost=table && seat ? table/(desk==='sls470bench'?2:1)+seat : null;
    const selected=S.pick.desk.length===1 && S.pick.desk[0]===desk &&
      S.pick.chair.length===1 && S.pick.chair[0]===chair;
    return {key,desk,chair,cost,selected};
  });
}
function selectLevel(key) {
  const level=workstationLevels().find(item=>item.key===key);
  if(!level || level.selected) return false;
  const {desk,chair}=level;
  const affected=new Set([...S.pick.desk,...S.pick.chair,desk,chair]);
  const prior={desk:S.pick.desk,chair:S.pick.chair,changes:[]};
  // A chair shared with another room may have its own quantity adjustment.
  for(const id of affected) {
    const shared=['mchair','tchair','pchair'].some(k=>S.pick[k].includes(id));
    if(!shared && Object.hasOwn(S.own,id)) {
      prior.changes.push(['own',id,S.own[id]]);
      delete S.own[id];
    }
    if((id===desk || id===chair) && Object.hasOwn(S.extra,id)) {
      prior.changes.push(['extra',id,S.extra[id]]);
      delete S.extra[id];
    }
  }
  for(const slot of ['desk','chair']) {
    if(S.split[slot]) prior.changes.push(['split',slot,S.split[slot]]);
    delete S.split[slot];
  }
  rememberLayout({...layoutSettings(),workstation:prior});
  S.pick.desk=[desk];
  S.pick.chair=[chair];
  return true;
}
function restoreWorkstation({desk,chair,changes}) {
  Object.assign(S.pick,{desk,chair});
  for(const [group,id,value] of changes) S[group][id]=value;
}
function forgetWorkstations() {
  for(let i=previousLayouts.length-1;i>=0;i--) {
    if(previousLayouts[i].workstation) previousLayouts.splice(i,1);
  }
}
function displayLevels() {
  const levels=workstationLevels();
  const pair=level=>title(level.desk)+' + '+title(level.chair);
  for(const level of levels) {
    const button=$('levels').querySelector('[data-level="'+level.key+'"]');
    button.setAttribute('aria-pressed',level.selected);
    button.title=pair(level);
    button.querySelector('span').textContent=level.cost?vnd(level.cost):tr('Liên hệ');
  }
  const current=levels.find(level=>level.selected);
  const custom=S.pick.desk.length || S.pick.chair.length;
  const text=current?pair(current):custom?(en?'Custom selection':'Bàn ghế tự chọn'):(en?'Choose a set or pick individual products.':'Chọn một bộ hoặc tự chọn từng sản phẩm.');
  if($('levelModels').textContent!==text) $('levelModels').textContent=text;
  $('undoLevel').hidden=!previousLayouts.at(-1)?.workstation;
}
// Preserve both drafts while comparing one workstation with an office.
const drafts = new Map();
function switchWorkspace(n) {
  const home = n===1;
  drafts.set(S.n===1, {state:{...S}, floors:{...finishes}});
  for(const zone of Object.keys(finishes)) delete finishes[zone];
  const prior=drafts.get(home);
  if(prior) {
    Object.assign(S,prior.state);
    Object.assign(finishes,prior.floors);
    if(S.n===n) return;
  } else {
    Object.assign(S,{pick:Object.fromEntries(Object.keys(SUGGEST).map(k=>[k,[]])),sel:'work',deskFinish:'oak',show:{},clustered:true,leftSide:null,shift:100,extra:{}});
    for(const [key,ids] of Object.entries(home?HOME_SUGGEST:SUGGEST)) S.pick[key]=[...ids];
  }
  Object.assign(S,{n,variant:0,q:{},own:{},split:{}});
}
function homeSlot(id) {
  return Object.keys(HOME_MODELS).find(key=>HOME_MODELS[key].includes(id));
}
function homeSetup() {
  $('homeFurniture').innerHTML=Object.entries(HOME_MODELS).map(([key, ids])=>{
    const label=key==='desk'?(en?'Desk':'Bàn'):(en?'Chair':'Ghế');
    GROUP[key]={title:label,ids};
    const id=S.pick[key][0], name=id?title(id):'';
    const action=(id?(en?'Change ':'Đổi '):tr('Chọn '))+label.toLowerCase();
    return `<div class="homeItem">
      <button type="button" data-add="${key}" aria-label="${esc(action+' '+name)}">
        ${id ? budgetThumbnail(id) : '<i aria-hidden="true">+</i>'}
        <span>${id?'<b>'+esc(name)+'</b><small>'+money(id)+'</small>':''}<span>${action}</span></span>
      </button>
      ${id?`<button type="button" data-key="${key}" data-rm="${id}" aria-label="${en?'Remove':'Bỏ'} ${esc(name)}">×</button>`:''}
    </div>`;
  }).join('');
  $('homeExtras').innerHTML=Object.entries(HOME_EXTRAS).map(([id,label])=>
    `<button type="button" data-extra="${id}" aria-pressed="${!!S.extra[id]}">
      <span>${label[en?1:0]}<small>${S.extra[id]>1?S.extra[id]+' × ':''}${money(id)}</small></span>
      <span aria-hidden="true">${S.extra[id]?'✓':'+'}</span>
    </button>`
  ).join('');
  each('#homePlacement button',button=>button.setAttribute('aria-pressed', Number(button.dataset.position)===S.variant));
}
function loadProductLink(params) {
  const zone = params.get('zone');
  const zones = Object.keys(zoneChoices);
  const preferred = S.n===1 ? 'work' : zones.includes(zone) ? zone : null;
  if (preferred) zones.unshift(...zones.splice(zones.indexOf(preferred), 1));
  const ids = new Set((params.get('items') || '').split(',').map(id => id.trim())
    .filter(id => Object.hasOwn(NAMES, id)));
  const assigned = new Set(), linked = [];
  for (const id of ids) {
    if (Object.hasOwn(carpets, id)) {
      const area = preferred && preferred !== 'phone' ? preferred : 'work';
      const finish = carpetFinish(id);
      if (!finish || finishes[area]) continue;
      finishes[area] = finish;
      linked.push(id);
      continue;
    }
    if(S.n===1) {
      const key=homeSlot(id);
      if(key) {
        if(assigned.has(key)) continue;
        S.pick[key]=[id];
        assigned.add(key);
      } else S.extra[id]=1;
      linked.push(id);
      continue;
    }
    const area = zones.find(z => zoneChoices[z].some(([, , models]) => models.includes(id)));
    if (area) {
      const [key] = zoneChoices[area].find(([, , models]) => models.includes(id));
      if (!assigned.size) S.sel = area;
      if (!assigned.has(key)) S.pick[key] = [];
      if (S.pick[key].length >= PICKS) continue;
      S.pick[key].push(id);
      assigned.add(key);
      S.show[area] ??= key;
      if (area !== 'work' && S.pick[key].length > (S.q[area] ?? SIZES[S.n][area])) {
        S.q[area] = S.pick[key].length;
      }
    } else {
      // Never assign an unmodelled item the dimensions of another product.
      S.extra[id] = 1;
    }
    linked.push(id);
  }
  if (preferred) S.sel = preferred;
  return linked;
}
function showLinkedItems() {
  if (!linkedItems.length) return;
  const selected = (teamSize===1)===(S.n===1) ? linkedItems.map(id => rows.find(r => r.id === id && r.q > 0)).filter(Boolean) : [];
  const panel = $('linkedItems');
  panel.hidden = selected.length === 0;
  if (panel.hidden) return;
  const onPlan = selected.filter(r => !r.extra || r.shown).map(r => title(r.id));
  const extras = selected.filter(r => r.extra && !r.shown);
  if (extras.length) $('linkedExtras').href = '#budget-' + extras[0].id;
  $('linkedPlan').textContent = onPlan.length ? (en ? 'On the plan · ' : 'Trên sơ đồ · ') + onPlan.join(', ') : '';
  $('linkedExtras').textContent = extras.length ? (en ? 'Estimate only · ' : 'Chỉ trong dự toán · ') + extras.map(r => title(r.id)).join(', ') : '';
  $('resetLink').href = '?team=' + S.n;
}
const zoneIcons = {
  work: 'M3 14h18M5 14v6m14-6v6M6 4h12v7H6zM12 11v3',
  meet: 'M6 9h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6ZM7 5h3m4 0h3M7 19h3m4 0h3',
  train: 'M2 4h20M4 4v12h16V4m-8 12v2m-3 3 3-3 3 3M8 12l3-3 2 2 3-3',
  focus: 'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5m4-3a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z',
  phone: 'M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16ZM14 3v18m-3-10v2',
  lounge: 'M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M6 14v-1a2 2 0 1 0-4 0v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a2 2 0 1 0-4 0v1ZM5 18v2m14-2v2',
  pantry: 'M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 10h2a3 3 0 0 1 0 6h-2M7 3v2m4-2v2'
};

// Keep the controls mounted so a zone change preserves keyboard focus.
$('tabs').innerHTML = Object.keys(Z).map(k => `<button type="button" data-z="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${zoneIcons[k]}"/></svg><span class="zoneName"></span><span class="zoneTotal" aria-hidden="true"></span></button>`).join('');
const deskSketch=document.querySelector('.deskSketch');
const sketchPath=deskSketch.getAttribute('src');
function deskPalette() {
  const group=$('deskPalette');
  const visible=$('svg').querySelector('.deskSurface');
  const isFa5c=S.pick.desk.includes('fa5c-d-rectangle');
  const selected=visible ? deskTone(S.pick.desk[0]) : deskFinishes.oak;
  const src=selected===deskFinishes.oak ? sketchPath : sketchPath+'#'+S.deskFinish;
  if(deskSketch.getAttribute('src')!==src) deskSketch.setAttribute('src',src);
  group.hidden=S.sel!=='work' || !visible;
  if(group.hidden) return;
  each('#deskPalette button', button=>{
    const key=button.dataset.finish, tone=deskFinishes[key];
    const name=tr(isFa5c && key==='oak'?'Vân gỗ':tone.name);
    button.hidden=isFa5c && key==='grey';
    button.style.setProperty('--surface',tone.fill);
    button.title=name;
    button.setAttribute('aria-label',name);
    button.setAttribute('aria-pressed',tone===selected);
    if(tone===selected) $('deskToneName').textContent=name;
  });
}
function applyDeskFinish(key) {
  S.deskFinish=key;
  // Keep the map, the animated people and the budget in place while sampling.
  each('#svg .deskSurface',rect=>{
    const tone=deskTone(rect.closest('[data-p]').dataset.p);
    rect.setAttribute('fill',tone.fill);
    rect.setAttribute('stroke',tone.edge);
    rect.parentElement.querySelector('.deskGrain')?.setAttribute('opacity',tone===deskFinishes.oak ? .28 : 0);
  });
  deskPalette();
  $('undoPlan').disabled=!previousLayouts.length;
  $('undoLevel').hidden=!previousLayouts.at(-1)?.workstation;
}
$('deskPalette').onclick=e=>{
  const button=e.target.closest('button[data-finish]');
  if(!button || button.hidden || button.getAttribute('aria-pressed')==='true') return;
  rememberLayout({...layoutSettings(),deskFinish:S.deskFinish});
  applyDeskFinish(button.dataset.finish);
};
function panel() {
  deskPalette();
  $('homeSetup').hidden=$('homePlacement').hidden=S.n!==1;
  if(S.n===1) {
    $('deskMode').hidden=$('zoneCount').hidden=true;
    homeSetup();
    return;
  }
  $('zoneSelect').value=S.sel;
  $('zoneSelect').parentElement.dataset.zone=S.sel;
  $('zoneIcon').setAttribute('d',zoneIcons[S.sel]);
  $('deskMode').hidden=S.sel!=='work';
  $('zoneCount').hidden=S.sel==='work';
  $('zoneCount').replaceChildren();
  if(S.sel!=='work') {
    const unit=en?{meet:'Rooms',train:'Tables',phone:'Booths',lounge:'Booths',focus:'Seats',pantry:'Tables'}:
      {meet:'Phòng',train:'Bàn',phone:'Buồng',lounge:'Cụm ghế',focus:'Chỗ ngồi',pantry:'Bàn'};
    $('zoneCount').innerHTML=stepper(unit[S.sel]);
  }
  each('#tabs button', button => {
    const k = button.dataset.z;
    button.setAttribute('aria-pressed', S.sel === k);
    button.querySelector('.zoneTotal').textContent=k==='work'?S.n:LAY.q[k];
    button.classList.toggle('off', k !== 'work' && !S.on[k]);
  });
  callout();
  $('opts').innerHTML = zoneChoices[S.sel].map(([key, label, ids]) => choice(tr(label), key, ids)).join('');
}
const stepper = title => { const q = LAY.q[S.sel]; return `<div class="og"><h3>${title}</h3><div class="qty"><button type="button" data-q="-1" aria-label="${en?'Decrease':'Bớt'}"${q < 1 ? ' disabled' : ''}>−</button><output>${q}</output><button type="button" data-q="1" aria-label="${en?'Increase':'Thêm'}"${q >= MAX[S.sel] ? ' disabled' : ''}>+</button></div></div>`; };
let LAY = null;
// Hình món đang chọn đặt ngay trên mặt bằng, có đường chỉ tới vị trí gần nhất của món đó
function connector(route,x,y,r) {
  return '<g class="thread"><path class="edge" d="'+route+'"/><path class="wire" pathLength="1" d="'+route+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'"/></g>';
}
function callout() {
  const ids = S.pick[S.show[S.sel] || {work: 'chair', meet: 'mchair'}[S.sel] || KEY[S.sel]], stage = $('calls').parentElement, o = stage.getBoundingClientRect(), svg = $('svg'), lead = $('lead');
  const base = Math.max(76, Math.min(175, o.width * .13));
  stage.style.setProperty('--c', base+'px');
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
  const key = list.map(c => c.id).join();
  if ($('calls').dataset.key !== key) {
    $('calls').dataset.key = key;
    $('calls').innerHTML = list.map(c => { const name = PROD[c.id].n; return `<div class="call">${photoTag(c.id)}<span>${name}</span></div>`; }).join('');
    if (!calm) [...$('calls').children].forEach(n => n.animate([{opacity: 0}, {opacity: 1}], {duration: 260}));
  }
  const m = list.length;
  const d = small ? Math.min(86, (o.width - 12) / m - 10) : Math.min(base, (o.height - 20) / (m || 1) - 48);
  const nodes = [...$('calls').children]; nodes.forEach(n => { n.style.width = (small ? d : base) + 'px'; n.style.setProperty('--d', d + 'px'); });
  lead.innerHTML = '';
  if (small) return;
  // Hình luôn nằm ngoài mặt bằng, xếp dọc, đường chỉ không đè lên hình khác
  const bend = i => low ? zr.top - 14 - i * 7 : zr.bottom + 14 + i * 7, H = nodes.map(n => n.offsetHeight), total = H.reduce((a, b) => a + b, 0) + (m - 1) * 10;
  const want = m === 1 ? (elbow ? bend(0) : list[0].p[1]) - o.top - d / 2 : (m ? list.reduce((a, c) => a + c.p[1], 0) / m : 0) - o.top - total / 2;
  let y = Math.max(10, Math.min(o.height - total - 10, want)), out = '';
  nodes.forEach((n, i) => {
    const x = (left ? f.left - base - 20 : f.right + 20) - o.left, cy = y + d / 2, ex = left ? x + base / 2 + d / 2 - 1 : x + base / 2 - d / 2 + 1, px = list[i].p[0] - o.left, py = list[i].p[1] - o.top;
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
  if (!overview) {
    play($('svg').querySelector('.peopleLayer'),[{opacity:0},{opacity:1}],300,330);
    return;
  }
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
    if (all || el.getAttribute('fill').startsWith('url(#rug-'+zoneKey()+'-'))
      play(el,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],540,i*35);
  });
}
function moveBooths(left,shift) {
  if(S.leftSide===left && S.shift===shift)return;
  rememberLayout();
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
  tour.walker.remove();
  tour.guests.remove();
  tour.gallery.remove();
  controls.remove();
  host.classList.remove('walking');
  svg.classList.remove('touring');
  svg.querySelectorAll('.tourFocus').forEach(el=>el.classList.remove('tourFocus'));
  tour = null;
  syncPeople();
  if(button.id==='tourPlan')requestAnimationFrame(()=>{if(!tour && S.n!==1)callout();});
  animations.forEach(a=>a.cancel());
  button.textContent = tr('Mô phỏng');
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
    group.innerHTML=en?'<span>No products selected for this zone</span>':'<span>Chưa chọn sản phẩm cho khu này</span>';
    return;
  }
  const entries=[...products];
  entries.forEach(([id,{qty}])=>{
    const fig=document.createElement('figure');
    const count=' × '+qty;
    fig.innerHTML=photoTag(id)+'<figcaption>'+esc(title(id))+count+'</figcaption>';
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

// Small figures live on their own transparent SVG. Their positions are in
// floor-plan millimetres, while their illustration size stays readable on a phone.
const visitors = [
  ['#167362','#ffc28e','#2f302c',1210],
  ['#ce612f','#a96346','#332329',1080],
  ['#505ec5','#ffd2a4','#46302c',1340],
  ['#ae4670','#e5a36e','#33212b',1160],
  ['#247993','#ae6742','#322529',1290],
  ['#b47925','#ffc993','#684334',1130],
  ['#3477af','#e9a676','#342632',1210],
  ['#b34d48','#fac395','#633d2d',1080],
  ['#7953ae','#c88056','#312231',1240],
  ['#438373','#ffd0a6','#513a34',1140]
];
// Local coordinates in mm, facing up. The desk edge depends on seat depth.
function seatedFigure({x,y,rot,zone,reach},index) {
  const [shirt,skin,hair]=visitors[(index*7+2)%visitors.length];
  const typing=zone==='work', coffee=zone==='pantry', reading=zone==='focus', call=zone==='phone';
  const notes=zone==='train' || (zone==='meet' && index%3===0);
  const desk=reach || 0;
  let accessory='';
  if(typing) accessory=`<g transform="translate(0 ${-desk-190})">
      <rect x="-195" y="-135" width="390" height="270" rx="24" fill="#506574"/>
      <rect x="-179" y="-111" width="358" height="226" rx="10" fill="#e5eef1"/>
      <rect x="-139" y="-67" width="278" height="96" rx="12" fill="#8ba1a9"/>
      <path d="M-175-119H175" stroke="#243847" stroke-width="44"/></g>`;
  if(notes) accessory=`<g transform="translate(15 ${-desk-140}) rotate(9)">
      <rect x="-110" y="-132" width="220" height="264" rx="12" fill="#fffdf4" stroke="#b8afa2" stroke-width="10"/>
      <path d="M-73-71H70M-73-18H32" stroke="#91aab4" stroke-width="18"/></g>`;
  if(reading) accessory='<rect x="-146" y="-322" width="292" height="185" rx="24" fill="#b2dcf1" stroke="#273c50" stroke-width="26"/>';
  const left=reading?132:typing?100:146, ahead=reading?221:call?137:desk+(typing?166:70);
  const elbow=reading||call?118:Math.round(ahead*.52);
  const right=coffee?134:notes?72:call?148:left;
  const handY=call?0:ahead;
  const mug=coffee?`<g transform="translate(${right} ${-handY-64})">
    <circle r="90" fill="#fffdf3"/><circle r="55" fill="#794935"/></g>`:'';
  return `<g class="occupant" data-area="${zone}" transform="translate(${x} ${y}) rotate(${rot})" stroke-linecap="round">
    ${accessory}
    <ellipse cx="8" cy="41" rx="240" ry="162" fill="#192932" opacity=".24"/>
    <path d="M-207 ${-elbow}L${-left} ${-ahead}" stroke="${skin}" stroke-width="92" fill="none"/>
    <g class="gesture" data-elbow="${elbow}">
      <path d="M207 ${-elbow}L${right} ${-handY}" stroke="${skin}" stroke-width="92" fill="none"/>
      ${mug}
    </g>
    <path d="M-207 ${-elbow}V6Q-207 113 0 113T207 6V${-elbow}" fill="none" stroke="#fff9ed" stroke-width="169"/>
    <path d="M-207 ${-elbow}V6Q-207 113 0 113T207 6V${-elbow}" fill="none" stroke="${shirt}" stroke-width="131"/>
    <rect x="-216" y="-112" width="432" height="284" rx="120" fill="${shirt}"/>
    <g class="glance">
      <ellipse cy="-52" rx="130" ry="137" fill="${skin}"/>
      <ellipse cy="6" rx="147" ry="134" fill="${hair}"/>
      ${index%3===1?'<circle cx="42" cy="139" r="81" fill="'+hair+'"/>':''}
      <path d="M-89 15Q-78 79-9 82" fill="none" stroke="#fff" stroke-width="23" opacity=".17"/>
      ${reading?'<path d="M-145-15Q-152 104 0 100T145-15" fill="none" stroke="#eee8d3" stroke-width="37"/>':''}
    </g>
  </g>`;
}
function seatPeople(layer,occupants) {
  layer.insertAdjacentHTML('beforeend',occupants.map(seatedFigure).join(''));
  const actors=[...layer.querySelectorAll('.occupant')].map((node,i)=>{
    const {zone}=occupants[i];
    const busy=zone==='work', talk=zone==='meet'||zone==='lounge', drink=zone==='pantry';
    const hand=node.querySelector('.gesture'), head=node.querySelector('.glance');
    const elbow=Number(hand.dataset.elbow);
    const period=busy?3.8:talk?5.6:drink?7.1:6.4;
    let active;
    return seconds=>{
      // Time-offset gestures, with still intervals between them.
      const t=(seconds/period+i*.38197)%1;
      if(t>.44 && active===false) return;
      active=t<=.44;
      const turn=active?Math.sin(t*Math.PI/.44)**2:0;
      const angle=(i%2?1:-1)*(talk?41:17)*turn;
      head.setAttribute('transform',`rotate(${angle}) translate(0 ${-turn*(busy?31:15)})`);
      const gesture=busy?Math.sin(t*39)*13:drink?-49:talk?-38:-12;
      hand.setAttribute('transform',`rotate(${turn*gesture} 207 ${-elbow})`);
    };
  });
  let last=-1;
  return seconds=>{
    if(seconds-last<.065) return;
    last=seconds;
    for(const animate of actors) animate(seconds);
  };
}
function makeVisitor(layer,points,index,scale) {
  const [shirt,skin,hair,speed]=visitors[index%visitors.length];
  const legs='#203b49';
  const path=points.slice(1).map(([x,y],i)=>{
    const [x0,y0]=points[i];
    return {x0,y0,dx:x-x0,dy:y-y0,length:Math.hypot(x-x0,y-y0)};
  });
  const length=path.reduce((sum,p)=>sum+p.length,0);
  const walkTime=length/speed, half=walkTime+1.1+(index%5)*.22;
  const offset=(.27+index*1.073)%2*walkTime;
  layer.insertAdjacentHTML('beforeend',`<g class="pedestrian">
    <g transform="scale(${scale})">
      <ellipse cx="1" cy="10" rx="6.8" ry="1.8" fill="#11342e" opacity=".16"/>
      <g class="figure" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path stroke="#46616b" stroke-width="3"/>
        <path stroke="${legs}" stroke-width="3.2"/>
        <g class="upper">
          <path stroke="${skin}" stroke-width="2.6"/>
          <path fill="${shirt}" stroke="#fff" stroke-width=".72" d="M-4 2l.4-6Q-3-7 .2-7Q4-7 4-4L3 2Q0 3-4 2Z"/>
          <path stroke="${skin}" stroke-width="2.6"/>
          <path stroke="${shirt}" stroke-width="3.1"/>
          ${index%3===1?'<circle cx="-3.2" cy="-10.8" r="2.4" fill="'+hair+'"/>':''}
          <circle cx="1" cy="-8.5" r="3.5" fill="${skin}"/>
          <path fill="${hair}" d="M-2-6Q-5-11 0-12.5Q4-13 4.6-9.7L1-9.6Q0-7-2-6Z"/>
        </g>
      </g>
    </g>
  </g>`);
  const node=layer.lastElementChild,figure=node.querySelector('.figure'), upper=node.querySelector('.upper');
  const [rear,front,arm,,forearm,sleeve,hairstyle]=figure.querySelectorAll('path');
  const face=upper.querySelector('circle:last-of-type');
  const profile=hairstyle.getAttribute('d');
  let heading;
  function pose(seconds) {
    const clock=(seconds+offset)%(2*half), reverse=clock>=half, t=clock%half;
    // Accelerate from rest, then slow down over the final step.
    const ramp=Math.min(.32,walkTime/4), remaining=Math.max(0,walkTime-t);
    const travel=t<ramp?t*t/(2*ramp):remaining<ramp?walkTime-ramp-remaining*remaining/(2*ramp):t-ramp/2;
    const distance=length*travel/(walkTime-ramp);
    let d=reverse?length-distance:distance;
    let segment=path[0];
    for(const part of path){
      segment=part;
      if(d<=part.length)break;
      d-=part.length;
    }
    const {x0,y0,dx,dy,length:span}=segment;
    const progress=Math.min(1,d/span);
    const direction=(reverse?-1:1)*Math.sign(dx||dy);
    const facing=dx?direction:direction*2;
    if(heading!==facing){
      heading=facing;
      figure.setAttribute('transform',dx && direction<0?'scale(-1 1)':'scale(1 1)');
      face.setAttribute('cx',dx?1:0);
      hairstyle.setAttribute('d',dx?profile:direction<0
        ?'M-3-6Q-5-13 0-13Q5-13 3-6Q0-4-3-6Z'
        :'M-3.5-8Q-4-13 0-13Q4-13 3.5-8L1-10Q-1-9-3.5-8Z');
    }
    const swing=Math.min(1,Math.max(0,Math.min(t,walkTime-t)*4));
    const step=Math.cos(distance*Math.PI/650)*swing;
    const lift=Math.sin(distance*Math.PI/650)*swing;
    const reach=(dx?4.1:.75)*step;
    const x=x0+dx*progress,y=y0+dy*progress;
    node.setAttribute('transform','translate('+x+' '+y+')');
    upper.setAttribute('transform','translate(0 '+(-Math.abs(lift)*.65)+')');
    rear.setAttribute('d',`M1 1Q${2-reach/2} 5 ${1.2-reach} ${9-2*Math.max(0,-lift)}`);
    front.setAttribute('d',`M-1 1Q${1+reach/2} 5 ${reach-1.2} ${9-2*Math.max(0,lift)}`);
    arm.setAttribute('d',`M2-4l${1+reach*.6} 3 ${reach*.48} 3`);
    forearm.setAttribute('d',`M-2-4l${-1-reach*.66} 3 ${1-reach*.52} 3`);
    sleeve.setAttribute('d',`M-2-4l${-1-reach*.66} 3`);
    return {x,y};
  }
  return pose;
}

// Use a single clock across redraws. Stop it when the layout is out of view,
// a modal covers it, or the guided tour is showing its own walking marker.
const peopleButton=$('peopleToggle');
let peoplePlaying=!calm, peopleVisible=false, peopleFrame=0, peopleTime=0, lastStep=0, people=[];
let labels=[],animateSeats;
function drawPeople() {
  animateSeats?.(peopleTime);
  const moving=people.map(pose=>pose(peopleTime));
  for(const {node,left,right,top,bottom} of labels){
    node.classList.toggle('crossing',moving.some(({x,y})=>x>left && x<right && y>top && y<bottom));
  }
}
function animatePeople(now) {
  if(!lastStep || now-lastStep>=32) {
    if(lastStep)peopleTime+=Math.min(now-lastStep,100)/1000;
    lastStep=now;
    drawPeople();
  }
  peopleFrame=requestAnimationFrame(animatePeople);
}
function syncPeople() {
  const run=S.n!==1 && peoplePlaying && peopleVisible && !tour && !document.hidden && !document.querySelector('dialog[open]');
  if(run && !peopleFrame)peopleFrame=requestAnimationFrame(animatePeople);
  if(!run && peopleFrame) {
    cancelAnimationFrame(peopleFrame);
    peopleFrame=lastStep=0;
  }
}
function updatePeopleControl() {
  peopleButton.setAttribute('aria-label',en?'People':'Mô phỏng người');
  peopleButton.setAttribute('aria-pressed',String(peoplePlaying));
  peopleButton.querySelector('span').textContent=en?'People':'Mô phỏng người';
  peopleButton.title=en?(peoplePlaying?'Pause people':'Animate people'):(peoplePlaying?'Tạm dừng chuyển động':'Bật chuyển động');
  syncPeople();
}
function placePeople(l) {
  if(l.home) {
    people=[];
    labels=[];
    animateSeats=null;
    syncPeople();
    return;
  }
  const svg=$('svg').querySelector('svg');
  const layer=svg.cloneNode(false);
  layer.setAttribute('class','peopleLayer');
  layer.removeAttribute('role');
  layer.removeAttribute('aria-label');
  layer.setAttribute('aria-hidden','true');
  svg.after(layer);
  const zoom=Math.max(.001,svg.getScreenCTM().a);
  const size=Math.min(innerWidth<=760?16:22,Math.max(14,zoom*1370));
  const scale=size/24/zoom;
  labels=[...svg.querySelectorAll('.z > .lab')].map(node=>{
    const b=node.getBBox(), y=b.y+Number(node.parentNode.dataset.offset);
    return {node,left:b.x-7*scale,right:b.x+b.width+7*scale,top:y-12*scale,bottom:y+b.height+12*scale};
  });
  const count=S.n<=30?3:S.n<=50?4:S.n<=100?5:6;
  animateSeats=seatPeople(layer,l.occupants);
  people=peopleRoutes(l,count).map(({points},i)=>makeVisitor(layer,points,i,scale));
  drawPeople();
  updatePeopleControl();
}
peopleButton.onclick=()=>{
  peoplePlaying=!peoplePlaying;
  updatePeopleControl();
};
window.addEventListener('motionchange',()=>{
  peoplePlaying=!calm;
  updatePeopleControl();
});
document.addEventListener('visibilitychange',syncPeople);
const dialogWatcher=new MutationObserver(syncPeople);
for(const dialog of document.querySelectorAll('dialog'))dialogWatcher.observe(dialog,{attributes:true,attributeFilter:['open']});
if('IntersectionObserver' in window) {
  const observer=new IntersectionObserver(([entry])=>{
    peopleVisible=entry.isIntersecting;
    syncPeople();
  });
  observer.observe($('svg'));
} else peopleVisible=true;

// A walking marker is kept legible in screen space. Its centre follows the
// dimensioned path, and the layer is removed before making a quote.
function createWalker(svg) {
  svg.insertAdjacentHTML('beforeend',`<g class="peopleFlow" pointer-events="none" aria-hidden="true">
    <path class="walkPath" stroke="#126653" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 6" vector-effect="non-scaling-stroke" fill="none"/>
    <g class="walker">
      <g class="walkerMarker" stroke-linecap="round" stroke-linejoin="round">
        <circle r="15" fill="#dfffab" stroke="#fff" stroke-width="4"/>
        <circle r="15" fill="none" stroke="#175543" stroke-width="1.3"/>
        <g class="person" fill="none" stroke="#143c33" stroke-width="2.5">
          <circle cx="2" cy="-8.5" r="2.45" fill="#143c33" stroke="none"/>
          <path class="backLeg" d="M-1 2L-3 6L-7 9"/>
          <path class="frontLeg" d="M-1 2L3 5L5 10"/>
          <path class="backArm" d="M1-4L-4-2L-6 2"/>
          <path class="frontArm" d="M1-4L4 0L7 1"/>
          <path d="M1-4L-1 2" stroke-width="4.5"/>
        </g>
      </g>
    </g>
  </g>`);
  const layer=svg.lastElementChild, path=layer.querySelector('path'), body=layer.querySelector('.walker');
  const person=layer.querySelector('.person'), marker=layer.querySelector('.walkerMarker');
  const [backLeg,frontLeg,backArm,frontArm]=person.querySelectorAll('path');
  const unit=(innerWidth<=760 ? .8 : 1)/Math.max(.001,svg.getScreenCTM().a);
  marker.setAttribute('transform','scale('+unit+')');
  let frame,elapsed=0,duration=0,total=0,lastTime,facing=1;
  function drawFrame(progress){
    const distance=progress*total, p=path.getPointAtLength(distance);
    const a=path.getPointAtLength(Math.max(0,distance-230)), b=path.getPointAtLength(Math.min(total,distance+230));
    if(Math.abs(a.x-b.x)>1)facing=b.x>a.x?1:-1;
    body.setAttribute('transform','translate('+p.x+' '+p.y+')');
    const stride=progress===1?1:Math.cos(elapsed*.009);
    const lift=1-stride*stride;
    person.setAttribute('transform','scale('+facing+' 1) translate(0 '+(-lift*.7)+')');
    backLeg.setAttribute('d',`M-1 2l${-2*stride+lift} 4 ${-3*stride-2*lift} ${4-lift}`);
    frontLeg.setAttribute('d',`M-1 2l${3*stride+lift} 3 ${2*stride-lift} 5`);
    backArm.setAttribute('d',`M1 -4l${-4*stride} 2 ${-2*stride} 4`);
    frontArm.setAttribute('d',`M1 -4l${3*stride} 4 ${3*stride} 1`);
  }
  function tick(now){
    elapsed+=Math.max(0,now-lastTime);
    lastTime=now;
    const t=Math.min(1,elapsed/duration);
    // Soft start and stop, constant pace in the aisle.
    drawFrame((t<.1?5*t*t:t>.9?.9-5*(1-t)**2:t-.05)/.9);
    if(t<1)frame=requestAnimationFrame(tick);
  }
  return {
    move(points,paused,animate){
      cancelAnimationFrame(frame);
      path.setAttribute('d','M'+points.map(p=>p.join(' ')).join(' L'));
      total=path.getTotalLength();
      duration=Math.min(3500,Math.max(1600,total/7));
      elapsed=0;
      if(!animate||paused||!total){elapsed=duration;drawFrame(1);}
      else {drawFrame(0);lastTime=performance.now();frame=requestAnimationFrame(tick);}
      return animate?duration+1400:3600;
    },
    pause(value){
      cancelAnimationFrame(frame);
      if(!value && elapsed<duration){lastTime=performance.now();frame=requestAnimationFrame(tick);}
    },
    remove(){cancelAnimationFrame(frame);layer.remove();}
  };
}

function toggleTour(button,svg) {
  if(tour) {stopTour();return;}
  const overview = button.id==='tourOverview';
  const {stops,route}=circulation(LAY);
  const keys=stops.map(stop=>stop.key);
  if(!keys.length) return;
  const host = overview ? $('overview').querySelector('header') : button.parentElement;
  const controls = document.createElement('div');
  controls.className='walk';
  controls.innerHTML=en?'<div role="status"></div><div class="walkBtns"><button aria-label="Previous zone">‹</button><button>Pause</button><button aria-label="Next zone">›</button></div>':'<div role="status"></div><div class="walkBtns"><button aria-label="Khu trước">‹</button><button>Tạm dừng</button><button aria-label="Khu tiếp theo">›</button></div>';
  host.classList.add('walking');
  host.prepend(controls);
  const [prev,pause,next] = controls.querySelectorAll('button');
  const q = LAY.q;
  const units=(n,label)=>n+' '+label+(n===1?'':'s');
  const info = en ? {work:units(S.n,'workstation'),meet:units(q.meet,'room')+' · '+units(q.meet*LAY.seats,'seat'),train:units(q.train,'table')+' · '+units(q.train*2,'seat'),focus:units(q.focus,'focus seat'),phone:units(q.phone,'booth')+(S.leftSide===null?'':S.leftSide?' · left':' · right'),lounge:units(q.lounge,'meeting booth'),pantry:units(q.pantry,'table')+' · '+units(q.pantry*4,'seat')} : {work:S.n+' chỗ làm việc',meet:q.meet+' phòng · '+(q.meet*LAY.seats)+' chỗ',train:q.train+' bàn · '+q.train*2+' chỗ',focus:q.focus+' chỗ cá nhân',phone:q.phone+' buồng'+(S.leftSide===null?'':S.leftSide?' · bên trái':' · bên phải'),lounge:q.lounge+' cụm trao đổi',pantry:q.pantry+' bàn · '+q.pantry*4+' chỗ'};
  const gallery=document.createElement('div');
  gallery.className='tourGallery';
  (overview?svg.closest('.overview-body'):svg.closest('.stage')).append(gallery);
  const state = tour = {button,controls,host,svg,gallery,animations:[],index:0,paused:false};
  button.textContent = tr('Kết thúc');
  button.setAttribute('aria-pressed','true');
  svg.classList.add('touring');
  syncPeople();
  if (overview) {
    $('overview').scrollTop=0;
    $('overviewMap').classList.remove('zoom');
    $('overviewMap').querySelector('button').textContent=tr('Phóng to sơ đồ');
  }
  state.animateWalk=!calm;
  if(calm){
    const motion=document.createElement('button');
    motion.className='walkMotion';
    motion.type='button';
    motion.textContent=en?'Animate walk':'Bật chuyển động';
    motion.onclick=()=>{
      state.animateWalk=true;
      state.paused=false;
      pause.textContent=tr('Tạm dừng');
      state.hold=state.walker.move(state.path,false,true);
      motion.remove();
      schedule();
    };
    controls.append(motion);
  }
  // Keep the active room occupied on both tours. Leave the guide's route clear.
  state.guests=document.createElementNS(svg.namespaceURI,'g');
  state.guests.setAttribute('aria-hidden','true');
  state.guests.setAttribute('pointer-events','none');
  svg.append(state.guests);
  state.walker=createWalker(svg);
  function schedule(){
    clearTimeout(state.timer);
    if (!state.paused) state.timer=setTimeout(()=>{
      if (tour!==state) return;
      if(state.index===keys.length-1) stopTour();
      else show(state.index+1);
    },state.hold);
  }
  function show(index) {
    const nextStop=stops[index];
    state.path=route(state.stop,nextStop);
    state.hold=state.walker.move(state.path,state.paused,state.animateWalk);
    state.stop=nextStop;
    state.index=index;
    const key=keys[index];
    state.guests.innerHTML=LAY.occupants.map((seat,i)=>seat.zone===key?seatedFigure(seat,i):'').join('');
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
    state.walker.pause(state.paused);
    pause.textContent=state.paused?tr('Tiếp tục'):tr('Tạm dừng');
    schedule();
  };
  prev.onclick=()=>show((state.index+keys.length-1)%keys.length);
  next.onclick=()=>show((state.index+1)%keys.length);
  show(0);
  // The first step changes both the navigation height and the stage. Measure
  // them together after the new layout, before aligning the tour in the viewport.
  if (!overview) requestAnimationFrame(()=>{
    if (tour !== state) return;
    const stage = svg.closest('.stage');
    const bar = $('bar');
    const bottom = innerHeight - (getComputedStyle(bar).position==='fixed' ? bar.offsetHeight : 0);
    const top = host.getBoundingClientRect().top;
    if (top<0 || stage.getBoundingClientRect().bottom>bottom) {
      window.scrollTo({top:window.scrollY+top,behavior:calm || innerWidth<=760?'instant':'smooth'});
    }
  });
}
$('tourPlan').onclick = e=>toggleTour(e.currentTarget,$('svg').querySelector('svg'));
$('tourOverview').onclick = e=>toggleTour(e.currentTarget,$('overviewMap').querySelector('svg'));
$('overview').addEventListener('close',stopTour);

function quantityControl(r) {
  const label=esc(title(r.id)), id=esc(r.id);
  const zones=S.n===1?[]:Object.keys(KEY).filter(z=>S.pick[KEY[z]].includes(r.id));
  const max=r.extra?9999:S.n===1?1:zones.length?r.q+zones.reduce((total,z)=>total+MAX[z]-LAY.q[z],0):(r.base??r.q)+300;
  return `<div class="qtyControl">
    <button type="button" data-step="-1" aria-label="${en?'Decrease':'Giảm'} ${label}" ${r.q<=0?'disabled':''}>−</button>
    <input class="q" type="number" min="0" max="${max}" inputmode="numeric" value="${r.q}" data-id="${id}" aria-label="${tr('Số lượng')} ${label}"/>
    <button type="button" data-step="1" aria-label="${en?'Increase':'Tăng'} ${label}" ${r.q>=max?'disabled':''}>+</button>
  </div>`;
}
let reference=null;
function budgetView(t,none,areaM2) {
  const suggestions=S.n===1?HOME_SUGGEST:SUGGEST;
  const demo=Object.keys(suggestions).every(k=>S.pick[k].length===1 && S.pick[k][0]===suggestions[k][0])
    && ![S.own,S.extra,S.q,finishes].some(o=>Object.keys(o).length);
  $('startBlank').hidden=!demo;
  $('budgetLabel').textContent=demo?(en?'Sample estimate':'Dự toán mẫu'):(en?'Estimated total':'Tổng tạm tính');
  if(S.n===1) $('budgetLabel').textContent=tr('Góc làm việc tại nhà');
  $('barLabel').textContent=none?'':$('budgetLabel').textContent;
  $('budgetNote').textContent=none?(en?'Choose products or try our suggestions.':'Chọn sản phẩm hoặc dùng bộ gợi ý.') : NOTE;
  const total=$('liveBudget');
  if(!calm && total.textContent && total.textContent!==TOT){
    for(const el of [total,$('perSeat'),$('perSqm'),$('bar').querySelector('.tot')]){
      play(el,[{opacity:.45,translate:'0 6px'},{opacity:1,translate:'0 0'}],340);
    }
  }
  total.textContent=TOT;
  $('perSeat').textContent=t?vnd(Math.round(t/S.n)):'—';
  $('perSqm').textContent=t && areaM2>0?vnd(Math.round(t/areaM2)):'—';
  const pin=$('pinBudget'), delta=$('budgetDelta');
  pin.disabled=!reference&&!t;
  pin.setAttribute('aria-pressed', Boolean(reference));
  $('pinLabel').textContent=reference?(en?'Unpin':'Bỏ ghim'):(en?'Pin estimate':'Ghim dự toán');
  delta.textContent='';
  if(reference){
    const diff=t-reference.total;
    const origin=vnd(reference.total)+' · '+(reference.n===1?tr('1 người'):reference.n+(en?' people':' người'));
    delta.textContent=origin+(t?'\n'+(diff===0?(en?'No change':'Không đổi'):(diff>0?(en?'Up ':'Tăng '):(en?'Down ':'Giảm '))+vnd(Math.abs(diff))):'');
    $('barLabel').textContent=t?delta.textContent.split('\n').pop():'';
  }
  pin.onclick=()=>{reference=reference?null:{total:t,n:S.n};budgetView(t,none,areaM2);};
}
// Report the same dimensions used by the illustration, including mixed selections.
function showMeasurements(l) {
  const names=en?['Team neighbourhoods','Meeting hub','Open frontage']:['Cụm làm việc','Cụm phòng họp','Không gian mở'];
  const zone=l.zones.find(z=>z.k===S.sel);
  const dim=(w,h)=>m1(w)+' × '+m1(h)+' m';
  const sizes=values=>[...new Set(values)].join(' / ');
  let room='',items='';
  if(S.sel==='work'){
    room=(l.home?(en?'Room ':'Phòng '):(en?'Office ':'Văn phòng '))+dim(l.W,l.H);
    if(!l.home || l.seq.desk.length) items=(en?'Desk ':'Bàn ')+dim(DW,DD);
  }else if(S.sel==='phone'){
    room=l.phones+(en?' phone booths':' buồng gọi');
    items=sizes(l.seq.phone.map(id=>dim(PROD[id]?.w||1000,1000)));
  }else if(zone){
    room=Z[S.sel]+' '+dim(zone.w/(zone.count||1),zone.h);
    if(S.sel==='meet'){
      items=(en?'Table ≈ ':'Bàn ≈ ')+sizes(l.seq.mtab.map(id=>dim(meetingWidth(id),1200)))+(en?' · 10 seats per room':' · 10 chỗ/phòng');
    }else if(S.sel==='train'){
      items=l.q.train+(en?' tables · ':' bàn · ')+dim(1200,600)+' · '+l.q.train*2+(en?' seats':' chỗ');
    }else if(S.sel==='focus'){
      items=(en?'Pod ':'Ghế ')+sizes(l.seq.pod.map(id=>id==='precinct-focus-lounge'?dim(820,685):dim(920,840)));
    }else if(S.sel==='lounge'){
      items='Booth '+dim(2170,1435);
    }else if(S.sel==='pantry'){
      items=(en?'Table ≈ ':'Bàn ≈ ')+sizes(l.seq.ptab.map(id=>dim(PROD[id]?.w||1000,PROD[id]?.h||1000)));
    }
  }else room=Z[S.sel]+(en?' · Not included':' · Chưa bố trí');
  $('scheme').textContent=l.home?'':names[l.style];
  $('footprint').textContent=room;
  $('furnishing').textContent=items;
}
// Keep every model in the picker available locally, including older home products.
const homeThumbnails=new Set(['sls770','sls1050','k10m','tori','at-chair','freedom','liberty','smart-chair','world-chair']);
function productImage(id) {
  if(id==='m2pro') return 'assets/arm-card-m2pro-black.png';
  const thumb=chairArt[id]?.t || PROD[id]?.t || (homeThumbnails.has(id)?'t-'+id:null);
  return thumb ? A+thumb+'.jpg' : window.tfwPlannerImages[id];
}
function photoTag(id) {
  return '<img data-model="'+esc(id)+'" src="'+esc(productImage(id))+'" alt="">';
}
function recoverPhoto(event) {
  const img=event.target, id=img.dataset?.model;
  if(!id) return;
  const backup=id==='sls470'?'assets/products/sls-670-desk-actiforce.jpg':window.tfwPlannerImages[id];
  if(backup && backup!==img.getAttribute('src') && !img.dataset.retried) {
    img.dataset.retried='1';
    img.src=backup;
    return;
  }
  img.style.visibility='hidden';
  const frame=img.closest('.im');
  if(frame) frame.dataset.unavailable=en?'Image unavailable':'Chưa tải được ảnh';
}
function budgetThumbnail(id) {
  const src=productImage(id);
  return src && (src.startsWith('assets/') || (S.n===1 && homeSlot(id))) ? photoTag(id) : '<i></i>';
}
const subtotal=items=>items.reduce((sum,r)=>sum+(r.p||0)*r.q,0);
function budgetDescription(row) {
  return esc(row.note || PROD[row.id]?.d || '');
}
function render(compareCost=false) {
  const before=compareCost===true?subtotal(rows):null;
  document.body.classList.toggle('homeOffice', S.n===1);
  document.querySelector('.homeIntro').hidden = S.n!==1;
  document.querySelector('.officeIntro').hidden = S.n===1;
  const sizes = $('sizes');
  for (const [index, button] of [...sizes.children].entries()) {
    const selected = +button.dataset.n === S.n;
    button.setAttribute('aria-pressed', selected);
    if (selected) sizes.style.setProperty('--stop', 100 * Math.max(index-1,0) / (sizes.childElementCount - 2) + '%');
  }
  const l = LAY = draw();
  showMeasurements(l);
  $('shufflePlan').disabled=!variantMask(l);
  $('undoPlan').disabled=!previousLayouts.length;
  panel(); placePeople(l); floorPanel(l); rows = count(l).concat(floorRows(l));
  $('list').innerHTML = rows.map(r => r.floor ? `<li><img src="${esc(r.floor)}" alt=""><b>${amount(r)}</b><div><b>${esc(title(r.id))}</b><span>${esc(r.note)}</span></div><span class="p">${tr('Liên hệ báo giá')}</span></li>` : `<li id="budget-${r.id}" data-p="${r.id}">${budgetThumbnail(r.id)}${quantityControl(r)}<div><b>${esc(title(r.id))}</b><span>${budgetDescription(r)}${r.own ? tr('. Số lượng sửa tay') : ''}</span></div><span class="p">${r.p ? vnd(r.p * r.q) : tr('Liên hệ báo giá')}</span></li>`).join('');
  const t = subtotal(rows), c = rows.filter(r => !r.p && r.q).length;
  const feedback=$('costChange');
  feedback.textContent='';
  if(before!=null && before!==t) {
    feedback.textContent=(en?'Estimate ':'Dự toán ')+(t>before?'+':'−')+vnd(Math.abs(t-before));
    play(feedback,[{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],240);
  }
  const none = !rows.some(r=>r.q>0), left = Object.keys(LEFT).filter(k => !S.pick[k].length && (LEFT[k][1] === 'work' || S.on[LEFT[k][1]])).map(k => LEFT[k][0]);
  document.body.classList.toggle('none', none); each('.go', b => { b.disabled = !rows.some(r => r.q > 0); });
  $('left').textContent = none ? tr('Chưa chọn sản phẩm nào. Bấm các ô dấu cộng để chọn.') : left.length ? tr('Chưa chọn: ') + left.join(', ') + '.' : '';
  $('suggest').hidden = !left.length; $('suggest').textContent = S.n===1?(en?'Use suggested furniture':'Dùng bàn ghế gợi ý'):none ? tr('Dùng bộ gợi ý của thefirstworkshop') : tr('Điền phần còn lại theo gợi ý');
  TOT = none ? tr('Chưa chọn sản phẩm') : !t && c ? tr('Liên hệ báo giá') : vnd(t); NOTE = none ? '' : !t && c ? tr('Giá sẽ được xác nhận theo lựa chọn.') : tr('Đã gồm 10% VAT, chưa gồm vận chuyển') + (c && !none ? (en ? ` and ${c} separately quoted item${c===1?'':'s'}` : ` và ${c} mẫu báo giá riêng`) : '');
  each('.tot', e => { e.textContent = TOT; }); each('.note', e => { e.textContent = NOTE; });
  // Use the full footprint in mm, before rounding the area for display.
  budgetView(t,none,l.W*l.H/1e6);
  displayLevels();
  showLinkedItems();
}
let TOT = '', NOTE = '';
document.addEventListener('error',recoverPhoto,true);
// Fetch the small desk images while the connection used to load the plan is available.
for(const id of new Set([...zoneChoices.work[0][2],...HOME_MODELS.desk])) {
  const preview=new Image();
  preview.fetchPriority='low';
  preview.src=productImage(id);
}
const LEFT = {desk: ['bàn làm việc', 'work'], chair: ['ghế làm việc', 'work'], mtab: ['bàn họp', 'meet'], mchair: ['ghế phòng họp', 'meet'], ttab: ['bàn training', 'train'], tchair: ['ghế training', 'train'], pod: ['chỗ tập trung', 'focus'], phone: ['phonebooth', 'phone'], booth: ['booth trao đổi', 'lounge'], ptab: ['bàn pantry', 'pantry'], pchair: ['ghế pantry', 'pantry']};
$('levels').onclick=e=>{
  const button=e.target.closest('[data-level]');
  if(!button || !selectLevel(button.dataset.level)) return;
  render(true);
  if(!calm) lightZone($('svg').querySelector('svg'),'work',0,620);
};
$('undoLevel').onclick=()=>{
  if(previousLayouts.at(-1)?.workstation) $('undoPlan').click();
};
$('sizes').onclick = e => { const b = e.target.closest('[data-n]'); if (b && S.n !== +b.dataset.n) {
    clearLayoutHistory();
    const n=+b.dataset.n;
    if(n===1 || S.n===1) switchWorkspace(n);
    else { S.variant=0; S.n=n; S.q={}; S.own={}; S.split={}; }
    render();
    if (!calm) {
      buildScene($('svg').querySelector('svg'));
      $('svg').querySelector('svg').animate([{opacity:.45,transform:'scale(.97)'}, {opacity:1,transform:'scale(1)'}], {duration:320,easing:'ease-out'});
      $('size').animate([{opacity:0,transform:'translateY(5px)'}, {opacity:1,transform:'translateY(0)'}], {duration:260});
    }
  } };
const pick = e => {
  const key = e.target===$('zoneSelect') ? e.target.value : e.target.closest('[data-z]')?.dataset.z;
  if(S.n===1) {
    const id=e.target.closest('.item')?.dataset.p;
    if (id && homeSlot(id)) openPicker(homeSlot(id));
    else if (id && Object.hasOwn(HOME_EXTRAS,id)) $('homeExtras').querySelector('[data-extra="'+id+'"]')?.focus();
    return;
  }
  if (!key || !Z[key]) return;
  S.sel = key;
  render();
  if (!calm) lightZone($('svg').querySelector('svg'), S.sel, 0, 620);
};
$('sideAuto').onclick = () => moveBooths(null,S.shift);
$('sideLeft').onclick = () => { moveBooths(true,S.shift); };
$('sideRight').onclick = () => { moveBooths(false,S.shift); };
$('boothCenter').onclick = () => { moveBooths(S.leftSide,50); };
const boothShift=$('boothShift');
boothShift.oninput = () => {
  boothDragStart??=layoutSettings();
  S.shift=+boothShift.value;
  LAY=draw();
  placePeople(LAY);
  callout();
};
// Commit once per gesture. A drag back to its origin may not emit change.
boothShift.onchange=boothShift.onpointerup=boothShift.onpointercancel=boothShift.onblur=()=>{
  if(boothDragStart && boothDragStart.shift!==S.shift)rememberLayout(boothDragStart);
  boothDragStart=null;
  $('undoPlan').disabled=!previousLayouts.length;
  $('undoLevel').hidden=!previousLayouts.at(-1)?.workstation;
};
$('svg').onclick = pick; $('tabs').onclick = pick; $('zoneSelect').onchange=pick;
$('zoneCount').onclick = e => {
  const q = e.target.closest('[data-q]');
  if (!q || q.disabled) return;
  const zone = S.sel, key = KEY[zone];
  rememberLayout({...layoutSettings(), quantity:{zone,count:S.q[zone],split:S.split[key]}});
  S.q[zone] = LAY.q[zone] + Number(q.dataset.q);
  delete S.split[key];
  render(true);
  const controls = $('zoneCount');
  const next = controls.querySelector(`[data-q="${q.dataset.q}"]:not(:disabled)`) || controls.querySelector('[data-q]:not(:disabled)');
  next?.focus({preventScroll:true});
};
$('homePlacement').onclick=e=>{
  const btn=e.target.closest('[data-position]');
  if(!btn || Number(btn.dataset.position)===S.variant) return;
  rememberLayout();
  showLayout({variant:Number(btn.dataset.position)});
};
$('homeExtras').onclick=e=>{
  const id=e.target.closest('[data-extra]')?.dataset.extra;
  if(!id || !Object.hasOwn(HOME_EXTRAS,id)) return;
  if(S.extra[id]) delete S.extra[id]; else S.extra[id]=1;
  render(true);
  $('homeExtras').querySelector('[data-extra="'+id+'"]').focus({preventScroll:true});
};
const activeOptions=()=>$(S.n===1?'homeFurniture':'opts');
$('homeFurniture').onclick=$('opts').onclick = e => {
  const add = e.target.closest('[data-add]'); if (add) { openPicker(add.dataset.add); return; }
  const rm = e.target.closest('[data-rm]'); if (rm) { toggle(rm.dataset.key, rm.dataset.rm); render(); const back = activeOptions().querySelector(`[data-add="${rm.dataset.key}"]`); if (back) back.focus(); return; }
};
$('pgrid').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return;
  if(S.n===1) {
    if(!S.pick[OPEN].includes(b.dataset.id)) {toggle(OPEN,b.dataset.id); render(true);}
    $('pdlg').close();
    return;
  }
  toggle(OPEN, b.dataset.id); render(); picker(); $('pgrid').querySelector(`[data-id="${b.dataset.id}"]`).focus(); };
$('pdone').onclick = () => $('pdlg').close();
$('pdlg').onclick = e => { if (e.target === $('pdlg')) $('pdlg').close(); };
$('pdlg').onclose = () => { const key = OPEN; OPEN = null; const back = activeOptions().querySelector(`[data-add="${key}"]`) || activeOptions().querySelector('button'); if (back) back.focus(); };
$('suggest').onclick = () => { for(const [key,ids] of Object.entries(S.n===1?HOME_SUGGEST:SUGGEST)) if(!S.pick[key].length) S.pick[key]=[...ids]; render(); buildScene($('svg').querySelector('svg')); };
$('startBlank').onclick=()=>{
  clearLayoutHistory();
  for(const key of Object.keys(S.pick)) S.pick[key]=[];
  S.split={}; S.show={}; S.sel='work'; render();
  $('suggest').focus({preventScroll:true});
};
const hl = id => { $('svg').classList.toggle('dim', !!id); $('svg').querySelectorAll('.item').forEach(n => n.classList.toggle('hl', n.dataset.p === id)); };
$('list').onmouseover = e => { const li = e.target.closest('li'); hl(li && li.dataset.p); }; $('list').onmouseleave = () => hl('');
let rz, planWidth=innerWidth;
addEventListener('resize', () => {
  if (innerWidth===planWidth && innerWidth<=760) return;
  planWidth=innerWidth;
  clearTimeout(rz);
  rz=setTimeout(render,120);
});
// Cập nhật số lượng trên mặt bằng và báo giá
function changeZoneCount(id,delta) {
  // A model such as Kissen may be used in both the pantry and the meeting rooms.
  const zones=Object.keys(KEY).filter(z=>S.pick[KEY[z]].includes(id));
  if (!zones.length) return false;
  if (delta<0) zones.reverse();
  for(const z of zones){
    const key=KEY[z], counts=Object.fromEntries(S.pick[key].map(x=>[x,LAY.seq[key].filter(v=>v===x).length]));
    const change=Math.max(-counts[id],Math.min(delta,MAX[z]-LAY.q[z]));
    if(change){
      forgetZoneCounts(z);
      counts[id]+=change; S.split[key]=counts; S.q[z]=LAY.q[z]+change; delta-=change;
    }
    if(!delta) break;
  }
  return true;
}
$('list').onclick=e=>{
  const btn=e.target.closest('[data-step]');
  if(!btn) return;
  const input=btn.parentNode.querySelector('input'), step=btn.dataset.step;
  input.value=Number(input.value)+Number(step);
  input.dispatchEvent(new Event('change',{bubbles:true}));
  $('list').querySelector(`[data-id="${input.dataset.id}"]`)?.parentNode.querySelector(`[data-step="${step}"]`)?.focus({preventScroll:true});
};
$('list').onchange = e => {
  const id = e.target.dataset.id; if (!id) return;
  const row=rows.find(r=>r.id===id);
  if(!row) return;
  const base=row.base??row.q;
  const v=Math.max(0,Math.min(row.extra?9999:base+300,Math.round(+e.target.value)||0));
  if(homeSlot(id)) forgetWorkstations();
  if(row.extra){ if(v) S.extra[id]=v; else delete S.extra[id]; }
  else if(S.n===1){ if(v===0) toggle(homeSlot(id),id); }
  else if(!changeZoneCount(id,v-row.q)){
    if(v===base) delete S.own[id]; else S.own[id]=v-base;
  }
  render(); const back = $('list').querySelector(`[data-id="${id}"]`); if (back) back.focus();
};

$('add').onsubmit = e => {
  e.preventDefault(); const s = $('more').value.trim().toLowerCase(); if (!s) return;
  const ids = Object.keys(NAMES), hit = ids.find(id => NAMES[id].toLowerCase() === s) || ids.filter(id => NAMES[id].toLowerCase().includes(s))[0];
  if (!hit) { $('addMsg').textContent = tr('Không có sản phẩm này trong danh mục.'); return; }
  if (carpets[hit]) {
    $('floorPicker').open=true;
    applyCarpet(hit);
    $('floorCollections').querySelector('[aria-pressed=true]')?.focus();
    return;
  }
  const row = rows.find(r => r.id === hit && !r.extra);
  if (row) { $('addMsg').textContent = en ? `${title(hit)} is already listed. Change the quantity above.` : `${title(hit)} đã có trong danh sách, hãy sửa số lượng ở trên.`; return; }
  if(S.n===1 && homeSlot(hit)) {
    toggle(homeSlot(hit),hit);
    $('more').value='';
    $('addMsg').textContent=en?'Updated your workstation.':'Đã cập nhật góc làm việc.';
    render(true);
    return;
  }
  if(homeSlot(hit)) forgetWorkstations();
  S.extra[hit] = (S.extra[hit] || 0) + 1; $('more').value = ''; $('addMsg').textContent = en ? `Added ${title(hit)}.` : `Đã thêm ${title(hit)}.`; render();
};
const planName=()=>S.n===1?tr('Góc làm việc tại nhà'):(en?`Office for ${S.n} people`:`Văn phòng ${S.n} người`);
const quoteText = () => { const c = $('qcus').value.trim(), by = $('qby').value.trim(), tel = $('qtel').value.trim(); return [(en?'COST ESTIMATE · ':'BÁO GIÁ TẠM TÍNH · ')+planName(), $('qdate').textContent, ...(c ? [tr('Khách hàng: ') + c] : []), ...(tel ? [tr('Liên hệ: ') + tel] : []), ...(by ? [tr('Người tư vấn: ') + by] : []), '', ...rows.filter(r => r.q).map(r => `- ${amount(r)} × ${title(r.id)}${r.note && !r.extra ? ' (' + r.note + ')' : ''}: ${r.p ? vnd(r.p * r.q) : tr('liên hệ')}`), '', `${en?'Estimated total':'Tổng tạm tính'}: ${TOT} (${NOTE.toLowerCase().replace('vat', 'VAT')})`].join('\n'); };
const setMail = () => { $('mail').href = `mailto:hi@tfw.space?subject=${encodeURIComponent(tr('Báo giá tạm tính')+' · '+planName())}&body=${encodeURIComponent(quoteText())}`; };
const openQuote = () => {
  stopTour();
  prepareBulkQuote();
  $('qdate').textContent = planName()+' · '+new Date().toLocaleDateString(locale(),{dateStyle:'medium'});
  const svg = photoMap('quote'); $('qplan').replaceChildren(svg);
  const total = rows.reduce((a, r) => a + (r.p || 0) * r.q, 0), net = Math.round(total / 1.1);
  $('qrows').innerHTML = rows.filter(r => r.q).map(r => `<tr><td><b>${esc(title(r.id))}</b>${r.note && !r.extra ? `<span>${esc(r.note)}</span>` : PROD[r.id] ? `<span>${PROD[r.id].d}</span>` : ''}</td><td>${amount(r)}</td><td>${r.p ? vnd(r.p) : tr('Liên hệ')}</td><td>${r.p ? vnd(r.p * r.q) : tr('Liên hệ')}</td></tr>`).join('');
  $('qsum').innerHTML = !total ? `<strong>${tr('Liên hệ báo giá')}</strong>` : `<span>${en?'Subtotal before VAT':'Trước VAT'}</span><b>${vnd(net)}</b><span>VAT 10%</span><b>${vnd(total - net)}</b><span>${en?'Estimated total':'Tổng tạm tính'}</span><strong>${vnd(total)}</strong>`;
  setMail(); $('dlg').showModal(); $('dlg').scrollTop = 0;
};
$('qcus').oninput = $('qtel').oninput = $('qby').oninput = setMail;
// Quote personalisation is local. Only the separate, opt-in inquiry is submitted.
function toggleQuotePanel(button, panel, expanded) {
  button.setAttribute('aria-expanded',String(expanded));
  panel.hidden=!expanded;
}
$('personalize').onclick=()=>toggleQuotePanel($('personalize'),$('quoteInfo'),$('quoteInfo').hidden);
const bulkForm=$('bulkForm'), bulkToggle=$('bulkToggle'), bulkSubmit=$('bulkSubmit');
let bulkPlan, bulkRequestId, lastSentPlan;
function prepareBulkQuote() {
  const items=rows.filter(r=>r.q>0).map(r=>({
    id:r.id,quantity:r.q,unit:r.floor?'m2':'pcs',note:r.note||''
  }));
  bulkPlan={teamSize:S.n,areaM2:LAY.W*LAY.H/1e6,language:en?'en':'vi',items};
  $('bulkQuote').hidden=!items.length;
  showBulkState();
}
function showBulkState() {
  const sent=lastSentPlan===JSON.stringify(bulkPlan);
  toggleQuotePanel(bulkToggle,bulkForm,false);
  bulkToggle.closest('.bulkIntro').hidden=sent;
  $('bulkError').textContent='';
  $('bulkResult').textContent=sent ? (en?'Thank you. thefirstworkshop will contact you about B2B pricing.':'Cảm ơn bạn. thefirstworkshop sẽ liên hệ để tư vấn giá B2B.') : '';
}
bulkToggle.onclick=()=>{
  toggleQuotePanel(bulkToggle,bulkForm,bulkForm.hidden);
  if(!bulkForm.hidden) $('bulkPhone').focus();
};
bulkForm.oninput=()=>{
  bulkRequestId=null;
  $('bulkError').textContent='';
};
$('dlg').addEventListener('close',()=>{
  bulkForm.reset();
  bulkRequestId=null;
  bulkPlan=null;
});
bulkForm.onsubmit=async event=>{
  event.preventDefault();
  if(!bulkPlan?.items.length || bulkForm.hidden || bulkSubmit.disabled) return;
  const phone=$('bulkPhone').value.trim(),email=$('bulkEmail').value.trim();
  const error=$('bulkError'),plan=bulkPlan;
  function invalid(id,message) {
    error.textContent=message;
    $(id).focus();
  }
  if(!/^\+?[0-9 ().-]+$/.test(phone) || !/^\d{9,15}$/.test(phone.replace(/\D/g,'')))
    return invalid('bulkPhone',en?'Enter a valid phone number.':'Vui lòng nhập số điện thoại hợp lệ.');
  if(!$('bulkEmail').validity.valid || !/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(email))
    return invalid('bulkEmail',en?'Enter a valid email address.':'Vui lòng nhập địa chỉ email hợp lệ.');
  if(!$('bulkConsent').checked)
    return invalid('bulkConsent',en?'Please confirm your consent before sending.':'Vui lòng xác nhận đồng ý trước khi gửi.');
  error.textContent='';
  for(const field of bulkForm.elements) field.disabled=true;
  bulkSubmit.textContent=en?'Sending…':'Đang gửi…';
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);
  try {
    // Reuse the ID after a lost acknowledgement so retrying cannot create a duplicate.
    const requestId=bulkRequestId ||= crypto.randomUUID();
    const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},
      credentials:'omit',redirect:'error',signal:controller.signal,
      body:JSON.stringify({type:'plan-inquiry',requestId,contact:{phone,email},consent:true,...plan})});
    const result=await response.json();
    if(!response.ok || !result.ok || result.requestId!==requestId) throw new Error('INQUIRY_NOT_CONFIRMED');
    lastSentPlan=JSON.stringify(plan);
    if(plan===bulkPlan) {
      bulkForm.reset();
      showBulkState();
      $('bulkResult').focus();
    }
  } catch {
    if(plan===bulkPlan) error.textContent=en?'We couldn’t confirm receipt. Please try again or contact us on Zalo.':'Chưa xác nhận được yêu cầu. Vui lòng thử lại hoặc liên hệ qua Zalo.';
  } finally {
    clearTimeout(timer);
    for(const field of bulkForm.elements) field.disabled=false;
    bulkSubmit.textContent=tr('Gửi yêu cầu');
  }
};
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
    const row = rows.find(r=>r.id===id && (!r.extra || r.shown) && !r.floor && r.q);
    if (!row) continue;
    const key = k + ':' + id, z = zones.find(a=>a.k===k && a.y===Number(node.closest('[data-z]').dataset.offset));
    const [x,y] = node.getAttribute('transform').match(/-?[\d.]+/g).map(Number);
    if (!groups.has(key)) groups.set(key,{id,k,x,y:y+(z?.y||0),upper:z && !z.y,points:[],n:0,own:false});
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
        <image href="${esc(productImage(p.id))}" x="4" y="4" width="92" height="92"/>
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
  zoom.textContent = tr('Phóng to sơ đồ');
  zoom.onclick = () => { zoom.textContent = $('overviewMap').classList.toggle('zoom') ? tr('Thu nhỏ') : tr('Phóng to sơ đồ'); };
  $('overviewMap').append(zoom);
  $('overviewInfo').textContent = (S.n===1?tr('Góc làm việc tại nhà')+' · ':S.n + tr(' người · ')) + $('size').textContent;
  $('overviewCount').textContent = tr('Sản phẩm đã chọn (') + selected.length + ')';
  $('overviewItems').replaceChildren(...selected.map(r => {
    const li = document.createElement('li');
    const src = r.floor || productImage(r.id);
    const info = r.note || PROD[r.id]?.d || '';
    li.innerHTML = '<img alt=""><div><b>' + esc(title(r.id)) + '</b><small>' + esc(info) +
      (r.own ? tr(' · Số lượng sửa tay') : '') + '</small><span>' +
      (r.p ? vnd(r.p * r.q) : tr('Liên hệ báo giá')) + '</span></div><strong>' + (r.floor ? amount(r) : '× ' + r.q) + '</strong>';
    const img = li.querySelector('img');
    if(r.floor) img.onerror = () => { img.style.visibility = 'hidden'; };
    else img.dataset.model=r.id;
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
const visibleTotals=new Set();
const watchTotals=new IntersectionObserver(entries=>{
  for(const e of entries) {
    if(e.isIntersecting) visibleTotals.add(e.target);
    else visibleTotals.delete(e.target);
  }
  $('bar').classList.toggle('hide',visibleTotals.size>0);
},{rootMargin:'0px 0px -80px'});
watchTotals.observe(document.querySelector('.total'));
watchTotals.observe($('liveBudget'));
$('close').onclick = () => $('dlg').close();
$('zalo').onclick = () => { navigator.clipboard?.writeText(quoteText()).then(() => { $('sent').textContent = tr('Đã chép nội dung. Dán vào khung chat Zalo của thefirstworkshop để gửi.'); }, () => { $('sent').textContent = tr('Trình duyệt không cho chép tự động. Hãy bấm Sao chép rồi dán vào Zalo.'); }); };
$('print').onclick = () => window.print();
$('copy').onclick = async () => { let ok = true; try { await navigator.clipboard.writeText(quoteText()); } catch (x) { ok = false; } $('copy').textContent = ok ? tr('Đã sao chép') : tr('Chưa sao chép được'); setTimeout(() => { $('copy').textContent = tr('Sao chép'); }, 1800); };
// Group by zone and model so the same product in two rooms never swaps places.
function furniturePositions(){
  const nodes=$('svg').querySelectorAll('.item');
  if(nodes.length>160) return null;
  const groups=new Map();
  for(const node of nodes){
    const id=node.closest('.z').dataset.z+'/'+node.dataset.p;
    if(!groups.has(id))groups.set(id,[]);
    groups.get(id).push({node,matrix:node.getScreenCTM()});
  }
  return groups;
}
function settleFurniture(before){
  const after=before && furniturePositions();
  if(!after) return buildScene($('svg').querySelector('svg'));
  play($('svg').querySelector('.peopleLayer'),[{opacity:0},{opacity:1}],260,215);
  for(const [key,items] of after){
    const previous=before.get(key);
    items.forEach(({node,matrix},index)=>{
      const old=previous?.[index]?.matrix;
      if(!old || !matrix) return;
      const {x,y}=new DOMPoint(old.e,old.f).matrixTransform(matrix.inverse());
      const distance=Math.hypot(x,y);
      if(distance<1) return;
      // Keep the movement local even if a room moves across the whole floor.
      const fraction=Math.min(1,1400/distance);
      play(node.querySelector('.model'),[
        {opacity:fraction,transform:`translate(${x*fraction}px,${y*fraction}px) scale(.95)`},
        {opacity:1,transform:'translate(0,0) scale(1)'}
      ],390,100*index/items.length);
    });
  }
}
function showLayout({quantity,...settings}) {
  const before=calm?null:furniturePositions();
  if(quantity){
    const {zone,count,split}=quantity;
    if(count==null) delete S.q[zone]; else S.q[zone]=count;
    if(split) S.split[KEY[zone]]=split; else delete S.split[KEY[zone]];
  }
  Object.assign(S,settings);
  render(Boolean(quantity));
  if(!calm) settleFurniture(before);
}
for(const button of [$('clusters'),$('rowsMode')]) button.onclick=()=>{
  const clustered=button.id==='clusters';
  if(clustered===S.clustered)return;
  rememberLayout();
  showLayout({clustered});
};
$('shufflePlan').onclick=()=>{
  const next=shuffleVariant(LAY,S.variant);
  if(next===S.variant) return;
  rememberLayout();
  showLayout({variant:next});
};
$('undoPlan').onclick=()=>{
  const prior=previousLayouts.pop();
  if(!prior) return;
  if(prior.workstation) {
    restoreWorkstation(prior.workstation);
    render(true);
    return;
  }
  if(prior.deskFinish) applyDeskFinish(prior.deskFinish);
  else showLayout(prior);
};
function applyPlanLanguage(){
  document.documentElement.lang=en?'en':'vi';
  $('planLang').textContent=en?'VI':'EN';
  $('planLang').setAttribute('aria-label',en?'Switch to Vietnamese':'Chuyển sang tiếng Anh');
  bindings.forEach(apply=>apply());
  $('addMsg').textContent='';
  for(const id of ['tourOverview','tourPlan']) $(id).textContent=tr('Mô phỏng');
  each('#tabs button', button => {
    const k = button.dataset.z;
    button.querySelector('.zoneName').textContent = Z[k];
    button.title = Z[k];
  });
  $('zoneSelect').replaceChildren(...Object.entries(Z).map(([key,name])=>new Option(name,key)));
  $('undoPlan').title=tr('Hoàn tác');
  $('copy').textContent=tr('Sao chép');
  $('calls').dataset.key='reset';
  $('cat').innerHTML = Object.keys(NAMES).filter(id=>!carpets[id]).map(id => `<option value="${esc(NAMES[id])}">${price(id) ? vnd(price(id)) : tr('Liên hệ')}</option>`).join('');
  render();
}
for(const p of Object.values(PROD)) bindText(p,'d');
for(const id of Object.keys(Z)) bindText(Z,id);
for(const id of Object.keys(NAMES)) {
  bindText(NAMES,id);
  if(NAMES[id].endsWith(' — With headrest')){
    const original=NAMES[id];
    bindings.push(()=>{NAMES[id]=en?original:original.replace(' — With headrest',' · Có tựa đầu');});
  }
}
for(const item of Object.values(LEFT)) bindText(item,0);
$('planLang').onclick=()=>{
  en=!en;
  try {localStorage.setItem('tfw-language',en?'en':'vi');} catch {}
  applyPlanLanguage();
};
const params=new URLSearchParams(location.search);
const teamSize=Number(params.get('team'));
if(Object.hasOwn(SIZES,teamSize)) S.n=teamSize;
for(const [key,ids] of Object.entries(S.n===1?HOME_SUGGEST:SUGGEST)) S.pick[key]=[...ids];
const linkedItems=loadProductLink(params);
if(location.hash==='#floorPicker') floorPicker.open=true;
applyPlanLanguage();
buildScene($('svg').querySelector('svg'));
})();
