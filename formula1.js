/* ═══════════════════════════════════════════
   APEX — FORMULA 1 PAGE
   formula1.js
═══════════════════════════════════════════ */
 
document.addEventListener('DOMContentLoaded', () => {
 
  
  /* ─────────────────────────────────────────
     02 — HOTSPOTS DEL AUTO
  ───────────────────────────────────────── */
  const hotspots = document.querySelectorAll('.f1-hotspot');
  const panels   = document.querySelectorAll('.f1-car__info-panel');
 
  hotspots.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-spot'), 10);
 
      hotspots.forEach(h => h.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
 
      btn.classList.add('active');
      panels[idx]?.classList.add('active');
    });
  });
 
  /* ─────────────────────────────────────────
     03 — ANIMACIÓN DE VUELTA (scroll)
  ───────────────────────────────────────── */
  const lapPath    = document.getElementById('lapPath');
  const lapCar     = document.getElementById('lapCar');
  const triggers   = document.querySelectorAll('.f1-lap__trigger');
  const lapSectors = document.querySelectorAll('.f1-lap__sector');

  if (lapPath) {
    const pathLen = lapPath.getTotalLength();
    lapPath.style.strokeDasharray  = pathLen;
    lapPath.style.strokeDashoffset = pathLen;

    // Función compartida: activa sector idx y anima el trazado
    function activateSector(idx) {
      const pct = (idx + 1) / (lapSectors.length || 3);

      lapPath.style.strokeDashoffset = pathLen * (1 - pct);

      const point = lapPath.getPointAtLength(pathLen * pct);
      lapCar.setAttribute('cx', point.x);
      lapCar.setAttribute('cy', point.y);

      lapSectors.forEach((s, i) => s.classList.toggle('active', i === idx));
    }

    // DESKTOP: scroll via IntersectionObserver en triggers
    if (triggers.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const idx = parseInt(entry.target.getAttribute('data-trigger'), 10);
          activateSector(idx);
        });
      }, { threshold: 0.5 });

      triggers.forEach(t => observer.observe(t));
    }

   // MOBILE: tap en cada sector (robusto ante resize/orientación)
lapSectors.forEach((sector, i) => {
  sector.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 1024px)').matches) {
      activateSector(i);
    }
  });
});
  }
  /* ─────────────────────────────────────────
     04 — SKILLS (animate on scroll)
  ───────────────────────────────────────── */
  const skills = document.querySelectorAll('.f1-skill');
  if (skills.length) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), i * 100);
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
 
    skills.forEach(s => skillObserver.observe(s));
  }
 /* ─────────────────────────────────────────
     05 — SESIÓN (timeline + imagen)
  ───────────────────────────────────────── */
  const steps       = document.querySelectorAll('.f1-session__step');
  const sessionImgs = document.querySelectorAll('.f1-session__img');
  const lineFill    = document.getElementById('sessionFill');

  function activateStep(idx) {
    steps.forEach((s, i)   => s.classList.toggle('active', i === idx));
    sessionImgs.forEach((img, i) => img.classList.toggle('active', i === idx));
    if (lineFill) {
      const pct = ((idx + 1) / steps.length) * 100;
      lineFill.style.height = pct + '%';
    }
  }

  if (steps.length) {
    // Arranca con el primero activo
    activateStep(0);

    // Click en cada step
    steps.forEach((step, i) => {
      step.style.cursor = 'pointer';
      step.addEventListener('click', () => activateStep(i));
    });
  }

});