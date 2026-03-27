// ===== 秘密道具数据 =====
const GADGETS = [
  { name: '任意门', icon: '🚪', cat: 'transport', desc: '打开门就能到达世界上任何想去的地方', episode: '多次登场', effect: '瞬间传送到目的地，需要先想好地点' },
  { name: '竹蜻蜓', icon: '🚁', cat: 'transport', desc: '戴在头上就能自由飞翔的便携飞行器', episode: '几乎每集', effect: '飞行速度约80km/h，电池续航约8小时' },
  { name: '时光机', icon: '⏰', cat: 'time', desc: '藏在大雄书桌抽屉里，可以穿越时空', episode: '多次登场', effect: '可前往过去和未来任意时间点' },
  { name: '记忆面包', icon: '🍞', cat: 'life', desc: '把内容印在面包上吃掉就能记住', episode: '第2话', effect: '吃下后完美记忆印上的内容，但上厕所后失效' },
  { name: '如果电话亭', icon: '📞', cat: 'special', desc: '说出"如果…"就能创造一个平行世界', episode: '大雄的魔界大冒险', effect: '改变整个世界的规则，效果可逆' },
  { name: '缩小灯', icon: '🔦', cat: 'transform', desc: '照射后可以将物体缩小', episode: '多次登场', effect: '可缩小任何物体，用放大灯恢复' },
  { name: '放大灯', icon: '🔆', cat: 'transform', desc: '照射后可以将物体放大', episode: '多次登场', effect: '与缩小灯配套使用' },
  { name: '翻译魔芋', icon: '🫘', cat: 'special', desc: '吃下后能听懂并说出任何语言', episode: '多次登场', effect: '包括动物语言和外星语言' },
  { name: '透明斗篷', icon: '👻', cat: 'special', desc: '披上后身体完全透明', episode: '多次登场', effect: '光线穿透身体实现隐身' },
  { name: '空气炮', icon: '💨', cat: 'special', desc: '戴在手上喊"砰"就能发射空气弹', episode: '多次登场', effect: '压缩空气形成冲击波' },
  { name: '穿透环', icon: '⭕', cat: 'transport', desc: '贴在墙上就能穿墙而过', episode: '多次登场', effect: '让固体物质暂时变为可穿透状态' },
  { name: '时光包袱皮', icon: '🧣', cat: 'time', desc: '包住物体可以让它变新或变旧', episode: '多次登场', effect: '正面包变新，反面包变旧' },
  { name: '谎话800', icon: '💊', cat: 'special', desc: '吃下后说的话会变成反义', episode: '哆啦A梦回来了', effect: '说谎变真话，说真话变谎话' },
  { name: '四次元口袋', icon: '🎒', cat: 'special', desc: '哆啦A梦肚子上的口袋，连接四次元空间', episode: '每集', effect: '可存放无限数量的道具' },
  { name: '换衣照相机', icon: '📸', cat: 'transform', desc: '拍照后可以把照片上的衣服穿到身上', episode: '多次登场', effect: '衣服会实体化穿在身上' },
  { name: '石头帽', icon: '🪨', cat: 'special', desc: '戴上后别人会完全忽视你的存在', episode: '多次登场', effect: '比隐身更强，连存在感都消失' },
  { name: '格列佛隧道', icon: '🚇', cat: 'transform', desc: '通过隧道后身体会变大或变小', episode: '多次登场', effect: '一端缩小一端放大' },
  { name: '桃太郎饭团', icon: '🍙', cat: 'special', desc: '给动物吃了就会变得忠诚听话', episode: '多次登场', effect: '动物吃后会服从命令' },
  { name: '天气箱', icon: '🌤️', cat: 'life', desc: '可以自由控制天气', episode: '多次登场', effect: '放入对应天气卡片即可改变天气' },
  { name: '独裁者按钮', icon: '🔴', cat: 'special', desc: '按下后可以让任何人从世界上消失', episode: '独裁者按钮', effect: '消失的人会被所有人遗忘，不可逆' },
  { name: '复原光线', icon: '✨', cat: 'life', desc: '照射后可以修复任何损坏的物品', episode: '多次登场', effect: '让物品恢复到完好状态' },
  { name: '预定电话', icon: '☎️', cat: 'time', desc: '可以预约未来发生的事情', episode: '多次登场', effect: '打电话预约后事件必定发生' },
  { name: '室内旅行机', icon: '🖥️', cat: 'transport', desc: '在室内就能体验世界各地的风景', episode: '多次登场', effect: '全息投影+体感模拟' },
  { name: '人生重来机', icon: '🔄', cat: 'time', desc: '可以回到过去重新开始人生', episode: '多次登场', effect: '保留记忆回到指定年龄' },
];

const CAT_LABELS = {
  all: '全部', transport: '交通出行', time: '时间空间',
  transform: '变身变化', life: '生活便利', special: '特殊能力'
};

// ===== 道具渲染 =====
function renderGadgets(filter = 'all', keyword = '') {
  const grid = document.getElementById('gadgetGrid');
  const empty = document.getElementById('gadgetEmpty');
  const count = document.getElementById('gadgetCount');
  const kw = keyword.toLowerCase();

  const filtered = GADGETS.filter(g =>
    (filter === 'all' || g.cat === filter) &&
    (!kw || g.name.includes(kw) || g.desc.includes(kw) || g.effect.includes(kw))
  );

  count.textContent = filtered.length;

  if (!filtered.length) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  grid.innerHTML = filtered.map(g => `
    <div class="gadget-card fade-in visible">
      <span class="g-icon">${g.icon}</span>
      <div>
        <h4>${g.name}</h4>
        <div class="g-desc">${g.desc}</div>
        <div class="g-meta">🎬 ${g.episode} ｜ ✨ ${g.effect}</div>
        <span class="g-cat-tag">${CAT_LABELS[g.cat]}</span>
      </div>
    </div>
  `).join('');
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
  // 渲染道具
  renderGadgets();

  // 道具搜索
  let searchTimer;
  document.getElementById('gadgetSearch').addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const activeCat = document.querySelector('.filter-btn.active')?.dataset.cat || 'all';
      renderGadgets(activeCat, e.target.value);
    }, 200);
  });

  // 道具分类
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGadgets(btn.dataset.cat, document.getElementById('gadgetSearch').value);
    });
  });

  // 剧场版 Tab 切换
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });

  // 移动端导航
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // 滚动渐入
  document.querySelectorAll('.card, .scene-card, .story-item, .tl-item, .movie-card, .episode-card').forEach(el => el.classList.add('fade-in'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ===== 小测试 =====
  initQuiz();

  // ===== 音乐播放器 =====
  initMusicPlayer();

  // ===== 任意门开关 =====
  initDoorToggle();

  // ===== 留言板 =====
  initGuestbook();

  // 导航：鼠标移动时显示，停止2秒后隐藏；滚动超过hero区域时常驻显示
  const header = document.querySelector('.header');
  const heroEl = document.querySelector('.hero');
  if (header && heroEl) {
    let mouseTimer = null, scrolledPast = false;
    function checkScroll() {
      scrolledPast = window.scrollY > heroEl.offsetHeight * 0.3;
      if (scrolledPast) { header.classList.add('visible'); clearTimeout(mouseTimer); }
    }
    window.addEventListener('scroll', () => { checkScroll(); if (!scrolledPast) { header.classList.add('visible'); clearTimeout(mouseTimer); mouseTimer = setTimeout(() => header.classList.remove('visible'), 2000); } }, { passive: true });
    document.addEventListener('mousemove', () => { header.classList.add('visible'); clearTimeout(mouseTimer); if (!scrolledPast) mouseTimer = setTimeout(() => header.classList.remove('visible'), 2000); });
    checkScroll();
  }

  // 导航高亮当前区块
  const sections = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('.nav-links a');
  function updateActiveLink() {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
    navAs.forEach(a => {
      a.classList.toggle('active-link', a.getAttribute('href') === '#' + cur);
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // 哆啦A梦：可拖拽 + 1秒无操作自动左右飞行（平滑过渡，不闪回）
  const dora = document.querySelector('.flying-doraemon');
  if (dora) {
    const hero = document.querySelector('.hero');
    let dirX = 1, dirY = 1;
    const spd = 1.5, spdY = 0.5;
    let userControl = false, idleTimer = null;
    let posX = hero.offsetWidth / 2, posY = hero.offsetHeight * 0.25;
    let dragging = false, dragOffX = 0, dragOffY = 0;

    dora.style.left = posX + 'px';
    dora.style.top = posY + 'px';
    dora.style.transform = 'none';
    dora.style.pointerEvents = 'auto';

    function resumeAuto() {
      // 从当前位置继续，根据位置决定方向，不闪回
      const heroW = hero.offsetWidth, doraW = dora.offsetWidth || 110;
      posX = parseFloat(dora.style.left) || posX;
      posY = parseFloat(dora.style.top) || posY;
      dirX = posX < heroW / 2 ? 1 : -1;
      userControl = false;
    }

    function startIdleTimer() {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(resumeAuto, 1000);
    }

    function autoFly() {
      if (!userControl && !dragging) {
        const heroW = hero.offsetWidth, heroH = hero.offsetHeight, doraW = dora.offsetWidth || 110;
        posX += spd * dirX;
        posY += spdY * dirY;
        if (posX <= 0) { dirX = 1; posX = 0; }
        if (posX >= heroW - doraW) { dirX = -1; posX = heroW - doraW; }
        if (posY <= heroH * 0.05) dirY = 1;
        if (posY >= heroH * 0.6) dirY = -1;
        dora.style.left = posX + 'px';
        dora.style.top = posY + 'px';
        dora.classList.toggle('facing-left', dirX < 0);
      }
      requestAnimationFrame(autoFly);
    }

    // 拖拽
    dora.addEventListener('mousedown', e => { e.preventDefault(); dragging = true; userControl = true; clearTimeout(idleTimer); const r = dora.getBoundingClientRect(); dragOffX = e.clientX - r.left; dragOffY = e.clientY - r.top; });
    document.addEventListener('mousemove', e => { if (!dragging) return; const hr = hero.getBoundingClientRect(); posX = e.clientX - hr.left - dragOffX; posY = e.clientY - hr.top - dragOffY; dora.style.left = posX + 'px'; dora.style.top = posY + 'px'; });
    document.addEventListener('mouseup', () => { if (dragging) { dragging = false; startIdleTimer(); } });
    // 触摸
    dora.addEventListener('touchstart', e => { e.preventDefault(); dragging = true; userControl = true; clearTimeout(idleTimer); const t = e.touches[0], r = dora.getBoundingClientRect(); dragOffX = t.clientX - r.left; dragOffY = t.clientY - r.top; }, { passive: false });
    document.addEventListener('touchmove', e => { if (!dragging) return; const t = e.touches[0], hr = hero.getBoundingClientRect(); posX = t.clientX - hr.left - dragOffX; posY = t.clientY - hr.top - dragOffY; dora.style.left = posX + 'px'; dora.style.top = posY + 'px'; }, { passive: false });
    document.addEventListener('touchend', () => { if (dragging) { dragging = false; startIdleTimer(); } });

    requestAnimationFrame(autoFly);
  }

  // 眼睛跟随鼠标
  const pupils = document.querySelectorAll('.dora-pupil, .pupil');
  document.addEventListener('mousemove', e => {
    pupils.forEach(p => {
      const eye = p.parentElement;
      const rect = eye.getBoundingClientRect();
      const angle = Math.atan2(e.clientY - rect.top - rect.height / 2, e.clientX - rect.left - rect.width / 2);
      p.style.transform = `translate(${Math.cos(angle) * 4}px, ${Math.sin(angle) * 4}px)`;
    });
  });
});

// ===== 小测试数据与逻辑 =====
const CHAR_QUIZ = [
  { q: '周末你最想做什么？', opts: [
    { t: '睡懒觉到自然醒', v: 'nobita' }, { t: '出去运动或探险', v: 'gian' },
    { t: '看书或研究新东西', v: 'doraemon' }, { t: '和朋友逛街购物', v: 'suneo' },
    { t: '练习一项才艺', v: 'shizuka' }
  ]},
  { q: '遇到困难时你会？', opts: [
    { t: '找朋友帮忙', v: 'nobita' }, { t: '自己硬扛到底', v: 'gian' },
    { t: '冷静分析想办法', v: 'doraemon' }, { t: '想办法绕过去', v: 'suneo' },
    { t: '鼓励自己加油', v: 'shizuka' }
  ]},
  { q: '你最看重什么？', opts: [
    { t: '自由自在', v: 'nobita' }, { t: '力量和勇气', v: 'gian' },
    { t: '知识和能力', v: 'doraemon' }, { t: '面子和地位', v: 'suneo' },
    { t: '善良和温柔', v: 'shizuka' }
  ]},
  { q: '朋友形容你最多的词是？', opts: [
    { t: '善良', v: 'nobita' }, { t: '讲义气', v: 'gian' },
    { t: '靠谱', v: 'doraemon' }, { t: '聪明', v: 'suneo' },
    { t: '温柔', v: 'shizuka' }
  ]}
];
const CHAR_RESULTS = {
  nobita: { icon: '👦', name: '野比大雄', desc: '你和大雄一样善良温柔，虽然有时候会偷懒，但关键时刻总能爆发出惊人的勇气。你重视友情，是朋友们最信赖的伙伴！' },
  gian: { icon: '💪', name: '刚田武（胖虎）', desc: '你有着强大的领导力和正义感！虽然有时候霸道了一点，但你对朋友绝对忠诚，危难时刻第一个冲在前面。' },
  doraemon: { icon: '🤖', name: '哆啦A梦', desc: '你是大家的百宝箱！聪明、可靠、乐于助人。虽然偶尔也会犯迷糊，但你总能在关键时刻拿出最好的解决方案。' },
  suneo: { icon: '😏', name: '骨川小夫', desc: '你聪明机智，善于社交，总能发现别人注意不到的细节。你追求品质生活，审美在线，是朋友圈里的潮流引领者！' },
  shizuka: { icon: '👧', name: '源静香', desc: '你温柔善良，才华横溢。你总是能看到别人的优点，用温暖的力量感染身边的人。你是大家心中的小天使！' }
};

const GADGET_QUIZ = [
  { q: '你最想拥有的超能力是？', opts: [
    { t: '瞬间移动', v: 'door' }, { t: '时间旅行', v: 'timemachine' },
    { t: '飞行', v: 'copter' }, { t: '过目不忘', v: 'bread' },
    { t: '隐身', v: 'cloak' }
  ]},
  { q: '你最大的烦恼是？', opts: [
    { t: '上班/上学路太远', v: 'door' }, { t: '想回到过去改变某件事', v: 'timemachine' },
    { t: '想自由自在不受束缚', v: 'copter' }, { t: '考试/学习记不住', v: 'bread' },
    { t: '想安安静静不被打扰', v: 'cloak' }
  ]},
  { q: '旅行时你最在意什么？', opts: [
    { t: '想去就去，不浪费时间', v: 'door' }, { t: '能看到不同时代的风景', v: 'timemachine' },
    { t: '从空中俯瞰大地', v: 'copter' }, { t: '了解当地文化和历史', v: 'bread' },
    { t: '一个人安静地探索', v: 'cloak' }
  ]}
];
const GADGET_RESULTS = {
  door: { icon: '🚪', name: '任意门', desc: '你追求效率，讨厌浪费时间。任意门让你想去哪就去哪，世界就在门的另一边！' },
  timemachine: { icon: '⏰', name: '时光机', desc: '你是个念旧又充满好奇心的人。时光机让你穿越古今，见证历史，弥补遗憾！' },
  copter: { icon: '🚁', name: '竹蜻蜓', desc: '你向往自由，不喜欢被束缚。竹蜻蜓让你像鸟儿一样翱翔天际，俯瞰世界！' },
  bread: { icon: '🍞', name: '记忆面包', desc: '你热爱学习，渴望知识。记忆面包让你过目不忘，轻松成为学霸！' },
  cloak: { icon: '👻', name: '透明斗篷', desc: '你享受独处，珍惜个人空间。透明斗篷让你随时隐身，做最真实的自己！' }
};

function initQuiz() {
  buildQuiz('charQuizContent', CHAR_QUIZ, 'char', CHAR_RESULTS, 'charQuizResult');
  buildQuiz('gadgetQuizContent', GADGET_QUIZ, 'gadget', GADGET_RESULTS, 'gadgetQuizResult');
}

function buildQuiz(containerId, questions, prefix, results, resultId) {
  const container = document.getElementById(containerId);
  const scores = {};
  let current = 0;

  function renderQ(idx) {
    const q = questions[idx];
    container.innerHTML = `
      <div class="quiz-progress">第 ${idx + 1} / ${questions.length} 题</div>
      <div class="quiz-q quiz-q-active">
        <h4>Q${idx + 1}. ${q.q}</h4>
        ${q.opts.map(o => `
          <label data-v="${o.v}"><span>${o.t}</span></label>
        `).join('')}
      </div>`;
    container.querySelectorAll('label').forEach(label => {
      label.addEventListener('click', () => {
        label.classList.add('selected');
        const v = label.dataset.v;
        scores[v] = (scores[v] || 0) + 1;
        setTimeout(() => {
          current++;
          if (current < questions.length) { renderQ(current); }
          else { showResult(); }
        }, 350);
      });
    });
  }

  function showResult() {
    const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
    const r = results[winner];
    container.style.display = 'none';
    const resultEl = document.getElementById(resultId);
    resultEl.innerHTML = `
      <div class="result-icon">${r.icon}</div>
      <div class="result-name">${r.name}</div>
      <div class="result-desc">${r.desc}</div>
      <button class="quiz-retry">再测一次</button>`;
    resultEl.style.display = 'flex';
    resultEl.querySelector('.quiz-retry').addEventListener('click', () => {
      Object.keys(scores).forEach(k => delete scores[k]);
      current = 0;
      resultEl.style.display = 'none';
      container.style.display = 'block';
      renderQ(0);
    });
  }

  renderQ(0);
}

// ===== 音乐播放器（Web Audio API 多首旋律） =====
const MELODIES = [
  { name: '哆啦A梦之歌', notes: [523,523,587,659,587,523,659,587,0,523,523,587,659,587,523,494,523,0,440,440,494,523,494,440,523,494,0,392,392,440,494,440,392,440,392,0] },
  { name: '向日葵的约定', notes: [392,440,494,523,0,523,494,440,392,0,330,392,440,494,0,494,440,392,330,0,523,587,659,587,523,0,494,523,587,523,494,440,0,392,440,494,440,392,0] },
  { name: 'STAND BY ME', notes: [659,659,587,523,0,440,494,523,0,587,587,523,494,0,440,392,440,0,523,523,587,659,0,587,523,494,523,0,440,440,494,523,494,440,392,0] },
  { name: '大雄的恐龙', notes: [330,392,440,494,523,0,494,440,392,330,0,440,494,523,587,659,0,587,523,494,440,0,392,440,494,523,0,523,494,440,392,330,0] },
  { name: '月球探险记', notes: [523,587,659,784,0,659,587,523,494,0,440,494,523,587,0,523,494,440,392,0,659,659,587,523,587,659,784,0,659,587,523,494,523,0] },
];

function initMusicPlayer() {
  let playing = false, timer = null, melodyTimer = null, audioCtx = null;
  let songIdx = 0, melodyIdx = 0;
  const playBtn = document.getElementById('playBtn');
  const nextBtn = document.getElementById('nextBtn');
  const notesEl = document.getElementById('instrumentNotes');
  const songNameEl = document.getElementById('songName');
  const container = document.getElementById('musicInstrument');
  const NOTES = ['🎵','🎶','♪','♫'];

  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playTone(freq, duration) {
    if (freq === 0) return;
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  function spawnNote() {
    const n = document.createElement('span');
    n.className = 'note';
    n.textContent = NOTES[Math.floor(Math.random() * NOTES.length)];
    n.style.left = (Math.random() * 20 - 10) + 'px';
    notesEl.appendChild(n);
    setTimeout(() => n.remove(), 1500);
  }

  function playNextNote() {
    const melody = MELODIES[songIdx].notes;
    playTone(melody[melodyIdx], 0.35);
    melodyIdx = (melodyIdx + 1) % melody.length;
  }

  function updateSongName() {
    songNameEl.textContent = '♪ ' + MELODIES[songIdx].name;
  }

  function startPlaying() {
    clearInterval(timer);
    clearInterval(melodyTimer);
    timer = setInterval(spawnNote, 600);
    melodyTimer = setInterval(playNextNote, 400);
    playNextNote();
    playBtn.classList.add('playing');
    container.classList.add('show-next');
    updateSongName();
  }

  function stopPlaying() {
    clearInterval(timer);
    clearInterval(melodyTimer);
    playBtn.classList.remove('playing');
    container.classList.remove('show-next');
    melodyIdx = 0;
  }

  function handlePlay() {
    playing = !playing;
    if (playing) startPlaying(); else stopPlaying();
  }

  playBtn.addEventListener('click', handlePlay);
  playBtn.addEventListener('touchend', (e) => { e.preventDefault(); handlePlay(); });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    songIdx = (songIdx + 1) % MELODIES.length;
    melodyIdx = 0;
    if (playing) {
      stopPlaying();
      playing = true;
      startPlaying();
    }
  });
  nextBtn.addEventListener('touchend', (e) => {
    e.preventDefault(); e.stopPropagation();
    songIdx = (songIdx + 1) % MELODIES.length;
    melodyIdx = 0;
    if (playing) {
      stopPlaying();
      playing = true;
      startPlaying();
    }
  });
}

// ===== 任意门开关 =====
function initDoorToggle() {
  const door = document.getElementById('anywhereDooor');
  if (!door) return;
  door.addEventListener('click', () => { door.classList.toggle('open'); });
}

// ===== 留言板 =====
function initGuestbook() {
  const KEY = 'doraemon_guestbook';
  const wall = document.getElementById('gbWall');

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }
  function save(data) { localStorage.setItem(KEY, JSON.stringify(data)); }

  function escHtml(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  function render() {
    const msgs = load();
    wall.innerHTML = msgs.map((m, i) => `
      <div class="gb-card">
        <button class="gb-del" data-i="${i}" title="删除">✕</button>
        <div class="gb-author">${escHtml(m.name)}</div>
        <div class="gb-text">${escHtml(m.msg)}</div>
        <div class="gb-time">${m.time}</div>
      </div>
    `).join('') || '<p style="text-align:center;color:#fff;grid-column:1/-1;text-shadow:0 1px 4px rgba(255,255,255,0.8),0 0 8px rgba(255,255,255,0.5);">还没有留言，来做第一个吧！🌟</p>';

    wall.querySelectorAll('.gb-del').forEach(btn => {
      btn.addEventListener('click', () => {
        const msgs = load();
        msgs.splice(+btn.dataset.i, 1);
        save(msgs);
        render();
      });
    });
  }

  document.querySelectorAll('.emoji-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const ta = document.getElementById('gbMsg');
      ta.value += btn.dataset.e;
      ta.focus();
    });
  });

  document.getElementById('gbSubmit').addEventListener('click', () => {
    const name = document.getElementById('gbName').value.trim() || '匿名哆啦迷';
    const msg = document.getElementById('gbMsg').value.trim();
    if (!msg) return;
    const msgs = load();
    msgs.unshift({ name, msg, time: new Date().toLocaleString('zh-CN') });
    if (msgs.length > 50) msgs.length = 50;
    save(msgs);
    document.getElementById('gbName').value = '';
    document.getElementById('gbMsg').value = '';
    render();
  });

  render();
}
