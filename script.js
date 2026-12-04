// Khởi tạo bộ icon nét mảnh Lucide
lucide.createIcons();

/* ================= BILINGUAL DICTIONARY (VI <-> JA) ================= */
let currentLang = localStorage.getItem('bosai_lang') === 'ja' ? 'ja' : 'vi';

const i18nStatic = {
  vi: {
    pageTitle: "BŌSAI JAPAN — Cẩm Nang Ứng Phó Động Đất & Sóng Thần",
    toggleLabel: "日本語",
    stripStatus: 'HỆ THỐNG HƯỚNG DẪN THIÊN TAI NHẬT BẢN — <span class="jp-label">防災ガイド</span>',
    hotlineFire: "Cứu hỏa / Cấp cứu:",
    hotlinePolice: "Cảnh sát:",
    hotlineNtt: "Tin nhắn thảm họa NTT:",
    brandSub: "Kiến thức & Kỹ năng Sinh tồn",
    navProtocol: "Phản ứng tức thì",
    navShindo: "Thang Shindo",
    navTsunami: "Sơ tán Sóng thần",
    navChecklist: "Túi sinh tồn 72h",
    navDrill: "Kiểm tra phản xạ",
    sosBtnFull: "Thẻ cầu cứu Tiếng Nhật",
    sosBtnShort: "Thẻ SOS",
    mNavProtocol: "01. Phản ứng tức thì theo bối cảnh",
    mNavShindo: "02. Thang cường độ địa chấn Shindo",
    mNavTsunami: "03. Quy tắc sơ tán Sóng thần",
    mNavChecklist: "04. Danh mục túi sinh tồn 72 giờ",
    mNavDrill: "05. Kiểm tra phản xạ sinh tồn",
    heroEyebrow: "CHUẨN HƯỚNG DẪN CƠ QUAN KHÍ TƯỢNG NHẬT BẢN (JMA)",
    heroTitle: "Chủ động giữ mạng sống trong 10 giây đầu tiên khi mặt đất rung chuyển.",
    heroDesc: "Trang bị quy trình phản ứng chuẩn xác tại nhà riêng, tàu điện, văn phòng và khu vực ven biển Nhật Bản — từ lúc còi báo động EEW vang lên đến khi tới điểm lánh nạn an toàn.",
    heroCtaPrimary: "Xem quy trình ứng phó",
    heroCtaSecondary: "Kiểm tra túi sinh tồn 72h",
    sec1Tag: "01 / PHẢN ỨNG THEO BỐI CẢNH",
    sec1Title: "Bạn đang ở đâu khi động đất xảy ra?",
    sec1Sub: "Chọn vị trí hiện tại để xem quy tắc hành động tiêu chuẩn và hình ảnh mô phỏng khu vực an toàn tương ứng.",
    tabHome: "Trong nhà / Chung cư",
    tabStreet: "Ngoài đường phố",
    tabTrain: "Tàu điện / Nhà ga",
    tabCoast: "Vùng ven biển",
    forbiddenLabel: "Tuyệt đối tránh:",
    sec2Tag: "02 / THANG ĐO ĐỊA CHẤN NHẬT BẢN",
    sec2Title: "Hiểu đúng thang cường độ Shindo (震度)",
    sec2Sub: "Nhật Bản đo mức độ rung lắc thực tế tại mặt đất theo thang Shindo (từ 0 đến 7), khác với độ lớn Magnitude tại tâm chấn.",
    seismoLabel: "JMA SEISMOGRAPH // MÔ PHỎNG BIÊN ĐỘ RUNG",
    shindoCard1: "Cảm nhận của con người",
    shindoCard2: "Tác động trong nhà & Kết cấu",
    shindoCard3: "Hành động bắt buộc",
    sec3Tag: "03 / QUY TẮC SƠ TÁN SÓNG THẦN (津波避難)",
    sec3Title: "Ba nguyên tắc vàng tại khu vực ven biển",
    sec3Sub: "Sóng thần tại Nhật Bản di chuyển với vận tốc tương đương máy bay phản lực ngoài khơi và có thể ập vào bờ chỉ sau vài phút.",
    tsu1Metric: "03 PHÚT",
    tsu1Title: "Rời bờ biển ngay lập tức",
    tsu1Desc: "Không chờ thông báo chính thức nếu cảm thấy rung chấn mạnh hoặc rung lắc kéo dài trên 30 giây gần bờ biển. Di chuyển ngay lập tức.",
    tsu2Metric: "≥ 10 – 30M",
    tsu2Title: "Tìm điểm cao thay vì đi xa",
    tsu2Desc: "Ưu tiên chạy lên đồi cao hoặc các tòa nhà kiên cố có biển chỉ dẫn <strong>Tsunami Hinan Biru (津波避難ビル)</strong> từ tầng 3 trở lên.",
    tsu3Metric: "ĐỢT 2 & 3",
    tsu3Title: "Không quay lại cho đến khi gỡ lệnh",
    tsu3Desc: "Sóng thần gồm nhiều đợt liên tiếp; đợt thứ hai hoặc thứ ba thường cao và tàn phá mạnh hơn đợt đầu tiên. Tuyệt đối không về nhà lấy đồ.",
    elevTitle: "Sơ tán bằng cách đi bộ — Không sử dụng ô tô cá nhân",
    elevDesc: "Tắc nghẽn giao thông và đường nứt gãy sau động đất sẽ kẹt cứng xe cộ ngay trong vùng ngập sóng thần.",
    sec4Tag: "04 / CHUẨN BỊ TRƯỚC THẢM HỌA",
    sec4Title: "Túi sinh tồn 72 giờ (非常持出袋)",
    sec4Sub: "Lực lượng cứu hộ thường mất 3 ngày đầu để tiếp cận toàn diện. Hãy đánh dấu các vật dụng bạn đã chuẩn bị sẵn tại nhà.",
    kitProgressLabel: "Mức độ sẵn sàng của bạn",
    kitStatCount: "Vật dụng đã có",
    kitStatWeight: "Tổng trọng lượng",
    kitAdvice: "Khuyến nghị trọng lượng lý tưởng để chạy bộ sơ tán: dưới <strong>10 kg</strong> đối với nam và <strong>7 kg</strong> đối với nữ.",
    filterAll: "Tất cả (10)",
    filterWater: "Nước & Thực phẩm",
    filterMedical: "Y tế & Vệ sinh",
    filterGear: "Chiếu sáng & Liên lạc",
    filterDocs: "Giấy tờ & Tiền mặt",
    sec5Tag: "05 / MÔ PHỎNG TÌNH HUỐNG THỰC TẾ",
    sec5Title: "Kiểm tra phản xạ sinh tồn 60 giây",
    quizSource: "Dựa trên sổ tay ứng phó thảm họa Tokyo Bousai",
    footerSub: "Cổng thông tin kỹ năng ứng phó thiên tai",
    footerDesc: "Nội dung được biên soạn theo tiêu chuẩn phòng chống thiên tai của Cơ quan Khí tượng Nhật Bản (JMA) và Cục Phòng chống Thiên tai Nội các Nhật Bản.",
    footerCol2Title: "Ứng dụng nên cài đặt tại Nhật",
    footerCol3Title: "Đầu số khẩn cấp",
    footerNum119: "119 — Cứu hỏa & Xe cấp cứu",
    footerNum110: "110 — Cảnh sát Nhật Bản",
    footerNum118: "118 — Cứu nạn trên biển",
    footerNum171: "171 — Hộp thư thoại thảm họa",
    modalTitle: "Thẻ giao tiếp khẩn cấp tại Nhật",
    modalSub: "Đưa màn hình này cho người dân Nhật Bản hoặc nhân viên cứu hộ xung quanh khi cần trợ giúp:",
    phrase1Sub: "Hinan-basho wa doko desu ka? — <strong>Nơi lánh nạn ở đâu?</strong>",
    phrase2Sub: "Tsunami wa kimasu ka? — <strong>Có sóng thần không? Chỗ cao ở đâu?</strong>",
    phrase3Sub: "Kega o shite imasu — <strong>Tôi bị thương. Xin gọi xe cấp cứu (119).</strong>"
  },
  ja: {
    pageTitle: "BŌSAI JAPAN — 地震・津波 防災対策ガイド",
    toggleLabel: "Tiếng Việt",
    stripStatus: '日本全国 防災・減災アクションガイド — <span class="jp-label">BŌSAI JAPAN</span>',
    hotlineFire: "火事・救急:",
    hotlinePolice: "警察:",
    hotlineNtt: "災害用伝言ダイヤル:",
    brandSub: "地震・津波サバイバルガイド",
    navProtocol: "状況別の初動対応",
    navShindo: "気象庁 震度階級",
    navTsunami: "津波避難の原則",
    navChecklist: "72時間 非常持出袋",
    navDrill: "防災判断テスト",
    sosBtnFull: "緊急コミュニケーションカード",
    sosBtnShort: "緊急カード",
    mNavProtocol: "01. 状況別の初動アクション",
    mNavShindo: "02. 気象庁 震度階級ガイド",
    mNavTsunami: "03. 津波避難の三原則",
    mNavChecklist: "04. 72時間 非常持出袋チェック",
    mNavDrill: "05. 実践サバイバル判断テスト",
    heroEyebrow: "気象庁（JMA）・内閣府 防災基準準拠",
    heroTitle: "揺れを感じた最初の10秒間で、命を守る行動を。",
    heroDesc: "自宅・電車内・オフィス・沿岸部など、日本国内のあらゆる場所で緊急地震速報（EEW）の受信から安全な避難場所への移動まで、命を守る標準行動を網羅しています。",
    heroCtaPrimary: "初動対応を確認する",
    heroCtaSecondary: "非常持出袋をチェック",
    sec1Tag: "01 / 状況別の初動アクション",
    sec1Title: "地震発生時、あなたはどこにいますか？",
    sec1Sub: "現在いる場所を選択すると、標準的な安全確保の手順と避難イメージを確認できます。",
    tabHome: "自宅・マンション",
    tabStreet: "屋外・繁華街",
    tabTrain: "電車内・駅構内",
    tabCoast: "沿岸部・河口付近",
    forbiddenLabel: "絶対禁止事項：",
    sec2Tag: "02 / 気象庁 震度階級ガイド",
    sec2Title: "震度階級（震度3〜7）を正しく理解する",
    sec2Sub: "日本では地震そのものの規模（マグニチュード）ではなく、各地点の実際の揺れの強さを「震度」で表します。",
    seismoLabel: "JMA SEISMOGRAPH // 地震動振幅シミュレーション",
    shindoCard1: "人の体感・行動",
    shindoCard2: "屋内の状況・建物への影響",
    shindoCard3: "取るべき安全行動",
    sec3Tag: "03 / 津波避難の三原則",
    sec3Title: "沿岸部で命を守る3つの鉄則",
    sec3Sub: "津波は沖合ではジェット機に匹敵する速度で伝わり、地震発生からわずか数分で沿岸に到達することがあります。",
    tsu1Metric: "発生後 3分",
    tsu1Title: "揺れたら即座に海岸から離れる",
    tsu1Desc: "海辺で強い揺れ、または30秒以上の長い揺れを感じたら、大津波警報の発令を待たずに直ちに避難を開始してください。",
    tsu2Metric: "標高 10〜30m+",
    tsu2Title: "「遠く」より「高い場所」を目指す",
    tsu2Desc: "内陸へ遠く逃げるよりも、近くの高台や<strong>「津波避難ビル」</strong>の標識がある鉄筋コンクリート造建物の3階以上へ避難してください。",
    tsu3Metric: "第2波・第3波",
    tsu3Title: "警報解除まで絶対に戻らない",
    tsu3Desc: "津波は何度も繰り返し襲来し、第2波・第3波の方が高くなる傾向があります。荷物を取りに自宅へ戻ることは絶対にやめてください。",
    elevTitle: "避難は「徒歩」が原則 — 自家用車は使用しない",
    elevDesc: "地震後の道路損壊や渋滞により車が立ち往生し、車ごと津波に巻き込まれる危険が極めて高くなります。",
    sec4Tag: "04 / 災害への事前備蓄",
    sec4Title: "72時間を生き抜く非常持出袋",
    sec4Sub: "大規模災害時、公的支援が本格化するまで約3日間かかります。自宅に備えている防災用品をチェックしましょう。",
    kitProgressLabel: "現在の備蓄達成率",
    kitStatCount: "準備済みアイテム",
    kitStatWeight: "合計重量目安",
    kitAdvice: "徒歩で安全に避難できる目安重量：男性は <strong>10 kg</strong> 以下、女性は <strong>7 kg</strong> 以下が推奨されています。",
    filterAll: "すべて (10)",
    filterWater: "飲料水・非常食",
    filterMedical: "救急・衛生用品",
    filterGear: "照明・情報連絡",
    filterDocs: "貴重品・現金",
    sec5Tag: "05 / 実践サバイバル判断テスト",
    sec5Title: "60秒 防災アクション判断ドリル",
    quizSource: "東京都防災ブック「東京防災」の行動基準に基づく",
    footerSub: "地震・津波 防災情報ポータル",
    footerDesc: "本ガイドは気象庁（JMA）および内閣府防災情報の公式ガイドラインに基づき構成されています。",
    footerCol2Title: "日本で入れておくべき防災アプリ",
    footerCol3Title: "緊急通報・災害ダイヤル",
    footerNum119: "119 — 火事・救急車",
    footerNum110: "110 — 警察（事件・事故）",
    footerNum118: "118 — 海上保安庁（海の事故）",
    footerNum171: "171 — 災害用伝言ダイヤル",
    modalTitle: "緊急時指さしコミュニケーションカード",
    modalSub: "救助隊や周囲の人にこの画面を見せて状況を伝えてください：",
    phrase1Sub: "ひなんばしょは どこですか？（避難場所の確認）",
    phrase2Sub: "つなみは きますか？ たかいばしょは どこですか？",
    phrase3Sub: "けがを しています。きゅうきゅうしゃを よんでください（119番）"
  }
};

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
const heroSlidesData = {
  vi: [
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
  ],
  ja: [
    {
      tag: "TOKYO — 都市部",
      caption: "緊急地震速報（EEW）を受信したら、最初の10秒で頭部を守り、窓ガラスや背の高い家具から離れてください。"
    },
    {
      tag: "COASTAL — 沿岸部",
      caption: "海沿いで強い揺れや長い揺れを感じたら、警報を待たずに直ちに標高10m以上の高台へ避難してください。"
    },
    {
      tag: "TRANSIT — 鉄道・駅構内",
      caption: "電車内や駅構内では手すりやつり革にしっかりつかまり、姿勢を低くして駅係員の指示に従ってください。"
    },
    {
      tag: "HIGHLAND — 指定避難場所",
      caption: "車を使わず徒歩で高台、または3階以上の鉄筋コンクリート造の津波避難ビルへ移動してください。"
    }
  ]
};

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

function updateSlideText(index) {
  const slideInfo = heroSlidesData[currentLang][index];
  slideIndexLabel.textContent = `0${index + 1} / 0${slideElements.length}`;
  slideLocationTag.textContent = slideInfo.tag;
  slideCaptionText.textContent = slideInfo.caption;
}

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
    updateSlideText(currentSlide);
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
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85",
    vi: {
      zoneTag: "SAFE ZONE // DƯỚI BÀN KIÊN CỐ",
      title: "Trong nhà riêng hoặc căn hộ cao tầng",
      caption: "Ưu tiên chui xuống gầm bàn chắc chắn, dùng gối hoặc cặp sách che vùng gáy và đầu.",
      steps: [
        { title: "Che chắn đầu & hạ thấp trọng tâm", desc: "Chui xuống gầm bàn ăn hoặc bàn làm việc kiên cố, bám chặt chân bàn cho đến khi hết rung lắc." },
        { title: "Mở hé cửa ra vào tạo lối thoát", desc: "Khung cửa có thể bị biến dạng do địa chấn làm kẹt cứng; mở hé cửa giúp đảm bảo đường thoát hiểm." },
        { title: "Ngắt bếp gas & cầu dao điện sau khi dứt rung", desc: "Bếp gas Nhật Bản tự ngắt khi rung lớn, nhưng bạn cần khóa van tổng trước khi rời khỏi nhà." }
      ],
      warning: "Không chạy lao ra cầu thang hoặc dùng thang máy khi tòa nhà đang rung lắc."
    },
    ja: {
      zoneTag: "SAFE ZONE // 頑丈な机の下へ",
      title: "自宅または高層マンションにいる場合",
      caption: "頑丈なテーブルや机の下に入り、クッションやカバンで頭部と首筋を保護してください。",
      steps: [
        { title: "姿勢を低くし、頭部を守る", desc: "揺れが収まるまで、頑丈な机の下に身を隠し、机の脚をしっかり握って待機します。" },
        { title: "玄関ドアを開けて避難経路を確保", desc: "地震の歪みでドアが開かなくなるのを防ぐため、揺れが弱まったら玄関の扉を開けておきます。" },
        { title: "揺れが収まってから火の元・ブレーカー確認", desc: "日本のガスメーターは自動遮断されますが、避難前には必ず元栓とブレーカーを切ってください。" }
      ],
      warning: "揺れている最中に階段へ駆け出したり、エレベーターを使用したりしないでください。"
    }
  },
  street: {
    code: "PROTOCOL // OUTDOOR-02",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85",
    vi: {
      zoneTag: "OPEN SPACE // CÔNG VIÊN & BÃI RỘNG",
      title: "Đang đi bộ trên đường phố hoặc khu thương mại",
      caption: "Tránh xa mặt tiền kính tòa nhà cao tầng, biển quảng cáo treo và tường gạch block.",
      steps: [
        { title: "Dùng túi xách che đỉnh đầu", desc: "Mảnh kính vỡ, gạch ốp tường và biển hiệu rơi từ trên cao là nguyên nhân gây thương tích hàng đầu." },
        { title: "Di chuyển tới công viên hoặc bãi đỗ xe rộng", desc: "Tránh xa máy bán hàng tự động (có thể đổ sập) và tường rào bê tông cũ." },
        { title: "Tránh xa cột điện và dây cáp đứt", desc: "Giữ khoảng cách an toàn tối thiểu 10m với dây điện bị võng hoặc rơi xuống mặt đường." }
      ],
      warning: "Không trú ẩn dưới mái hiên cửa hàng hoặc sát chân tường bê tông."
    },
    ja: {
      zoneTag: "OPEN SPACE // 公園・広場へ移動",
      title: "屋外の道路や繁華街を歩いている場合",
      caption: "ビルの窓ガラス、吊り看板、ブロック塀などの落下物・倒壊物から直ちに離れてください。",
      steps: [
        { title: "カバンや手で頭上を保護する", desc: "都市部では高層ビルからのガラス破片や外壁タイルの落下が最も危険です。" },
        { title: "公園や広い駐車場などの空き地へ移動", desc: "倒れやすい自動販売機や老朽化したブロック塀のそばから離れてください。" },
        { title: "電柱や垂れ下がった電線に近づかない", desc: "切れた電線には高圧電流が流れている恐れがあるため、10m以上離れてください。" }
      ],
      warning: "商店の軒下やブロック塀のすぐそばで立ち止まらないでください。"
    }
  },
  train: {
    code: "PROTOCOL // TRANSIT-03",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=85",
    vi: {
      zoneTag: "AUTO-BRAKE // BÁM CHẶT TAY VỊN",
      title: "Trên tàu điện Shinkansen, tàu nội đô hoặc nhà ga",
      caption: "Tàu sẽ phanh khẩn cấp tự động khi nhận tín hiệu EEW — hãy bám chặt tay vịn ngay lập tức.",
      steps: [
        { title: "Giữ chặt tay vịn hoặc cột đứng", desc: "Hệ thống phanh khẩn cấp kích hoạt đột ngột tạo quán tính rất mạnh, dễ gây ngã va đập." },
        { title: "Ngồi thụp xuống nếu đang đứng gần cửa", desc: "Bảo vệ đầu bằng ba lô đặt trên đùi, tránh xa giá hành lý phía trên đầu." },
        { title: "Chỉ rời tàu khi có hướng dẫn của nhân viên", desc: "Đường ray bên cạnh có thể vẫn có tàu hoặc dòng điện cao thế; chờ nhân viên mở cửa và đặt thang." }
      ],
      warning: "Tuyệt đối không tự ý kéo cần mở cửa khẩn cấp để nhảy xuống đường ray."
    },
    ja: {
      zoneTag: "AUTO-BRAKE // 手すりにしっかり掴まる",
      title: "新幹線・在来線の車内または駅構内にいる場合",
      caption: "緊急地震速報を受信すると列車は緊急停止します。急ブレーキに備え手すりにつかまってください。",
      steps: [
        { title: "つり革や手すりに両手でしっかりつかまる", desc: "緊急ブレーキによる強い慣性で転倒する危険があるため、踏ん張って姿勢を保ちます。" },
        { title: "ドア付近では低い姿勢を取り頭部を守る", desc: "網棚からの荷物落下に注意し、リュックサックなどを頭上に載せて保護します。" },
        { title: "乗務員・駅係員の誘導があるまで車外に出ない", desc: "隣接線路の列車や高圧電流の危険があるため、勝手に線路へ降りないでください。" }
      ],
      warning: "非常用ドアコックを勝手に操作して線路へ飛び降りないでください。"
    }
  },
  coast: {
    code: "PROTOCOL // COASTAL-04",
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=85",
    vi: {
      zoneTag: "HIGH GROUND // CAO ĐỘ TRÊN 30M",
      title: "Khu vực ven biển, cửa sông hoặc cảng cá",
      caption: "Chạy ngay lên điểm cao trên 10m–30m; không đứng lại quan sát mực nước biển rút.",
      steps: [
        { title: "Chạy ngay lên vùng đất cao hoặc tòa nhà lánh nạn", desc: "Thời gian sóng thần ập tới có thể chỉ từ 3 đến 5 phút sau rung chấn." },
        { title: "Di chuyển dọc theo hướng vuông góc với bờ biển", desc: "Không chạy dọc theo bờ biển hoặc đi dọc theo bờ sông vì sóng thần tràn sâu vào lòng sông." },
        { title: "Ở lại vùng cao ít nhất vài giờ", desc: "Chỉ rời điểm lánh nạn khi Cơ quan Khí tượng Nhật Bản chính thức hủy bỏ cảnh báo sóng thần." }
      ],
      warning: "Nước biển rút đột ngột là dấu hiệu sóng thần sắp ập vào — không bao giờ ra bãi biển xem."
    },
    ja: {
      zoneTag: "HIGH GROUND // 標高30m以上の高台へ",
      title: "沿岸部・河口付近・漁港にいる場合",
      caption: "潮が引くのを待たず、直ちに標高10m〜30m以上の高台へ避難してください。",
      steps: [
        { title: "直ちに高台または津波避難ビルへ走る", desc: "震源が近い場合、揺れからわずか3〜5分で津波の第1波が到達することがあります。" },
        { title: "海岸線や川沿いから直角方向へ離れる", desc: "津波は河川を遡上するため、川沿いを歩くのではなく高台へ向かって移動してください。" },
        { title: "大津波警報・津波警報が解除されるまで待機", desc: "数時間にわたり繰り返し襲来するため、解除宣言が出るまで絶対に下山しないでください。" }
      ],
      warning: "潮が急に引く現象は津波来襲の前兆です。絶対に海の様子を見に行かないでください。"
    }
  }
};

Object.values(scenarios).forEach(item => {
  const preload = new Image();
  preload.src = item.image;
});

const scenarioImgA = document.getElementById('scenarioImgA');
const scenarioImgB = document.getElementById('scenarioImgB');
const scenarioBody = document.getElementById('scenarioBody');
let activeScenarioBuffer = 'A';
let currentScenarioKey = 'home';

function swapDualImage(imgA, imgB, currentBuffer, newSrc, altText) {
  const nextImg = currentBuffer === 'A' ? imgB : imgA;
  const prevImg = currentBuffer === 'A' ? imgA : imgB;

  nextImg.src = newSrc;
  nextImg.alt = altText;
  nextImg.classList.add('is-visible');
  prevImg.classList.remove('is-visible');

  return currentBuffer === 'A' ? 'B' : 'A';
}

function renderScenario(key, swapImage = true) {
  currentScenarioKey = key;
  const raw = scenarios[key];
  const data = raw[currentLang];
  scenarioBody.classList.add('transitioning');

  if (swapImage) {
    activeScenarioBuffer = swapDualImage(
      scenarioImgA,
      scenarioImgB,
      activeScenarioBuffer,
      raw.image,
      data.title
    );
  }

  setTimeout(() => {
    document.getElementById('scenarioZoneTag').textContent = data.zoneTag;
    document.getElementById('scenarioCaption').textContent = data.caption;
    document.getElementById('scenarioCode').textContent = raw.code;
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
  }, 180);
}

document.querySelectorAll('.scenario-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.classList.contains('active')) return;
    document.querySelectorAll('.scenario-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderScenario(tab.dataset.scenario, true);
  });
});

/* ================= 3. SHINDO SIMULATOR & LIVE SEISMOGRAPH CANVAS ================= */
const shindoData = [
  {
    level: "3", jp: "震度3", gal: "8 – 25 gal", amp: 4, freq: 0.04, severe: false,
    vi: {
      human: "Hầu hết người trong nhà đều cảm nhận rõ rung lắc; người đang ngủ có thể tỉnh giấc.",
      structure: "Chén đĩa trên kệ phát ra tiếng va chạm nhẹ; dây điện ngoài trời đung đưa rõ rệt.",
      action: "Giữ bình tĩnh, kiểm tra nguồn lửa đang đun nấu và theo dõi bản tin JMA."
    },
    ja: {
      human: "屋内にいる人のほとんどが揺れを感じ、寝ている人の大半が目を覚まします。",
      structure: "棚にある食器類が音を立てることがあり、屋外の電線が少し揺れます。",
      action: "落ち着いて火の元を確認し、テレビや防災アプリで地震情報を確認してください。"
    }
  },
  {
    level: "4", jp: "震度4", gal: "25 – 80 gal", amp: 8, freq: 0.06, severe: false,
    vi: {
      human: "Đa số mọi người giật mình hoảng sợ; người đang đi bộ cảm nhận mặt đất chao đảo.",
      structure: "Đèn treo đung đưa mạnh; đồ vật đặt không vững có thể đổ; bình hoa có thể rơi.",
      action: "Tránh xa cửa sổ kính và tủ sách cao; chuẩn bị sẵn giày dép gần chỗ ngủ."
    },
    ja: {
      human: "ほとんどの人が驚き、歩いている人のほとんどが揺れを感じます。",
      structure: "つり下げ物は大きく揺れ、棚にある不安定な置物が倒れることがあります。",
      action: "窓ガラスや背の高い本棚から離れ、就寝時はスリッパや靴を枕元に用意してください。"
    }
  },
  {
    level: "5-", jp: "震度5弱", gal: "80 – 140 gal", amp: 13, freq: 0.09, severe: true,
    vi: {
      human: "Nhiều người hoảng sợ, cảm thấy cần phải bám vào vật cố định để giữ thăng bằng.",
      structure: "Sách vở và bát đĩa rơi khỏi kệ; đồ nội thất không cố định bắt đầu dịch chuyển.",
      action: "Chui ngay xuống gầm bàn bảo vệ đầu; mở hé cửa thoát hiểm sau khi giảm rung."
    },
    ja: {
      human: "大半の人が恐怖を覚え、物につかまりたいと感じます。",
      structure: "棚にある食器類や本が落ちることがあり、固定していない家具が移動することがあります。",
      action: "直ちに机の下に入り頭部を守り、揺れが収まったら避難用の出口を確保してください。"
    }
  },
  {
    level: "5+", jp: "震度5強", gal: "140 – 250 gal", amp: 17, freq: 0.12, severe: true,
    vi: {
      human: "Rất khó bước đi nếu không có điểm tựa vững chắc.",
      structure: "Tủ quần áo, tủ lạnh không bắt vít có thể đổ sập; tường gạch block yếu có thể nứt.",
      action: "Bảo vệ đầu tuyệt đối; nếu ở gần bờ biển, sơ tán lên vùng cao ngay lập tức."
    },
    ja: {
      human: "物につかまらないと歩くことが困難になります。",
      structure: "固定していないタンスや冷蔵庫が倒れることがあり、補強のないブロック塀が崩れます。",
      action: "身の安全を最優先し、沿岸部にいる場合は直ちに高台へ避難してください。"
    }
  },
  {
    level: "6-", jp: "震度6弱", gal: "250 – 315 gal", amp: 21, freq: 0.15, severe: true,
    vi: {
      human: "Không thể đứng vững trên mặt đất; có thể bị hất ngã.",
      structure: "Nhiều đồ đạc nặng bị lật đổ; cửa ra vào có thể kẹt cứng; kính cửa sổ vỡ văng.",
      action: "Cố thủ dưới bàn chắc chắn; mang giày đế dày trước khi di chuyển tránh mảnh thủy tinh."
    },
    ja: {
      human: "立っていることが困難になり、転倒することがあります。",
      structure: "固定していない重い家具の多くが移動・転倒し、開かなくなるドアが多くなります。",
      action: "頑丈な机の下で揺れが収まるのを待ち、ガラス破片に注意して厚底の靴を履いてください。"
    }
  },
  {
    level: "6+", jp: "震度6強", gal: "315 – 400 gal", amp: 24, freq: 0.19, severe: true,
    vi: {
      human: "Không thể đứng dậy hay di chuyển nếu không bò bằng tay.",
      structure: "Hầu hết đồ nội thất không cố định bị văng đổ; nhà gỗ cũ có nguy cơ sập cao.",
      action: "Thoát khỏi nhà ngay khi dứt rung lắc chính và di chuyển đến khu lánh nạn chỉ định."
    },
    ja: {
      human: "立っていることができず、はわないと動くことができません。",
      structure: "固定していない家具のほとんどが倒れ、耐震性の低い木造住宅は傾く・倒れるものが多くなります。",
      action: "本震が収まり次第、建物の倒壊や火災に注意しながら指定避難場所へ避難してください。"
    }
  },
  {
    level: "7", jp: "震度7", gal: "> 400 gal", amp: 27, freq: 0.23, severe: true,
    vi: {
      human: "Bị hất tung theo rung chấn dữ dội, hoàn toàn mất khả năng tự di chuyển.",
      structure: "Tường bê tông cốt thép có thể hư hại nặng; sạt lở đất và đứt gãy đường sá diện rộng.",
      action: "Ưu tiên sống sót tại chỗ, tránh xa mọi công trình nghiêng nứt và theo dõi cứu hộ."
    },
    ja: {
      human: "激しい揺れに翻弄され、自分の意志で行動することが全くできなくなります。",
      structure: "耐震性の高い建物でも傾いたり大きく破壊されることがあり、大規模な地滑りや道路寸断が発生します。",
      action: "その場で命を守る行動を最優先し、倒壊の危険がある建物から離れて救助・避難情報を待ってください。"
    }
  }
];

const shindoSelector = document.getElementById('shindoSelector');
const shindoPanel = document.getElementById('shindoPanel');
const shindoDetail = document.getElementById('shindoDetail');
const seismoDot = document.getElementById('seismoDot');
const shindoGalText = document.getElementById('shindoGalText');

let currentShindoIdx = 3;
let targetWaveAmp = 17;
let currentWaveAmp = 17;
let targetWaveFreq = 0.12;
let currentWaveIsSevere = true;

function selectShindo(idx, triggerShake = true) {
  currentShindoIdx = idx;
  const raw = shindoData[idx];
  const localized = raw[currentLang];

  document.querySelectorAll('.shindo-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
  });

  targetWaveAmp = raw.amp;
  targetWaveFreq = raw.freq;
  currentWaveIsSevere = raw.severe;

  seismoDot.classList.toggle('severe', raw.severe);
  shindoGalText.textContent = `${raw.jp} // ${raw.gal}`;

  if (triggerShake && raw.severe) {
    shindoPanel.classList.remove('quake-shake');
    void shindoPanel.offsetWidth;
    shindoPanel.classList.add('quake-shake');
  }

  shindoDetail.classList.add('updating');
  setTimeout(() => {
    document.getElementById('shindoHuman').textContent = localized.human;
    document.getElementById('shindoStructure').textContent = localized.structure;
    document.getElementById('shindoAction').textContent = localized.action;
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

  waveCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  waveCtx.lineWidth = 1;
  waveCtx.beginPath();
  waveCtx.moveTo(0, midY);
  waveCtx.lineTo(w, midY);
  waveCtx.stroke();

  currentWaveAmp += (targetWaveAmp - currentWaveAmp) * 0.08;

  waveCtx.strokeStyle = currentWaveIsSevere ? '#D63626' : '#38BDF8';
  waveCtx.lineWidth = 1.8;
  waveCtx.beginPath();

  for (let x = 0; x <= w; x += 2) {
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

/* ================= 4. 72H EMERGENCY KIT CHECKLIST ================= */
const kitCategoryMedia = {
  all: {
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    viLabel: "72H EMERGENCY PACK",
    jaLabel: "72時間 非常持出袋セット"
  },
  water: {
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=85",
    viLabel: "WATER & RATIONS // 3 DAYS",
    jaLabel: "飲料水・非常食（3日分）"
  },
  medical: {
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=900&q=85",
    viLabel: "FIRST AID & THERMAL CARE",
    jaLabel: "救急セット・簡易トイレ・防寒"
  },
  gear: {
    image: "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?auto=format&fit=crop&w=900&q=85",
    viLabel: "LIGHTING & SIGNAL GEAR",
    jaLabel: "照明・モバイルバッテリー・笛"
  },
  docs: {
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    viLabel: "ID DOCUMENTS & COINS",
    jaLabel: "身分証コピー・現金（小銭）"
  }
};

Object.values(kitCategoryMedia).forEach(m => {
  const img = new Image();
  img.src = m.image;
});

const kitItems = [
  {
    id: "k1", cat: "water", weight: 3.0,
    vi: { name: "Nước uống đóng chai (3 lít / người)", note: "Duy trì 1 lít/ngày trong 72 giờ đầu" },
    ja: { name: "飲料水ペットボトル（1人あたり 3リットル）", note: "最初の72時間を乗り切るため1日1リットルを目安に備蓄" }
  },
  {
    id: "k2", cat: "water", weight: 1.4,
    vi: { name: "Lương khô / Thực phẩm ăn liền không cần nấu", note: "Bánh quy năng lượng, cơm khô Alpha, thanh dinh dưỡng" },
    ja: { name: "調理不要の非常食（3日分）", note: "乾パン・アルファ化米・栄養補助食品など火を使わず食べられるもの" }
  },
  {
    id: "k3", cat: "gear", weight: 0.3,
    vi: { name: "Đèn pin LED đội đầu & pin dự phòng", note: "Giúp rảnh cả hai tay khi di chuyển trong bóng tối" },
    ja: { name: "LEDヘッドライト＆予備電池", note: "停電時の暗闇でも両手を空けて安全に避難できます" }
  },
  {
    id: "k4", cat: "gear", weight: 0.3,
    vi: { name: "Pin sạc dự phòng dung lượng ≥ 10.000mAh", note: "Kèm dây cáp tương thích điện thoại" },
    ja: { name: "大容量モバイルバッテリー（10,000mAh以上）", note: "スマートフォンの充電ケーブルも必ず同梱してください" }
  },
  {
    id: "k5", cat: "gear", weight: 0.2,
    vi: { name: "Còi cứu hộ tần số cao & găng tay bảo hộ", note: "Phát tín hiệu khi bị mắc kẹt, tránh mảnh kính vỡ" },
    ja: { name: "防災用ホイッスル＆軍手・防刃手袋", note: "閉じ込められた際の救助要請とガラス破片からの手の保護" }
  },
  {
    id: "k6", cat: "medical", weight: 0.5,
    vi: { name: "Bộ sơ cứu y tế cá nhân & thuốc đặc trị", note: "Băng gạc, sát khuẩn, thuốc giảm đau, thuốc cá nhân 7 ngày" },
    ja: { name: "救急セット＆常備薬（7日分）", note: "絆創膏・消毒液・鎮痛剤・持病の処方薬とお薬手帳のコピー" }
  },
  {
    id: "k7", cat: "medical", weight: 0.4,
    vi: { name: "Nhà vệ sinh di động khẩn cấp (5–10 túi)", note: "Rất quan trọng khi hệ thống nước đô thị bị ngắt" },
    ja: { name: "携帯用非常トイレ（5〜10回分）", note: "断水時に最も困るトイレ問題を解決する必須アイテムです" }
  },
  {
    id: "k8", cat: "medical", weight: 0.3,
    vi: { name: "Chăn giữ nhiệt nhôm & áo mưa gọn nhẹ", note: "Chống hạ thân nhiệt ban đêm tại điểm lánh nạn" },
    ja: { name: "アルミ防寒シート＆レインコート", note: "避難所での夜間の冷え込みや低体温症を防ぎます" }
  },
  {
    id: "k9", cat: "docs", weight: 0.1,
    vi: { name: "Bản sao Thẻ ngoại kiều (Zairyu Card) & Hộ chiếu", note: "Bọc trong túi zip chống nước tuyệt đối" },
    ja: { name: "在留カード・パスポート・健康保険証のコピー", note: "防水ジッパー袋に入れて保管してください" }
  },
  {
    id: "k10", cat: "docs", weight: 0.2,
    vi: { name: "Tiền mặt mệnh giá nhỏ (Tiền xu 100¥ & tờ 1.000¥)", note: "Dùng cho điện thoại công cộng và máy bán hàng khi mất điện" },
    ja: { name: "現金（100円玉・10円玉硬貨と1,000円札）", note: "停電時はキャッシュレス決済が使えず、公衆電話には硬貨が必要です" }
  }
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
    const loc = item[currentLang];
    return `
      <div class="check-row ${isChecked ? 'checked' : ''}" data-id="${item.id}">
        <div class="check-left">
          <div class="custom-box">
            ${isChecked ? '<i data-lucide="check" width="14" height="14"></i>' : ''}
          </div>
          <div>
            <div class="check-title">${loc.name}</div>
            <div class="check-note">${loc.note}</div>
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
    const label = currentLang === 'ja' ? media.jaLabel : media.viLabel;
    activeKitBuffer = swapDualImage(kitImgA, kitImgB, activeKitBuffer, media.image, label);
    kitCategoryLabel.textContent = label;

    renderChecklist();
  });
});

/* ================= 5. SURVIVAL DRILL QUIZ ================= */
const quizData = [
  {
    correct: 1,
    vi: {
      q: "Bạn đang ở tầng 14 chung cư tại Tokyo và chuông cảnh báo động đất khẩn cấp (EEW) trên điện thoại vang lên dữ dội. Hành động đầu tiên là gì?",
      options: [
        "Chạy ngay ra thang máy để xuống tầng trệt trước khi rung lắc mạnh.",
        "Chui ngay xuống gầm bàn chắc chắn, dùng gối hoặc túi che vùng đầu và gáy.",
        "Mở toàn bộ cửa sổ kính để quan sát tình hình bên ngoài."
      ],
      explanation: "Chính xác. Tòa nhà cao tầng tại Nhật được thiết kế chống sập, nguy cơ lớn nhất trong 10 giây đầu là đồ đạc đổ và kính vỡ. Thang máy sẽ tự động dừng ở tầng gần nhất."
    },
    ja: {
      q: "東京のマンション14階にいる時、スマートフォンの緊急地震速報（EEW）が鳴り響きました。最初に取るべき行動はどれですか？",
      options: [
        "大きな揺れが来る前に、急いでエレベーターに乗って1階へ降りる。",
        "直ちに頑丈なテーブルの下に入り、クッションやカバンで頭部と首を守る。",
        "外の状況を確認するため、窓ガラスをすべて全開にする。"
      ],
      explanation: "正解です。日本の高層マンションは高い耐震基準で設計されており、最初の10秒間で最も危険なのは家具の転倒やガラスの飛散です。エレベーターは最寄り階に自動停止します。"
    }
  },
  {
    correct: 0,
    vi: {
      q: "Bạn đang đi dạo gần bờ biển ở tỉnh Chiba, mặt đất rung lắc mạnh khoảng 40 giây rồi ngừng lại. Bạn chưa nghe thấy loa phát thanh. Bạn nên làm gì?",
      options: [
        "Lập tức đi bộ chạy lên đồi cao hoặc tòa nhà kiên cố từ tầng 3 trở lên.",
        "Đứng trên bờ kè quan sát xem mực nước biển có rút xuống hay không.",
        "Lên ô tô riêng và lái thật nhanh dọc theo con đường ven biển."
      ],
      explanation: "Chính xác. Rung chấn mạnh hoặc kéo dài tại vùng duyên hải chính là cảnh báo sóng thần tự nhiên. Không chờ thông báo và tuyệt đối không lái ô tô gây kẹt đường."
    },
    ja: {
      q: "千葉県の海岸近くを散歩中、約40秒間の強い揺れを感じました。まだ防災無線は聞こえません。どう行動すべきですか？",
      options: [
        "放送を待たず、直ちに徒歩で高台または3階以上の津波避難ビルへ走る。",
        "防波堤の上に立ち、潮が引いていくかどうか海面を観察する。",
        "自家用車に乗り込み、海岸沿いの道路を全速力で運転して逃げる。"
      ],
      explanation: "正解です。沿岸部での強い揺れや長い揺れそのものが「自然の津波警報」です。放送を待たずに徒歩で高台へ避難してください。車での避難は渋滞に巻き込まれ極めて危険です。"
    }
  },
  {
    correct: 1,
    vi: {
      q: "Sau động đất lớn, hệ thống mạng di động bị quá tải không thể gọi thông thường. Bạn muốn nhắn tin báo bình an cho người thân tại Nhật bằng số nào?",
      options: [
        "Quay số 118 để nhờ lực lượng tuần duyên chuyển lời.",
        "Sử dụng dịch vụ tổng đài tin nhắn thảm họa NTT 171 hoặc bảng tin Web171.",
        "Liên tục gọi lại số di động cá nhân mỗi 5 giây."
      ],
      explanation: "Chính xác. Tổng đài 171 của NTT được thiết kế riêng cho thảm họa tại Nhật Bản, cho phép ghi âm và nghe lại lời nhắn theo số điện thoại đăng ký."
    },
    ja: {
      q: "大地震の発生直後、携帯電話の通話規制がかかり通常の電話がつながりません。家族に無事を伝えるための災害用番号はどれですか？",
      options: [
        "118番にかけて海上保安庁に伝言を頼む。",
        "NTTの災害用伝言ダイヤル「171」または「Web171」を利用する。",
        "相手の携帯電話番号へ5秒おきに連続して発信し続ける。"
      ],
      explanation: "正解です。災害用伝言ダイヤル「171」は被災地の電話番号をキーにして安否の音声メッセージを録音・再生できる日本公式の災害時通信サービスです。"
    }
  }
];

let qIdx = 0;
let score = 0;
let answered = false;
let lastSelectedOption = null;
const quizStage = document.getElementById('quizStage');

function updateQuizMetaLabels() {
  const prefix = currentLang === 'ja' ? 'ケース' : 'TÌNH HUỐNG';
  const scorePrefix = currentLang === 'ja' ? 'スコア' : 'ĐIỂM';
  document.getElementById('quizProgress').textContent = `${prefix} 0${qIdx + 1} / 0${quizData.length}`;
  document.getElementById('quizScore').textContent = `${scorePrefix}: ${score}`;

  const nextLabel = document.getElementById('nextQuizLabel');
  if (currentLang === 'ja') {
    nextLabel.textContent = qIdx < quizData.length - 1 ? '次のケースへ' : '最初からやり直す';
  } else {
    nextLabel.textContent = qIdx < quizData.length - 1 ? 'Tình huống tiếp theo' : 'Làm lại bài kiểm tra';
  }
}

function loadQuiz(animate = false, preserveState = false) {
  if (!preserveState) {
    answered = false;
    lastSelectedOption = null;
  }

  const renderStep = () => {
    const raw = quizData[qIdx];
    const item = raw[currentLang];
    updateQuizMetaLabels();
    document.getElementById('quizQuestion').textContent = item.q;

    const optionsBox = document.getElementById('quizOptions');
    optionsBox.innerHTML = item.options.map((opt, idx) => `
      <button class="quiz-option" data-idx="${idx}" type="button">${opt}</button>
    `).join('');

    const buttons = optionsBox.querySelectorAll('.quiz-option');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => handleQuizAnswer(Number(btn.dataset.idx)));
    });

    const feedback = document.getElementById('quizFeedback');
    const nextBtn = document.getElementById('nextQuizBtn');

    if (preserveState && answered) {
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === raw.correct) btn.classList.add('correct');
        else if (idx === lastSelectedOption) btn.classList.add('wrong');
      });
      feedback.textContent = item.explanation;
      feedback.style.display = 'block';
      nextBtn.classList.remove('hidden');
    } else {
      feedback.style.display = 'none';
      nextBtn.classList.add('hidden');
    }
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
  lastSelectedOption = selectedIdx;
  const raw = quizData[qIdx];
  const item = raw[currentLang];
  const buttons = document.querySelectorAll('.quiz-option');

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === raw.correct) btn.classList.add('correct');
    else if (idx === selectedIdx) btn.classList.add('wrong');
  });

  if (selectedIdx === raw.correct) score++;
  updateQuizMetaLabels();

  const feedback = document.getElementById('quizFeedback');
  feedback.textContent = item.explanation;
  feedback.style.display = 'block';

  document.getElementById('nextQuizBtn').classList.remove('hidden');
}

document.getElementById('nextQuizBtn').addEventListener('click', () => {
  if (qIdx < quizData.length - 1) {
    qIdx++;
  } else {
    qIdx = 0;
    score = 0;
  }
  loadQuiz(true, false);
});

/* ================= 6. MASTER LANGUAGE APPLY & TOGGLE ================= */
const langToggleBtn = document.getElementById('langToggleBtn');
const langToggleLabel = document.getElementById('langToggleLabel');

function applyLanguage(lang, withFade = false) {
  currentLang = lang;
  localStorage.setItem('bosai_lang', lang);
  document.documentElement.lang = lang;

  const applyDOM = () => {
    const dict = i18nStatic[lang];
    document.title = dict.pageTitle;
    langToggleLabel.textContent = dict.toggleLabel;
    langToggleBtn.classList.toggle('is-ja', lang === 'ja');

    // Cập nhật toàn bộ phần tử tĩnh có thuộc tính data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // Cập nhật các khối dữ liệu động theo ngôn ngữ mới
    updateSlideText(currentSlide);
    renderScenario(currentScenarioKey, false);
    selectShindo(currentShindoIdx, false);

    const media = kitCategoryMedia[activeCategory] || kitCategoryMedia.all;
    kitCategoryLabel.textContent = lang === 'ja' ? media.jaLabel : media.viLabel;
    renderChecklist();
    updateKitSummary();

    loadQuiz(false, true);
  };

  if (withFade) {
    document.body.classList.add('lang-switching');
    setTimeout(() => {
      applyDOM();
      document.body.classList.remove('lang-switching');
    }, 150);
  } else {
    applyDOM();
  }
}

langToggleBtn.addEventListener('click', () => {
  const nextLang = currentLang === 'vi' ? 'ja' : 'vi';
  applyLanguage(nextLang, true);
});

// Khởi chạy toàn trang theo ngôn ngữ đã lưu (mặc định Tiếng Việt)
applyLanguage(currentLang, false);

/* ================= 7. EMERGENCY PHRASE MODAL ================= */
const sosModal = document.getElementById('sosModal');
document.getElementById('openSosModal').addEventListener('click', () => {
  toggleMobileMenu(true);
  sosModal.classList.add('open');
});
document.getElementById('closeSosModal').addEventListener('click', () => sosModal.classList.remove('open'));
sosModal.addEventListener('click', (e) => {
  if (e.target === sosModal) sosModal.classList.remove('open');
});