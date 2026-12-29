/* =========================================================
   🔑 PASSWORD
   ========================================================= */
const SECRET_PASSWORD = "2027";
const YEAR = 2027;

const HOLIDAYS = {
  "01-01": { name: "New Year's Day", emoji: "🎉", purpose: "A fresh start — welcoming 2027 with hope and new beginnings." },
  "01-14": { name: "Bhogi", emoji: "🔥", purpose: "The first day of Sankranti — discarding the old, lighting the Bhogi bonfire, and celebrating renewal." },
  "01-15": { name: "Makar Sankranti / Pongal", emoji: "🌾", purpose: "The harvest festival — gratitude for the sun, the earth, and the food that sustains us." },
  "01-16": { name: "Kanuma", emoji: "🐄", purpose: "Honouring cattle and farm animals — the silent partners of every harvest." },
  "01-26": { name: "Republic Day", emoji: "🇮🇳", purpose: "Celebrating the Constitution — unity, equality, and the power of the people." },
  "02-11": { name: "Vasantha Panchami", emoji: "🌸", purpose: "The arrival of spring — a day to begin new ventures and welcome knowledge." },
  "02-13": { name: "Ratha Saptami", emoji: "🌞", purpose: "Honouring the Sun God — the source of life, health, and energy." },
  "02-20": { name: "Magha Pournami", emoji: "🌕", purpose: "A full-moon day for prayers, charity, and inner peace." },
  "03-06": { name: "Maha Shivaratri", emoji: "🕉️", purpose: "A night of devotion and reflection — honouring Lord Shiva, the transformer." },
  "03-10": { name: "Eid-ul-Fitr (Ramzan)", emoji: "🌙", purpose: "Marking the end of Ramadan — a celebration of gratitude, generosity, and togetherness." },
  "03-23": { name: "Holi", emoji: "🎨", purpose: "The festival of colours — letting go of grudges and embracing joy." },
  "03-26": { name: "Good Friday", emoji: "✝️", purpose: "A day of quiet faith — remembering sacrifice, forgiveness, and renewal." },
  "03-28": { name: "Easter", emoji: "🐣", purpose: "A celebration of hope — light rising after darkness." },
  "04-05": { name: "Babu Jagjivan Ram's Birthday", emoji: "🕊️", purpose: "Honouring a leader who fought for equality and social justice." },
  "04-07": { name: "Ugadi (Telugu New Year)", emoji: "🥭", purpose: "The Telugu New Year — a new samvatsara begins with the six-taste Ugadi pachadi, symbolising life's flavours." },
  "04-14": { name: "Dr. B.R. Ambedkar's Birthday", emoji: "📜", purpose: "Honouring the architect of the Constitution — equality, dignity, and justice for all." },
  "04-15": { name: "Sri Rama Navami", emoji: "🏹", purpose: "Celebrating the birth of Lord Rama — the embodiment of truth and dharma." },
  "04-19": { name: "Mahaveer Jayanthi", emoji: "☸️", purpose: "Honouring Lord Mahavira — a reminder of non-violence, truth, and simple living." },
  "05-01": { name: "Labour Day", emoji: "💪", purpose: "A salute to every worker — the hands that build the world." },
  "05-09": { name: "Akshaya Tritiya", emoji: "🪙", purpose: "An auspicious day for new beginnings — believed to bring lasting prosperity." },
  "05-17": { name: "Eid-ul-Azha (Bakrid)", emoji: "🐐", purpose: "A festival of sacrifice and compassion — sharing with those in need." },
  "05-20": { name: "Buddha Purnima", emoji: "🧘", purpose: "Honouring Buddha's enlightenment — the peace that lies within." },
  "05-31": { name: "Hanuman Jayanti", emoji: "🙏", purpose: "Celebrating devotion, courage, and selfless service." },
  "06-16": { name: "Shahadat Imam Hussain", emoji: "🕌", purpose: "A day of remembrance — honouring sacrifice and standing for truth." },
  "07-14": { name: "Toli Ekadasi", emoji: "🪔", purpose: "A sacred fasting day — a time for discipline and devotion." },
  "07-16": { name: "Bonalu Begins", emoji: "🌺", purpose: "The Telugu festival of the goddess — thanking Mahankali for protection and blessings." },
  "08-02": { name: "Bonalu (Main Holiday)", emoji: "🌺", purpose: "The grand celebration of the goddess — a festival of gratitude and community." },
  "08-06": { name: "Naga Panchami", emoji: "🐍", purpose: "Honouring serpents — a tradition of respect for nature and protection." },
  "08-13": { name: "Varalakshmi Vratam", emoji: "🪷", purpose: "A day of prayer for prosperity, harmony, and family well-being." },
  "08-15": { name: "Independence Day & Eid Milad-un-Nabi", emoji: "🇮🇳", purpose: "Celebrating freedom and the Prophet's birth — a day of unity and gratitude." },
  "08-17": { name: "Rakhi Pournami", emoji: "🤝", purpose: "Celebrating the bond between siblings — a promise of love and protection." },
  "08-24": { name: "Sri Krishna Ashtami", emoji: "🪈", purpose: "The birth of Lord Krishna — joy, wisdom, and the playful spirit of life." },
  "08-26": { name: "Sri Krishna Ashtami (Holiday)", emoji: "🪈", purpose: "The main holiday for Krishna's birth — celebrating divine love and wisdom." },
  "09-04": { name: "Vinayaka Chavithi", emoji: "🐘", purpose: "Welcoming Lord Ganesha — the remover of obstacles and bringer of good beginnings." },
  "09-14": { name: "Ananta Chaturdasi", emoji: "📿", purpose: "A day of devotion — praying for endless blessings and inner strength." },
  "09-29": { name: "Mahalaya Amavasya", emoji: "🕯️", purpose: "A day to remember ancestors with gratitude and offerings." },
  "10-02": { name: "Gandhi Jayanti", emoji: "🕊️", purpose: "Celebrating the Mahatma — truth, non-violence, and simple living." },
  "10-07": { name: "Saddula Bathukamma", emoji: "🌼", purpose: "The Telugu floral festival — honouring the goddess and celebrating nature's abundance." },
  "10-09": { name: "Vijaya Dasami (Dussehra)", emoji: "🏹", purpose: "The victory of good over evil — a day to begin new ventures with courage." },
  "10-10": { name: "Following Day of Vijaya Dasami", emoji: "🎊", purpose: "An extended celebration of Dussehra — continuing the festive spirit." },
  "10-28": { name: "Naraka Chaturdasi", emoji: "🪔", purpose: "The day before Deepavali — celebrating the defeat of darkness and evil." },
  "10-29": { name: "Deepavali", emoji: "🪔", purpose: "The festival of lights — hope, joy, family, and the victory of light over darkness." },
  "11-02": { name: "Nagula Chavithi", emoji: "🐍", purpose: "Honouring serpents — a tradition of respect for nature and protection." },
  "11-14": { name: "Karthika Pournami & Guru Nanak Jayanti", emoji: "🪔", purpose: "A sacred full moon and the birth of Guru Nanak — celebrating light, wisdom, and service." },
  "12-25": { name: "Christmas", emoji: "🎄", purpose: "A season of giving and togetherness — celebrating love and hope." },
  "12-26": { name: "Following Day of Christmas", emoji: "🎁", purpose: "An extended celebration of the festive season." }
};

const state = { name: "friend", wish: "" };

const SCREENS = [
  "splashScreen", "introScreen", "lockScreen",
  "partyScreen", "wishScreen", "memoryScreen",
  "calendarScreen", "finaleScreen"
];

const starsBg = document.getElementById('starsBg');
const confettiLayer = document.getElementById('confettiLayer');
const progress = document.getElementById('progress');
const backBtn = document.getElementById('backBtn');

/* STARFIELD */
function createStars(count) {
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    const size = 1 + Math.random() * 2.6;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top  = Math.random() * 100 + 'vh';
    star.style.animationDelay = (Math.random() * 3) + 's';
    star.style.animationDuration = (1.4 + Math.random() * 2.6) + 's';
    starsBg.appendChild(star);
  }
}
createStars(140);

/* FLOATING TRANSPARENT CELEBRATION BACKGROUND */
function buildBgCelebration() {
  const wrap = document.getElementById('bgCelebration');
  if (!wrap || wrap.dataset.built) return;
  wrap.dataset.built = '1';

  for (let i = 0; i < 2; i++) {
    const aurora = document.createElement('div');
    aurora.className = 'aurora-veil';
    aurora.style.left = (i === 0 ? '-10vw' : '45vw');
    aurora.style.top  = (i === 0 ? '5vh' : '35vh');
    aurora.style.background = i === 0
      ? 'radial-gradient(circle, #6ff0ff, #1e6fff 45%, transparent 72%)'
      : 'radial-gradient(circle, #a78bfa, #1e6fff 50%, transparent 74%)';
    wrap.appendChild(aurora);
  }

  for (let i = 0; i < 10; i++) {
    const b = document.createElement('div');
    b.className = 'bokeh';
    const size = 60 + Math.random() * 140;
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = Math.random() * 100 + 'vw';
    b.style.top  = Math.random() * 100 + 'vh';
    b.style.background = Math.random() > 0.5
      ? 'radial-gradient(circle, rgba(111,240,255,.55), rgba(30,111,255,.15) 60%, transparent 75%)'
      : 'radial-gradient(circle, rgba(255,214,102,.4), rgba(255,180,60,.08) 65%, transparent 78%)';
    b.style.setProperty('--dur', (10 + Math.random() * 10) + 's');
    b.style.setProperty('--dx', ((Math.random() - 0.5) * 60) + 'px');
    b.style.setProperty('--dy', ((Math.random() - 0.5) * 70) + 'px');
    wrap.appendChild(b);
  }

  for (let i = 0; i < 9; i++) {
    const orb = document.createElement('div');
    orb.className = 'float-orb' + (Math.random() > 0.55 ? ' gold' : '');
    const size = 30 + Math.random() * 48;
    orb.style.setProperty('--size', size + 'px');
    orb.style.left = Math.random() * 92 + 'vw';
    orb.style.top  = (10 + Math.random() * 80) + 'vh';
    orb.style.setProperty('--dur', (11 + Math.random() * 9) + 's');
    orb.style.animationDelay = (Math.random() * 5) + 's';
    wrap.appendChild(orb);
  }

  const shardClasses = ['float-shard', 'float-shard gold', 'float-shard violet'];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('div');
    s.className = shardClasses[i % shardClasses.length];
    s.style.setProperty('--w', (6 + Math.random() * 6) + 'px');
    s.style.setProperty('--h', (14 + Math.random() * 18) + 'px');
    s.style.left = Math.random() * 100 + 'vw';
    s.style.bottom = '-4vh';
    s.style.setProperty('--dx', ((Math.random() - 0.5) * 90) + 'px');
    s.style.setProperty('--dur', (13 + Math.random() * 11) + 's');
    s.style.animationDelay = (Math.random() * 12) + 's';
    wrap.appendChild(s);
  }

  for (let i = 0; i < 16; i++) {
    const sp = document.createElement('div');
    sp.className = 'bg-sparkle';
    const size = 8 + Math.random() * 14;
    sp.style.setProperty('--s', size + 'px');
    sp.style.left = Math.random() * 98 + 'vw';
    sp.style.top  = Math.random() * 98 + 'vh';
    sp.style.setProperty('--dur', (2.6 + Math.random() * 3) + 's');
    sp.style.animationDelay = (Math.random() * 4) + 's';
    wrap.appendChild(sp);
  }
}
buildBgCelebration();

/* PROGRESS */
SCREENS.forEach((_, i) => {
  const d = document.createElement('span');
  d.className = 'dot';
  d.dataset.idx = i;
  progress.appendChild(d);
});
function updateProgress(activeId) {
  const idx = SCREENS.indexOf(activeId);
  document.querySelectorAll('.progress .dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
}

/* SCREEN SWITCHER */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  updateProgress(id);
  backBtn.classList.toggle('show', SCREENS.indexOf(id) >= 2);
  closeHolidayPopup();
  hideWishReceived();
}

/* BACK NAVIGATION */
function goBack() {
  const current = document.querySelector('.screen.active').id;
  const idx = SCREENS.indexOf(current);
  if (idx <= 1) return;
  const prevId = SCREENS[idx - 1];
  if (prevId === 'lockScreen') {
    const em = document.getElementById('errorMsg');
    if (em) em.textContent = "";
  }
  showScreen(prevId);
}
backBtn.addEventListener('click', goBack);

/* SPLASH */
let splashNum = 3;
const splashCount = document.getElementById('splashCount');
function runSplash() {
  splashNum = 3;
  splashCount.textContent = "3";
  splashCount.style.animation = 'none';
  void splashCount.offsetWidth;
  splashCount.style.animation = 'countPop .9s ease-out';

  const iv = setInterval(() => {
    splashNum--;
    if (splashNum > 0) {
      splashCount.textContent = splashNum;
      splashCount.style.animation = 'none';
      void splashCount.offsetWidth;
      splashCount.style.animation = 'countPop .9s ease-out';
    } else {
      splashCount.textContent = 'Go!';
      clearInterval(iv);
      setTimeout(() => showScreen('introScreen'), 700);
    }
  }, 1000);
}
runSplash();

/* INTRO */
const nameInput = document.getElementById('nameInput');
document.getElementById('nameBtn').addEventListener('click', () => {
  let n = nameInput.value.trim();
  n = n.replace(/[^A-Za-z\s.'-]/g, '').replace(/\s+/g, ' ').trim();
  if (!n || n.length < 2) n = "friend";
  state.name = n;
  nameInput.value = n;

  document.getElementById('greetName').textContent = state.name;
  document.getElementById('partyName').textContent = state.name;
  document.getElementById('finaleName').textContent = state.name;

  showScreen('lockScreen');
  setTimeout(() => document.getElementById('pwInput').focus(), 250);
});
nameInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('nameBtn').click();
});

/* PASSWORD */
const pwInput = document.getElementById('pwInput');
const errorMsg = document.getElementById('errorMsg');
const lockCard = document.getElementById('lockCard');

const gentleMessages = [
  "Almost there — you've got this 💪",
  "Not quite, but you're closer than you think 🌱",
  "Take a breath and try once more 🤍",
  "Keep the hope alive — the right key is near ✨",
  "Not this one — but your next try might be the one 🌈",
  "You're doing great, just one more step 💫",
  "Close! Give it one more gentle try 🌟"
];
let wrongCount = 0;

function tryUnlock() {
  const value = pwInput.value.trim();
  if (value === SECRET_PASSWORD) {
    errorMsg.textContent = "";
    showScreen('partyScreen');
    startCelebration();
  } else {
    errorMsg.textContent = gentleMessages[wrongCount % gentleMessages.length];
    wrongCount++;
    lockCard.classList.remove('shake');
    void lockCard.offsetWidth;
    lockCard.classList.add('shake');
    pwInput.value = "";
    pwInput.focus();
  }
}
document.getElementById('unlockBtn').addEventListener('click', tryUnlock);
pwInput.addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });

/* CELEBRATION */
function startCelebration() {
  createStars(60);
  burstConfetti();
}
function burstConfetti() {
  const colors = ['#6ff0ff', '#1e6fff', '#ffffff', '#a78bfa', '#ffd166', '#7dd3fc'];
  for (let i = 0; i < 150; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (10 + Math.random() * 12) + 'px';
    piece.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    piece.style.animationDelay = (Math.random() * 2.5) + 's';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 8000);
  }
}

/* WISH — Transparent Floating Rocket + Trail + Wish Received */
document.getElementById('toWishBtn').addEventListener('click', () => {
  showScreen('wishScreen');
  setTimeout(() => document.getElementById('wishInput').focus(), 250);
});

document.getElementById('sendWishBtn').addEventListener('click', () => {
  const w = document.getElementById('wishInput').value.trim() || "More peace, less chaos ✨";
  state.wish = w;

  const btn = document.getElementById('sendWishBtn');
  btn.disabled = true;
  btn.textContent = "Launching... 🚀";
  btn.style.opacity = "0.75";

  const layer = document.getElementById('rocketLayer') || document.body;

  const fly = document.createElement('div');
  fly.className = 'flying-wish';
  fly.innerHTML = `<span>🚀</span><span>${escapeHtml(w)}</span>`;
  layer.appendChild(fly);

  // Sparkle trail while rocket rises
  const trailTimer = setInterval(() => {
    const rect = fly.getBoundingClientRect();
    if (!rect.width) return;

    const dot = document.createElement('span');
    dot.className = 'rocket-trail';
    dot.style.left = (rect.left + rect.width / 2 + (Math.random() - 0.5) * 26) + 'px';
    dot.style.top  = (rect.bottom - 4) + 'px';
    layer.appendChild(dot);
    setTimeout(() => dot.remove(), 1200);
  }, 90);

  setTimeout(() => {
    clearInterval(trailTimer);
    fly.remove();
  }, 5300);

  setTimeout(() => showWishReceived(w), 3500);

  setTimeout(() => {
    hideWishReceived();
    showScreen('memoryScreen');
    btn.disabled = false;
    btn.textContent = "Send to the Stars 🌠";
    btn.style.opacity = "";
  }, 5500);
});

function showWishReceived(wishText) {
  const existing = document.getElementById('wishReceived');
  if (existing) existing.remove();

  const card = document.createElement('div');
  card.id = 'wishReceived';
  card.className = 'wish-received';
  card.innerHTML = `
    <div class="wr-emoji">🌟</div>
    <div class="wr-title">Wish Received!</div>
    <div class="wr-text">Your words are now among the stars.<br>The universe is listening — keep dreaming big. 🤍</div>
    <div class="wr-wish">🌠 ${escapeHtml(wishText)}</div>
  `;
  document.body.appendChild(card);

  const colors = ['#6ff0ff', '#ffffff', '#ffd166', '#a78bfa'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'confetti';
    p.style.left = (20 + Math.random() * 60) + 'vw';
    p.style.top = '0';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width = (5 + Math.random() * 6) + 'px';
    p.style.height = (8 + Math.random() * 8) + 'px';
    p.style.animationDuration = (2 + Math.random() * 2) + 's';
    p.style.animationDelay = (Math.random() * 1.2) + 's';
    confettiLayer.appendChild(p);
    setTimeout(() => p.remove(), 2500);
  }

  requestAnimationFrame(() => card.classList.add('show'));
}

function hideWishReceived() {
  const card = document.getElementById('wishReceived');
  if (!card) return;
  card.classList.remove('show');
  setTimeout(() => card.remove(), 300);
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, m => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[m]));
}

/* MEMORY */
document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', () => card.classList.toggle('flipped'));
});
document.getElementById('toCalendarBtn').addEventListener('click', () => {
  showScreen('calendarScreen');
  if (!document.getElementById('calendarGrid').hasChildNodes()) {
    buildCalendar(YEAR, HOLIDAYS);
  }
});

/* CALENDAR */
const MONTH_NAMES = ["January","February","March","April","May","June",
                     "July","August","September","October","November","December"];
const WEEKDAYS = ["S","M","T","W","T","F","S"];

function buildCalendar(year, holidays) {
  const container = document.getElementById('calendarGrid');
  container.innerHTML = '';

  for (let m = 0; m < 12; m++) {
    const monthCard = document.createElement('div');
    monthCard.className = 'month-card';

    const monthName = document.createElement('div');
    monthName.className = 'month-name';
    monthName.textContent = MONTH_NAMES[m];
    monthCard.appendChild(monthName);

    const weekdayRow = document.createElement('div');
    weekdayRow.className = 'weekday-row';
    WEEKDAYS.forEach(w => {
      const s = document.createElement('span');
      s.textContent = w;
      weekdayRow.appendChild(s);
    });
    monthCard.appendChild(weekdayRow);

    const dayGrid = document.createElement('div');
    dayGrid.className = 'day-grid';

    const firstDayOffset = new Date(year, m, 1).getDay();
    const daysInMonth = new Date(year, m + 1, 0).getDate();

    let satCount = 0;
    let secondSatDate = -1;
    for (let dd = 1; dd <= daysInMonth; dd++) {
      if (new Date(year, m, dd).getDay() === 6) {
        satCount++;
        if (satCount === 2) { secondSatDate = dd; break; }
      }
    }

    for (let i = 0; i < firstDayOffset; i++) {
      const empty = document.createElement('div');
      empty.className = 'day-cell empty';
      dayGrid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement('div');
      cell.className = 'day-cell';
      cell.textContent = d;

      const key = String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      const h = holidays[key];
      const dayOfWeek = new Date(year, m, d).getDay();
      const isSunday = dayOfWeek === 0;
      const isSecondSat = d === secondSatDate;

      if (h) {
        cell.classList.add('holiday');
        cell.title = h.name;
        cell.dataset.name = h.name;
        cell.dataset.emoji = h.emoji;
        cell.dataset.purpose = h.purpose;
        cell.dataset.date = `${MONTH_NAMES[m]} ${d}, ${year}`;
        cell.addEventListener('click', (e) => {
          e.stopPropagation();
          openHolidayPopup(cell);
        });
      } else if (isSunday || isSecondSat) {
        cell.classList.add('rest-day');
        const restName = isSunday ? "Sunday" : "Second Saturday";
        const restEmoji = isSunday ? "🌞" : "🌿";
        const restPurpose = isSunday
          ? "A weekly day of rest — recharge, reflect, and enjoy time with family."
          : "Second Saturday — a holiday to relax and do what you love.";
        cell.title = restName;
        cell.dataset.name = restName;
        cell.dataset.emoji = restEmoji;
        cell.dataset.purpose = restPurpose;
        cell.dataset.date = `${MONTH_NAMES[m]} ${d}, ${year}`;
        cell.addEventListener('click', (e) => {
          e.stopPropagation();
          openHolidayPopup(cell);
        });
      }

      dayGrid.appendChild(cell);
    }

    monthCard.appendChild(dayGrid);
    container.appendChild(monthCard);
  }
}

/* HOLIDAY POPUP (10 seconds auto-close, tap to keep open) */
const popup      = document.getElementById('holidayPopup');
const backdrop   = document.getElementById('holidayBackdrop');
const hpEmoji    = document.getElementById('hpEmoji');
const hpName     = document.getElementById('hpName');
const hpDate     = document.getElementById('hpDate');
const hpPurpose  = document.getElementById('hpPurpose');
const hpHint     = document.getElementById('hpHint');
const hpClose    = document.getElementById('hpClose');

let holidayTimer = null;
let timerStopped = false;
const AUTO_CLOSE_MS = 10000;

function openHolidayPopup(cell) {
  hpEmoji.textContent   = cell.dataset.emoji;
  hpName.textContent    = cell.dataset.name;
  hpDate.textContent    = cell.dataset.date;
  hpPurpose.textContent = cell.dataset.purpose;

  timerStopped = false;
  hpHint.textContent = "Auto-closes in 10 seconds · tap here to keep it open";

  backdrop.classList.add('show');
  popup.classList.add('show');

  clearTimeout(holidayTimer);
  holidayTimer = setTimeout(closeHolidayPopup, AUTO_CLOSE_MS);
}

function closeHolidayPopup() {
  clearTimeout(holidayTimer);
  holidayTimer = null;
  backdrop.classList.remove('show');
  popup.classList.remove('show');
}

popup.addEventListener('click', (e) => {
  if (e.target === hpClose || e.target.closest('.hp-close')) return;
  if (!timerStopped) {
    timerStopped = true;
    clearTimeout(holidayTimer);
    holidayTimer = null;
    hpHint.textContent = "Stays open ✨ · tap outside or ✕ to close";
  }
});

hpClose.addEventListener('click', (e) => {
  e.stopPropagation();
  closeHolidayPopup();
});

backdrop.addEventListener('click', closeHolidayPopup);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeHolidayPopup();
});

/* FINALE */
document.getElementById('toFinaleBtn').addEventListener('click', () => {
  showScreen('finaleScreen');
});

document.getElementById('replayBtn').addEventListener('click', () => {
  state.name = "friend";
  state.wish = "";
  wrongCount = 0;
  nameInput.value = "";
  pwInput.value = "";
  errorMsg.textContent = "";
  document.getElementById('wishInput').value = "";
  document.querySelectorAll('.flip-card').forEach(c => c.classList.remove('flipped'));
  confettiLayer.innerHTML = "";
  document.getElementById('greetName').textContent = "friend";
  document.getElementById('partyName').textContent = "friend";
  document.getElementById('finaleName').textContent = "friend";
  hideWishReceived();
  closeHolidayPopup();
  showScreen('splashScreen');
  runSplash();
});

let lastHeartTime = 0;

function spawnHeartBurst(x, y) {
  const now = Date.now();
  if (now - lastHeartTime < 70) return;
  lastHeartTime = now;

  const count = 7 + Math.floor(Math.random() * 4);

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'glass-heart';
    el.textContent = '♥';

    const angle = (Math.PI * 2 * i) / count +
      (Math.random() - 0.5) * 0.8;

    const dist = 40 + Math.random() * 65;

    el.style.left = x + 'px';
    el.style.top = y + 'px';

    el.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    el.style.setProperty('--dy', (Math.sin(angle) * dist - 25) + 'px');
    el.style.setProperty('--rot', (Math.random() * 40 - 20) + 'deg');

    const size = 15 + Math.random() * 17;
    el.style.fontSize = size + 'px';

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1800);
  }
}

document.addEventListener('click', (e) => {
  if (document.getElementById('wishReceived')) return;

  if (e.target.closest(
    'button, input, textarea, select, a, ' +
    '.flip-card, ' +
    '.day-cell.holiday, .day-cell.rest-day, ' +
    '.holiday-popup, .holiday-backdrop, ' +
    '.back-float, .hp-close'
  )) return;

  spawnHeartBurst(e.clientX, e.clientY);
});


/* =========================================================
   ⬇ DOWNLOAD CALENDAR ONLY (standalone .html file)
   ========================================================= */
function downloadCalendarOnly() {
  const inlineCSS = `
    * { box-sizing: border-box; }
    body {
      margin: 0; padding: 28px 18px;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      color: #eaf3ff;
      background: radial-gradient(circle at 50% 0%, #123a8f 0%, #08163a 45%, #03071a 100%);
      min-height: 100vh;
    }
    .calendar-card {
      max-width: 980px; margin: 0 auto;
      background: rgba(4, 12, 36, 0.88);
      border: 1px solid rgba(111, 240, 255, 0.45);
      border-radius: 24px; padding: 26px 20px;
      box-shadow: 0 20px 60px rgba(0,0,0,.55), 0 0 45px rgba(30,111,255,.45);
    }
    .eyebrow {
      margin: 0 0 6px; font-size: .8rem; letter-spacing: .35em;
      text-transform: uppercase; color: #7fd4ff; text-align: center;
    }
    h2 { text-align: center; margin: 4px 0 6px; font-size: 1.6rem; color: #fff; }
    .sub { text-align: center; color: #bfe2ff; font-size: .9rem; margin: 0; }
    .legend { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
    .legend-chip {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 6px 14px; background: rgba(7,20,54,.85);
      border: 1px solid rgba(120,190,255,.35); border-radius: 999px;
      font-size: .78rem; color: #dbeafe;
    }
    .legend-dot { width: 11px; height: 11px; border-radius: 3px; background: #ffd166; }
    .legend-dot.rest { background: #34d399; }
    .calendar-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 12px; margin-top: 18px;
    }
    .month-card {
      background: rgba(7,20,54,.82);
      border: 1px solid rgba(111,240,255,.28);
      border-radius: 14px; padding: 10px 8px 12px;
    }
    .month-name {
      font-size: .78rem; font-weight: 800; color: #6ff0ff;
      text-align: center; margin-bottom: 8px;
      text-transform: uppercase; letter-spacing: .14em;
    }
    .weekday-row, .day-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; }
    .weekday-row span {
      font-size: .62rem; text-align: center; color: #93c5fd;
      padding-bottom: 4px; font-weight: 700;
    }
    .weekday-row span:first-child { color: #6ee7b7; }
    .day-cell {
      aspect-ratio: 1; display: grid; place-items: center;
      font-size: .78rem; font-weight: 600; color: #dbeafe;
      background: rgba(10,28,72,.68);
      border: 1px solid rgba(120,190,255,.18);
      border-radius: 7px; position: relative;
    }
    .day-cell.empty { visibility: hidden; background: transparent; border: none; }
    .day-cell.holiday {
      background: linear-gradient(135deg, rgba(255,196,54,.38), rgba(255,145,0,.2));
      color: #fff8d6; font-weight: 800;
      border: 1.5px solid rgba(255,209,102,.95);
      box-shadow: 0 0 10px rgba(255,196,54,.5);
      cursor: pointer;
    }
    .day-cell.rest-day {
      background: rgba(52,211,153,.22); color: #a7f3d0; font-weight: 700;
      border: 1.5px solid rgba(52,211,153,.75);
      cursor: pointer;
    }
    .cal-popup {
      position: fixed; top: 50%; left: 50%;
      transform: translate(-50%,-50%) scale(.85);
      z-index: 999; width: min(420px, 90vw);
      padding: 22px 20px; border-radius: 20px; text-align: center;
      background: linear-gradient(135deg, rgba(30,111,255,.35), rgba(111,240,255,.15)), #060f2b;
      border: 1px solid rgba(111,240,255,.6);
      box-shadow: 0 0 40px rgba(111,240,255,.5);
      opacity: 0; pointer-events: none; transition: all .3s ease; cursor: pointer;
    }
    .cal-popup.show { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
    .cal-popup .emoji { font-size: 2.6rem; }
    .cal-popup .name { font-size: 1.2rem; font-weight: 800; color: #6ff0ff; margin-top: 4px; }
    .cal-popup .date { font-size: .75rem; color: #7fd4ff; letter-spacing: .08em; text-transform: uppercase; margin: 4px 0 10px; }
    .cal-popup .purpose { font-size: .92rem; color: #e8f4ff; line-height: 1.55; }
    .cal-popup .hint { margin-top: 10px; font-size: .72rem; color: #7fa8d4; font-style: italic; }
  `;

  const scriptBody = `
const YEAR = ${YEAR};
const HOLIDAYS = ${JSON.stringify(HOLIDAYS)};
const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const WEEKDAYS = ["S","M","T","W","T","F","S"];
const grid = document.getElementById('calendarGrid');
for (let m = 0; m < 12; m++) {
  const mc = document.createElement('div');
  mc.className = 'month-card';
  const mn = document.createElement('div');
  mn.className = 'month-name';
  mn.textContent = MONTH_NAMES[m];
  mc.appendChild(mn);
  const wr = document.createElement('div');
  wr.className = 'weekday-row';
  WEEKDAYS.forEach(w => { const s = document.createElement('span'); s.textContent = w; wr.appendChild(s); });
  mc.appendChild(wr);
  const dg = document.createElement('div');
  dg.className = 'day-grid';
  const offset = new Date(YEAR, m, 1).getDay();
  const days = new Date(YEAR, m + 1, 0).getDate();
  let satCount = 0, secondSat = -1;
  for (let dd = 1; dd <= days; dd++) {
    if (new Date(YEAR, m, dd).getDay() === 6) { satCount++; if (satCount === 2) { secondSat = dd; break; } }
  }
  for (let i = 0; i < offset; i++) { const e = document.createElement('div'); e.className = 'day-cell empty'; dg.appendChild(e); }
  for (let d = 1; d <= days; d++) {
    const c = document.createElement('div');
    c.className = 'day-cell';
    c.textContent = d;
    const key = String(m + 1).padStart(2,'0') + '-' + String(d).padStart(2,'0');
    const h = HOLIDAYS[key];
    const dow = new Date(YEAR, m, d).getDay();
    const isSun = dow === 0;
    const isSat2 = d === secondSat;
    if (h) {
      c.classList.add('holiday');
      c.addEventListener('click', () => openPop(h.emoji, h.name, MONTH_NAMES[m] + ' ' + d + ', ' + YEAR, h.purpose));
    } else if (isSun || isSat2) {
      c.classList.add('rest-day');
      const nm = isSun ? 'Sunday' : 'Second Saturday';
      const em = isSun ? '🌞' : '🌿';
      const pu = isSun ? 'A weekly day of rest — recharge, reflect, and enjoy time with family.' : 'Second Saturday — a holiday to relax and do what you love.';
      c.addEventListener('click', () => openPop(em, nm, MONTH_NAMES[m] + ' ' + d + ', ' + YEAR, pu));
    }
    dg.appendChild(c);
  }
  mc.appendChild(dg);
  grid.appendChild(mc);
}
let timer = null, stopped = false;
const popup = document.getElementById('calPopup');
function openPop(emoji, name, date, purpose) {
  document.getElementById('cpEmoji').textContent = emoji;
  document.getElementById('cpName').textContent = name;
  document.getElementById('cpDate').textContent = date;
  document.getElementById('cpPurpose').textContent = purpose;
  document.getElementById('cpHint').textContent = 'Auto-closes in 10 seconds · tap to keep open';
  stopped = false;
  popup.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(closePop, 10000);
}
function closePop() { clearTimeout(timer); popup.classList.remove('show'); }
popup.addEventListener('click', () => {
  if (!stopped) {
    stopped = true;
    clearTimeout(timer);
    document.getElementById('cpHint').textContent = 'Stays open ✨ · tap outside to close';
  }
});
document.addEventListener('click', (e) => { if (!popup.contains(e.target)) closePop(); });
  `;

  const fullHTML = [
    '<!DOCTYPE html>',
    '<html lang="en">',
    '<head>',
    '<meta charset="UTF-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
    '<title>2027 Telugu Calendar</title>',
    '<style>' + inlineCSS + '</style>',
    '</head>',
    '<body>',
    '  <div class="calendar-card">',
    '    <p class="eyebrow">The Year Ahead</p>',
    '    <h2>2027 Telugu Calendar 📅</h2>',
    '    <p class="sub">Tap a glowing date to reveal its story ✨</p>',
    '    <div class="legend">',
    '      <span class="legend-chip"><span class="legend-dot"></span> Festival / Public Holiday</span>',
    '      <span class="legend-chip"><span class="legend-dot rest"></span> Rest Day (Sun / 2nd Sat)</span>',
    '    </div>',
    '    <div class="calendar-grid" id="calendarGrid"></div>',
    '  </div>',
    '  <div class="cal-popup" id="calPopup">',
    '    <div class="emoji" id="cpEmoji">🎉</div>',
    '    <div class="name" id="cpName"></div>',
    '    <div class="date" id="cpDate"></div>',
    '    <div class="purpose" id="cpPurpose"></div>',
    '    <div class="hint" id="cpHint">Auto-closes in 10 seconds · tap to keep open</div>',
    '  </div>',
    '<script>',
    scriptBody,
    '<\/script>',
    '</body>',
    '</html>'
  ].join('\n');

  const blob = new Blob([fullHTML], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '2027-Telugu-Calendar.html';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1500);
}

const dlBtn = document.getElementById('downloadCalBtn');
if (dlBtn) dlBtn.addEventListener('click', downloadCalendarOnly);