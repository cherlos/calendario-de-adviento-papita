(() => {
  const STORAGE_KEY = 'papita_establo_adviento_v1';

  const stallsGrid = document.getElementById('stalls-grid');
  const previewToggle = document.getElementById('preview-toggle');
  const timeOverride = document.getElementById('time-override');
  const timeBadge = document.getElementById('time-badge');
  const resetBtn = document.getElementById('reset-progress-btn');
  const creatorControls = document.getElementById('creator-controls');
  const starsLayer = document.getElementById('stars-layer');
  const toastEl = document.getElementById('toast');

  const modalEl = document.getElementById('surprise-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDayTitle = document.getElementById('modal-day-title');
  const modalImage = document.getElementById('modal-image');
  const modalVideo = document.getElementById('modal-video');
  const photoFallback = document.getElementById('photo-fallback');
  const fallbackDayNum = document.getElementById('fallback-day-num');
  const modalPhrase = document.getElementById('modal-phrase');
  const modalPrize = document.getElementById('modal-prize');
  const modalPrizeBox = document.querySelector('.modal-prize-box');

  document.getElementById('stable-title').textContent = CALENDAR_CONFIG.title;
  document.getElementById('stable-subtitle').textContent = CALENDAR_CONFIG.subtitle;

  if (!CALENDAR_CONFIG.showCreatorControls) {
    creatorControls.style.display = 'none';
  }

  const urlParams = new URLSearchParams(window.location.search);
  let previewMode = urlParams.get('preview') === '1';
  previewToggle.checked = previewMode;

  let openedDays = loadOpenedDays();
  let toastTimer = null;

  // Paleta de pelajes aleatorios para los caballos de cada establo (excepto el día 14)
  const HORSE_COLOR_PALETTE = [
    { coat: '#f4f1ea', mane: '#dad3c5' }, // Blanco
    { coat: '#252527', mane: '#121214' }, // Negro
    { coat: '#7e4a2b', mane: '#472512' }, // Castaño
    { coat: '#d2ae79', mane: '#efe1c2' }, // Palomino
    { coat: '#7f8791', mane: '#434952' }, // Gris tordo
    { coat: '#9e472a', mane: '#5c2413' }, // Alazán rojizo
    { coat: '#5c3824', mane: '#26140a' }, // Bayo oscuro
    { coat: '#c78c52', mane: '#382214' }, // Bayo dorado
    { coat: '#a68b76', mane: '#4f3e32' }, // Pardo suave
  ];

  const assignedHorseStyles = new Map();
  DAYS_DATA.forEach((dayObj) => {
    if (dayObj.day === 14) {
      assignedHorseStyles.set(14, {
        coat: '#f4f1ea',
        mane: '#1976d2',
        isMini: true,
      });
    } else {
      const pick = HORSE_COLOR_PALETTE[Math.floor(Math.random() * HORSE_COLOR_PALETTE.length)];
      assignedHorseStyles.set(dayObj.day, {
        coat: pick.coat,
        mane: pick.mane,
        isMini: false,
      });
    }
  });

  function loadOpenedDays() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveOpenedDays() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...openedDays]));
  }

  // ================================
  // FONDO DINÁMICO SEGÚN LA HORA
  // ================================
  function getTimePhaseByHour(hour) {
    if (hour >= 5 && hour < 8) return 'dawn';
    if (hour >= 8 && hour < 17) return 'day';
    if (hour >= 17 && hour < 20) return 'sunset';
    return 'night';
  }

  function applyTimeTheme() {
    const selected = timeOverride.value;
    const phase = selected === 'auto' ? getTimePhaseByHour(new Date().getHours()) : selected;

    document.body.classList.remove('time-dawn', 'time-day', 'time-sunset', 'time-night');
    document.body.classList.add(`time-${phase}`);

    const labels = {
      dawn: '🌅 Amanecer',
      day: '☀️ Día',
      sunset: '🌇 Atardecer',
      night: '🌙 Noche',
    };
    timeBadge.textContent = labels[phase];
  }

  function generateStars() {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 65; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      const size = Math.random() * 2.5 + 1;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 52}%`;
      star.style.animationDelay = `${(Math.random() * 3.2).toFixed(2)}s`;
      fragment.appendChild(star);
    }
    starsLayer.appendChild(fragment);
  }

  // ================================
  // LÓGICA DE DESBLOQUEO DIARIO
  // ================================
  function getMaxUnlockedDay() {
    if (previewMode) return CALENDAR_CONFIG.endDay;

    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentDate = now.getDate();

    if (currentMonth < CALENDAR_CONFIG.month) return 0;
    if (currentMonth > CALENDAR_CONFIG.month) return CALENDAR_CONFIG.endDay;
    return currentDate;
  }

  function isDayUnlocked(day) {
    return day <= getMaxUnlockedDay();
  }

  // Caballo geométrico de perfil mirando a la derecha (como en el modelo)
  function createHorseSVG(coat = '#f4f1ea', mane = '#dad3c5', isMini = false) {
    const ponyClass = isMini ? ' is-pony' : '';
    return `
      <svg class="horse-svg${ponyClass}" viewBox="0 0 120 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Cola -->
        <path d="M26 42 L8 60 L15 65 L28 49 Z" fill="${mane}" />
        <!-- Patas traseras -->
        <rect x="27" y="54" width="8" height="32" fill="${coat}" />
        <rect x="37" y="56" width="7" height="30" fill="${coat}" opacity="0.82" />
        <!-- Patas delanteras -->
        <rect x="65" y="54" width="8" height="32" fill="${coat}" />
        <rect x="75" y="56" width="7" height="30" fill="${coat}" opacity="0.82" />
        <!-- Cuerpo -->
        <path d="M26 41 Q53 33 81 40 L83 58 L26 58 Z" fill="${coat}" />
        <!-- Cuello -->
        <polygon points="67,43 79,16 93,23 82,48" fill="${coat}" />
        <!-- Crin -->
        <polygon points="79,16 74,11 63,39 69,41" fill="${mane}" />
        <!-- Oreja -->
        <polygon points="82,16 86,5 91,17" fill="${coat}" />
        <!-- Cabeza / Hocico -->
        <polygon points="82,16 95,16 108,30 102,36 86,32" fill="${coat}" />
        <!-- Ojo -->
        <circle cx="93" cy="23" r="1.8" fill="#18120e" />
        <!-- Líneas sutiles de contorno -->
        <path d="M26 58 L83 58" stroke="rgba(0,0,0,0.18)" stroke-width="1.5" />
      </svg>
    `;
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 2800);
  }

  function formatPhraseWithLinks(text) {
    const escaped = String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped.replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
    );
  }

  function openSurpriseModal(dayObj) {
    modalDayTitle.textContent = dayObj.title || `Día ${dayObj.day} de diciembre`;
    modalPhrase.innerHTML = formatPhraseWithLinks(dayObj.phrase);
    if (dayObj.prize && dayObj.prize.trim()) {
      modalPrize.textContent = dayObj.prize;
      modalPrizeBox.style.display = 'block';
    } else {
      modalPrize.textContent = '';
      modalPrizeBox.style.display = 'none';
    }
    fallbackDayNum.textContent = dayObj.day;

    photoFallback.classList.remove('visible');
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.style.display = 'none';

    const mediaPath = dayObj.video || dayObj.image || '';
    const isVideo = Boolean(dayObj.video) || /\.(mp4|mov|webm|m4v)$/i.test(mediaPath);

    if (isVideo) {
      modalImage.style.display = 'none';
      modalVideo.style.display = 'block';
      modalVideo.src = mediaPath;
      modalVideo.onerror = () => {
        modalVideo.style.display = 'none';
        photoFallback.classList.add('visible');
      };
    } else {
      modalImage.style.display = 'block';
      modalImage.alt = dayObj.title || `Día ${dayObj.day}`;

      // Si la extensión en data.js no coincide (ej. subiste .png o .jpeg), prueba alternativas automáticamente
      const baseWithoutExt = mediaPath.replace(/\.(jpg|jpeg|png|webp|heic)$/i, '');
      const candidates = [
        mediaPath,
        `${baseWithoutExt}.jpeg`,
        `${baseWithoutExt}.png`,
        `${baseWithoutExt}.webp`,
        `${baseWithoutExt}.heic`,
      ].filter((v, idx, arr) => arr.indexOf(v) === idx);

      let attempt = 0;
      modalImage.onerror = async () => {
        const failedSrc = candidates[attempt];
        // Si es .heic y el navegador no lo soporta nativamente (ej. Chrome/Android/Windows), convertir con heic2any
        if (/\.heic$/i.test(failedSrc) && typeof window.heic2any === 'function') {
          try {
            const res = await fetch(failedSrc);
            if (res.ok) {
              const blob = await res.blob();
              const converted = await window.heic2any({ blob, toType: 'image/jpeg', quality: 0.9 });
              const jpegBlob = Array.isArray(converted) ? converted[0] : converted;
              modalImage.onerror = null;
              modalImage.src = URL.createObjectURL(jpegBlob);
              return;
            }
          } catch {
            // Si falla (por ejemplo abriendo como file:// local), pasar al siguiente candidato
          }
        }

        attempt += 1;
        if (attempt < candidates.length) {
          modalImage.src = candidates[attempt];
        } else {
          modalImage.style.display = 'none';
          photoFallback.classList.add('visible');
        }
      };
      modalImage.src = candidates[0];
    }

    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
  }

  function closeSurpriseModal() {
    modalVideo.pause();
    modalVideo.currentTime = 0;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
  }

  function handleStallClick(stallEl, statusTextEl, dayObj) {
    if (!isDayUnlocked(dayObj.day)) {
      stallEl.classList.remove('shake');
      void stallEl.offsetWidth;
      stallEl.classList.add('shake');
      showToast(`Esta puerta se abre el ${dayObj.day} de diciembre 🐴`);
      return;
    }

    const wasAlreadyOpen = openedDays.has(dayObj.day);

    if (!wasAlreadyOpen) {
      openedDays.add(dayObj.day);
      saveOpenedDays();
      stallEl.classList.add('is-open');
      statusTextEl.textContent = 'abierta';

      setTimeout(() => {
        openSurpriseModal(dayObj);
      }, 720);
    } else {
      openSurpriseModal(dayObj);
    }
  }

  function renderStalls() {
    stallsGrid.innerHTML = '';

    DAYS_DATA.forEach((dayObj) => {
      const unlocked = isDayUnlocked(dayObj.day);
      const isOpen = openedDays.has(dayObj.day);

      const wrapper = document.createElement('div');
      wrapper.className = 'stall-wrapper';

      const stall = document.createElement('button');
      stall.type = 'button';
      stall.className = 'stall';
      stall.setAttribute('aria-label', `Puerta del día ${dayObj.day} de diciembre`);

      if (!unlocked) stall.classList.add('is-locked');
      if (isOpen) stall.classList.add('is-open');
      if (dayObj.day === 25) stall.classList.add('stall-christmas');
      if (dayObj.day === 31) stall.classList.add('stall-newyear');

      const horseStyle = assignedHorseStyles.get(dayObj.day) || {
        coat: dayObj.horseCoat,
        mane: dayObj.horseMane,
        isMini: dayObj.isMini,
      };

      let interiorExtras = '';
      let frameExtras = '';

      if (dayObj.day === 25) {
        frameExtras = `
          <div class="xmas-roof-snow" aria-hidden="true"></div>
          <div class="xmas-lights" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
          <div class="xmas-wreath" aria-hidden="true">🎄</div>
        `;
        interiorExtras = `
          <svg class="xmas-tree-svg" viewBox="0 0 60 80" aria-hidden="true">
            <rect x="26" y="64" width="8" height="12" fill="#4e2e18" />
            <polygon points="30,8 10,36 50,36" fill="#1e6b38" />
            <polygon points="30,22 7,52 53,52" fill="#195c30" />
            <polygon points="30,36 4,66 56,66" fill="#144d27" />
            <polygon points="30,2 32.5,8 39,8 33.8,11.8 35.8,18 30,14.2 24.2,18 26.2,11.8 21,8 27.5,8" fill="#ffd95c" />
            <circle cx="24" cy="31" r="2.5" fill="#e53935" />
            <circle cx="37" cy="43" r="2.5" fill="#ffd54f" />
            <circle cx="21" cy="57" r="2.5" fill="#4fc3f7" />
            <circle cx="39" cy="59" r="2.5" fill="#e53935" />
          </svg>
        `;
      } else if (dayObj.day === 31) {
        frameExtras = `
          <div class="ny-garland" aria-hidden="true">
            <span>✨</span><span>🥂</span><span>✨</span>
          </div>
        `;
        interiorExtras = `
          <div class="ny-fireworks" aria-hidden="true">
            <span class="fw fw-1"></span>
            <span class="fw fw-2"></span>
            <span class="fw fw-3"></span>
          </div>
        `;
      }

      stall.innerHTML = `
        ${frameExtras}
        <div class="stall-interior">
          ${interiorExtras}
          ${createHorseSVG(horseStyle.coat, horseStyle.mane, horseStyle.isMini)}
          <div class="hay-floor"></div>
        </div>
        <div class="stall-doors">
          <div class="door door-left">
            <span class="door-rail-top"></span>
            <span class="door-brace"></span>
            <span class="door-rail-bottom"></span>
          </div>
          <div class="door door-right">
            <span class="door-rail-top"></span>
            <span class="door-brace"></span>
            <span class="door-rail-bottom"></span>
          </div>
        </div>
        <span class="stall-plaque">${dayObj.day}</span>
        <span class="stall-keyhole" aria-hidden="true"></span>
      `;

      const statusText = document.createElement('span');
      statusText.className = 'stall-status-text';
      statusText.textContent = isOpen ? 'abierta' : '';

      stall.addEventListener('click', () => handleStallClick(stall, statusText, dayObj));

      wrapper.appendChild(stall);
      wrapper.appendChild(statusText);
      stallsGrid.appendChild(wrapper);
    });
  }

  // Eventos
  previewToggle.addEventListener('change', (e) => {
    previewMode = e.target.checked;
    renderStalls();
  });

  timeOverride.addEventListener('change', applyTimeTheme);

  resetBtn.addEventListener('click', () => {
    openedDays.clear();
    saveOpenedDays();
    renderStalls();
    showToast('Puertas reiniciadas.');
  });

  modalCloseBtn.addEventListener('click', closeSurpriseModal);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeSurpriseModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl.classList.contains('open')) {
      closeSurpriseModal();
    }
  });

  // Inicialización
  generateStars();
  applyTimeTheme();
  setInterval(applyTimeTheme, 60000); // Actualiza el cielo cada minuto automáticamente
  renderStalls();
})();
