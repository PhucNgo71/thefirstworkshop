/* Keep the catalogue, comparison and detail pages on the same VAT-inclusive prices. */
(() => {
  const zones = {
    work: {
      categories: ['Seatings', 'Storage Solutions', 'Monitor Arm & Docking', 'Accessories', 'System Furniture'],
      include: ['activity-stool', 'jac-chairs'],
      exclude: ['kissen-folding', 'confair-folding-table', 'graph-table', 'meeting', 'shirly', 'teddy-tables']
    },
    meet: {
      include: ['lux', 'confair-folding-table', 'graph-table', 'graph-chair', 'intra-chair', 'meeting', 'shirly',
        'kissen', 'kissen-folding', 'framery-four', 'framery-six', 'dpod3', 'precinct-meet-booth', 'niro',
        'anchor', 'daeha-dm3-500', 'jac', 'jac-chairs', 'occo', 'dress01', 'dress04', 'dress05', 'dress06']
    },
    focus: {
      categories: ['Smart Pods', 'Acoustic Wall Panel'],
      include: ['precinct-focus-workpod', 'precinct-focus-lounge', 'precinct-pod-fixed-height',
        'simpl-screens', 'precinct-screens', 'screen-fabric-1400']
    },
    connect: {
      categories: ['Loose Furniture'],
      include: ['teddy-tables', 'lux', 'kissen'],
      exclude: ['precinct-focus-workpod', 'precinct-focus-lounge']
    },
    finish: {categories: ['Flooring Solutions', 'Glass Partition', 'Acoustic Wall Panel']},
    home: {
      categories: ['Seatings', 'Storage Solutions', 'Monitor Arm & Docking', 'Accessories'],
      include: ['sls470', 'sls-470-pro', 'sls770', 'sls1050', 'fa5c-d-rectangle'],
      exclude: ['intra-chair', 'graph-chair', 'cableriser', 'cabletray']
    }
  };
  const categories = {
    'Smart Pods': ['Buồng cách âm', 'Smart pods'],
    'Loose Furniture': ['Nội thất rời', 'Loose furniture'],
    'Storage Solutions': ['Tủ và kệ', 'Storage'],
    'System Furniture': ['Nội thất hệ thống', 'System furniture'],
    Seatings: ['Ghế văn phòng', 'Seating'],
    'Monitor Arm & Docking': ['Tay màn hình và đế kết nối', 'Monitor arms & docking'],
    'Glass Partition': ['Vách kính', 'Glass partitions'],
    'Flooring Solutions': ['Thảm văn phòng', 'Flooring'],
    'Acoustic Wall Panel': ['Tấm tiêu âm', 'Acoustic wall panels'],
    Accessories: ['Phụ kiện', 'Accessories']
  };
  const spaces = {
    work: ['Làm việc', 'Work'], meet: ['Họp và đào tạo', 'Meet'], focus: ['Tập trung', 'Focus'],
    connect: ['Gặp gỡ và nghỉ ngơi', 'Connect'], finish: ['Vật liệu hoàn thiện', 'Finish'],
    home: ['Làm việc tại nhà', 'Home office']
  };
  const ranges = {
    listed: ['Có giá niêm yết', 'Prices shown'], quote: ['Liên hệ báo giá', 'Price on request'],
    low: ['Dưới 5 triệu ₫', 'Under 5 million ₫'],
    mid: ['Từ 5 đến dưới 10 triệu ₫', '5 to under 10 million ₫'],
    high: ['Từ 10 đến dưới 20 triệu ₫', '10 to under 20 million ₫'],
    premium: ['Từ 20 triệu ₫', '20 million ₫ and up']
  };
  const normalize = text => String(text).normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
  const brandName = (value='') => {
    const label = value.split(' · ')[0].trim();
    if (/^tfw( collection)?$/i.test(label)) return 'thefirstworkshop';
    return label === 'HÅG / Flokk' ? 'Flokk' : label;
  };
  function matchesSpace(p, space) {
    const zone = zones[space];
    return !space || !!zone && !zone.exclude?.includes(p.id) &&
      (zone.categories?.includes(p.scope) || !!zone.include?.includes(p.id));
  }
  function matchesPrice(p, range) {
    if (!range) return true;
    if (range === 'quote') return p.contactOnly;
    if (p.contactOnly) return false;
    if (range === 'listed') return true;
    const millions = p.price / 1e6;
    return range === (millions < 5 ? 'low' : millions < 10 ? 'mid' : millions < 20 ? 'high' : 'premium');
  }
  function matches(p, meta, selected, search) {
    return (!selected.brand || meta.brand === selected.brand) &&
      matchesPrice(p,selected.price) && matchesSpace(p,selected.space) &&
      search.every(term => meta.terms.includes(term));
  }
  function toggleSelection(ids, id) {
    if (ids.includes(id)) return ids.filter(value => value !== id);
    return ids.length < 3 ? [...ids,id] : ids;
  }

  const catalog = new Map(products.map(p => {
    const source = {...window.productDetails?.[p.id],...manufacturerOverrides[p.id],...window.productGalleryOverrides?.[p.id]};
    const brand = brandName(source.brand);
    const terms = normalize([p.name, brand, source.brand, p.scope, ...(categories[p.scope] || []),
      p.detail, translatedText(p.detail || ''), source.productType, translatedText(source.productType || '')].join(' '));
    return [p.id,{p,source,brand,terms,image:armCardImages[p.id]||p.image}];
  }));
  const brands = [...new Set([...catalog.values()].map(item=>item.brand).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  const byId = id => document.getElementById(id);
  const shop = byId('shop'), bar = shop.querySelector('.collection-toolbar'), group = bar.querySelector('.filters');
  const grid = byId('productGrid'), count = byId('productCount');
  const escapeText = value => String(value).replace(/[&<>"']/g, char =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  let english, comparing=false, chosen=[];
  const state = {brand:'',price:'',space:'',query:''};
  const tr = (vi,en) => english ? en : vi;
  const categoryName = id => categories[id] ? tr(...categories[id]) : tr('Tất cả danh mục','All categories');
  const icons={
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    search:'M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM15.5 15.5 21 21',
    sliders:'M3 7h4m4 0h10M3 17h10m4 0h4M7 4h4v6H7zM13 14h4v6h-4z',
    compare:'M12 3v18M8 6H3v12h5m8-12h5v12h-5',
    chevron:'m6 9 6 6 6-6', close:'M6 6l12 12m0-12L6 18', check:'m4 13 5 5L20 6'
  };
  const icon = name => '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>';
  const labelButton = (id,image) => '<button id="'+id+'" type="button" data-localized>'+icon(image)+'<span></span></button>';
  const buttonText = (node,text) => node.querySelector('span').textContent=text;
  bar.classList.add('discovery');
  bar.insertAdjacentHTML('afterbegin',
    labelButton('dcCategories','grid') +
    '<label class="dcSearch" data-localized>'+icon('search')+'<input type="search" id="dcQuery" autocomplete="off"></label>' +
    labelButton('dcFilters','sliders') + labelButton('dcCompare','compare'));
  group.id='dcCategoryList';
  group.dataset.localized='';
  const category=byId('dcCategories'), filters=byId('dcFilters'), compare=byId('dcCompare'), query=byId('dcQuery');
  category.insertAdjacentHTML('beforeend',icon('chevron'));
  category.after(group);
  category.setAttribute('aria-controls',group.id);
  category.setAttribute('aria-expanded','false');
  group.hidden=true;
  count.setAttribute('role','status');
  bar.insertAdjacentHTML('beforeend',
    '<div id="dcFields" data-localized hidden>' +
      ['space','brand','price'].map(key=>'<label><span></span><select name="'+key+'"></select></label>').join('') +
      '<button type="button" class="dcReset"></button></div>' +
    '<div id="dcChips" data-localized></div>');
  bar.insertAdjacentHTML('afterend','<div id="dcEmpty" data-localized hidden><p></p><button type="button" class="dcReset"></button></div>');
  const fields=byId('dcFields'), chips=byId('dcChips'), empty=byId('dcEmpty');
  filters.setAttribute('aria-controls',fields.id);
  filters.setAttribute('aria-expanded','false');

  document.body.insertAdjacentHTML('beforeend',
    '<aside class="compareTray" data-localized hidden>' +
      '<span role="status"></span><div class="dcPicks"></div>' +
      '<button type="button" class="dcOpen"></button><button type="button" class="dcClose">'+icon('close')+'</button>' +
    '</aside>' +
    '<dialog class="compareView" aria-labelledby="dcTitle" data-localized>' +
      '<header><h2 id="dcTitle"></h2><button type="button" class="dcClose">'+icon('close')+'</button></header>' +
      '<div class="dcTable"></div>' +
    '</dialog>');
  const tray=document.querySelector('.compareTray'), dialog=document.querySelector('.compareView');
  const openComparison=tray.querySelector('.dcOpen');

  function setCategories(open) {
    group.hidden=!open;
    category.setAttribute('aria-expanded',String(open));
  }
  category.onclick=()=>setCategories(group.hidden);
  group.addEventListener('click', event=>{
    if(event.target.closest('.filter')) {
      setCategories(false);
      category.focus({preventScroll:true});
    }
  });
  function closeOutside(event) {
    if(!group.hidden && !category.contains(event.target) && !group.contains(event.target)) setCategories(false);
  }
  document.addEventListener('click',closeOutside);
  document.addEventListener('focusin',closeOutside);
  document.addEventListener('keydown', event=>{
    if(event.key==='Escape' && !group.hidden){
      setCategories(false);
      category.focus({preventScroll:true});
    }
  });
  filters.onclick=()=>{
    fields.hidden=!fields.hidden;
    filters.setAttribute('aria-expanded',String(!fields.hidden));
  };
  fields.onchange=event=>{
    const el=event.target;
    if(el.matches('select')) {
      state[el.name]=el.value;
      renderProducts();
    }
  };
  query.oninput=()=>{
    state.query=query.value;
    renderProducts();
  };
  function setState(next) {
    Object.assign(state,{brand:'',price:'',space:'',query:''},next);
    query.value=state.query;
    group.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.filter==='all'));
    renderProducts('all');
  }
  function reset(){
    setState({});
    category.focus({preventScroll:true});
  }
  fields.querySelector('.dcReset').onclick=empty.querySelector('.dcReset').onclick=reset;
  chips.onclick=event=>{
    const button=event.target.closest('button');
    if(!button) return;
    if(!button.dataset.clear) return reset();
    state[button.dataset.clear]='';
    query.value=state.query;
    renderProducts();
    filters.focus({preventScroll:true});
  };
  function showSpace(key, ids=[]) {
    if(!Object.hasOwn(zones,key)) return;
    const zone=zones[key];
    if (ids.length) recommendations[key]=ids;
    const extras=ids.filter(id=>catalog.has(id) && !matchesSpace(catalog.get(id).p,key));
    if(extras.length) zone.include=[...(zone.include||[]),...extras];
    fields.hidden=true;
    filters.setAttribute('aria-expanded','false');
    setCategories(false);
    setState({space:key});
  }
  const recommendations = {home:['niro','sls470','m2pro']};
  function searchCatalog(list,query) {
    const terms=normalize(query).split(' ').filter(Boolean);
    return list.filter(p => terms.every(term => catalog.get(p.id)?.terms.includes(term)));
  }
  function filter(list) {
    const terms=normalize(state.query).split(' ').filter(Boolean);
    const result=list.filter(p=>matches(p,catalog.get(p.id),state,terms));
    const picks=recommendations[state.space];
    if(picks && activeSort==='featured'){
      const rank=id=>picks.includes(id)?picks.indexOf(id):picks.length;
      result.sort((a,b)=>rank(a.id)-rank(b.id));
    }
    return result;
  }
  function updateFilters() {
    buttonText(category,categoryName(activeFilter));
    group.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===activeFilter)));
    const selected=[];
    fields.querySelectorAll('select').forEach(select=>{
      select.value=state[select.name];
      if(select.value) selected.push([select.name,select.selectedOptions[0].textContent]);
    });
    const length=selected.length;
    buttonText(filters,tr('Bộ lọc','Filters')+(length?' · '+length:''));
    if(state.query.trim()) selected.push(['query',state.query.trim()]);
    chips.innerHTML=selected.map(([key,label])=>
      '<button type="button" data-clear="'+key+'" aria-label="'+tr('Bỏ lọc','Remove filter')+' '+escapeText(label)+'"><span>'+escapeText(label)+'</span>'+icon('close')+'</button>').join('') +
      (selected.length>1?'<button class="dcReset" type="button">'+tr('Xóa tất cả','Clear all')+'</button>':'');
  }

  function decorate() {
    const cards=grid.querySelectorAll('.product-card');
    empty.hidden=!!cards.length;
    shop.classList.toggle('dcNoResults',!cards.length);
    updateFilters();
    refreshSelection();
  }
  function syncLanguage() {
    const en=document.documentElement.lang==='en';
    if(en===english) return;
    english=en;
    const search=tr('Tìm sản phẩm, thương hiệu','Search products and brands');
    query.placeholder=search;
    query.setAttribute('aria-label',search);
    compare.title=tr('So sánh 2 hoặc 3 sản phẩm','Compare 2 or 3 products');
    buttonText(compare,tr('So sánh','Compare'));
    group.setAttribute('aria-label',tr('Danh mục sản phẩm','Product categories'));
    group.querySelectorAll('.filter').forEach(button=>button.textContent=categoryName(button.dataset.filter));
    const titles={brand:tr('Thương hiệu','Brand'),price:tr('Giá gồm VAT','Price incl. VAT'),space:tr('Nhu cầu','Space')};
    fields.querySelectorAll('select').forEach(select=>{
      const key=select.name;
      select.previousElementSibling.textContent=titles[key];
      select.replaceChildren(new Option(tr('Tất cả','All'),''));
      if(key==='brand') brands.forEach(brand=>select.add(new Option(brand,brand)));
      else Object.entries(key==='price'?ranges:spaces).forEach(([value,labels])=>select.add(new Option(tr(...labels),value)));
    });
    empty.querySelector('p').textContent=tr('Không có sản phẩm phù hợp. Bạn thử bỏ bớt bộ lọc nhé.','No products match. Try removing a filter.');
    [fields,empty].forEach(el=>el.querySelector('.dcReset').textContent=tr('Xóa bộ lọc','Clear filters'));
    byId('dcTitle').textContent=tr('So sánh sản phẩm','Compare products');
    dialog.querySelector('.dcClose').setAttribute('aria-label',tr('Đóng','Close'));
    tray.querySelector('.dcClose').setAttribute('aria-label',tr('Dừng so sánh','Exit comparison'));
    updateFilters();
    refreshSelection();
  }

  function removeButton(id,image) {
    const {p,image:src}=catalog.get(id);
    return '<button data-remove="'+id+'" type="button" aria-label="'+tr('Bỏ','Remove')+' '+escapeText(p.name)+'" title="'+escapeText(p.name)+'">'+
      (image?'<img src="'+escapeText(src)+'" alt="">':'')+icon('close')+'</button>';
  }
  function refreshSelection() {
    document.body.classList.toggle('comparing',comparing);
    compare.setAttribute('aria-pressed',String(comparing));
    tray.hidden=!comparing;
    if(!comparing){
      grid.querySelectorAll('.dcCheck').forEach(button=>button.remove());
      return;
    }
    grid.querySelectorAll('.product-card').forEach(card=>{
      const id=card.querySelector('.product-title').dataset.product, active=chosen.includes(id);
      let button=card.querySelector('.dcCheck');
      if(!button) {
        button=document.createElement('button');
        button.type='button';
        button.className='dcCheck';
        button.dataset.localized='';
        button.dataset.compare=id;
        card.querySelector('.product-visual').append(button);
      }
      const unavailable=chosen.length===3 && !active;
      button.innerHTML=icon('check')+'<span>'+tr('Chọn','Select')+'</span>';
      button.setAttribute('aria-label',tr('Chọn','Select')+' '+catalog.get(id).p.name);
      button.setAttribute('aria-pressed',String(active));
      button.disabled=unavailable;
      button.title=unavailable?tr('Bỏ một mẫu để chọn mẫu khác','Remove an item to select another'):'';
    });
    const n=chosen.length;
    tray.querySelector('[role=status]').textContent=n===0?tr('Chọn 2–3 sản phẩm','Select 2–3 products'):
      n===1?tr('Chọn thêm một mẫu','Choose one more'):tr('Đã chọn ','Selected ')+n+'/3';
    tray.querySelector('.dcPicks').innerHTML=chosen.map(id=>removeButton(id,true)).join('');
    openComparison.textContent=tr('So sánh','Compare')+(n?' ('+n+')':'');
    openComparison.disabled=n<2;
    if(dialog.open){
      if(n<2) dialog.close();
      else renderComparison();
    }
  }
  function setCompare(on) {
    comparing=on;
    if(!on) chosen=[];
    refreshSelection();
  }
  compare.onclick=()=>setCompare(!comparing);
  tray.querySelector('.dcClose').onclick=()=>{
    setCompare(false);
    compare.focus({preventScroll:true});
  };
  grid.addEventListener('click',event=>{
    const item=event.target.closest('[data-compare]');
    if(!item || !comparing) return;
    chosen=toggleSelection(chosen,item.dataset.compare);
    refreshSelection();
  });
  const remove=event=>{
    const item=event.target.closest('[data-remove]');
    if(!item) return;
    chosen=chosen.filter(id=>id!==item.dataset.remove);
    refreshSelection();
    const target=dialog.open?dialog.querySelector('.dcClose'):openComparison.disabled?tray.querySelector('.dcClose'):openComparison;
    target.focus({preventScroll:true});
  };
  tray.addEventListener('click',remove);
  dialog.addEventListener('click',remove);
  dialog.querySelector('.dcClose').onclick=()=>dialog.close();
  openComparison.onclick=()=>{
    renderComparison();
    dialog.showModal();
  };
  dialog.addEventListener('click',event=>{
    const item=event.target.closest('[data-visit]');
    if(item){
      dialog.close();
      openProductDetail(item.dataset.visit);
    }
  });
  function compareDetails({p,source,brand,image}) {
    const translate=value=>english?translatedText(value):value;
    const lines=translate(source.specifications||'').split('\n').map(line=>line.trim()).filter(Boolean);
    const dimensions=lines.find(s=>/^(kích thước|dimensions?|overall size|(?:overall|external|listed) dimensions|size|tile sizes?|standard (tabletop )?size|cao mặt ngồi|seat height|chiều cao|height|for tabletop width|screen size)/i.test(s))
      || lines.find(s=>/×.*(?:mm|cm)|(?:seat height|cao mặt ngồi).*mm/i.test(s));
    const feature=p.scope==='Flooring Solutions'?[]:(source.highlights||[]).map(translate);
    const choices=feature.length?feature:lines.filter(s=>s!==dimensions &&
      !/^(mã|thương hiệu|giá|bộ sưu tập|dòng sản phẩm|brand|model|product code|price|collection|product line|sku|code)\b/i.test(s));
    const summary=choices.slice(0,3).join('\n') || translate(source.description||'').split(/(?<=\.)\s+/)[0];
    return {
      name:p.name, brand:brand||'—', image, id:p.id,
      price:p.contactOnly?tr('Liên hệ báo giá','On request'):tr('Từ ','From ')+money(p.price),
      type:!english && /^(Task Chair( \/ Stool)?|World LM Task Chair)$/i.test(source.productType)
        ? (source.productType.endsWith('Stool')?'Ghế làm việc / Ghế cao':'Ghế làm việc')
        : translate(source.productType && source.productType!=='Khác'?source.productType:categoryName(p.scope)),
      dimensions:dimensions||'—', features:summary||'—'
    };
  }
  function renderComparison() {
    const items=chosen.map(id=>compareDetails(catalog.get(id)));
    const titles=items.map(p=>
      '<th scope="col" id="dc-'+p.id+'">'+removeButton(p.id,false)+'<img src="'+escapeText(p.image)+'" alt="">'+
      '<button class="dcVisit" type="button" data-visit="'+p.id+'">'+escapeText(p.name)+' ↗</button></th>').join('');
    const rows=[
      ['price', tr('Giá gồm VAT','Price incl. VAT')],
      ['brand', tr('Thương hiệu','Brand')],
      ['type', tr('Dòng sản phẩm','Product type')],
      ['dimensions', tr('Kích thước','Dimensions')],
      ['features', tr('Đặc điểm chính','Key features')]
    ].filter(([key])=>items.some(item=>item[key]!=='—'));
    dialog.querySelector('.dcTable').innerHTML='<table aria-labelledby="dcTitle"><thead><tr>'+titles+'</tr></thead>'+
      rows.map(([key,label])=>'<tbody><tr><th id="dc-'+key+'" scope="rowgroup" colspan="'+items.length+'">'+label+'</th></tr><tr>'+
        items.map(p=>'<td headers="dc-'+p.id+' dc-'+key+'">'+escapeText(p[key])+'</td>').join('')+
      '</tr></tbody>').join('')+'</table>';
  }

  window.productDiscovery={searchCatalog,filter,decorate,syncLanguage,showSpace,homeActive:()=>state.space==='home'};
  document.addEventListener('tfw:languagechange',syncLanguage);
  syncLanguage();
})();
