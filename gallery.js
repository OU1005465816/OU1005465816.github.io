const channelLabels = { walmart: 'Walmart', wayfair: 'Wayfair' };
const nightstandFinishes = {
  light: { label: '浅色', sku: 'ND136A2XWTY2051' },
  wood: { label: '木色', sku: 'ND136A2XBNY2052' },
};

const projects = {
  dresser: {
    title: '七斗柜',
    model: 'GPT-image2.5',
    intro: '先比较单装与双装的白底图，再看客厅、过道和卧室里的摆放效果。',
    channel: 'walmart',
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
    model: 'GPT-image2.5',
    intro: '按销售渠道和颜色查看床头柜的产品图、家居场景与卖点横图。',
    otherProject: 'dresser',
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
    intro: '卧室单装展示柜体和抽屉分布，客厅双装展示并排摆放。',
    channel: 'walmart',
    sku: 'DR137A1B04Y2365',
    otherProject: 'nightstand',
    images: [
      { file: 'walmart-six-drawer-bedroom', label: '卧室 · 单装', alt: '木色藤编六斗柜单独摆放在卧室挂画下' },
      { file: 'walmart-six-drawer-living', label: '客厅 · 双装', alt: '两件木色六斗柜并排放在客厅电视下方' },
      { file: 'walmart-six-drawer-product-banner', label: '卖点横图 · 藤编六斗柜', alt: '展示六斗柜的藤编面板、柜体外观与英文卖点的横版图', width: 2928, height: 1471, layout: 'wide' },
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

function renderCaseOptions(projectId, groups, channel, finish) {
  const optionUrl = (nextChannel, nextFinish) => 'case.html?' + new URLSearchParams({
    project: projectId,
    channel: nextChannel,
    finish: nextFinish,
  });

  const channelChoices = document.getElementById('channel-choices');
  Object.keys(groups).forEach((key) => {
    const link = document.createElement('a');
    link.href = optionUrl(key, finish);
    link.textContent = channelLabels[key];
    if (key === channel) link.setAttribute('aria-current', 'true');
    channelChoices.append(link);
  });

  const finishChoices = document.getElementById('finish-choices');
  Object.keys(groups[channel]).forEach((key) => {
    const link = document.createElement('a');
    link.href = optionUrl(channel, key);
    link.textContent = nightstandFinishes[key].label;
    if (key === finish) link.setAttribute('aria-current', 'true');
    finishChoices.append(link);
  });

  document.getElementById('case-sku').textContent = `款号 ${nightstandFinishes[finish].sku}`;
  document.getElementById('case-options').hidden = false;
}

function renderProject(projectId, params) {
  const { title, model, intro: description, otherProject, groups, sku } = projects[projectId];
  let { channel, images } = projects[projectId];
  let finish;

  if (groups) {
    const requestedChannel = params.get('channel');
    const requestedFinish = params.get('finish');
    channel = Object.hasOwn(groups, requestedChannel) ? requestedChannel : 'walmart';
    finish = Object.hasOwn(groups[channel], requestedFinish) ? requestedFinish : 'light';
    images = groups[channel][finish];
    renderCaseOptions(projectId, groups, channel, finish);
  } else {
    const channelInfo = document.getElementById('case-channel');
    channelInfo.textContent = sku ? `${channelLabels[channel]} · ${sku}` : channelLabels[channel];
    channelInfo.hidden = false;
  }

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
  const modelLabel = document.getElementById('case-model');
  modelLabel.textContent = `${model} 生成`;
  modelLabel.hidden = false;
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
