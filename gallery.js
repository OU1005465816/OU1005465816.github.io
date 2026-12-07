const projects = {
  dresser: {
    title: '七斗柜',
    intro: '先比较单装与双装的白底图，再看客厅、卧室和过道里的摆放效果。',
    otherProject: 'nightstand',
    images: [
      { file: 'dresser-product', label: '白底图 · 单装侧面', alt: '一件七斗柜的白底侧面图，柜面摆有台灯和装饰物' },
      { file: 'dresser-product-double', label: '白底图 · 双装侧面', alt: '两件七斗柜并排摆放的白底侧面图，柜面摆有台灯、相框和花瓶' },
      { file: 'dresser-living', label: '客厅 · 侧面', alt: '七斗柜摆在客厅墙边，旁边是沙发与落地窗', layout: 'centered' },
      { file: 'dresser-bedroom-front', label: '卧室床尾 · 正面', alt: '从正面拍摄摆在卧室床尾的七斗柜' },
      { file: 'dresser-bedroom-side', label: '卧室床尾 · 侧面', alt: '从侧面拍摄摆在卧室床尾的七斗柜' },
      { file: 'dresser-hall', label: '过道 · 正面', alt: '七斗柜摆在阳光照入的过道中' },
    ],
  },
  nightstand: {
    title: '床头柜',
    intro: '从柜体近景到卧室全景，查看床头柜在卧室与客厅里的搭配。',
    otherProject: 'dresser',
    images: [
      { file: 'nightstand-cover', label: '卧室与客厅 · 场景拼图', alt: '浅色床头柜的卧室和客厅拼图，分别展示摆在床两侧和沙发两侧的效果', layout: 'centered' },
      { file: 'nightstand-close', label: '柜体近景', alt: '两只浅色床头柜并排摆放，柜面有台灯和花瓶' },
      { file: 'nightstand-bedroom-front', label: '卧室 · 正面', alt: '两只床头柜分别摆在床的两侧' },
      { file: 'nightstand-panorama', label: '卧室 · 全景', alt: '横版卧室全景，呈现床与柜体的空间搭配', width: 2928, height: 1687, layout: 'wide' },
      { file: 'nightstand-bedroom-side', label: '卧室 · 侧面', alt: '从斜侧方看床与两侧的床头柜' },
      { file: 'nightstand-living', label: '客厅 · 搭配', alt: '两只柜子摆在客厅沙发两侧' },
    ],
  },
};

const caseIntro = document.getElementById('case-intro');
const seasonalGrid = document.getElementById('seasonal-grid');

if (caseIntro) {
  const projectId = new URLSearchParams(window.location.search).get('project');
  if (Object.hasOwn(projects, projectId)) {
    renderProject(projects[projectId]);
  } else {
    caseIntro.textContent = '请选择七斗柜或床头柜案例。';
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

function renderProject({ title, intro: description, otherProject, images }) {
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
  document.getElementById('case-model').hidden = false;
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
    link.href = `assets/furniture/${file}-detail.webp`;
    link.setAttribute('aria-label', `放大查看${label}`);

    const thumb = document.createElement('img');
    thumb.src = `assets/furniture/${file}.webp`;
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

    image.src = `assets/furniture/${file}.webp`;
    image.alt = alt;
    image.setAttribute('aria-busy', 'true');
    caption.textContent = label;
    position.textContent = `${currentIndex + 1} / ${images.length}`;
    error.hidden = true;

    const highResolution = new Image();
    highResolution.src = `assets/furniture/${file}-detail.webp`;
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
