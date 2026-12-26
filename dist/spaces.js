(() => {
  const layouts = [
    {
      key:'home', zone:'work', team:1, label:['Tại nhà','Home'],
      title:['Góc làm việc tại nhà','Home office'],
      copy:['Thử bố trí một bàn, một ghế và một tay đỡ màn hình. Đổi từng món để xem tổng chi phí cho riêng bạn.','Plan for one with a desk, a chair and a monitor arm. Swap individual pieces to see how they change your total.'],
      image:'niro-desk.jpg', alt:['Ghế Niro màu xanh và bàn làm việc cạnh cửa sổ','Green Niro chair and a desk beside a window'],
      pins:[['niro',38,60]], picks:['niro','sls470','m2pro']
    },
    {
      key:'work', zone:'work', label:['Văn phòng','Work'],
      title:['Bàn làm việc nhóm','Shared workspaces'],
      copy:['Chọn ghế và cụm bàn cho nhóm của bạn. Thử thay đổi số người để xem cách bố trí và ngân sách dự kiến.','Choose seating and shared desks for your team. Adjust the team size to explore layouts and costs.'],
      image:'wilkhahn-wichair-workspace.jpg', alt:['Ghế WiChair nhiều màu quanh bàn chung','Colourful WiChairs around a shared table'],
      pins:[['wichair',51,58]], picks:['wichair','sls470bench','m2pro']
    },
    {
      key:'meet', zone:'meet', label:['Họp','Meet'],
      title:['Phòng họp','Meeting rooms'],
      copy:['Bàn và ghế Graph của Wilkhahn cho phòng họp chung. Thử bố trí phòng trên sơ đồ và xem chi phí theo số chỗ ngồi.','Explore Wilkhahn Graph tables and chairs. Try them on the floor plan and see how meeting room capacity affects the estimate.'],
      image:'wilkhahn-graph-005487.webp', positionY:86, alt:['Bàn họp Graph mặt gỗ sáng và ghế Graph bọc da nâu trắng bên cửa kính','Light wood Graph conference table and brown and white Graph chairs beside tall windows'],
      pins:[['graph-table',46,65.5],['graph-chair',23.5,71.5]], picks:['graph-table','graph-chair']
    },
    {
      key:'focus', zone:'focus', label:['Tập trung','Focus'],
      title:['Góc riêng tư','Quiet spaces'],
      copy:['Ghế có vách cao tạo một góc đọc yên tĩnh. Khi cần gọi điện, bạn có thể bố trí thêm buồng cách âm gần đó.','High-backed seats create a quiet spot to read. Add a nearby phone booth for private calls.'],
      image:'spaces-precinct-focus-workplace.webp', alt:['Ghế PRECINCT FOCUS có vách cao và bàn viết','High-backed PRECINCT FOCUS seats with writing tablets'],
      pins:[['precinct-focus-workpod',57,55]], picks:['precinct-focus-workpod','precinct-focus-lounge','framery-one-compact']
    },
    {
      key:'connect', zone:'lounge', label:['Gặp gỡ','Connect'],
      title:['Khu tiếp khách','Social spaces'],
      copy:['Đặt hai ghế bành quanh bàn thấp để tiếp khách hoặc trao đổi nhanh giữa các cuộc họp.','Group a pair of lounge chairs around a low table for visitors or a quick catch-up between meetings.'],
      image:'bplus-samy-a-6.webp', alt:['Ghế Samy A màu ô liu cạnh cửa kính nhìn ra vườn','Olive Samy A lounge chairs beside a garden window'],
      pins:[['samy-a',76,64]], picks:['samy-a','trung-luong','oscar-coffee-table']
    },
    {
      key:'finish', zone:'work', label:['Vật liệu','Finish'],
      title:['Thảm và vách kính','Carpet and glass'],
      copy:['Thử thảm Warp & Weft trên sơ đồ để ước tính diện tích cần phủ. Thêm vách kính khi cần phân chia phòng mà vẫn giữ ánh sáng tự nhiên.','Preview Warp & Weft carpet on the plan to estimate coverage. Use glass partitions to divide rooms while keeping the daylight.'],
      image:'milliken-warp-weft-7.webp', alt:['Thảm Milliken Warp & Weft trong lối đi văn phòng','Milliken Warp & Weft carpet along an office walkway'],
      pins:[['warp-weft',49,73]], picks:['warp-weft','spiralis-e60']
    }
  ];
  const get = selector => document.querySelector(selector);
  const board = get('#spaceBoard');
  const nav = get('.spaceNav');
  const scene = get('.spaceScene');
  const pins = get('.scenePins');
  const productsById = new Map(products.map(product => [product.id,product]));
  const productName = id => productsById.get(id).name.split(' / ')[0];
  const photo = name => 'assets/products/' + name;
  const thumbs = {
    'graph-chair':'assets/layout/t-graph-chair.jpg',
    'graph-table':'assets/layout/t-graph-table.jpg',
    'framery-one-compact':'assets/layout/t-framery-one-compact.jpg',
    sls470:'assets/layout/t-sls-670-desk-actiforce.jpg',
    m2pro:'assets/arm-card-m2pro-black.png'
  };
  const language = () => Number(document.documentElement.lang === 'en');
  let lang = language();
  let current = 0;
  const label = pair => pair[lang];
  const make = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  const link = (items, zone, team) => {
    const params = new URLSearchParams({items:items.join(','),zone});
    if (team) params.set('team',team);
    return 'plan.html?' + params;
  };
  function openFrom(button, id) {
    button.focus({preventScroll:true});
    openProductDetail(id);
  }
  function productButton(id) {
    const button = make('button');
    button.type = 'button';
    button.onclick = () => openFrom(button,id);
    return button;
  }
  const tabs = layouts.map((space,index) => {
    const tab = make('button');
    tab.type = 'button';
    tab.id = 'space-' + space.key;
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls','spaceBoard');
    const num = make('span',String(index+1).padStart(2,'0'));
    num.setAttribute('aria-hidden','true');
    tab.append(num,make('span'));
    tab.onclick = () => select(index);
    nav.append(tab);
    return tab;
  });
  function setSceneImage(image,src) {
    const space = layouts.find(s => photo(s.image) === src);
    if (space?.positionY != null) image.style.objectPosition = '50% ' + space.positionY + '%';
    image.src = src;
  }
  // Pin coordinates follow the same object-fit framing as the photo.
  function positionPins() {
    const image = scene.querySelector('img');
    if (!image?.naturalWidth || !scene.clientWidth) return;
    const w = scene.clientWidth, h = scene.clientHeight;
    const scale = Math.max(w/image.naturalWidth,h/image.naturalHeight);
    const anchor = (layouts[current].positionY ?? 50) / 100;
    layouts[current].pins.forEach(([,x,y],i) => {
      const pin = pins.children[i];
      const left = w/2 + (x/100-.5)*image.naturalWidth*scale;
      const top = h*anchor + (y/100-anchor)*image.naturalHeight*scale;
      pin.style.left = left + 'px';
      pin.style.top = top + 'px';
      pin.classList.toggle('labelLeft',left > w/2);
      pin.hidden = left < 20 || left > w-20 || top < 20 || top > h-20;
    });
  }
  if (window.ResizeObserver) new ResizeObserver(positionPins).observe(scene);
  else window.addEventListener('resize',positionPins);
  function select(index) {
    current = (index + layouts.length) % layouts.length;
    const space = layouts[current];
    board.dataset.space = space.key;
    board.setAttribute('aria-labelledby',tabs[current].id);
    tabs.forEach((tab,i) => {
      tab.setAttribute('aria-selected',String(i === current));
      tab.tabIndex = i === current ? 0 : -1;
      tab.lastChild.textContent = label(layouts[i].label);
    });
    get('#scenePrev').setAttribute('aria-label',label(['Không gian trước','Previous space']));
    get('#sceneNext').setAttribute('aria-label',label(['Không gian tiếp theo','Next space']));
    const image = make('img');
    image.alt = label(space.alt);
    image.loading = 'lazy';
    image.decoding = 'async';
    image.onload = () => {
      if (!image.isConnected) return;
      positionPins();
      image.classList.add('ready');
    };
    setSceneImage(image,photo(space.image));
    get('.sceneImage').replaceChildren(image);
    pins.replaceChildren(...space.pins.map(([id]) => {
      const pin = productButton(id);
      pin.hidden = true;
      pin.setAttribute('aria-label',label(['Xem ','View '])+productName(id));
      pin.append(make('span',productName(id)));
      return pin;
    }));
    get('#spaceName').textContent = label(space.title);
    get('#spaceBrief').textContent = label(space.copy);
    const heading = make('h4',label(['Sản phẩm gợi ý','Suggested products']));
    get('.spaceProducts').replaceChildren(heading,...space.picks.map(id => {
      const p = productsById.get(id);
      const row = productButton(id);
      const thumb = make('img');
      thumb.src = thumbs[id] || p.image;
      thumb.loading = 'lazy';
      thumb.alt = '';
      const price = p.contactOnly ? label(['Liên hệ','On request']) : money(p.price);
      const arrow = make('span','↗');
      arrow.setAttribute('aria-hidden','true');
      row.append(thumb,make('strong',productName(id)),make('small',price),arrow);
      return row;
    }));
    const plan = get('#scenePlan');
    plan.href = link(space.picks,space.zone,space.team);
    plan.textContent = space.team === 1 ? label(['Dự toán cho 1 người ↗','Plan for one ↗']) : label(['Lập dự toán ↗','Estimate budget ↗']);
    get('#sceneBrowse').textContent = label(['Xem sản phẩm →','Explore products →']);
  }
  nav.setAttribute('data-localized','');
  function localize() {
    lang = language();
    nav.setAttribute('aria-label',label(['Chọn không gian','Choose a space']));
    select(current);
  }
  localize();
  document.addEventListener('tfw:languagechange',() => {
    if (lang !== language()) localize();
  });
  nav.onkeydown = e => {
    const target = {ArrowRight:current+1,ArrowLeft:current-1,Home:0,End:layouts.length-1}[e.key];
    if (target === undefined) return;
    e.preventDefault();
    select(target);
    tabs[current].focus({preventScroll:true});
  };
  get('#scenePrev').onclick = () => select(current-1);
  get('#sceneNext').onclick = () => select(current+1);
  get('#sceneBrowse').onclick = () => {
    const space = layouts[current];
    window.productDiscovery.showSpace(space.key,space.picks);
  };
  let start;
  scene.addEventListener('touchstart',e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  },{passive:true});
  scene.addEventListener('touchend',e => {
    if (!start) return;
    const end = e.changedTouches[0];
    const dx = end.clientX-start.clientX, dy = end.clientY-start.clientY;
    if (Math.abs(dx) > Math.max(48,Math.abs(dy)*1.5)) select(current-Math.sign(dx));
    start = null;
  },{passive:true});

  function configureDesk() {
    const selected = get('[name="workstationConfiguration"]:checked').value;
    const id = selected.startsWith('Bench') ? 'sls470bench' : 'sls470';
    const items = selected.includes('Screen') ? [id,'screen-fabric-1400'] : [id];
    get('#deskPlan').href = link(items,'work');
    const model = get('#deskModel');
    model.onclick = () => openFrom(model,id);
  }
  document.querySelectorAll('[name="workstationConfiguration"]').forEach(input => input.addEventListener('change',configureDesk));
  configureDesk();

  // Only fetch a second view after real interest in the product.
  const alternate = {
    ...Object.fromEntries(layouts.flatMap(space => space.pins.map(([id]) => [id,photo(space.image)]))),
    sls470bench:'assets/sls-670-bench-cluster-2-scene-3.png',
    anchor:photo('anchor-office.jpg'),
    'trung-luong':photo('bplus-trung-luong-4.webp'),
    'activity-stool':photo('activity-stool-in-use.jpg'),
    'precinct-meet-booth':photo('precinct-meet-booth-setting.jpg'),
    'spiralis-e60':photo('spiralis-e60-curved.webp')
  };
  function preview(e) {
    if (e.pointerType === 'touch') return;
    const button = e.target.closest('.product-image-button[data-product]');
    if (!button || button.parentElement.querySelector('.inUsePhoto')) return;
    const id = button.dataset.product;
    const src = window.carpetCollection?.collectionLinks?.[id]
      ? window.productDetails[id]?.images?.[1] : alternate[id];
    if (!src || src === button.querySelector('img').getAttribute('src')) return;
    const image = make('img');
    image.className = 'inUsePhoto';
    image.alt = '';
    image.onload = () => image.classList.add('ready');
    image.onerror = () => image.remove();
    setSceneImage(image,src);
    button.after(image);
  }
  get('#productGrid').addEventListener('pointerover',preview);
  get('#productGrid').addEventListener('focusin',preview);

  const header = get('.site-header');
  const toggle = get('#menuToggle');
  function menu(expanded) {
    header.classList.toggle('menuOpen',expanded);
    toggle.setAttribute('aria-expanded',String(expanded));
  }
  toggle.onclick = () => menu(!header.classList.contains('menuOpen'));
  document.addEventListener('click',e => { if (!toggle.contains(e.target)) menu(false); });
  document.addEventListener('keydown',e => {
    if (e.key === 'Escape' && header.classList.contains('menuOpen')) {
      menu(false);
      toggle.focus();
    }
  });
  header.addEventListener('focusout',e => { if (e.relatedTarget && !header.contains(e.relatedTarget)) menu(false); });
  window.matchMedia('(max-width:900px)').addEventListener('change',() => menu(false));
})();
