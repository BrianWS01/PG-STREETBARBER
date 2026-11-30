/* =============================================
   BARBERS DATA — 7 barbeiros da STB Street Barbershop
   ============================================= */
const barbers = [
  {
    name: "Gabriel Solano",
    age: 17,
    role: "cortes rápidos, degradê, freestyle, corte social, química em geral e barba.",
    exp: "Especialista STB",
    desc: "Atencioso e detalhista, gosta de entender o estilo de cada cliente antes de começar. Com as crianças é paciente e cuidadoso, para que o corte seja uma experiência tranquila.",
    img: new URL("./BARBEIRO SOLANO.jpg", import.meta.url).href,
    pos: "center 32%",
    pip: "♠"
  },
  {
    name: "Rian",
    age: 16,
    role: "cortes rápidos, degradê, freestyle, corte social, química em geral, barba e cortes afro.",
    exp: "Especialista STB",
    desc: "Jovem, dedicado e sempre buscando evoluir. Conversa fácil, inclusive com os pequenos, e garante um atendimento descontraído com resultado de qualidade.",
    img: new URL("./BARBEIRO RYAN.jpg", import.meta.url).href,
    pos: "center 32%",
    pip: "♥"
  },
  {
    name: "Jonatas",
    age: 40,
    role: "cortes rápidos, degradê, freestyle, corte social, cortes afro e barba.",
    exp: "Master Barber STB",
    desc: "Atende com calma e sem pressa, sempre atento ao que o cliente quer. É ótimo com crianças: deixa os pequenos à vontade na cadeira e entrega um corte bem feito do começo ao fim.",
    img: new URL("./BARBEIRO MIRTAO.jpg", import.meta.url).href,
    pos: "center 48%",
    pip: "♦"
  },
  {
    name: "Matheus",
    age: 20,
    role: "cortes rápidos, degradê, freestyle, corte social, química em geral e penteados.",
    exp: "Especialista STB",
    desc: "Criativo nos penteados e preciso no degradê. Tem facilidade com o público infantil e cria um ambiente leve para a criança relaxar enquanto ele trabalha.",
    img: new URL("./BARBEIRO MATHEUS.jpg", import.meta.url).href,
    pos: "center 32%",
    pip: "♣"
  },
  {
    name: "Guilherme Fossa",
    age: 24,
    role: "cortes rápidos, degradê, freestyle, corte social, química em geral, penteados e barba.",
    exp: "Especialista STB",
    desc: "Faz de tudo, do corte clássico à química, sempre com acabamento caprichado. Com criança tem paciência de sobra, o que deixa pais e filhos seguros durante o atendimento.",
    img: new URL("./BARBEIRO FOSSA.jpg", import.meta.url).href,
    pos: "center 34%",
    pip: "♠"
  },
  {
    name: "Carlão",
    age: 25,
    role: "cortes rápidos, degradê, freestyle, corte social, química em geral, barba e cortes afro.",
    exp: "Master Barber STB",
    desc: "Mão firme e olhar cuidadoso para cada tipo de cabelo, inclusive o afro. No atendimento infantil, sabe conduzir com leveza para a criança sair feliz com o resultado.",
    img: new URL("./BARBEIRO CARLÃO.jpg", import.meta.url).href,
    pos: "center 38%",
    pip: "♦"
  },
  {
    name: "Iago",
    age: 18,
    role: "cortes rápidos, degradê, freestyle, corte social, química em geral, penteados e barba.",
    exp: "Especialista STB",
    desc: "Antenado nas tendências e caprichoso nos detalhes. Tem jeito com criança e transforma o corte em um momento tranquilo para toda a família.",
    img: new URL("./BARBEIRO YAGO.jpg", import.meta.url).href,
    pos: "center 30%",
    pip: "♣"
  }
];

/* =============================================
   RENDER BARBERS — PLAYING CARD DECK
   (cards start face-up, click = 2 spins + focus)
   ============================================= */
function renderBarbers() {
  const deck = document.getElementById('barbersDeck');
  if (!deck) return;

  deck.innerHTML = barbers.map((b, i) => `
    <div class="card-slot" data-index="${i}" role="button"
         aria-label="Focar no barbeiro ${b.name}" tabindex="0">
      <div class="card-inner">

        <!-- CARD FRONT (visible by default — face up) -->
        <div class="card-front">
          <img class="card-front-img" src="${b.img}" alt="${b.name}" style="object-position: ${b.pos};" loading="lazy">
          <div class="card-front-info">
            <h3>${b.name} <span class="card-age">| ${b.age} anos</span></h3>
            <span class="card-role"><strong>Especialidades:</strong> ${b.role}</span>
            <p class="card-desc">${b.desc}</p>
          </div>
          <p class="card-close-hint">Clique para focar</p>
        </div>

        <!-- CARD BACK (hidden behind by default) -->
        <div class="card-back">
          <span class="card-pip tl">${b.pip}<br>${b.exp}</span>
          <span class="card-pip br">${b.pip}<br>${b.exp}</span>
          <span class="card-back-icon">✂️</span>
          <div class="card-back-logo">STB<br>Street<br>Barbershop</div>
        </div>

      </div>
    </div>
  `).join('');

  // Attach listeners
  deck.querySelectorAll('.card-slot').forEach(slot => {
    slot.addEventListener('click', () => handleCardClick(slot));
    slot.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleCardClick(slot); }
    });
  });
}

/**
 * Observe newly injected elements for scroll reveal
 */
function observeNewElements(observer) {
  document.querySelectorAll('.reveal:not([data-observed])').forEach(el => {
    el.setAttribute('data-observed', 'true');
    observer.observe(el);
  });
}

/**
 * Click handler:
 *  - If NOT active: close others, then spin 2x (720deg) + rise to focus
 *  - If already active: unfocus and return to fan position
 */
function handleCardClick(slot) {
  const isActive = slot.classList.contains('active');

  // Close any currently active card instantly
  document.querySelectorAll('.card-slot.active').forEach(s => {
    s.classList.remove('active');
    const inner = s.querySelector('.card-inner');
    // Kill animation via inline style then clear it
    inner.style.animation = 'none';
    inner.offsetHeight; // reflow
    inner.style.animation = '';
    inner.style.transform = '';
  });

  if (isActive) return; // was already active — just close

  // Rise the slot
  slot.classList.add('active');

  // Spin 2 full rotations via inline animation (avoids CSS specificity issues)
  const inner = slot.querySelector('.card-inner');
  inner.style.animation = 'none';
  inner.offsetHeight; // force reflow so browser restarts animation
  inner.style.animation = 'cardSpin2x 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards';

  // After spin ends, clear so card rests face-up (360deg = 0deg visually)
  inner.addEventListener('animationend', () => {
    inner.style.animation = '';
    inner.style.transform = 'rotateY(360deg)'; // lock at same visual = face-up
  }, { once: true });
}


/* =============================================
   SCROLL REVEAL
   ============================================= */
function initScrollReveal() {
  console.log('👀 Iniciando Scroll Reveal...');
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('section-title')) {
          entry.target.classList.add('title-visible');
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => {
    el.setAttribute('data-observed', 'true');
    observer.observe(el);
  });

  // Fallback de Segurança: se após 2.5s algo ainda estiver oculto, força a exibição
  setTimeout(() => {
    reveals.forEach(el => {
      if (!el.classList.contains('visible')) {
        console.warn('⚠️ Forçando visibilidade via fallback:', el);
        el.classList.add('visible');
      }
    });
  }, 2500);

  document.querySelectorAll('.reveal-stagger').forEach(container => {
    Array.from(container.children).forEach(child => {
      if (!child.classList.contains('reveal')) {
        child.classList.add('reveal');
      }
      child.setAttribute('data-observed', 'true');
      observer.observe(child);
    });
  });

  document.querySelectorAll('.section-title').forEach(el => {
    if (!el.hasAttribute('data-observed')) {
      el.setAttribute('data-observed', 'true');
      observer.observe(el);
    }
  });

  return observer;
}

/* =============================================
   ANIMATED COUNTER
   ============================================= */
function animateCounter(el, target, duration = 1800, suffix = '') {
  const isFloat = String(target).includes('.');
  const decimals = isFloat ? 1 : 0;
  const start = performance.now();
  el.classList.add('counting');

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (eased * target).toFixed(decimals) + suffix;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target.toFixed(decimals) + suffix;
      el.classList.remove('counting');
    }
  }
  requestAnimationFrame(step);
}

function initCounters() {
  const numbers = document.querySelectorAll('.rating-number');
  const targets = [
    { value: 4.9, suffix: '' },
    { value: 500, suffix: '+' },
    { value: 97, suffix: '%' },
  ];
  const ratingsBar = document.querySelector('.ratings-bar');
  if (!ratingsBar) return;

  let fired = false;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !fired) {
        fired = true;
        numbers.forEach((el, i) => {
          if (targets[i]) animateCounter(el, targets[i].value, 1800, targets[i].suffix);
        });
        observer.unobserve(ratingsBar);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(ratingsBar);
}

/* =============================================
   HERO PARTICLES
   ============================================= */
function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const span = document.createElement('span');
    const size = Math.random() * 5 + 3;
    span.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%; top:${Math.random() * 100}%;
      animation-delay:${Math.random() * 5}s;
      animation-duration:${4 + Math.random() * 4}s;
      opacity:${0.2 + Math.random() * 0.5};
    `;
    container.appendChild(span);
  }
}

/* =============================================
   HEADER SCROLL EFFECT
   ============================================= */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* =============================================
   SHIMMER ON MAIN CTA
   ============================================= */
function initShimmerCTA() {
  const btn = document.querySelector('.course-cta .btn-gold');
  if (!btn) return;
  setTimeout(() => btn.classList.add('shimmer-active'), 1200);
}

/* =============================================
   ACTIVE NAV HIGHLIGHT
   ============================================= */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  if (!navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${entry.target.id}`
            ? 'var(--color-text)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

/* =============================================
   RESPONSIVE: mobile collapses deck into column
   ============================================= */


/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderBarbers();
  const scrollObserver = initScrollReveal();
  initCounters();
  initParticles();
  initHeaderScroll();
  initShimmerCTA();
  initActiveNav();

  // Force immediate reveal for elements already in viewport on load
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
      }
    });
  }, 100);

  console.log('🔥 STB Street Barbershop — 7 cartas carregadas');
});

/* =========================================
   BARRA FIXA DE COMPRA (celular)
   Aparece depois da hero e some quando a chamada final está na tela
========================================= */
function initStickyCta() {
  const bar = document.getElementById('stickyCta');
  const hero = document.querySelector('.hero');
  const finalCta = document.getElementById('leads');
  if (!bar || !hero) return;

  let pastHero = false;
  let finalVisible = false;
  const update = () => {
    const show = pastHero && !finalVisible;
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', String(!show));
    bar.querySelector('a').tabIndex = show ? 0 : -1;
  };

  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }).observe(hero);
  if (finalCta) {
    new IntersectionObserver(([e]) => { finalVisible = e.isIntersecting; update(); }, { threshold: 0.2 }).observe(finalCta);
  }
}
document.addEventListener('DOMContentLoaded', initStickyCta);

/* =========================================
   MÓDULOS EM SANFONA (celular)
   Toca no módulo para abrir a descrição. O primeiro já vem aberto.
========================================= */
function initModulesAccordion() {
  const cards = [...document.querySelectorAll('.module-card')];
  if (!cards.length) return;
  const mobile = window.matchMedia('(max-width: 768px)');

  const setOpen = (card, open) => {
    card.classList.toggle('is-open', open);
    if (mobile.matches) card.setAttribute('aria-expanded', String(open));
  };

  const apply = () => {
    cards.forEach((card, i) => {
      if (mobile.matches) {
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        setOpen(card, i === 0);
      } else {
        card.classList.remove('is-open');
        ['role', 'tabindex', 'aria-expanded'].forEach(a => card.removeAttribute(a));
      }
    });
  };

  cards.forEach(card => {
    const toggle = () => { if (mobile.matches) setOpen(card, !card.classList.contains('is-open')); };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });

  mobile.addEventListener('change', apply);
  apply();
}
document.addEventListener('DOMContentLoaded', initModulesAccordion);

/* =========================================
   PRÉVIA DO CURSO: toca o vídeo ao clicar no play
   (preload="none" para não baixar os 13 MB antes da hora)
========================================= */
function initCoursePreview() {
  const wrap = document.getElementById('coursePreview');
  if (!wrap) return;
  const video = wrap.querySelector('video');
  const overlay = wrap.querySelector('.course-thumb-overlay');

  overlay.addEventListener('click', () => {
    wrap.classList.add('is-playing');
    video.controls = true;
    video.play().catch(() => {});
  });
  video.addEventListener('ended', () => {
    wrap.classList.remove('is-playing');
    video.controls = false;
    video.load(); // volta para a capa
  });
}
document.addEventListener('DOMContentLoaded', initCoursePreview);
