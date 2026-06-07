/* ================================================================
   DENTRO DE MI CORAZÓN — script.js
   Experiencia cinematográfica romántica
   Vanilla JS puro — modular, escalable, comentado
================================================================ */

'use strict';

/* ================================================================
   ① CONFIGURACIÓN GLOBAL
   Personaliza aquí nombres, textos, fechas, eventos.
================================================================ */
const CONFIG = {

  /* Frase de la intro */
  introQuote: 'En el mundo entero jamás habrá nada que me acelere el corazón tanto como tú',

  /* Frase final */
  finalQuote: "I can't stop thinking about you all the time.",

  /* Datos de polaroids (Nuestros Recuerdos) */
  recuerdos: [
    { src: 'imagen1.png', desc: 'Tu arte', fecha: '—' },
    { src: 'imagen2.jpeg', desc: 'Esa sonrisa que no puedo olvidar', fecha: '—' },
    { src: 'imagen3.jpeg', desc: 'Me encanta tenerte consentidota', fecha: '—' },
    { src: 'imagen4.jpeg', desc: 'Somo nosotrooos', fecha: '—' },
    { src: 'imagen5.jpeg', desc: 'El recuerdo favorito de mi corazón', fecha: '—' },
  ],

  /* Cartas (Las Cartas que Nunca Dejé de Escribir) */
  cartas: [
    { titulo: 'Tu sonrisa',          contenido: 'Cada vez que sonríes, siento que el mundo entero tiene sentido. Tu sonrisa es la cosa más bonita que he visto en mi vida, y nunca me cansaré de admirarla.' },
    { titulo: 'Tu forma de reír',    contenido: 'Cuando ríes de verdad, de esa manera que ilumina todo, entiendo por qué los poetas escriben sobre el amor. Tu me inspiras.' },
    { titulo: 'Tu personalidad',     contenido: 'Hay algo en ti que me atrae como la luna atrae al mar. No es solo una cosa, es todo. Es la forma en que piensas, en que sientes, en que eres tú.' },
    { titulo: 'Tu forma de apoyarme', contenido: 'En los momentos en que el mundo se siente pesado, tú apareces y de repente todo es más ligero. Gracias por ser mi refugio cuando más lo necesito.' },
    { titulo: 'Tu ternura',          contenido: 'Hay una dulzura en ti que desarma hasta el corazón más resistente. Me has enseñado que la ternura es la forma más valiente de amar.' },
    { titulo: 'Tu presencia',        contenido: 'No importa si estamos en silencio o hablando de todo. Tu presencia es suficiente. Siempre será suficiente.' },
    { titulo: 'Lo que me enseñas',   contenido: 'Sin darte cuenta, me has enseñado a ver la vida con otros ojos. Desde que estás en ella, todo tiene más color, más sabor, más significado.' },
  ],

  /* Línea de tiempo (El Lugar donde Todo Comenzó) */
  timeline: [
    { titulo: 'Como un corazon',      desc: 'Me aceleras tanto, es increible como hay momentos que, aunque no estes, te siento como no tienes idea.',                fecha: '' },
    { titulo: 'Nuestras charlas', desc: 'Siempre te senti como una chica sencilla pero que por dentro es la chica mas fantastica del mundo.',           fecha: '—' },
    { titulo: 'El primer recuerdo',      desc: 'Siempre recordare ese momento en el que senti que por primera vez te importaba.', fecha: '—' },
    { titulo: 'Cuando me di cuenta',     desc: 'Esa noche no solo descubri que era mutuo, esa noche mi corazon encontro su destino.', fecha: '—' },
    { titulo: 'Hasta hoy',              desc: 'Y desde entonces, cada que surge una mínima idea de rendirme, se anula porque tú junto a otras miles de razones me hacen querer seguir y no parar por un futuro juntos, viviendo la vida al maximo.',                      fecha: '—' },
  ],

  /* Sueños (Lo que Sueño Contigo) */
  suenos: [
    { icono: '', titulo: '🌙 VIAJES JUNTOS',     desc: 'Explorar el mundo de tu mano.' },
    { icono: '', titulo: '🌙 ATARDECERES',        desc: 'Ver juntos cómo se pinta el cielo.' },
    { icono: '', titulo: '🌙 MAÑANAS CONTIGO',    desc: 'El mejor despertar posible.' },
    { icono: '', titulo: '🌙 NOCHES DE ENSUEÑO', desc: 'Quedarnos abrazados hasta dormir y encontrarnos en sueños.' },
    { icono: '', titulo: '🌙 MÚSICA',    desc: 'Quiero cantar contigooooo.' },
    { icono: '', titulo: '🌙 MÁS RECUERDOS',      desc: 'Llenar álbumes enteros de nosotros.' },
    { icono: '', titulo: '🌙 UN HOGAR',           desc: 'Un lugar que sepa a ambos.' },
    { icono: '', titulo: '🌙 SIEMPRE JUNTOS',     desc: 'Donde sea, como sea, pero los dos siempre.' },
  ],

  /* Eventos especiales karaoke (segundos desde el inicio del audio) */
  eventosKaraoke: [
    { tiempo: 2,   accion: 'mensaje',   dato: 'La música es magia' },
    { tiempo: 8,   accion: 'mensaje',   dato: 'Y esta canción siempre me hará pensar en ti.' },
    { tiempo: 120, accion: 'mensaje',   dato: 'Gracias por cada momento.' },
    { tiempo: 130, accion: 'mensaje',   dato: 'Cada momento contigo es un regalo.' },
    { tiempo: 140, accion: 'mensaje',   dato: 'Las mañanas contigo son mágicas.' },
    { tiempo: 150, accion: 'mensaje',   dato: 'Los dias contigo son perfectos.' },
    { tiempo: 160, accion: 'mensaje',   dato: 'No hay nada más hermoso que estar contigo.' },
    { tiempo: 170, accion: 'mensaje',   dato: 'Siempre estaré a tu lado.' },
    { tiempo: 180, accion: 'mensaje',   dato: 'Porque tú eres mi mundo.' },
    { tiempo: 190, accion: 'mensaje',   dato: 'Sin ti, nada tendria sentido.' },
    { tiempo: 200, accion: 'mensaje',   dato: 'Y contigo hasta lo imposible lo podria lograr.' },
    { tiempo: 245, accion: 'mensaje',   dato: 'Gracias por existir.' },
    { tiempo: 310, accion: 'mensaje',   dato: 'Gracias por acompañarme.' },
  ],

  /* Frases de créditos */
  creditos: [
    'Gracias por existir.',
    'Gracias por acompañarme.',
    'Gracias por cada sonrisa.',
    'Gracias por estar aquí.',
    'Gracias por ser tú.',
  ],

  /* Nombres y tooltips de zonas */
  zonas: {
    top:    { nombre: 'Nuestros Recuerdos',              loc: 'loc-top'    },
    left:   { nombre: 'Las Cartas',                      loc: 'loc-left'   },
    center: { nombre: 'Donde Todo Comenzó',              loc: 'loc-center' },
    right:  { nombre: 'Lo que Sueño Contigo',            loc: 'loc-right'  },
    bottom: { nombre: 'La Canción',                      loc: 'loc-bottom' },
  },
};

/* ================================================================
   ② ESTADO GLOBAL
================================================================ */
const STATE = {
  currentScreen:   'intro',   // intro | heart-map | location | credits | final
  currentLocation: null,
  karaokeRunning:  false,
  karaokeIndex:    { en: -1, es: -1 },
  lyricsEn:        [],
  lyricsEs:        [],
  eventosDisparados: new Set(),
  actPhotos:       [],
  animFrameId:     null,
  particles:       [],         // partículas del canvas actual
  stars:           [],
};

/* ================================================================
   ③ REFERENCIAS DOM
================================================================ */
const $ = id => document.getElementById(id);
const DOM = {
  loginScreen:    $('login-screen'),
  loginUser:      $('login-user'),
  loginPass:      $('login-pass'),
  loginBtn:       $('login-btn'),
  loginError:     $('login-error'),
  keyFloat:       $('key-float'),
  doorWrap:       $('door-wrap'),
  doorInterior:   $('door-interior'),
  doorKeyhole:    $('door-keyhole'),
  doorHint:       document.querySelector('.door-hint'),
  intro:          $('intro'),
  heartMap:       $('heart-map'),
  btnEnter:       $('btn-enter'),
  btnBack:        $('btn-back'),
  zoneTooltip:    $('zone-tooltip'),
  overlay:        $('transition-overlay'),
  introTypewriter:$('intro-typewriter'),
  // locations
  locTop:         $('loc-top'),
  locLeft:        $('loc-left'),
  locCenter:      $('loc-center'),
  locRight:       $('loc-right'),
  locBottom:      $('loc-bottom'),
  // karaoke
  songAudio:      $('song-audio'),
  karaokeEn:      $('karaoke-en'),
  karaokeEs:      $('karaoke-es'),
  karaokeSpecial: $('karaoke-special'),
  kbtnPlay:       $('kbtn-play'),
  kctrlProgress:  $('kctrl-progress'),
  kctrlTime:      $('kctrl-time'),
  actPhotos:      $('act-photos'),
  // screens
  credits:        $('credits'),
  finalScreen:    $('final-screen'),
  finalTypewriter:$('final-typewriter'),
  // extras
  ambientAudio:   $('ambient-audio'),
  customCursor:   $('custom-cursor'),
};

/* ================================================================
   ④ MÓDULO: TRANSICIÓN CINEMATOGRÁFICA
================================================================ */
function transicionEntrada(callback) {
  DOM.overlay.classList.add('fade-in');
  setTimeout(() => {
    callback();
    setTimeout(() => {
      DOM.overlay.classList.remove('fade-in');
    }, 50);
  }, 700);
}

function mostrarPantalla(idMostrar, idOcultar) {
  const mostrar = typeof idMostrar === 'string' ? $(idMostrar) : idMostrar;
  const ocultar = typeof idOcultar === 'string' ? $(idOcultar) : idOcultar;

  if (ocultar) {
    ocultar.classList.remove('active');
    ocultar.classList.add('hidden');
  }
  if (mostrar) {
    mostrar.classList.remove('hidden');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => mostrar.classList.add('active'));
    });
  }
}

/* ================================================================
   ⑤ MÓDULO: CANVAS DE PARTÍCULAS / ESTRELLAS
================================================================ */
/**
 * Crea un sistema de partículas/estrellas en un canvas dado.
 * @param {HTMLCanvasElement} canvas
 * @param {object} opts - opciones de personalización
 */
function iniciarCanvasParticulas(canvas, opts = {}) {
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');

  const cfg = {
    count:      opts.count      ?? 80,
    color:      opts.color      ?? 'rgba(255,150,180,',
    sizeMin:    opts.sizeMin    ?? .5,
    sizeMax:    opts.sizeMax    ?? 2.5,
    speedMin:   opts.speedMin   ?? .1,
    speedMax:   opts.speedMax   ?? .4,
    twinkle:    opts.twinkle    ?? true,
    stars:      opts.stars      ?? false,  // estrellas estáticas
  };

  let particles = [];
  let raf;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function spawn() {
    particles = [];
    for (let i = 0; i < cfg.count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: cfg.sizeMin + Math.random() * (cfg.sizeMax - cfg.sizeMin),
        vx: (Math.random() - .5) * cfg.speedMax,
        vy: -(cfg.speedMin + Math.random() * (cfg.speedMax - cfg.speedMin)),
        alpha: .3 + Math.random() * .7,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function tick(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += .02;
      const a = cfg.twinkle ? p.alpha * (.6 + .4 * Math.sin(p.phase)) : p.alpha;
      if (p.y < -p.r) { p.y = canvas.height + p.r; p.x = Math.random() * canvas.width; }
      if (p.x < -p.r) p.x = canvas.width + p.r;
      if (p.x > canvas.width + p.r) p.x = -p.r;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = cfg.color + a + ')';
      ctx.fill();
    });
    raf = requestAnimationFrame(tick);
  }

  resize();
  spawn();
  tick();
  window.addEventListener('resize', () => { resize(); spawn(); });

  return { stop: () => cancelAnimationFrame(raf) };
}

/* ================================================================
   ⑥ MÓDULO: INTRO
================================================================ */

/** Efecto typewriter en un elemento dado. */
function typewriter(el, text, speed = 45, onDone) {
  el.textContent = '';
  let i = 0;
  const tick = () => {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(tick, speed);
    } else if (onDone) onDone();
  };
  tick();
}

function iniciarIntro() {
  // Partículas de fondo intro
  iniciarCanvasParticulas($('intro-canvas'), {
    count: 120,
    color: 'rgba(255,120,160,',
    sizeMin: .4, sizeMax: 2,
    speedMin: .05, speedMax: .3,
  });

  // Typewriter de la frase
  setTimeout(() => {
    typewriter(DOM.introTypewriter, CONFIG.introQuote, 50);
  }, 800);

  // El corazón SVG ES el botón de entrada
  DOM.btnEnter.addEventListener('click', alTocarCorazon);
}

function alTocarCorazon() {
  // Deshabilitar el botón para evitar doble click
  DOM.btnEnter.disabled = true;

  // Reproducir sonido de latidos
  const latidoAudio = new Audio('sonido1.mp3');
  latidoAudio.loop = true;
  latidoAudio.volume = 0.7;
  latidoAudio.play().catch(() => {});

  // Efecto visual de latido en el corazón SVG durante 7 segundos
  const heartSvg = document.getElementById('heart-svg');
  if (heartSvg) heartSvg.classList.add('heart-beating-fast');

  // Después de 7 segundos: detener latido, arrancar música de fondo y mostrar mapa
  setTimeout(() => {
    latidoAudio.pause();
    latidoAudio.currentTime = 0;
    if (heartSvg) heartSvg.classList.remove('heart-beating-fast');

    // Iniciar música de fondo cancion_de_fondo.mp3
    iniciarMusicaFondo();

    transicionEntrada(() => {
      mostrarPantalla(DOM.heartMap, DOM.intro);
      STATE.currentScreen = 'heart-map';
      iniciarMapaCorazon();
    });
  }, 7000);
}

/* ================================================================
   ⑦ MÓDULO: AUDIO
================================================================ */
let musicaGlobal = null;

// Audio de cada pestaña
const TAB_AUDIO = {
  top:    null,
  left:   null,
  center: null,
  right:  null,
  // bottom usa su propio song-audio
};

function iniciarMusicaFondo() {
  try {
    // Usar cancion_de_fondo.mp3 como música principal
    const audio = new Audio('cancion_de_fondo_1.mp3');
    audio.loop = true;
    audio.volume = 0;
    audio.play().catch(() => {});
    musicaGlobal = audio;

    // Fade in suave desde 0 hasta volumen objetivo
    let vol = 0;
    const fadeIn = setInterval(() => {
      vol = Math.min(0.25, vol + 0.01);
      audio.volume = vol;
      if (vol >= 0.25) clearInterval(fadeIn);
    }, 80);
  } catch(e) {}
}

function iniciarMusica() {
  // Compatibilidad: si se llama desde otro lugar, redirige a iniciarMusicaFondo
  if (!musicaGlobal) iniciarMusicaFondo();
}

function detenerMusica() {
  if (musicaGlobal) {
    let vol = musicaGlobal.volume;
    const fade = setInterval(() => {
      vol = Math.max(0, vol - 0.02);
      musicaGlobal.volume = vol;
      if (vol <= 0) { clearInterval(fade); musicaGlobal.pause(); }
    }, 80);
  }
}

function reproducirSonido(src) {
  try {
    const a = new Audio(src);
    a.volume = .6;
    a.play().catch(() => {});
  } catch(e) {}
}

/**
 * Al entrar a una pestaña: baja el volumen de la música de fondo.
 */
function iniciarAudioPestana(key) {
  if (musicaGlobal) {
    musicaGlobal.volume = 0.06;
  }

  if (TAB_AUDIO[key]) {
    TAB_AUDIO[key].currentTime = 0;
    TAB_AUDIO[key].play().catch(() => {});
    return;
  }

  const audio = new Audio(`canciones_pestaña_${key}.mp3`);
  audio.loop = true;
  audio.volume = 1;
  audio.play().catch(() => {});
  TAB_AUDIO[key] = audio;
}

/**
 * Al volver del mapa: detiene el audio de pestaña, suena latido y restaura música de fondo.
 */
function detenerAudioPestana(key) {
  if (TAB_AUDIO[key]) {
    TAB_AUDIO[key].pause();
    TAB_AUDIO[key].currentTime = 0;
  }
  if (musicaGlobal) {
    musicaGlobal.volume = 0.25;
  }
  reproducirSonido('sonido1.mp3');
}

function detenerTodosLosAudiosPestana() {
  Object.keys(TAB_AUDIO).forEach(k => {
    if (TAB_AUDIO[k]) {
      TAB_AUDIO[k].pause();
      TAB_AUDIO[k].currentTime = 0;
    }
  });
}

/* ================================================================
   ⑧ MÓDULO: MAPA DEL CORAZÓN
================================================================ */
let mapaIniciado = false;  // flag para no registrar listeners duplicados

function iniciarMapaCorazon() {
  iniciarCanvasParticulas($('map-canvas'), {
    count: 60,
    color: 'rgba(255,100,150,',
    sizeMin: .3, sizeMax: 1.8,
  });

  if (mapaIniciado) return;   // ya registramos listeners, no repetir
  mapaIniciado = true;

  const zones    = document.querySelectorAll('.zone');
  const zoneDots = document.querySelectorAll('.zone-dot');
  const tooltip  = DOM.zoneTooltip;

  zones.forEach(zone => {
    const key = zone.dataset.zone;
    const info = CONFIG.zonas[key];

    zone.addEventListener('mouseenter', e => {
      const dot = document.querySelector(`.zone-dot[data-zone="${key}"]`);
      if (dot) dot.style.fill = '#fff';

      const rect = zone.getBoundingClientRect();
      const mapRect = $('heart-map').getBoundingClientRect();
      tooltip.textContent = info.nombre;
      tooltip.style.left = (rect.left + rect.width / 2 - mapRect.left) + 'px';
      tooltip.style.top  = (rect.top - mapRect.top) + 'px';
      tooltip.classList.remove('hidden');
    });

    zone.addEventListener('mouseleave', () => {
      const dot = document.querySelector(`.zone-dot[data-zone="${key}"]`);
      if (dot) dot.style.fill = '';
      tooltip.classList.add('hidden');
    });

    zone.addEventListener('click', () => cambiarUbicacion(key));
  });

  zoneDots.forEach(dot => {
    dot.addEventListener('click', () => cambiarUbicacion(dot.dataset.zone));
  });

  // Botón volver global (esquina superior izquierda, se muestra en ubicaciones)
  DOM.btnBack.addEventListener('click', volverAlMapa);

  // Botones de retorno individuales en cada pestaña (esquina superior derecha)
  ['top', 'left', 'center', 'right', 'bottom'].forEach(key => {
    const btn = $(`btn-back-${key}`);
    if (btn) btn.addEventListener('click', volverAlMapa);
  });
}

function cambiarUbicacion(key) {
  const info = CONFIG.zonas[key];
  if (!info) return;

  // Si ya estamos en esta misma ubicación, no hacer nada
  if (STATE.currentLocation === key) return;

  // Si venimos de otra ubicación (sin pasar por el mapa), ocultar la anterior
  if (STATE.currentLocation && STATE.currentLocation !== key) {
    // Detener karaoke si aplica
    if (STATE.karaokeRunning) {
      DOM.songAudio.pause();
      DOM.songAudio.currentTime = 0;
      STATE.karaokeRunning = false;
      cancelAnimationFrame(karaokeRafId);
      karaokeRafId = null;
      DOM.karaokeEn.textContent = '';
      DOM.karaokeEs.textContent = '';
      DOM.kctrlProgress.style.width = '0%';
      DOM.kctrlTime.textContent = '0:00';
      DOM.kbtnPlay.textContent = '▶ Iniciar';
      STATE.karaokeIndex = { en: -1, es: -1 };
      STATE.eventosDisparados.clear();
      DOM.actPhotos.innerHTML = '';
    }
    // Detener audio de la pestaña anterior (sin reproducir latido al cambiar de pestaña)
    if (STATE.currentLocation !== 'bottom' && TAB_AUDIO[STATE.currentLocation]) {
      TAB_AUDIO[STATE.currentLocation].pause();
      TAB_AUDIO[STATE.currentLocation].currentTime = 0;
    }
    // Si veníamos del karaoke, reactivar música de fondo
    if (STATE.currentLocation === 'bottom' && musicaGlobal) {
      musicaGlobal.play().catch(() => {});
      musicaGlobal.volume = 0.06; // se ajustará al entrar a la nueva pestaña
    }
    const prevInfo = CONFIG.zonas[STATE.currentLocation];
    const prevEl = $(prevInfo.loc);
    prevEl.classList.remove('active');
    prevEl.classList.add('hidden');
  }

  STATE.currentLocation = key;
  DOM.zoneTooltip.classList.add('hidden');

  transicionEntrada(() => {
    // Ocultar mapa si estamos en él
    if (STATE.currentScreen === 'heart-map') {
      DOM.heartMap.classList.remove('active');
      DOM.heartMap.classList.add('hidden');
    }

    // Mostrar ubicación
    const locEl = $(info.loc);
    mostrarPantalla(locEl);
    STATE.currentScreen = 'location';

    // Mostrar botón volver
    DOM.btnBack.classList.remove('hidden');

    // Iniciar lógica específica
    switch (key) {
      case 'top':
        iniciarRecuerdos();
        iniciarAudioPestana('top');
        break;
      case 'left':
        iniciarCartas();
        iniciarAudioPestana('left');
        break;
      case 'center':
        iniciarCentro();
        iniciarAudioPestana('center');
        break;
      case 'right':
        iniciarSuenos();
        iniciarAudioPestana('right');
        break;
      case 'bottom':
        iniciarKaraoke();
        // bottom tiene su propio audio (song-audio): pausar música de fondo
        if (musicaGlobal) {
          musicaGlobal.volume = 0;
          musicaGlobal.pause();
        }
        break;
    }
  });
}

function volverAlMapa() {
  // Detener karaoke si está corriendo
  if (STATE.karaokeRunning) {
    DOM.songAudio.pause();
    DOM.songAudio.currentTime = 0;
    STATE.karaokeRunning = false;
    cancelAnimationFrame(karaokeRafId);
    karaokeRafId = null;
    DOM.karaokeEn.textContent = '';
    DOM.karaokeEs.textContent = '';
    DOM.kctrlProgress.style.width = '0%';
    DOM.kctrlTime.textContent = '0:00';
    DOM.kbtnPlay.textContent = '▶ Iniciar';
    STATE.karaokeIndex = { en: -1, es: -1 };
    STATE.eventosDisparados.clear();
    DOM.actPhotos.innerHTML = '';
    // Restaurar música de fondo al volver de karaoke
    if (musicaGlobal) musicaGlobal.volume = 0.25;
  }

  // Detener audio de la pestaña actual y reproducir latido
  if (STATE.currentLocation && STATE.currentLocation !== 'bottom') {
    detenerAudioPestana(STATE.currentLocation);
  } else if (STATE.currentLocation === 'bottom') {
    // volver de karaoke: reanudar música de fondo con fade in
    reproducirSonido('sonido1.mp3');
    if (musicaGlobal) {
      musicaGlobal.play().catch(() => {});
      let vol = 0;
      const fi = setInterval(() => {
        vol = Math.min(0.25, vol + 0.015);
        musicaGlobal.volume = vol;
        if (vol >= 0.25) clearInterval(fi);
      }, 80);
    }
  }

  transicionEntrada(() => {
    if (STATE.currentLocation) {
      const info = CONFIG.zonas[STATE.currentLocation];
      const locEl = $(info.loc);
      locEl.classList.remove('active');
      locEl.classList.add('hidden');
    }
    mostrarPantalla(DOM.heartMap);
    STATE.currentScreen = 'heart-map';
    STATE.currentLocation = null;
    DOM.btnBack.classList.add('hidden');
    DOM.zoneTooltip.classList.add('hidden');
  });
}

/* ================================================================
   ⑨ MÓDULO: UBICACIÓN SUPERIOR — RECUERDOS (Polaroids)
================================================================ */
function iniciarRecuerdos() {
  const room = $('polaroid-room');
  room.innerHTML = '';

  // Canvas de fondo cálido
  iniciarCanvasParticulas($('canvas-top'), {
    count: 40, color: 'rgba(255,180,120,', sizeMin: .5, sizeMax: 1.5, speedMin: .05, speedMax: .2,
  });

  const floatClasses = ['float-a', 'float-b', 'float-c'];
  const rotations = [-8, -4, 0, 4, 8, -6, 6];

  CONFIG.recuerdos.forEach((rec, i) => {
    const pol = document.createElement('div');
    pol.className = `polaroid ${floatClasses[i % 3]}`;

    // Posición aleatoria pero legible
    const col = i % 3;
    const row = Math.floor(i / 3);
    const baseLeft = 8 + col * 30 + (Math.random() - .5) * 8;
    const baseTop  = 18 + row * 45 + (Math.random() - .5) * 8;

    pol.style.cssText = `
      left: ${Math.min(baseLeft, 68)}%;
      top: ${Math.min(baseTop, 55)}%;
      width: clamp(110px, 20vw, 180px);
      transform: rotate(${rotations[i % rotations.length]}deg);
      z-index: ${i + 1};
    `;

    pol.innerHTML = `
      <img src="${rec.src}" alt="${rec.desc}" loading="lazy"
           onerror="this.style.background='linear-gradient(135deg,#c0143c,#8b0024)';this.style.minHeight='120px'"/>
      <p class="pol-caption">${rec.desc}</p>
    `;

    // Click: lightbox
    pol.addEventListener('click', () => mostrarFotografia(rec));
    room.appendChild(pol);

    // Animación de entrada escalonada
    pol.style.opacity = '0';
    setTimeout(() => {
      pol.style.transition = 'opacity .8s ease, transform .8s ease';
      pol.style.opacity = '1';
    }, 200 + i * 120);
  });
}

function mostrarFotografia(rec) {
  $('lightbox-img').src = rec.src;
  $('lightbox-desc').textContent = rec.desc;
  $('lightbox-date').textContent = rec.fecha !== '—' ? rec.fecha : '';
  $('lightbox').classList.remove('hidden');
}

$('lightbox-close').addEventListener('click', () => {
  $('lightbox').classList.add('hidden');
});

/* ================================================================
   ⑩ MÓDULO: UBICACIÓN IZQUIERDA — CARTAS
================================================================ */
function iniciarCartas() {
  const room = $('letters-room');
  room.innerHTML = '';

  iniciarCanvasParticulas($('canvas-left'), {
    count: 50, color: 'rgba(255,160,180,', sizeMin: .4, sizeMax: 1.5,
  });

  const floatClasses = ['float-a', 'float-b', 'float-c'];
  const rotations = [-12, -5, 0, 5, 12, -8, 8];

  CONFIG.cartas.forEach((carta, i) => {
    const env = document.createElement('div');
    env.className = `envelope ${floatClasses[i % 3]}`;

    const col = i % 4;
    const row = Math.floor(i / 4);
    const left = 6 + col * 23 + (Math.random() - .5) * 6;
    const top  = 20 + row * 45 + (Math.random() - .5) * 8;

    env.style.cssText = `
      left: ${Math.min(left, 78)}%;
      top:  ${Math.min(top, 55)}%;
      transform: rotate(${rotations[i % rotations.length]}deg);
      z-index: ${i + 1};
    `;

    // SVG sobre
    env.innerHTML = `
      <svg viewBox="0 0 100 70" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="eg${i}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fdf0f5"/>
            <stop offset="100%" stop-color="#fad6e4"/>
          </linearGradient>
        </defs>
        <!-- Cuerpo -->
        <rect width="100" height="70" rx="4" fill="url(#eg${i})"/>
        <!-- Solapa superior (triángulo) -->
        <path d="M0 0 L50 38 L100 0Z" fill="#f5c0d0" opacity=".8"/>
        <!-- Solapa inferior -->
        <path d="M0 70 L50 36 L100 70Z" fill="#f0aabf"/>
        <!-- Lados -->
        <path d="M0 0 L0 70 L50 36Z" fill="#f7d0de"/>
        <path d="M100 0 L100 70 L50 36Z" fill="#f7d0de"/>
        <!-- Corazón central -->
        <text x="50" y="42" text-anchor="middle" font-size="12" fill="#c0143c">❤</text>
      </svg>
      <p class="env-label">${carta.titulo}</p>
    `;

    env.addEventListener('click', () => abrirCarta(carta));
    room.appendChild(env);

    // Entrada escalonada
    env.style.opacity = '0';
    setTimeout(() => {
      env.style.transition = 'opacity .8s ease';
      env.style.opacity = '1';
    }, 150 + i * 100);
  });
}

function abrirCarta(carta) {
  $('letter-content').textContent = carta.contenido;
  $('letter-modal').classList.remove('hidden');
}

$('letter-close').addEventListener('click', () => {
  $('letter-modal').classList.add('hidden');
});

/* ================================================================
   ⑪ MÓDULO: UBICACIÓN CENTRAL — ORIGEN + TIMELINE
================================================================ */
function iniciarCentro() {
  iniciarCanvasParticulas($('canvas-center'), {
    count: 60, color: 'rgba(255,100,160,', sizeMin: .3, sizeMax: 2,
  });

  const wrap = $('timeline-wrap');
  wrap.innerHTML = '';

  CONFIG.timeline.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'timeline-item';
    el.innerHTML = `
      <h4>${item.titulo}</h4>
      <p>${item.desc}</p>
      ${item.fecha !== '—' ? `<span class="tl-date">${item.fecha}</span>` : ''}
    `;
    wrap.appendChild(el);

    // Entrada escalonada con IntersectionObserver
    setTimeout(() => el.classList.add('visible'), 300 + i * 200);
  });
}

/* ================================================================
   ⑫ MÓDULO: UBICACIÓN DERECHA — SUEÑOS
================================================================ */
function iniciarSuenos() {
  // Canvas de constelaciones azuladas
  const canvas = $('canvas-right');
  const ctx = canvas.getContext('2d');
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  // Estrellas de fondo
  const stars = Array.from({length: 200}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5,
    a: Math.random(),
    phase: Math.random() * Math.PI * 2,
  }));

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.phase += .008;
      const a = .3 + .7 * Math.abs(Math.sin(s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(180,180,255,${a})`;
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }
  drawStars();

  // Cards de sueños
  const room = $('dreams-room');
  room.innerHTML = '';

  const floatClasses = ['float-a', 'float-b', 'float-c'];

  CONFIG.suenos.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = `dream-card ${floatClasses[i % 3]}`;

    // Posición en cuadrícula
    const col = i % 4;
    const row = Math.floor(i / 4);
    const left = 4 + col * 24 + (Math.random() - .5) * 4;
    const top  = 22 + row * 44 + (Math.random() - .5) * 6;

    card.style.cssText = `left:${left}%;top:${top}%;`;
    card.innerHTML = `
      <div class="dream-icon">${s.icono}</div>
      <div class="dream-title">${s.titulo}</div>
      <div class="dream-desc">${s.desc}</div>
    `;
    room.appendChild(card);

    card.style.opacity = '0';
    setTimeout(() => {
      card.style.transition = 'opacity .8s ease';
      card.style.opacity = '1';
    }, 200 + i * 120);
  });
}

/* ================================================================
   ⑬ MÓDULO: KARAOKE — carga y parseo de SRT
================================================================ */

/**
 * Carga un archivo .srt mediante fetch.
 * @param {string} url
 * @returns {Promise<string>}
 */
async function cargarSRT(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('No se pudo cargar ' + url);
    return await res.text();
  } catch (e) {
    console.warn('SRT no encontrado:', url);
    return '';
  }
}

/**
 * Parsea un archivo SRT y retorna array de { start, end, text }.
 * @param {string} srtContent
 * @returns {Array<{start:number, end:number, text:string}>}
 */
function parsearSRT(srtContent) {
  if (!srtContent.trim()) return [];
  const lines = [];
  // Dividir en bloques
  const bloques = srtContent.replace(/\r\n/g, '\n').split(/\n\n+/);
  bloques.forEach(bloque => {
    const partes = bloque.trim().split('\n');
    if (partes.length < 3) return;
    // Línea 2: tiempo
    const tiempos = partes[1].match(
      /(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)/
    );
    if (!tiempos) return;
    const toSec = (h, m, s, ms) => +h * 3600 + +m * 60 + +s + +ms / 1000;
    const start = toSec(tiempos[1], tiempos[2], tiempos[3], tiempos[4]);
    const end   = toSec(tiempos[5], tiempos[6], tiempos[7], tiempos[8]);
    const text  = partes.slice(2).join(' ').replace(/<[^>]+>/g, '').trim();
    lines.push({ start, end, text });
  });
  return lines;
}

/* ================================================================
   ⑭ MÓDULO: KARAOKE — iniciar y sincronizar
================================================================ */
let karaokeRafId = null;
let karaokeListenersReady = false;  // flag anti-duplicados

async function iniciarKaraoke() {
  // Canvas de fondo
  iniciarCanvasParticulas($('canvas-bottom'), {
    count: 100, color: 'rgba(200,100,255,', sizeMin: .3, sizeMax: 2,
    speedMin: .05, speedMax: .25,
  });

  // Cargar letras solo la primera vez
  if (STATE.lyricsEn.length === 0) {
    const [rawEn, rawEs] = await Promise.all([
      cargarSRT('lyrics_en.srt'),
      cargarSRT('lyrics_es.srt'),
    ]);
    STATE.lyricsEn = parsearSRT(rawEn);
    STATE.lyricsEs = parsearSRT(rawEs);
    if (STATE.lyricsEn.length === 0) STATE.lyricsEn = LYRICS_EN_FALLBACK;
    if (STATE.lyricsEs.length === 0) STATE.lyricsEs = LYRICS_ES_FALLBACK;
  }

  // Registrar controles solo una vez
  if (!karaokeListenersReady) {
    karaokeListenersReady = true;
    DOM.kbtnPlay.addEventListener('click', toggleKaraoke);
    DOM.songAudio.addEventListener('ended', finalizarCancion);

    // Rebobinar
    const kbtnRewind = $('kbtn-rewind');
    if (kbtnRewind) {
      kbtnRewind.addEventListener('click', () => {
        DOM.songAudio.pause();
        DOM.songAudio.currentTime = 0;
        STATE.karaokeRunning = false;
        cancelAnimationFrame(karaokeRafId);
        karaokeRafId = null;
        DOM.karaokeEn.textContent = '';
        DOM.karaokeEs.textContent = '';
        DOM.kctrlProgress.style.width = '0%';
        DOM.kctrlTime.textContent = '0:00';
        DOM.kbtnPlay.textContent = '▶ Iniciar';
        STATE.karaokeIndex = { en: -1, es: -1 };
        STATE.eventosDisparados.clear();
        DOM.actPhotos.innerHTML = '';
      });
    }

    // Control de volumen
    const volSlider = $('kctrl-volume');
    const volIcon   = $('kctrl-vol-icon');
    if (volSlider) {
      // Establecer volumen inicial
      DOM.songAudio.volume = parseFloat(volSlider.value);
      volSlider.addEventListener('input', () => {
        const v = parseFloat(volSlider.value);
        DOM.songAudio.volume = v;
        // Icono dinámico según nivel
        if (volIcon) {
          if (v === 0)        volIcon.textContent = '🔇';
          else if (v < 0.4)   volIcon.textContent = '🔈';
          else if (v < 0.75)  volIcon.textContent = '🔉';
          else                volIcon.textContent = '🔊';
        }
      });
      // Click en icono → mute/unmute
      if (volIcon) {
        volIcon.addEventListener('click', () => {
          if (DOM.songAudio.volume > 0) {
            DOM.songAudio._prevVol = DOM.songAudio.volume;
            DOM.songAudio.volume = 0;
            volSlider.value = 0;
            volIcon.textContent = '🔇';
          } else {
            const prev = DOM.songAudio._prevVol || 0.85;
            DOM.songAudio.volume = prev;
            volSlider.value = prev;
            volIcon.textContent = '🔊';
          }
        });
      }
    }

    // Clic en barra de progreso → seek
    const progressWrap = $('kctrl-progress-wrap');
    if (progressWrap) {
      progressWrap.addEventListener('click', e => {
        const rect = progressWrap.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / rect.width;
        const dur = DOM.songAudio.duration;
        if (dur && !isNaN(dur)) {
          DOM.songAudio.currentTime = ratio * dur;
          STATE.eventosDisparados.clear();
        }
      });
    }
  }
}

function toggleKaraoke() {
  if (!STATE.karaokeRunning) {
    DOM.songAudio.play().catch(() => {});
    STATE.karaokeRunning = true;
    DOM.kbtnPlay.textContent = '⏸ Pausar';
    if (DOM.songAudio.currentTime === 0) {
      // Solo limpiar eventos si es un inicio fresco
      STATE.eventosDisparados.clear();
      STATE.karaokeIndex = { en: -1, es: -1 };
    }
    loopKaraoke();
  } else {
    DOM.songAudio.pause();
    STATE.karaokeRunning = false;
    DOM.kbtnPlay.textContent = '▶ Continuar';
    cancelAnimationFrame(karaokeRafId);
  }
}

/**
 * Loop principal del karaoke — se ejecuta con requestAnimationFrame.
 */
function loopKaraoke() {
  actualizarKaraoke();
  verificarEventosEspeciales();
  karaokeRafId = requestAnimationFrame(loopKaraoke);
}

/**
 * Encuentra el índice activo en un array de líneas SRT dado el tiempo actual.
 */
function encontrarLineaActiva(lyrics, t) {
  for (let i = 0; i < lyrics.length; i++) {
    if (t >= lyrics[i].start && t < lyrics[i].end) return i;
  }
  return -1;
}

/**
 * Actualiza la visualización del karaoke sincronizando con el audio.
 */
function actualizarKaraoke() {
  const t = DOM.songAudio.currentTime;
  const dur = DOM.songAudio.duration || 1;

  // Barra de progreso
  DOM.kctrlProgress.style.width = (t / dur * 100) + '%';
  DOM.kctrlTime.textContent = formatTime(t);

  // Línea activa EN
  const idxEn = encontrarLineaActiva(STATE.lyricsEn, t);
  if (idxEn !== STATE.karaokeIndex.en) {
    STATE.karaokeIndex.en = idxEn;
    cambiarLineaKaraoke(DOM.karaokeEn, idxEn >= 0 ? STATE.lyricsEn[idxEn].text : '');
  }

  // Progreso de brillo karaoke (efecto fill)
  if (idxEn >= 0) {
    const linea = STATE.lyricsEn[idxEn];
    const progress = Math.min((t - linea.start) / (linea.end - linea.start) * 100, 100);
    DOM.karaokeEn.style.setProperty('--k-progress', progress + '%');
  }

  // Línea activa ES
  const idxEs = encontrarLineaActiva(STATE.lyricsEs, t);
  if (idxEs !== STATE.karaokeIndex.es) {
    STATE.karaokeIndex.es = idxEs;
    cambiarLineaKaraoke(DOM.karaokeEs, idxEs >= 0 ? STATE.lyricsEs[idxEs].text : '');
  }
}

/**
 * Animación de transición entre líneas de karaoke.
 */
function cambiarLineaKaraoke(el, newText) {
  el.classList.add('kline-exit');
  setTimeout(() => {
    el.textContent = newText;
    el.classList.remove('kline-exit');
    el.classList.add('kline-enter');
    setTimeout(() => el.classList.remove('kline-enter'), 600);
  }, 400);
}

/** Verifica y dispara eventos especiales sincronizados. */
function verificarEventosEspeciales() {
  const t = DOM.songAudio.currentTime;
  CONFIG.eventosKaraoke.forEach((ev, i) => {
    if (!STATE.eventosDisparados.has(i) && t >= ev.tiempo) {
      STATE.eventosDisparados.add(i);
      mostrarEventoEspecial(ev);
    }
  });
}

/**
 * Despacha un evento especial (foto o mensaje).
 */
function mostrarEventoEspecial(ev) {
  switch (ev.accion) {
    case 'foto':
      agregarFotoActo(ev.dato);
      break;
    case 'mensaje':
      mostrarMensajeEspecial(ev.dato);
      break;
  }
}

function agregarFotoActo(src) {
  const wrap = DOM.actPhotos;
  const img = document.createElement('img');
  img.src = src;
  img.className = 'act-photo';

  // Posición aleatoria en los bordes
  const side = Math.random() > .5 ? 'left' : 'right';
  img.style.cssText = `
    width: clamp(80px, 14vw, 160px);
    ${side}: ${5 + Math.random() * 15}%;
    top: ${10 + Math.random() * 70}%;
    transform: rotate(${(Math.random() - .5) * 16}deg);
  `;
  wrap.appendChild(img);

  requestAnimationFrame(() => img.classList.add('visible'));

  // Limpiar fotos antiguas (máx 8)
  const fotos = wrap.querySelectorAll('.act-photo');
  if (fotos.length > 8) {
    fotos[0].style.opacity = '0';
    setTimeout(() => fotos[0].remove(), 1500);
  }
}

function mostrarMensajeEspecial(texto) {
  const sp = DOM.karaokeSpecial;
  // Ocultar letras temporalmente
  DOM.karaokeEn.style.opacity = '0';
  DOM.karaokeEs.style.opacity = '0';

  sp.textContent = texto;
  sp.classList.add('visible');

  setTimeout(() => {
    sp.classList.remove('visible');
    DOM.karaokeEn.style.opacity = '1';
    DOM.karaokeEs.style.opacity = '1';
  }, 4000);
}

function formatTime(s) {
  const m = Math.floor(s / 60);
  const ss = Math.floor(s % 60).toString().padStart(2, '0');
  return `${m}:${ss}`;
}

/* ================================================================
   ⑮ MÓDULO: FINAL — Créditos y pantalla final
================================================================ */
function finalizarCancion() {
  STATE.karaokeRunning = false;
  cancelAnimationFrame(karaokeRafId);

  // Fade de las letras
  DOM.karaokeEn.style.opacity = '0';
  DOM.karaokeEs.style.opacity = '0';

  setTimeout(() => iniciarCreditos(), 2000);
}

function iniciarCreditos() {
  transicionEntrada(() => {
    // Ocultar ubicación
    DOM.locBottom.classList.remove('active');
    DOM.locBottom.classList.add('hidden');
    DOM.btnBack.classList.add('hidden');

    mostrarPantalla(DOM.credits);
    STATE.currentScreen = 'credits';

    // Canvas créditos
    iniciarCanvasParticulas($('credits-canvas'), {
      count: 80, color: 'rgba(255,150,180,', sizeMin: .3, sizeMax: 2,
      speedMin: .05, speedMax: .2,
    });

    // Frases de créditos con delay
    const contenido = $('credits-content');
    contenido.innerHTML = '';

    CONFIG.creditos.forEach((frase, i) => {
      const p = document.createElement('p');
      p.className = 'credit-phrase';
      p.textContent = frase;
      contenido.appendChild(p);

      setTimeout(() => {
        p.classList.add('visible');
      }, 1000 + i * 1800);
    });

    // Ir a pantalla final
    const totalTiempo = 1000 + CONFIG.creditos.length * 1800 + 2000;
    setTimeout(irAPantallaFinal, totalTiempo);
  });
}

function irAPantallaFinal() {
  transicionEntrada(() => {
    DOM.credits.classList.remove('active');
    DOM.credits.classList.add('hidden');
    mostrarPantalla(DOM.finalScreen);
    STATE.currentScreen = 'final';

    setTimeout(() => {
      typewriter(DOM.finalTypewriter, CONFIG.finalQuote, 70, () => {
        // Fade final a negro absoluto
        setTimeout(() => {
          DOM.finalScreen.style.transition = 'opacity 3s ease';
          DOM.finalScreen.style.opacity = '0';
        }, 5000);
      });
    }, 1000);
  });
}

/* ================================================================
   ⑯ LETRAS DE RESPALDO (si no se encuentran los archivos .srt)
   Basadas en "Iris" de Goo Goo Dolls — traducción libre de uso educativo
================================================================ */
const LYRICS_EN_FALLBACK = [
  { start:  14, end: 18, text: "And I'd give up forever to touch you" },
  { start:  18, end: 22, text: "'Cause I know that you feel me somehow" },
  { start:  22, end: 26, text: "You're the closest to heaven that I'll ever be" },
  { start:  26, end: 30, text: "And I don't want to go home right now" },
  { start:  32, end: 36, text: "And all I can taste is this moment" },
  { start:  36, end: 40, text: "And all I can breathe is your life" },
  { start:  40, end: 44, text: "And sooner or later it's over" },
  { start:  44, end: 48, text: "I just don't want to miss you tonight" },
  { start:  52, end: 56, text: "And I don't want the world to see me" },
  { start:  56, end: 60, text: "'Cause I don't think that they'd understand" },
  { start:  60, end: 64, text: "When everything's made to be broken" },
  { start:  64, end: 70, text: "I just want you to know who I am" },
  { start:  72, end: 76, text: "And you can't fight the tears that ain't coming" },
  { start:  76, end: 80, text: "Or the moment of truth in your lies" },
  { start:  80, end: 84, text: "When everything feels like the movies" },
  { start:  84, end: 88, text: "Yeah, you bleed just to know you're alive" },
  { start:  90, end: 94, text: "And I don't want the world to see me" },
  { start:  94, end: 98, text: "'Cause I don't think that they'd understand" },
  { start:  98, end: 102, text: "When everything's made to be broken" },
  { start: 102, end: 108, text: "I just want you to know who I am" },
  { start: 110, end: 114, text: "I just want you to know who I am" },
  { start: 116, end: 120, text: "I just want you to know who I am" },
  { start: 122, end: 128, text: "I just want you to know who I am" },
];

const LYRICS_ES_FALLBACK = [
  { start:  14, end: 18, text: "Renunciaría a todo para tocarte" },
  { start:  18, end: 22, text: "Porque sé que de algún modo me sientes" },
  { start:  22, end: 26, text: "Eres lo más cerca del cielo que estaré" },
  { start:  26, end: 30, text: "Y no quiero volver a casa ahora" },
  { start:  32, end: 36, text: "Todo lo que puedo saborear es este momento" },
  { start:  36, end: 40, text: "Todo lo que puedo respirar es tu vida" },
  { start:  40, end: 44, text: "Tarde o temprano todo termina" },
  { start:  44, end: 48, text: "Solo no quiero extrañarte esta noche" },
  { start:  52, end: 56, text: "No quiero que el mundo me vea" },
  { start:  56, end: 60, text: "Porque no creo que lo entenderían" },
  { start:  60, end: 64, text: "Cuando todo está hecho para romperse" },
  { start:  64, end: 70, text: "Solo quiero que sepas quién soy" },
  { start:  72, end: 76, text: "No puedes luchar contra las lágrimas que no llegan" },
  { start:  76, end: 80, text: "Ni contra el momento de verdad en tus mentiras" },
  { start:  80, end: 84, text: "Cuando todo se siente como en las películas" },
  { start:  84, end: 88, text: "Sangras solo para saber que estás vivo" },
  { start:  90, end: 94, text: "No quiero que el mundo me vea" },
  { start:  94, end: 98, text: "Porque no creo que lo entenderían" },
  { start:  98, end: 102, text: "Cuando todo está hecho para romperse" },
  { start: 102, end: 108, text: "Solo quiero que sepas quién soy" },
  { start: 110, end: 114, text: "Solo quiero que sepas quién soy" },
  { start: 116, end: 120, text: "Solo quiero que sepas quién soy" },
  { start: 122, end: 128, text: "Solo quiero que sepas quién soy" },
];

/* ================================================================
   ⑰ MÓDULO: CURSOR PERSONALIZADO
================================================================ */
function iniciarCursorPersonalizado() {
  const cursor = DOM.customCursor;
  if (!cursor) return;

  let mouseX = -100, mouseY = -100;
  let curX = -100, curY = -100;
  let trailTimeout = null;

  // Mover cursor con suavizado
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Efecto estela: pequeña partícula que desaparece
    crearEstelaParticula(e.clientX, e.clientY);
  });

  // Esconder en móvil/tablet (no hay mouse)
  if ('ontouchstart' in window) {
    cursor.style.display = 'none';
    return;
  }

  // Animación suavizada del cursor
  function animarCursor() {
    // Interpolación suave (lerp)
    curX += (mouseX - curX) * 0.18;
    curY += (mouseY - curY) * 0.18;
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
    requestAnimationFrame(animarCursor);
  }
  animarCursor();

  // Hover sobre elementos interactivos → cursor crece
  const interactivos = 'button, a, .zone, .zone-dot, .polaroid, .envelope, .dream-card, [role="button"]';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactivos)) {
      cursor.classList.add('hovering');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactivos)) {
      cursor.classList.remove('hovering');
    }
  });

  // Click → cursor se encoge
  document.addEventListener('mousedown', () => {
    cursor.classList.add('clicking');
    cursor.classList.remove('hovering');
  });
  document.addEventListener('mouseup', () => {
    cursor.classList.remove('clicking');
  });

  // Salir del viewport
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });
}

/** Crea una pequeña partícula de estela en la posición dada. */
function crearEstelaParticula(x, y) {
  // Limitar la tasa de creación
  if (Math.random() > 0.35) return;
  const dot = document.createElement('div');
  dot.className = 'cursor-trail';
  dot.style.left = x + 'px';
  dot.style.top  = y + 'px';
  dot.style.width  = (3 + Math.random() * 5) + 'px';
  dot.style.height = dot.style.width;
  document.body.appendChild(dot);
  // Eliminar después de la animación
  setTimeout(() => dot.remove(), 600);
}

/* ================================================================
   ⓪ MÓDULO: LOGIN — pantalla previa al corazón
================================================================ */

// Credenciales — cámbia estas a las que quieras
const LOGIN_CREDENTIALS = {
  usuario:     'milo',
  contrasena:  'nami',
};

function iniciarLogin() {
  // Canvas de partículas en el fondo del login
  iniciarCanvasParticulas($('login-canvas'), {
    count: 90,
    color: 'rgba(255,120,160,',
    sizeMin: .3, sizeMax: 1.8,
    speedMin: .04, speedMax: .2,
  });

  // Enter en los inputs
  DOM.loginUser.addEventListener('keydown', e => { if (e.key === 'Enter') DOM.loginPass.focus(); });
  DOM.loginPass.addEventListener('keydown', e => { if (e.key === 'Enter') intentarLogin(); });
  DOM.loginBtn.addEventListener('click', intentarLogin);

  // Hacer la llave draggable (funcionalidad decorativa extra)
  configurarDragLlave();
}

function intentarLogin() {
  const user = DOM.loginUser.value.trim().toLowerCase();
  const pass = DOM.loginPass.value.trim().toLowerCase();

  if (user === LOGIN_CREDENTIALS.usuario && pass === LOGIN_CREDENTIALS.contrasena) {
    loginCorrecto();
  } else {
    loginIncorrecto();
  }
}

function loginIncorrecto() {
  DOM.loginError.textContent = 'Mochini mochini 🥺.';
  // Shake en la cerradura
  DOM.doorKeyhole.classList.remove('shake');
  void DOM.doorKeyhole.offsetWidth; // reflow para reiniciar animación
  DOM.doorKeyhole.classList.add('shake');
  setTimeout(() => {
    DOM.doorKeyhole.classList.remove('shake');
    DOM.loginError.textContent = '';
  }, 2000);

  // Shake visual en inputs
  DOM.loginUser.style.borderColor = 'rgba(255,80,80,.7)';
  DOM.loginPass.style.borderColor = 'rgba(255,80,80,.7)';
  setTimeout(() => {
    DOM.loginUser.style.borderColor = '';
    DOM.loginPass.style.borderColor = '';
  }, 1200);
}

function loginCorrecto() {
  DOM.loginBtn.disabled = true;
  DOM.loginError.textContent = '';

  // Hacer que el formulario se difumine levemente
  const panel = document.querySelector('.login-panel');
  if (panel) panel.style.transition = 'opacity .5s';

  // Mostrar la llave con animación de aparición
  const key = DOM.keyFloat;

  // Posicionar la llave cerca del botón de login
  const btnRect = DOM.loginBtn.getBoundingClientRect();
  key.style.top  = (btnRect.top  + btnRect.height / 2) + 'px';
  key.style.left = (btnRect.left + btnRect.width  / 2) + 'px';
  key.style.transform = 'translate(-50%, -50%)';
  key.style.transition = '';

  setTimeout(() => {
    key.classList.add('visible');
    if (DOM.doorHint) DOM.doorHint.textContent = 'lleva la llave a la cerradura';
  }, 300);

  // Activar drag de la llave hacia la puerta
  configurarDragHaciaLlave();
}

/* ── Drag de la llave ── */
let keyDragging = false;
let keyOffX = 0, keyOffY = 0;

function configurarDragLlave() {
  // No hace nada hasta loginCorrecto; se sobrescribe en configurarDragHaciaLlave
}

function configurarDragHaciaLlave() {
  const key = DOM.keyFloat;
  key.style.pointerEvents = 'all';

  // Mouse
  key.addEventListener('mousedown', iniciarDragKey);
  document.addEventListener('mousemove', moverDragKey);
  document.addEventListener('mouseup', soltarDragKey);

  // Touch
  key.addEventListener('touchstart', iniciarDragKeyTouch, { passive: false });
  document.addEventListener('touchmove', moverDragKeyTouch, { passive: false });
  document.addEventListener('touchend', soltarDragKey);
}

function iniciarDragKey(e) {
  e.preventDefault();
  keyDragging = true;
  const key = DOM.keyFloat;
  const rect = key.getBoundingClientRect();
  keyOffX = e.clientX - (rect.left + rect.width / 2);
  keyOffY = e.clientY - (rect.top  + rect.height / 2);
  key.classList.remove('visible');
  key.classList.add('dragging');
}

function iniciarDragKeyTouch(e) {
  e.preventDefault();
  const touch = e.touches[0];
  keyDragging = true;
  const key = DOM.keyFloat;
  const rect = key.getBoundingClientRect();
  keyOffX = touch.clientX - (rect.left + rect.width / 2);
  keyOffY = touch.clientY - (rect.top  + rect.height / 2);
  key.classList.remove('visible');
  key.classList.add('dragging');
}

function moverDragKey(e) {
  if (!keyDragging) return;
  const key = DOM.keyFloat;
  key.style.left = (e.clientX - keyOffX) + 'px';
  key.style.top  = (e.clientY - keyOffY) + 'px';
  key.style.transform = 'translate(-50%, -50%) rotate(15deg)';
}

function moverDragKeyTouch(e) {
  if (!keyDragging) return;
  e.preventDefault();
  const touch = e.touches[0];
  const key = DOM.keyFloat;
  key.style.left = (touch.clientX - keyOffX) + 'px';
  key.style.top  = (touch.clientY - keyOffY) + 'px';
  key.style.transform = 'translate(-50%, -50%) rotate(15deg)';
}

function soltarDragKey(e) {
  if (!keyDragging) return;
  keyDragging = false;

  const key = DOM.keyFloat;
  const keyRect  = key.getBoundingClientRect();
  const holeRect = DOM.doorKeyhole.getBoundingClientRect();

  // Centro de la llave vs centro de la cerradura
  const kCX = keyRect.left + keyRect.width  / 2;
  const kCY = keyRect.top  + keyRect.height / 2;
  const hCX = holeRect.left + holeRect.width  / 2;
  const hCY = holeRect.top  + holeRect.height / 2;
  const dist = Math.hypot(kCX - hCX, kCY - hCY);

  if (dist < 80) {
    // ¡Llave en la cerradura! Animar apertura
    abrirPuerta();
  } else {
    // Volver a posición flotante
    key.classList.remove('dragging');
    key.style.transform = 'translate(-50%, -50%)';
    key.classList.add('visible');
  }
}

function abrirPuerta() {
  const key = DOM.keyFloat;

  // Animar llave hacia la cerradura
  const holeRect = DOM.doorKeyhole.getBoundingClientRect();
  key.style.transition = 'top .5s cubic-bezier(.4,0,.2,1), left .5s cubic-bezier(.4,0,.2,1), transform .5s, opacity .3s ease .4s';
  key.style.top  = (holeRect.top  + holeRect.height / 2) + 'px';
  key.style.left = (holeRect.left + holeRect.width  / 2) + 'px';
  key.style.transform = 'translate(-50%, -50%) rotate(0deg) scale(.6)';
  key.style.opacity = '0';

  // Efecto dorado en la cerradura
  setTimeout(() => {
    DOM.doorKeyhole.classList.add('unlocked');
  }, 400);

  // Abrir la puerta
  setTimeout(() => {
    DOM.doorWrap.classList.add('open');
    // Mostrar interior
    const interior = DOM.doorInterior;
    interior.style.opacity = '1';
    const txt = interior.querySelector('.door-interior-text');
    if (txt) { txt.style.opacity = '1'; txt.style.transform = 'scale(1)'; }
    if (DOM.doorHint) DOM.doorHint.style.opacity = '0';
  }, 700);

  // Ir a la intro tras la puerta abierta
  setTimeout(() => {
    transicionEntrada(() => {
      DOM.loginScreen.classList.remove('active');
      DOM.loginScreen.classList.add('hidden');
      DOM.intro.classList.remove('hidden');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          DOM.intro.classList.add('active');
          iniciarIntro();
        });
      });
    });
  }, 2200);
}

/* ================================================================
   ⑱ INICIALIZACIÓN GLOBAL
================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Iniciar cursor personalizado
  iniciarCursorPersonalizado();

  // Mostrar pantalla de LOGIN primero
  DOM.loginScreen.classList.add('active');
  iniciarLogin();

  // Prevenir menú contextual sobre los corazones SVG
  document.getElementById('heart-svg')?.addEventListener('contextmenu', e => e.preventDefault());
  document.getElementById('map-heart')?.addEventListener('contextmenu', e => e.preventDefault());
});