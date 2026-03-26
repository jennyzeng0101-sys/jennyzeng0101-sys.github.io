/* ============================================================
 * 🔮 運勢占卜網站 — 主程式 (script.js)
 * ============================================================
 *  📌 占卜結果資料集中在此檔案最上方的 FORTUNE_DATA 中，
 *     方便日後自行修改成其他主題。
 * ============================================================ */

// ─────────────────────────────────────────
//  占卜結果資料（至少 10 種）
//  修改這裡即可更換所有結果內容
// ─────────────────────────────────────────
const FORTUNE_DATA = [
  {
    type: "🌟 超級大吉",
    icon: "🌟",
    description: "萬事如意，好運爆棚！今天是你的幸運日！",
    aspects: {
      work:  { stars: 5, text: "工作上貴人相助，處處順風順水，把握機會大展身手！" },
      study: { stars: 5, text: "腦袋清晰如水晶，什麼都一看就懂，學霸模式全開！" },
      love:  { stars: 5, text: "桃花朵朵開，甜蜜指數爆表，單身的快出門走走！" },
      money: { stars: 5, text: "財運亨通，意外之財可能正在路上！記得買杯飲料慶祝～" },
    },
    closing: "「今天的你，連空氣都在為你讓路！」✨",
  },
  {
    type: "🎋 大吉",
    icon: "🎋",
    description: "運勢極佳，心想事成的節奏！",
    aspects: {
      work:  { stars: 5, text: "專案推進順利，同事配合默契，成就感滿滿。" },
      study: { stars: 4, text: "專注力提升，適合挑戰高難度題目或學習新技能。" },
      love:  { stars: 5, text: "魅力四射，身邊的人都被你吸引，好好表現吧！" },
      money: { stars: 4, text: "正財運不錯，投資理財的判斷特別準確。" },
    },
    closing: "「努力的人運氣不會太差，而你今天兩者兼備！」🍀",
  },
  {
    type: "🌸 中吉",
    icon: "🌸",
    description: "整體表現不錯，穩中帶好的一天。",
    aspects: {
      work:  { stars: 4, text: "按部就班地進行，上司可能會注意到你的努力。" },
      study: { stars: 4, text: "學習效率中上，適合複習和鞏固知識。" },
      love:  { stars: 3, text: "感情平穩，適合和另一半來個小約會增溫。" },
      money: { stars: 4, text: "財務穩定，小確幸式的好運等著你。" },
    },
    closing: "「平凡的日子裡，也藏著不平凡的驚喜。」🌈",
  },
  {
    type: "🍀 吉",
    icon: "🍀",
    description: "運勢良好，保持正面心態就對了。",
    aspects: {
      work:  { stars: 3, text: "工作平順，可能會有新的小任務交到你手上。" },
      study: { stars: 4, text: "靜下心來學習，效果會比預期好！" },
      love:  { stars: 3, text: "感情方面不急不徐，享受當下的陪伴就好。" },
      money: { stars: 3, text: "理財有道，別被衝動消費誘惑就行。" },
    },
    closing: "「好運就像種子，耐心等待，花自然會開。」🌱",
  },
  {
    type: "🌤️ 小吉",
    icon: "🌤️",
    description: "有些小好運在等你，留心發現驚喜。",
    aspects: {
      work:  { stars: 3, text: "日常工作沒什麼大事，但可能收到意外的肯定。" },
      study: { stars: 3, text: "學習節奏穩定，適合整理筆記或歸納重點。" },
      love:  { stars: 4, text: "一個微笑就能拉近距離，今天試試主動吧！" },
      money: { stars: 3, text: "小額花費帶來好心情，別太計較。" },
    },
    closing: "「小小的幸運，也值得大大的微笑。」😊",
  },
  {
    type: "☁️ 平",
    icon: "☁️",
    description: "運勢平平，不好不壞，正適合充電。",
    aspects: {
      work:  { stars: 3, text: "沒有特別突出的表現，但也不會出差錯，穩穩的。" },
      study: { stars: 3, text: "適合輕鬆學習，不用給自己太大壓力。" },
      love:  { stars: 3, text: "感情沒有什麼波瀾，平靜就是幸福。" },
      money: { stars: 3, text: "收支平衡，今天不適合大額支出。" },
    },
    closing: "「在平凡中蓄積能量，下一次的好運正在醞釀。」⏳",
  },
  {
    type: "🌙 末吉",
    icon: "🌙",
    description: "運勢稍弱，但後勁十足，好運正在趕來的路上。",
    aspects: {
      work:  { stars: 2, text: "可能遇到小障礙，但這些都是成長的養分。" },
      study: { stars: 3, text: "理解速度較慢，多花一點時間就能突破。" },
      love:  { stars: 2, text: "感情略顯平淡，不妨主動製造一些浪漫。" },
      money: { stars: 2, text: "花錢前多想一想，衝動消費是大敵！" },
    },
    closing: "「黎明前最暗，你的好運很快就來了！」🌅",
  },
  {
    type: "🍂 小凶",
    icon: "🍂",
    description: "運勢有些低迷，但別擔心，這只是暫時的。",
    aspects: {
      work:  { stars: 2, text: "工作上可能踩到小坑，重要文件記得多檢查。" },
      study: { stars: 2, text: "注意力容易分散，試試換個環境學習。" },
      love:  { stars: 2, text: "小心溝通上的誤會，好好說話比什麼都重要。" },
      money: { stars: 2, text: "今天容易破財，非必要的購物先放放。" },
    },
    closing: "「困難是化了妝的禮物，拆開後也許是驚喜。」🎁",
  },
  {
    type: "🌧️ 凶",
    icon: "🌧️",
    description: "運勢不太理想，今天就好好休息吧。",
    aspects: {
      work:  { stars: 1, text: "事情可能不太順利，遇到困難深呼吸再說。" },
      study: { stars: 2, text: "學習效率偏低，不如改做輕鬆的複習。" },
      love:  { stars: 1, text: "感情上可能有些小摩擦，多一點耐心和體諒。" },
      money: { stars: 1, text: "財務方面小心謹慎，今天不適合投資。" },
    },
    closing: "「雨後才有彩虹，此刻的低谷是為了下次的高峰。」🌈",
  },
  {
    type: "⛈️ 大凶",
    icon: "⛈️",
    description: "運勢觸底反彈中！最壞的已經過去了。",
    aspects: {
      work:  { stars: 1, text: "工作壓力山大，但撐過去就是英雄！" },
      study: { stars: 1, text: "腦袋當機？沒關係，放下書本散散步吧。" },
      love:  { stars: 1, text: "感情可能會有考驗，記得真心是最好的答案。" },
      money: { stars: 1, text: "錢包喊救命中，吃泡麵也是一種浪漫（？）。" },
    },
    closing: "「觸底之後只剩反彈，你即將迎來逆襲！」🚀",
  },
  {
    type: "🔥 隱藏神籤",
    icon: "🔥",
    description: "恭喜抽到隱藏神籤！這可是萬中選一的好運！",
    aspects: {
      work:  { stars: 5, text: "你就是天選打工人，老闆都想給你加薪！" },
      study: { stars: 5, text: "開卷有益，隨便翻都是考試重點，太離譜了！" },
      love:  { stars: 5, text: "魅力值突破天際，走在路上都有人回頭看你！" },
      money: { stars: 5, text: "財神爺在你家門口排隊，記得多開幾次門。" },
    },
    closing: "「萬中選一的你，值得全宇宙最好的幸運！」🎆",
  },
  {
    type: "🧙 神秘籤",
    icon: "🧙",
    description: "你的命運充滿未知，冒險會帶來意想不到的回報。",
    aspects: {
      work:  { stars: 3, text: "一個意想不到的轉折即將發生，做好準備！" },
      study: { stars: 4, text: "跨領域學習會帶來驚喜，打開一本沒看過的書吧。" },
      love:  { stars: 4, text: "浪漫從天而降，可能是一次不經意的眼神交會。" },
      money: { stars: 3, text: "財運如迷宮，找到出口的人會獲得豐厚獎勵。" },
    },
    closing: "「未知不是恐懼，而是最美的期待。」🗝️",
  },
];

// 面向標籤對照（方便修改）
const ASPECT_LABELS = {
  work:  { label: "工作", icon: "💼" },
  study: { label: "學業", icon: "📚" },
  love:  { label: "愛情", icon: "💕" },
  money: { label: "金錢", icon: "💰" },
};

// ─────────────────────────────────────────
//  DOM 元素
// ─────────────────────────────────────────
const btnDivine      = document.getElementById("btnDivine");
const btnRetry       = document.getElementById("btnRetry");
const resultSection  = document.getElementById("resultSection");
const resultIcon     = document.getElementById("resultIcon");
const resultType     = document.getElementById("resultType");
const resultDesc     = document.getElementById("resultDesc");
const aspectsWrap    = document.getElementById("aspectsWrap");
const resultQuote    = document.getElementById("resultQuote");
const crystalCanvas  = document.getElementById("crystalCanvas");

// ─────────────────────────────────────────
//  水晶球 Canvas 動畫
// ─────────────────────────────────────────
const ctx = crystalCanvas.getContext("2d");
const CW = crystalCanvas.width;
const CH = crystalCanvas.height;
const CENTER_X = CW / 2;
const CENTER_Y = CH / 2;
const RADIUS = CW / 2 - 6;

// 漂浮粒子
const particles = Array.from({ length: 40 }, () => createParticle());

function createParticle() {
  const angle = Math.random() * Math.PI * 2;
  const dist  = Math.random() * RADIUS * 0.85;
  return {
    x: CENTER_X + Math.cos(angle) * dist,
    y: CENTER_Y + Math.sin(angle) * dist,
    r: Math.random() * 2.5 + 0.5,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5,
    alpha: Math.random() * 0.6 + 0.2,
    hue: Math.random() * 60 + 250, // 紫色系
  };
}

function drawCrystalBall(time) {
  ctx.clearRect(0, 0, CW, CH);

  // 外圈光暈
  const outerGlow = ctx.createRadialGradient(CENTER_X, CENTER_Y, RADIUS * 0.7, CENTER_X, CENTER_Y, RADIUS + 10);
  outerGlow.addColorStop(0, "rgba(155,109,255,0)");
  outerGlow.addColorStop(0.7, "rgba(155,109,255,0.08)");
  outerGlow.addColorStop(1, "rgba(155,109,255,0)");
  ctx.fillStyle = outerGlow;
  ctx.fillRect(0, 0, CW, CH);

  // 球體漸層
  const grad = ctx.createRadialGradient(CENTER_X - 20, CENTER_Y - 25, 10, CENTER_X, CENTER_Y, RADIUS);
  grad.addColorStop(0, "rgba(200,180,255,0.25)");
  grad.addColorStop(0.4, "rgba(100,70,180,0.15)");
  grad.addColorStop(0.85, "rgba(30,20,60,0.5)");
  grad.addColorStop(1, "rgba(10,8,25,0.7)");

  ctx.beginPath();
  ctx.arc(CENTER_X, CENTER_Y, RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // 繪製粒子
  ctx.save();
  ctx.beginPath();
  ctx.arc(CENTER_X, CENTER_Y, RADIUS - 2, 0, Math.PI * 2);
  ctx.clip();

  for (const p of particles) {
    p.x += p.dx;
    p.y += p.dy;
    const dist = Math.hypot(p.x - CENTER_X, p.y - CENTER_Y);
    if (dist > RADIUS - 4) {
      p.dx *= -1;
      p.dy *= -1;
    }
    p.alpha = 0.3 + Math.sin(time * 0.002 + p.hue) * 0.3;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${p.hue}, 70%, 75%, ${p.alpha})`;
    ctx.fill();
  }
  ctx.restore();

  // 高光
  const highlight = ctx.createRadialGradient(CENTER_X - 22, CENTER_Y - 28, 2, CENTER_X - 15, CENTER_Y - 20, RADIUS * 0.5);
  highlight.addColorStop(0, "rgba(255,255,255,0.30)");
  highlight.addColorStop(1, "rgba(255,255,255,0)");
  ctx.beginPath();
  ctx.arc(CENTER_X, CENTER_Y, RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = highlight;
  ctx.fill();

  // 邊框
  ctx.beginPath();
  ctx.arc(CENTER_X, CENTER_Y, RADIUS, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(155,109,255,${0.3 + Math.sin(time * 0.003) * 0.15})`;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function animateLoop(time) {
  drawCrystalBall(time);
  requestAnimationFrame(animateLoop);
}
requestAnimationFrame(animateLoop);

// ─────────────────────────────────────────
//  星星產生器
// ─────────────────────────────────────────
function renderStars(count) {
  const full  = "⭐";
  const empty = "☆";
  return full.repeat(count) + empty.repeat(5 - count);
}

// ─────────────────────────────────────────
//  占卜主邏輯
// ─────────────────────────────────────────
function divinate() {
  // 按鈕抖動
  btnDivine.classList.add("shaking");
  setTimeout(() => btnDivine.classList.remove("shaking"), 500);

  // 隱藏結果區（若已顯示）
  resultSection.classList.remove("visible");

  // 隨機選取結果
  const idx = Math.floor(Math.random() * FORTUNE_DATA.length);
  const fortune = FORTUNE_DATA[idx];

  // 延遲顯示（模擬占卜中）
  setTimeout(() => {
    // 填入資料
    resultIcon.textContent  = fortune.icon;
    resultType.textContent  = fortune.type;
    resultDesc.textContent  = fortune.description;
    resultQuote.textContent = fortune.closing;

    // 各面向分析
    aspectsWrap.innerHTML = "";
    for (const [key, info] of Object.entries(fortune.aspects)) {
      const meta = ASPECT_LABELS[key] || { label: key, icon: "🔹" };
      const div = document.createElement("div");
      div.className = "aspect";
      div.innerHTML = `
        <span class="aspect__icon">${meta.icon}</span>
        <div class="aspect__body">
          <span class="aspect__label">${meta.label}
            <span class="aspect__stars">${renderStars(info.stars)}</span>
          </span>
          <p class="aspect__text">${info.text}</p>
        </div>
      `;
      aspectsWrap.appendChild(div);
    }

    // 顯示結果
    resultSection.style.display = "block";
    // 觸發動畫 reflow
    void resultSection.offsetHeight;
    resultSection.classList.add("visible");

    // 捲動到結果區
    resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 700);
}

// ─────────────────────────────────────────
//  事件綁定
// ─────────────────────────────────────────
btnDivine.addEventListener("click", divinate);
btnRetry.addEventListener("click", () => {
  // 隱藏結果 → 重新占卜
  resultSection.classList.remove("visible");
  setTimeout(() => {
    resultSection.style.display = "none";
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(divinate, 400);
  }, 350);
});
