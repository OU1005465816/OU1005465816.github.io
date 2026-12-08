const channelLabels = { walmart: 'Walmart', wayfair: 'Wayfair', 'multi-platform': '多平台通用' };
const landscape = { width: 1600, height: 844 };

const projects = {
  dresser: {
    title: '七斗柜',
    productName: '清新横排七斗柜（迭代版）',
    model: 'GPT-image2.5',
    intro: '先比较单装与双装的白底图，再看客厅、过道和卧室里的摆放效果。',
    channel: 'walmart',
    color: '灰洗樱桃色',
    sku: 'DR139A1O07Y2417',
    otherProject: 'nightstand',
    images: [
      { file: 'dresser-product', label: '白底图 · 单装侧面', alt: '一件七斗柜的白底侧面图，柜面摆有台灯和装饰物' },
      { file: 'dresser-product-double', label: '白底图 · 双装侧面', alt: '两件七斗柜并排摆放的白底侧面图，柜面摆有台灯、相框和花瓶' },
      { file: 'dresser-living', label: '客厅 · 侧面', alt: '七斗柜摆在客厅墙边，旁边是沙发与落地窗' },
      { file: 'dresser-hall', label: '过道 · 正面', alt: '七斗柜摆在阳光照入的过道中' },
      { file: 'dresser-bedroom-front', label: '卧室床尾 · 正面', alt: '从正面拍摄摆在卧室床尾的七斗柜' },
      { file: 'dresser-bedroom-side', label: '卧室床尾 · 侧面', alt: '从侧面拍摄摆在卧室床尾的七斗柜' },
    ],
  },
  nightstand: {
    title: '床头柜',
    productName: 'Helio三抽床头柜',
    model: 'GPT-image2.5',
    intro: '按销售渠道和颜色查看床头柜的产品图、家居场景与卖点横图。',
    otherProject: 'dresser',
    finishes: {
      light: { label: '白橡木色', sku: 'ND136A2XWTY2051' },
      wood: { label: '棕橡木色', sku: 'ND136A2XBNY2052' },
    },
    groups: {
      walmart: {
        light: [
          { file: 'walmart-nightstand-light-product', label: '白底图 · 单柜', alt: '白底上的浅色床头柜，柜面摆着花瓶和蜡烛' },
          { file: 'walmart-nightstand-light-product-pair', label: '白底图 · 双柜', alt: '两只浅色床头柜并排的白底展示图' },
          { file: 'nightstand-close', label: '柜体近景', alt: '两只浅色床头柜并排摆放，柜面有台灯和花瓶' },
          { file: 'walmart-nightstand-light-bedside', label: '床侧 · 单柜', alt: '浅色床头柜紧靠床边，台灯暖光照在柜面上' },
          { file: 'walmart-nightstand-light-drawer-banner', label: '卖点横图 · 抽屉收纳', alt: '浅色床头柜与抽屉收纳说明组成的横版营销图', width: 2928, height: 1471, layout: 'wide' },
          { file: 'nightstand-bedroom-front', label: '卧室 · 正面', alt: '两只床头柜分别摆在床的两侧' },
          { file: 'nightstand-bedroom-side', label: '卧室 · 侧面', alt: '从斜侧方看床与两侧的床头柜' },
          { file: 'nightstand-panorama', label: '卧室 · 全景', alt: '横版卧室全景，呈现床与柜体的空间搭配', width: 2928, height: 1687, layout: 'wide' },
          { file: 'walmart-nightstand-light-paired-cabinets', label: '室内 · 双柜组合', alt: '浅色床头柜并排摆放，墙面挂画与地毯衬托柜体' },
          { file: 'walmart-nightstand-light-sofa-side', label: '沙发旁 · 单柜', alt: '浅色床头柜作为沙发边柜，柜面摆着台灯' },
          { file: 'nightstand-living', label: '客厅 · 搭配', alt: '两只柜子摆在客厅沙发两侧', layout: 'centered' },
        ],
        wood: [
          { file: 'walmart-nightstand-wood-product', label: '白底图 · 单柜', alt: '白底上的木色床头柜和柜面台灯' },
          { file: 'walmart-nightstand-wood-product-pair', label: '白底图 · 双柜', alt: '两只木色床头柜并排的白底展示图' },
          { file: 'walmart-nightstand-wood-close', label: '柜体近景', alt: '两只木色床头柜摆在有挂画的室内' },
          { file: 'walmart-nightstand-wood-bedside', label: '床侧 · 单柜', alt: '木色床头柜摆在床侧，柜面放着台灯' },
          { file: 'walmart-nightstand-wood-drawer-banner', label: '卖点横图 · 抽屉收纳', alt: '木色床头柜和抽屉收纳说明组成的横版营销图', width: 2928, height: 1471, layout: 'wide' },
          { file: 'walmart-nightstand-wood-bedroom-front', label: '卧室 · 正面', alt: '床和成对摆放的木色床头柜正面视图' },
          { file: 'walmart-nightstand-wood-bedroom-side', label: '卧室 · 侧面', alt: '从斜侧方看床两侧的木色床头柜' },
          { file: 'walmart-nightstand-wood-panorama', label: '卧室 · 全景', alt: '木色床头柜与同色柜体搭配的横版卧室全景', width: 2928, height: 1687, layout: 'wide' },
          { file: 'walmart-nightstand-wood-paired-cabinets', label: '室内 · 双柜组合', alt: '两只木色床头柜并排靠在室内墙边' },
          { file: 'walmart-nightstand-wood-sofa-side', label: '沙发旁 · 单柜', alt: '木色床头柜作为沙发边柜，柜面摆着台灯' },
          { file: 'walmart-nightstand-wood-living', label: '客厅 · 搭配', alt: '木色床头柜成对放在沙发两侧', layout: 'centered' },
        ],
      },
      wayfair: {
        light: [
          { file: 'wayfair-nightstand-light-product', label: '白底图 · 单柜', alt: '白底上的浅色床头柜，柜面放台灯和时钟' },
          { file: 'wayfair-nightstand-light-close', label: '柜体近景', alt: '两只浅色床头柜在日光下并排靠墙' },
          { file: 'wayfair-nightstand-light-drawer-banner', label: '卖点横图 · 抽屉收纳', alt: '卧室柜体特写和抽屉收纳说明组成的横版营销图', width: 4000, height: 2000, layout: 'wide' },
          { file: 'wayfair-nightstand-light-bedside', label: '床侧 · 单柜', alt: '浅色床头柜紧靠床沿，台灯照亮上层抽屉' },
          { file: 'wayfair-nightstand-light-sofa-side', label: '沙发旁 · 单柜', alt: '浅色床头柜放在沙发旁，柜面摆放花瓶' },
          { file: 'wayfair-nightstand-light-bedroom-front', label: '卧室 · 正面', alt: '浅色床头柜成对摆放在卧室床头' },
          { file: 'wayfair-nightstand-light-bedroom-side', label: '卧室 · 侧面', alt: '浅色床头柜与卧室床头的斜侧面搭配' },
          { file: 'wayfair-nightstand-light-living', label: '客厅 · 搭配', alt: '弧形高窗前的沙发两侧摆着浅色床头柜', layout: 'centered' },
        ],
        wood: [
          { file: 'wayfair-nightstand-wood-product-pair', label: '白底图 · 双柜', alt: '两只木色床头柜在纯白背景前成对摆放' },
          { file: 'wayfair-nightstand-wood-close', label: '柜体近景', alt: '木色床头柜并排靠墙，柜面配有暖光台灯' },
          { file: 'wayfair-nightstand-wood-bedroom-front', label: '卧室 · 正面', alt: '两只木色床头柜搭配床尾凳的卧室正面视图' },
          { file: 'wayfair-nightstand-wood-bedroom-side', label: '卧室 · 侧面', alt: '斜侧视角下的木色床头柜和带绿毯的床' },
          { file: 'wayfair-nightstand-wood-sofa-side', label: '沙发旁 · 单柜', alt: '木色单柜摆在沙发旁，柜面有花瓶' },
          { file: 'wayfair-nightstand-wood-living', label: '客厅 · 搭配', alt: '弧形高窗前，木色床头柜分列沙发两侧' },
        ],
      },
    },
  },
  'six-drawer-dresser': {
    title: '六斗柜',
    model: 'GPT-image2.0',
    intro: '查看两款六斗柜在卧室、客厅和婴儿房中的搭配。',
    channel: 'walmart',
    sku: 'DR137A1B04Y2365',
    otherProject: 'nightstand',
    products: [
      { name: 'Boho 藤编六斗柜', channel: 'walmart' },
      { name: 'Helio横排六斗柜', channel: 'wayfair' },
    ],
    finishes: {
      'brown-oak': { label: '棕橡木色', sku: 'DR116A1XBNY1355' },
      'dark-oak': { label: '深灰橡木色', sku: 'DR116A1XDKY1356' },
    },
    images: [
      { file: 'walmart-six-drawer-bedroom', label: '卧室 · 单装', alt: '木色藤编六斗柜单独摆放在卧室挂画下' },
      { file: 'walmart-six-drawer-living', label: '客厅 · 双装', alt: '两件木色六斗柜并排放在客厅电视下方' },
      { file: 'walmart-six-drawer-product-banner', label: '卖点横图 · 藤编六斗柜', alt: '展示六斗柜的藤编面板、柜体外观与英文卖点的横版图', width: 2928, height: 1471, layout: 'wide' },
    ],
    groups: {
      wayfair: {
        'brown-oak': [
          { file: 'living-room', label: '客厅 · 侧面', alt: '棕橡木六斗柜靠墙摆放，左侧是浅色沙发', ...landscape },
          { file: 'nursery', label: '婴儿房 · 正面', alt: '棕橡木六斗柜放在婴儿床旁', ...landscape },
        ],
        'dark-oak': [
          { file: 'product', label: '白底图 · 侧面', alt: '白底上的深灰橡木六斗柜，六个抽屉排成两列', layout: 'product' },
          { file: 'living-room', label: '客厅 · 侧面', alt: '深灰橡木六斗柜与浅色沙发搭配', ...landscape },
          { file: 'nursery', label: '婴儿房 · 正面', alt: '深灰橡木六斗柜放在婴儿床旁', ...landscape },
        ],
      },
    },
  },
  bed: {
    title: '藤编实木床',
    productName: '藤网实木床',
    model: 'GPT-image2.0',
    intro: '查看原橡木色床架的白底图，以及卧室正面与侧面的搭配。',
    channel: 'walmart',
    color: '原橡木色',
    sku: 'BF111A1NWGY1772',
    otherProject: 'nightstand',
    images: [
      { file: 'product', label: '白底图 · 侧面', alt: '原橡木色实木床的白底侧面图，床头与床尾都有藤编面板', layout: 'product' },
      { file: 'bedroom-front', label: '卧室 · 正面', alt: '藤编实木床居中布置，床两侧各有一只床头柜', ...landscape },
      { file: 'bedroom-side', label: '卧室 · 侧面', alt: '从窗边斜看藤编实木床的床架和床尾', ...landscape },
    ],
  },
  'shoe-cabinet': {
    title: '鞋柜',
    productName: '藤网双门鞋柜',
    model: 'GPT-image2.0',
    intro: '查看三种橡木色在玄关、楼梯旁和客厅的摆放效果。',
    otherProject: 'bookcase',
    finishes: {
      'black-oak': { label: '黑橡木色', sku: 'SC001A1XBKY0717' },
      'light-oak': { label: '浅橡木色', sku: 'SC001A1XLTY1127' },
      'natural-oak': { label: '原橡木色', sku: 'SCEWA10001OA' },
    },
    groups: {
      'multi-platform': {
        'black-oak': [
          { file: 'product', label: '白底图 · 侧面', alt: '黑橡木色鞋柜的白底图，两个门板嵌有浅色藤编', layout: 'product' },
          { file: 'entryway-stairs', label: '玄关 · 楼梯旁', alt: '黑橡木色鞋柜放在楼梯旁的过道里', ...landscape },
          { file: 'living-room', label: '客厅 · 壁炉旁', alt: '黑橡木色鞋柜靠近客厅壁炉摆放', ...landscape },
        ],
        'light-oak': [
          { file: 'product', label: '白底图 · 侧面', alt: '浅橡木色双门藤编鞋柜的白底图', layout: 'product' },
          { file: 'entryway-front', label: '玄关 · 正面', alt: '浅橡木色鞋柜放在入户门旁，展示柜门正面', ...landscape },
          { file: 'entryway-side', label: '玄关 · 侧面', alt: '浅橡木色鞋柜在玄关暖光下的侧面图', ...landscape },
          { file: 'handle-detail', label: '细节 · 拉手与藤编', alt: '浅橡木柜门的金属拉手与藤编纹理特写', ...landscape, layout: 'centered' },
        ],
        'natural-oak': [
          { file: 'product', label: '白底图 · 侧面', alt: '原橡木色双门藤编鞋柜，侧板为直线造型', layout: 'product' },
          { file: 'stairs-pair', label: '楼梯旁 · 双柜', alt: '两件原橡木色鞋柜并排摆在楼梯旁', ...landscape },
          { file: 'entryway-side', label: '玄关 · 单柜侧面', alt: '单件原橡木色鞋柜摆在入户门侧', ...landscape },
        ],
      },
    },
  },
  bookcase: {
    title: '弧形书柜',
    productName: 'Helio弧形顶双门书柜',
    model: 'GPT-image2.0',
    intro: '用单柜和双柜场景展示棕橡木色书柜的拱顶、开放层板与下方柜门。',
    channel: 'wayfair',
    color: '棕橡木色',
    sku: 'BK129A1XBNY1951',
    otherProject: 'sideboard',
    images: [
      { file: 'product', label: '白底图 · 单柜', alt: '棕橡木色弧形书柜的白底图，上方是开放层板，下方是双门柜', layout: 'product' },
      { file: 'kitchen', label: '餐厨 · 单柜正面', alt: '弧形书柜独立摆放在明亮的餐厨过道中', ...landscape },
      { file: 'living-room-pair', label: '客厅 · 双柜', alt: '两只弧形书柜对称摆在壁炉两侧', ...landscape },
    ],
  },
  'tv-stand': {
    title: '电视柜',
    productName: 'Helio两门电视柜',
    model: 'GPT-image2.0',
    intro: '棕橡木色（TV114A1XBNY1347）与白橡木色（TV114A1XWTY1346）的客厅正面图并排对照。',
    channel: 'wayfair',
    otherProject: 'sideboard',
    images: [
      { file: 'white-oak-product', label: '白底图 · 白橡木色', alt: '白橡木电视柜上摆着电视，两侧是柜门，中间是开放格', layout: 'product' },
      { file: 'brown-oak-living-room', label: '客厅正面 · 棕橡木色', alt: '棕橡木色电视柜在客厅的正面图', ...landscape },
      { file: 'white-oak-living-room', label: '客厅正面 · 白橡木色', alt: '白橡木色电视柜在客厅的正面图', ...landscape },
    ],
  },
  sideboard: {
    title: '边柜',
    productName: 'Helio双门边柜',
    model: 'GPT-image2.0',
    intro: '棕橡木色双门边柜在客厅、卧室和餐厅中的单柜或双柜搭配。',
    channel: 'wayfair',
    color: '棕橡木色',
    sku: 'SC114A1XBNY1252',
    otherProject: 'shoe-cabinet',
    images: [
      { file: 'product', label: '白底图 · 侧面', alt: '棕橡木色双门边柜的白底侧面图', layout: 'product' },
      { file: 'living-room-pair', label: '客厅 · 双柜', alt: '两件棕橡木色双门边柜并排放在沙发旁', ...landscape },
      { file: 'bedroom', label: '卧室 · 单柜正面', alt: '单件双门边柜摆在卧室床边', ...landscape },
      { file: 'dining-room', label: '餐厅 · 单柜侧面', alt: '双门边柜摆在餐桌旁的墙边', ...landscape, layout: 'wide' },
    ],
  },
};

const caseIntro = document.getElementById('case-intro');
const seasonalGrid = document.getElementById('seasonal-grid');

if (caseIntro) {
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('project');
  if (Object.hasOwn(projects, projectId)) {
    renderProject(projectId, params);
  } else {
    caseIntro.textContent = '请从家具产品图选择一个案例。';
  }
}

if (seasonalGrid) {
  const dialog = document.getElementById('seasonal-lightbox');
  const image = document.getElementById('seasonal-image');
  const caption = document.getElementById('seasonal-caption');

  seasonalGrid.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
    dialog.showModal();
  });
}

function renderCaseDetails(projectId, project, { channels, channel, finish, sku }) {
  const selectedProduct = project.products?.find((product) => (
    product.channel === channel && (!product.finishes || product.finishes.includes(finish))
  ));
  const availableFinishes = selectedProduct?.finishes ?? Object.keys(project.groups?.[channel] ?? {});
  const showChannels = !project.products && channels.length > 1;
  const showFinishes = availableFinishes.length > 1;
  const showOptions = showChannels || showFinishes;

  function addChoice(container, label, nextChannel, nextFinish, isCurrent) {
    const params = new URLSearchParams({ project: projectId, channel: nextChannel });
    if (nextFinish && Object.hasOwn(project.groups?.[nextChannel] ?? {}, nextFinish)) {
      params.set('finish', nextFinish);
    }
    const link = document.createElement('a');
    link.href = `case.html?${params}`;
    link.textContent = label;
    if (isCurrent) link.setAttribute('aria-current', 'true');
    container.append(link);
  }

  if (project.products) {
    const productChoices = document.getElementById('product-choices');
    for (const product of project.products) {
      const isCurrent = product === selectedProduct;
      addChoice(productChoices, product.name, product.channel, isCurrent ? finish : product.finishes?.[0], isCurrent);
    }
    document.getElementById('product-filter').hidden = false;
  }

  document.getElementById('case-product-name').textContent = selectedProduct?.name ?? project.productName;
  document.getElementById('case-model').textContent = `${project.model} 生成`;
  const meta = [
    showChannels ? null : channelLabels[channel],
    showFinishes ? null : project.finishes?.[finish]?.label ?? project.color,
    sku && !showOptions ? `款号 ${sku}` : null,
  ].filter(Boolean);
  const channelInfo = document.getElementById('case-channel');
  channelInfo.textContent = meta.join(' · ');
  channelInfo.hidden = meta.length === 0;
  document.getElementById('case-product').hidden = false;

  if (showChannels) {
    const channelChoices = document.getElementById('channel-choices');
    for (const key of channels) {
      addChoice(channelChoices, channelLabels[key], key, finish, key === channel);
    }
    document.getElementById('channel-filter').hidden = false;
  }

  if (showFinishes) {
    const finishChoices = document.getElementById('finish-choices');
    for (const key of availableFinishes) {
      addChoice(finishChoices, project.finishes[key].label, channel, key, key === finish);
    }
    document.getElementById('finish-filter').hidden = false;
  }

  if (sku && showOptions) {
    const skuLabel = document.getElementById('case-sku');
    skuLabel.textContent = `款号 ${sku}`;
    skuLabel.hidden = false;
  }

  document.getElementById('case-options').hidden = !showOptions;
}

function renderProject(projectId, params) {
  const project = projects[projectId];
  const { title, intro: description, otherProject, groups, finishes } = project;
  const channels = [project.channel, ...Object.keys(groups ?? {})].filter(Boolean);
  const requestedChannel = params.get('channel');
  const channel = channels.includes(requestedChannel) ? requestedChannel : channels[0];
  const variants = groups?.[channel];
  const requestedFinish = params.get('finish');
  const finish = variants && (Object.hasOwn(variants, requestedFinish) ? requestedFinish : Object.keys(variants)[0]);
  const images = finish ? variants[finish] : project.images;
  const sku = finish ? finishes[finish].sku : project.sku;

  renderCaseDetails(projectId, project, { channels, channel, finish, sku });

  const galleryDirectory = ['assets/furniture', projectId, channel, finish].filter(Boolean).join('/');
  const grid = document.getElementById('case-grid');
  const dialog = document.getElementById('lightbox');
  const image = document.getElementById('lightbox-image');
  const caption = document.getElementById('lightbox-caption');
  const position = document.getElementById('lightbox-position');
  const error = document.getElementById('lightbox-error');
  let currentIndex = 0;
  let imageRequest = 0;

  document.title = `${title} · AI 电商视觉作品集`;
  document.getElementById('case-title').textContent = title;
  caseIntro.textContent = description;

  const otherLink = document.getElementById('other-project');
  otherLink.href = `case.html?project=${otherProject}`;
  otherLink.textContent = `查看${projects[otherProject].title}案例`;
  document.getElementById('next-project').hidden = false;

  images.forEach(({ file, label, alt, width = 960, height = 960, layout }, index) => {
    const figure = document.createElement('figure');
    figure.className = 'case-item';
    if (layout) figure.classList.add(layout);

    const link = document.createElement('a');
    link.href = `${galleryDirectory}/${file}-detail.webp`;
    link.setAttribute('aria-label', `放大查看${label}`);

    const thumb = document.createElement('img');
    thumb.src = `${galleryDirectory}/${file}.webp`;
    thumb.alt = alt;
    thumb.width = width;
    thumb.height = height;
    thumb.decoding = 'async';
    if (index > 1) thumb.loading = 'lazy';

    const icon = document.createElement('span');
    icon.className = 'enlarge';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '+';

    const labelText = document.createElement('figcaption');
    labelText.textContent = label;

    link.append(thumb, icon);
    figure.append(link, labelText);
    grid.append(figure);

    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showImage(index);
      dialog.showModal();
    });
  });

  document.getElementById('previous-image').addEventListener('click', () => showImage(currentIndex - 1));
  document.getElementById('next-image').addEventListener('click', () => showImage(currentIndex + 1));

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showImage(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) dialog.close();
  });

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;
    const { file, label, alt } = images[currentIndex];
    const request = ++imageRequest;

    image.src = `${galleryDirectory}/${file}.webp`;
    image.alt = alt;
    image.setAttribute('aria-busy', 'true');
    caption.textContent = `${channelLabels[channel]} · ${label}`;
    position.textContent = `${currentIndex + 1} / ${images.length}`;
    error.hidden = true;

    const highResolution = new Image();
    highResolution.src = `${galleryDirectory}/${file}-detail.webp`;
    highResolution.decode().then(() => {
      if (request !== imageRequest) return;
      image.src = highResolution.src;
      image.removeAttribute('aria-busy');
    }).catch(() => {
      if (request !== imageRequest) return;
      image.removeAttribute('aria-busy');
      error.hidden = false;
    });
  }
}
