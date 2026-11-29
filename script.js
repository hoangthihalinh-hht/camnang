// Khởi tạo bộ icon nét mảnh Lucide
lucide.createIcons();

/* ================= 0. READING PROGRESS & SCROLL REVEAL ================= */
const readingProgressBar = document.getElementById('readingProgressBar');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
  readingProgressBar.style.width = `${pct}%`;
}, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

/* ================= 0B. MOBILE NAVIGATION DRAWER ================= */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNavDrawer = document.getElementById('mobileNavDrawer');
const menuIconOpen = document.getElementById('menuIconOpen');
const menuIconClose = document.getElementById('menuIconClose');

function toggleMobileMenu(forceClose = false) {
  const isOpen = forceClose ? false : !mobileNavDrawer.classList.contains('open');
  mobileNavDrawer.classList.toggle('open', isOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  menuIconOpen.classList.toggle('hidden', isOpen);
  menuIconClose.classList.toggle('hidden', !isOpen);
}

mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => toggleMobileMenu(true));
});

/* ================= 1. HERO IMAGE SLIDER (4 SLIDES + KEN BURNS + SWIPE) ================= */
const heroSlidesData = [
  {
    tag: "TOKYO — ĐÔ THỊ",
    caption: "Bảo vệ vùng đầu và tránh xa kính vỡ, tủ cao trong 10 giây đầu khi nhận cảnh báo EEW."
  },
  {
    tag: "COASTAL — DUYÊN HẢI",
    caption: "Khi cảm thấy rung chấn mạnh gần biển, lập tức di chuyển lên cao độ trên 10m mà không chờ thông báo."
  },
  {
    tag: "TRANSIT — GIAO THÔNG",
    caption: "Trên tàu điện và nhà ga, giữ chặt tay vịn, hạ thấp trọng tâm và tuân thủ điều phối của nhân viên nhà ga."
  },
  {
    tag: "HIGHLAND — ĐIỂM LÁNH NẠN",
    caption: "Ưu tiên di chuyển bộ lên đồi cao hoặc tòa nhà lánh nạn kiên cố từ tầng 3 trở lên."
  }
];

const slideElements = document.querySelectorAll('.hero-slide');
const dotElements = document.querySelectorAll('.slide-dot');
const slideIndexLabel = document.getElementById('slideIndexLabel');
const slideLocationTag = document.getElementById('slideLocationTag');
const slideCaptionText = document.getElementById('slideCaptionText');
const slideProgressFill = document.getElementById('slideProgressFill');

let currentSlide = 0;
let slideProgress = 0;
const SLIDE_DURATION = 6500;
const TICK_INTERVAL = 50;

function goToSlide(index) {
  currentSlide = (index + slideElements.length) % slideElements.length;
  slideProgress = 0;

  slideElements.forEach((el, idx) => {
    el.classList.toggle('active', idx === currentSlide);
  });

  dotElements.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentSlide);
  });

  slideCaptionText.classList.add('updating');
  setTimeout(() => {
    slideIndexLabel.textContent = `0${currentSlide + 1} / 0${slideElements.length}`;
    slideLocationTag.textContent = heroSlidesData[currentSlide].tag;
    slideCaptionText.textContent = heroSlidesData[currentSlide].caption;
    slideCaptionText.classList.remove('updating');
  }, 180);

  slideProgressFill.style.width = '0%';
}

setInterval(() => {
  slideProgress += (TICK_INTERVAL / SLIDE_DURATION) * 100;
  if (slideProgress >= 100) {
    goToSlide(currentSlide + 1);
  } else {
    slideProgressFill.style.width = `${slideProgress}%`;
  }
}, TICK_INTERVAL);

document.getElementById('prevSlideBtn').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('nextSlideBtn').addEventListener('click', () => goToSlide(currentSlide + 1));
dotElements.forEach(dot => {
  dot.addEventListener('click', () => goToSlide(Number(dot.dataset.index)));
});

// Hỗ trợ vuốt cảm ứng trái/phải trên điện thoại
const heroSection = document.getElementById('heroSection');
let touchStartX = 0;
heroSection.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

heroSection.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 48) {
    goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
  }
}, { passive: true });

/* ================= 2. SCENARIO SWITCHER WITH DUAL-BUFFER CROSSFADE ================= */
const scenarios = {
  home: {
    code: "PROTOCOL // INDOOR-01",
    zoneTag: "SAFE ZONE // DƯỚI BÀN KIÊN CỐ",
    title: "Trong nhà riêng hoặc căn hộ cao tầng",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85",
    caption: "Ưu tiên chui xuống gầm bàn chắc chắn, dùng gối hoặc cặp sách che vùng gáy và đầu.",
    steps: [
      { title: "Che chắn đầu & hạ thấp trọng tâm", desc: "Chui xuống gầm bàn ăn hoặc bàn làm việc kiên cố, bám chặt chân bàn cho đến khi hết rung lắc." },
      { title: "Mở hé cửa ra vào tạo lối thoát", desc: "Khung cửa có thể bị biến dạng do địa chấn làm kẹt cứng; mở hé cửa giúp đảm bảo đường thoát hiểm." },
      { title: "Ngắt bếp gas & cầu dao điện sau khi dứt rung", desc: "Bếp gas Nhật Bản tự ngắt khi rung lớn, nhưng bạn cần khóa van tổng trước khi rời khỏi nhà." }
    ],
    warning: "Không chạy lao ra cầu thang hoặc dùng thang máy khi tòa nhà đang rung lắc."
  },
  street: {
    code: "PROTOCOL // OUTDOOR-02",
    zoneTag: "OPEN SPACE // CÔNG VIÊN & BÃI RỘNG",
    title: "Đang đi bộ trên đường phố hoặc khu thương mại",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85",
    caption: "Tránh xa mặt tiền kính tòa nhà cao tầng, biển quảng cáo treo và tường gạch block.",
    steps: [
      { title: "Dùng túi xách che đỉnh đầu", desc: "Mảnh kính vỡ, gạch ốp tường và biển hiệu rơi từ trên cao là nguyên nhân gây thương tích hàng đầu." },
      { title: "Di chuyển tới công viên hoặc bãi đỗ xe rộng", desc: "Tránh xa máy bán hàng tự động (có thể đổ sập) và tường rào bê tông cũ." },
      { title: "Tránh xa cột điện và dây cáp đứt", desc: "Giữ khoảng cách an toàn tối thiểu 10m với dây điện bị võng hoặc rơi xuống mặt đường." }
    ],
    warning: "Không trú ẩn dưới mái hiên cửa hàng hoặc sát chân tường bê tông."
  },
  train: {
    code: "PROTOCOL // TRANSIT-03",
    zoneTag: "AUTO-BRAKE // BÁM CHẶT TAY VỊN",
    title: "Trên tàu điện Shinkansen, tàu nội đô hoặc nhà ga",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=85",
    caption: "Tàu sẽ phanh khẩn cấp tự động khi nhận tín hiệu EEW — hãy bám chặt tay vịn ngay lập tức.",
    steps: [
      { title: "Giữ chặt tay vịn hoặc cột đứng", desc: "Hệ thống phanh khẩn cấp kích hoạt đột ngột tạo quán tính rất mạnh, dễ gây ngã va đập." },
      { title: "Ngồi thụp xuống nếu đang đứng gần cửa", desc: "Bảo vệ đầu bằng ba lô đặt trên đùi, tránh xa giá hành lý phía trên đầu." },
      { title: "Chỉ rời tàu khi có hướng dẫn của nhân viên", desc: "Đường ray bên cạnh có thể vẫn có tàu hoặc dòng điện cao thế; chờ nhân viên mở cửa và đặt thang." }
    ],
    warning: "Tuyệt đối không tự ý kéo cần mở cửa khẩn cấp để nhảy xuống đường ray."
  },
  coast: {
    code: "PROTOCOL // COASTAL-04",
    zoneTag: "HIGH GROUND // CAO ĐỘ TRÊN 30M",
    title: "Khu vực ven biển, cửa sông hoặc cảng cá",
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=85",
    caption: "Chạy ngay lên điểm cao trên 10m–30m; không đứng lại quan sát mực nước biển rút.",
    steps: [
      { title: "Chạy ngay lên vùng đất cao hoặc tòa nhà lánh nạn", desc: "Thời gian sóng thần ập tới có thể chỉ từ 3 đến 5 phút sau rung chấn." },
      { title: "Di chuyển dọc theo hướng vuông góc với bờ biển", desc: "Không chạy dọc theo bờ biển hoặc đi dọc theo bờ sông vì sóng thần tràn sâu vào lòng sông." },
      { title: "Ở lại vùng cao ít nhất vài giờ", desc: "Chỉ rời điểm lánh nạn khi Cơ quan Khí tượng Nhật Bản chính thức hủy bỏ cảnh báo sóng thần." }
    ],
    warning: "Nước biển rút đột ngột là dấu hiệu sóng thần sắp ập vào — không bao giờ ra bãi biển xem."
  }
};

// Preload toàn bộ ảnh bối cảnh để chuyển cảnh không bị trễ
Object.values(scenarios).forEach(item => {
  const preload = new Image();
  preload.src = item.image;
});

const scenarioImgA = document.getElementById('scenarioImgA');
const scenarioImgB = document.getElementById('scenarioImgB');
const scenarioBody = document.getElementById('scenarioBody');
let activeScenarioBuffer = 'A';

function swapDualImage(imgA, imgB, currentBuffer, newSrc, altText) {
  const nextImg = currentBuffer === 'A' ? imgB : imgA;
  const prevImg = currentBuffer === 'A' ? imgA : imgB;

  nextImg.src = newSrc;
  nextImg.alt = altText;
  nextImg.classList.add('is-visible');
  prevImg.classList.remove('is-visible');

  return currentBuffer === 'A' ? 'B' : 'A';
}

function renderScenario(key) {
  const data = scenarios[key];
  scenarioBody.classList.add('transitioning');

  activeScenarioBuffer = swapDualImage(
    scenarioImgA,
    scenarioImgB,
    activeScenarioBuffer,
    data.image,
    data.title
  );

  setTimeout(() => {
    document.getElementById('scenarioZoneTag').textContent = data.zoneTag;
    document.getElementById('scenarioCaption').textContent = data.caption;
    document.getElementById('scenarioCode').textContent = data.code;
    document.getElementById('scenarioTitle').textContent = data.title;
    document.getElementById('scenarioWarning').textContent = data.warning;

    const stepsHtml = data.steps.map((step, i) => `
      <li class="protocol-item" style="animation-delay: ${i * 0.07}s;">
        <span class="step-num">0${i + 1}</span>
        <div>
          <h4>${step.title}</h4>
          <p>${step.desc}</p>
        </div>
      </li>
    `).join('');
    document.getElementById('scenarioSteps').innerHTML = stepsHtml;

    scenarioBody.classList.remove('transitioning');
  }, 200);
}

document.querySelectorAll('.scenario-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.classList.contains('active')) return;
    document.querySelectorAll('.scenario-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderScenario(tab.dataset.scenario);
  });
});

renderScenario('home');

/* ================= 3. SHINDO SIMULATOR & LIVE SEISMOGRAPH CANVAS ================= */
const shindoData = [
  { level: "3", jp: "震度3", gal: "8 – 25 gal", amp: 4, freq: 0.04, severe: false, human: "Hầu hết người trong nhà đều cảm nhận rõ rung lắc; người đang ngủ có thể tỉnh giấc.", structure: "Chén đĩa trên kệ phát ra tiếng va chạm nhẹ; dây điện ngoài trời đung đưa rõ rệt.", action: "Giữ bình tĩnh, kiểm tra nguồn lửa đang đun nấu và theo dõi bản tin JMA." },
  { level: "4", jp: "震度4", gal: "25 – 80 gal", amp: 8, freq: 0.06, severe: false, human: "Đa số mọi người giật mình hoảng sợ; người đang đi bộ cảm nhận mặt đất chao đảo.", structure: "Đèn treo đung đưa mạnh; đồ vật đặt không vững có thể đổ; bình hoa có thể rơi.", action: "Tránh xa cửa sổ kính và tủ sách cao; chuẩn bị sẵn giày dép gần chỗ ngủ." },
  { level: "5-", jp: "震度5弱", gal: "80 – 140 gal", amp: 13, freq: 0.09, severe: true, human: "Nhiều người hoảng sợ, cảm thấy cần phải bám vào vật cố định để giữ thăng bằng.", structure: "Sách vở và bát đĩa rơi khỏi kệ; đồ nội thất không cố định bắt đầu dịch chuyển.", action: "Chui ngay xuống gầm bàn bảo vệ đầu; mở hé cửa thoát hiểm sau khi giảm rung." },
  { level: "5+", jp: "震度5強", gal: "140 – 250 gal", amp: 17, freq: 0.12, severe: true, human: "Rất khó bước đi nếu không có điểm tựa vững chắc.", structure: "Tủ quần áo, tủ lạnh không bắt vít có thể đổ sập; tường gạch block yếu có thể nứt.", action: "Bảo vệ đầu tuyệt đối; nếu ở gần bờ biển, sơ tán lên vùng cao ngay lập tức." },
  { level: "6-", jp: "震度6弱", gal: "250 – 315 gal", amp: 21, freq: 0.15, severe: true, human: "Không thể đứng vững trên mặt đất; có thể bị hất ngã.", structure: "Nhiều đồ đạc nặng bị lật đổ; cửa ra vào có thể kẹt cứng; kính cửa sổ vỡ văng.", action: "Cố thủ dưới bàn chắc chắn; mang giày đế dày trước khi di chuyển tránh mảnh thủy tinh." },
  { level: "6+", jp: "震度6強", gal: "315 – 400 gal", amp: 24, freq: 0.19, severe: true, human: "Không thể đứng dậy hay di chuyển nếu không bò bằng tay.", structure: "Hầu hết đồ nội thất không cố định bị văng đổ; nhà gỗ cũ có nguy cơ sập cao.", action: "Thoát khỏi nhà ngay khi dứt rung lắc chính và di chuyển đến khu lánh nạn chỉ định." },
  { level: "7", jp: "震度7", gal: "> 400 gal", amp: 27, freq: 0.23, severe: true, human: "Bị hất tung theo rung chấn dữ dội, hoàn toàn mất khả năng tự di chuyển.", structure: "Tường bê tông cốt thép có thể hư hại nặng; sạt lở đất và đứt gãy đường sá diện rộng.", action: "Ưu tiên sống sót tại chỗ, tránh xa mọi công trình nghiêng nứt và theo dõi cứu hộ." }
];

const shindoSelector = document.getElementById('shindoSelector');
const shindoPanel = document.getElementById('shindoPanel');
const shindoDetail = document.getElementById('shindoDetail');
const seismoDot = document.getElementById('seismoDot');
const shindoGalText = document.getElementById('shindoGalText');

let targetWaveAmp = 17;
let currentWaveAmp = 17;
let targetWaveFreq = 0.12;
let currentWaveIsSevere = true;

function selectShindo(idx, triggerShake = true) {
  const item = shindoData[idx];
  document.querySelectorAll('.shindo-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
  });

  targetWaveAmp = item.amp;
  targetWaveFreq = item.freq;
  currentWaveIsSevere = item.severe;

  seismoDot.classList.toggle('severe', item.severe);
  shindoGalText.textContent = `${item.jp} // ${item.gal}`;

  if (triggerShake && item.severe) {
    shindoPanel.classList.remove('quake-shake');
    void shindoPanel.offsetWidth;
    shindoPanel.classList.add('quake-shake');
  }

  shindoDetail.classList.add('updating');
  setTimeout(() => {
    document.getElementById('shindoHuman').textContent = item.human;
    document.getElementById('shindoStructure').textContent = item.structure;
    document.getElementById('shindoAction').textContent = item.action;
    shindoDetail.classList.remove('updating');
  }, 140);
}

shindoData.forEach((item, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'shindo-btn';
  btn.dataset.severe = item.severe;
  btn.innerHTML = `<span class="level">${item.level}</span><span class="jp">${item.jp}</span>`;
  btn.addEventListener('click', () => selectShindo(idx, true));
  shindoSelector.appendChild(btn);
});

selectShindo(3, false);

// Vẽ sóng địa chấn P-wave & S-wave mượt trên Canvas
const waveCanvas = document.getElementById('shindoWaveCanvas');
const waveCtx = waveCanvas.getContext('2d');
let wavePhase = 0;

function drawSeismograph() {
  const dpr = window.devicePixelRatio || 1;
  const rect = waveCanvas.getBoundingClientRect();
  if (waveCanvas.width !== Math.floor(rect.width * dpr)) {
    waveCanvas.width = Math.floor(rect.width * dpr);
    waveCanvas.height = Math.floor(58 * dpr);
  }

  waveCtx.save();
  waveCtx.scale(dpr, dpr);
  const w = rect.width;
  const h = 58;
  const midY = h / 2;

  waveCtx.clearRect(0, 0, w, h);

  // Đường trục tham chiếu trung tâm
  waveCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  waveCtx.lineWidth = 1;
  waveCtx.beginPath();
  waveCtx.moveTo(0, midY);
  waveCtx.lineTo(w, midY);
  waveCtx.stroke();

  // Nội suy mượt biên độ sóng
  currentWaveAmp += (targetWaveAmp - currentWaveAmp) * 0.08;

  waveCtx.strokeStyle = currentWaveIsSevere ? '#D63626' : '#38BDF8';
  waveCtx.lineWidth = 1.8;
  waveCtx.beginPath();

  for (let x = 0; x <= w; x += 2) {
    // Bao hình sóng tập trung mạnh ở vùng trung tâm
    const norm = x / w;
    const envelope = Math.sin(norm * Math.PI);
    const primary = Math.sin(x * targetWaveFreq + wavePhase);
    const harmonic = Math.sin(x * (targetWaveFreq * 2.4) - wavePhase * 1.6) * 0.42;
    const y = midY + (primary + harmonic) * currentWaveAmp * envelope;

    if (x === 0) waveCtx.moveTo(x, y);
    else waveCtx.lineTo(x, y);
  }

  waveCtx.stroke();
  waveCtx.restore();

  wavePhase += 0.14;
  requestAnimationFrame(drawSeismograph);
}

requestAnimationFrame(drawSeismograph);

/* ================= 4. 72H EMERGENCY KIT CHECKLIST (WITH CATEGORY VISUALS) ================= */
const kitCategoryMedia = {
  all: {
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    label: "72H EMERGENCY PACK"
  },
  water: {
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=85",
    label: "WATER & RATIONS // 3 DAYS"
  },
  medical: {
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=900&q=85",
    label: "FIRST AID & THERMAL CARE"
  },
  gear: {
    image: "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?auto=format&fit=crop&w=900&q=85",
    label: "LIGHTING & SIGNAL GEAR"
  },
  docs: {
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    label: "ID DOCUMENTS & COINS"
  }
};

Object.values(kitCategoryMedia).forEach(m => {
  const img = new Image();
  img.src = m.image;
});

const kitItems = [
  { id: "k1", cat: "water", name: "Nước uống đóng chai (3 lít / người)", note: "Duy trì 1 lít/ngày trong 72 giờ đầu", weight: 3.0 },
  { id: "k2", cat: "water", name: "Lương khô / Thực phẩm ăn liền không cần nấu", note: "Bánh quy năng lượng, cơm khô Alpha, thanh dinh dưỡng", weight: 1.4 },
  { id: "k3", cat: "gear", name: "Đèn pin LED đội đầu & pin dự phòng", note: "Giúp rảnh cả hai tay khi di chuyển trong bóng tối", weight: 0.3 },
  { id: "k4", cat: "gear", name: "Pin sạc dự phòng dung lượng ≥ 10.000mAh", note: "Kèm dây cáp tương thích điện thoại", weight: 0.3 },
  { id: "k5", cat: "gear", name: "Còi cứu hộ tần số cao & găng tay bảo hộ", note: "Phát tín hiệu khi bị mắc kẹt, tránh mảnh kính vỡ", weight: 0.2 },
  { id: "k6", cat: "medical", name: "Bộ sơ cứu y tế cá nhân & thuốc đặc trị", note: "Băng gạc, sát khuẩn, thuốc giảm đau, thuốc cá nhân 7 ngày", weight: 0.5 },
  { id: "k7", cat: "medical", name: "Nhà vệ sinh di động khẩn cấp (5–10 túi)", note: "Rất quan trọng khi hệ thống nước đô thị bị ngắt", weight: 0.4 },
  { id: "k8", cat: "medical", name: "Chăn giữ nhiệt nhôm & áo mưa gọn nhẹ", note: "Chống hạ thân nhiệt ban đêm tại điểm lánh nạn", weight: 0.3 },
  { id: "k9", cat: "docs", name: "Bản sao Thẻ ngoại kiều (Zairyu Card) & Hộ chiếu", note: "Bọc trong túi zip chống nước tuyệt đối", weight: 0.1 },
  { id: "k10", cat: "docs", name: "Tiền mặt mệnh giá nhỏ (Tiền xu 100¥ & tờ 1.000¥)", note: "Dùng cho điện thoại công cộng và máy bán hàng khi mất điện", weight: 0.2 }
];

let checkedSet = new Set(JSON.parse(localStorage.getItem('bosai_kit_checked') || '["k1","k3","k9"]'));
let activeCategory = 'all';
const kitImgA = document.getElementById('kitImgA');
const kitImgB = document.getElementById('kitImgB');
const kitCategoryLabel = document.getElementById('kitCategoryLabel');
let activeKitBuffer = 'A';

function renderChecklist() {
  const container = document.getElementById('checklistContainer');
  const filtered = activeCategory === 'all'
    ? kitItems
    : kitItems.filter(item => item.cat === activeCategory);

  container.innerHTML = filtered.map(item => {
    const isChecked = checkedSet.has(item.id);
    return `
      <div class="check-row ${isChecked ? 'checked' : ''}" data-id="${item.id}">
        <div class="check-left">
          <div class="custom-box">
            ${isChecked ? '<i data-lucide="check" width="14" height="14"></i>' : ''}
          </div>
          <div>
            <div class="check-title">${item.name}</div>
            <div class="check-note">${item.note}</div>
          </div>
        </div>
        <span class="check-weight">${item.weight.toFixed(1)} kg</span>
      </div>
    `;
  }).join('');

  lucide.createIcons();

  container.querySelectorAll('.check-row').forEach(row => {
    row.addEventListener('click', () => {
      const id = row.dataset.id;
      if (checkedSet.has(id)) checkedSet.delete(id);
      else checkedSet.add(id);
      localStorage.setItem('bosai_kit_checked', JSON.stringify([...checkedSet]));
      renderChecklist();
      updateKitSummary();
    });
  });
}

function updateKitSummary() {
  const total = kitItems.length;
  const done = checkedSet.size;
  const pct = Math.round((done / total) * 100);
  const totalWeight = kitItems
    .filter(item => checkedSet.has(item.id))
    .reduce((sum, item) => sum + item.weight, 0);

  document.getElementById('kitPercentText').textContent = `${pct}%`;
  document.getElementById('kitProgressFill').style.width = `${pct}%`;
  document.getElementById('kitCountText').textContent = `${done} / ${total}`;
  document.getElementById('kitWeightText').textContent = `${totalWeight.toFixed(1)} kg`;
}

document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    if (chip.classList.contains('active')) return;
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeCategory = chip.dataset.cat;

    const media = kitCategoryMedia[activeCategory] || kitCategoryMedia.all;
    activeKitBuffer = swapDualImage(kitImgA, kitImgB, activeKitBuffer, media.image, media.label);
    kitCategoryLabel.textContent = media.label;

    renderChecklist();
  });
});

renderChecklist();
updateKitSummary();

/* ================= 5. SURVIVAL DRILL QUIZ ================= */
const quizData = [
  {
    q: "Bạn đang ở tầng 14 chung cư tại Tokyo và chuông cảnh báo động đất khẩn cấp (EEW) trên điện thoại vang lên dữ dội. Hành động đầu tiên là gì?",
    options: [
      "Chạy ngay ra thang máy để xuống tầng trệt trước khi rung lắc mạnh.",
      "Chui ngay xuống gầm bàn chắc chắn, dùng gối hoặc túi che vùng đầu và gáy.",
      "Mở toàn bộ cửa sổ kính để quan sát tình hình bên ngoài."
    ],
    correct: 1,
    explanation: "Chính xác. Tòa nhà cao tầng tại Nhật được thiết kế chống sập, nguy cơ lớn nhất trong 10 giây đầu là đồ đạc đổ và kính vỡ. Thang máy sẽ tự động dừng ở tầng gần nhất."
  },
  {
    q: "Bạn đang đi dạo gần bờ biển ở tỉnh Chiba, mặt đất rung lắc mạnh khoảng 40 giây rồi ngừng lại. Bạn chưa nghe thấy loa phát thanh. Bạn nên làm gì?",
    options: [
      "Lập tức đi bộ chạy lên đồi cao hoặc tòa nhà kiên cố từ tầng 3 trở lên.",
      "Đứng trên bờ kè quan sát xem mực nước biển có rút xuống hay không.",
      "Lên ô tô riêng và lái thật nhanh dọc theo con đường ven biển."
    ],
    correct: 0,
    explanation: "Chính xác. Rung chấn mạnh hoặc kéo dài tại vùng duyên hải chính là cảnh báo sóng thần tự nhiên. Không chờ thông báo và tuyệt đối không lái ô tô gây kẹt đường."
  },
  {
    q: "Sau động đất lớn, hệ thống mạng di động bị quá tải không thể gọi thông thường. Bạn muốn nhắn tin báo bình an cho người thân tại Nhật bằng số nào?",
    options: [
      "Quay số 118 để nhờ lực lượng tuần duyên chuyển lời.",
      "Sử dụng dịch vụ tổng đài tin nhắn thảm họa NTT 171 hoặc bảng tin Web171.",
      "Liên tục gọi lại số di động cá nhân mỗi 5 giây."
    ],
    correct: 1,
    explanation: "Chính xác. Tổng đài 171 của NTT được thiết kế riêng cho thảm họa tại Nhật Bản, cho phép ghi âm và nghe lại lời nhắn theo số điện thoại đăng ký."
  }
];

let qIdx = 0;
let score = 0;
let answered = false;
const quizStage = document.getElementById('quizStage');

function loadQuiz(animate = false) {
  answered = false;
  const renderStep = () => {
    const item = quizData[qIdx];
    document.getElementById('quizProgress').textContent = `TÌNH HUỐNG 0${qIdx + 1} / 0${quizData.length}`;
    document.getElementById('quizScore').textContent = `ĐIỂM: ${score}`;
    document.getElementById('quizQuestion').textContent = item.q;
    document.getElementById('quizFeedback').style.display = 'none';
    document.getElementById('nextQuizBtn').classList.add('hidden');

    const optionsBox = document.getElementById('quizOptions');
    optionsBox.innerHTML = item.options.map((opt, idx) => `
      <button class="quiz-option" data-idx="${idx}" type="button">${opt}</button>
    `).join('');

    optionsBox.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => handleQuizAnswer(Number(btn.dataset.idx)));
    });
  };

  if (animate) {
    quizStage.classList.add('switching');
    setTimeout(() => {
      renderStep();
      quizStage.classList.remove('switching');
    }, 200);
  } else {
    renderStep();
  }
}

function handleQuizAnswer(selectedIdx) {
  if (answered) return;
  answered = true;
  const item = quizData[qIdx];
  const buttons = document.querySelectorAll('.quiz-option');

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === item.correct) btn.classList.add('correct');
    else if (idx === selectedIdx) btn.classList.add('wrong');
  });

  if (selectedIdx === item.correct) score++;
  document.getElementById('quizScore').textContent = `ĐIỂM: ${score}`;

  const feedback = document.getElementById('quizFeedback');
  feedback.textContent = item.explanation;
  feedback.style.display = 'block';

  const nextBtn = document.getElementById('nextQuizBtn');
  nextBtn.classList.remove('hidden');
  nextBtn.querySelector('span').textContent =
    qIdx < quizData.length - 1 ? 'Tình huống tiếp theo' : 'Làm lại bài kiểm tra';
}

document.getElementById('nextQuizBtn').addEventListener('click', () => {
  if (qIdx < quizData.length - 1) {
    qIdx++;
  } else {
    qIdx = 0;
    score = 0;
  }
  loadQuiz(true);
});

loadQuiz(false);

/* ================= 6. EMERGENCY PHRASE MODAL ================= */
const sosModal = document.getElementById('sosModal');
document.getElementById('openSosModal').addEventListener('click', () => {
  toggleMobileMenu(true);
  sosModal.classList.add('open');
});
document.getElementById('closeSosModal').addEventListener('click', () => sosModal.classList.remove('open'));
sosModal.addEventListener('click', (e) => {
  if (e.target === sosModal) sosModal.classList.remove('open');
});