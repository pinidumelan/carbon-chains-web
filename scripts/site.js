/* Carbon Chains — front-end interactions
   Spec configurator, count-up, ticker duplication. No deps. */

(() => {
  // ---------- SPEC TABLE (per IACS W22) -------------------------------------
  // Approximate canonical figures for stud-link grades; used for the configurator.
  const SIZES = [26, 32, 38, 46, 56, 64, 76, 90, 102, 120, 142, 162];
  // multiplier × diameter^2 (rough but on-spec for the configurator UX)
  const GRADES = {
    R3:  { mblK: 0.92, proofK: 0.65, name: 'Grade R3',  desc: 'Quenched & tempered. IACS W22 baseline.' },
    R3S: { mblK: 1.02, proofK: 0.72, name: 'Grade R3S', desc: 'Higher yield. Long-lead offshore.' },
    R4:  { mblK: 1.18, proofK: 0.83, name: 'Grade R4',  desc: 'Workhorse mooring spec. Most stock.' },
    R4S: { mblK: 1.32, proofK: 0.93, name: 'Grade R4S', desc: 'Deep-water FPSO mooring.' },
    R5:  { mblK: 1.48, proofK: 1.04, name: 'Grade R5',  desc: 'Ultra-deep / fatigue critical.' },
  };

  function calc(grade, dia) {
    const g = GRADES[grade];
    const d2 = dia * dia;
    const mbl = Math.round(g.mblK * d2);
    const proof = Math.round(g.proofK * d2);
    const mass = +(0.0219 * d2).toFixed(2); // kg/m, stud-link approximation
    const leadStock = ['R4', 'R3'].includes(grade) && dia <= 102;
    const lead = leadStock ? 'EX-STOCK · same week' : '6 – 10 wk · indent';
    return {
      mbl: mbl.toLocaleString('en-US') + ' kN',
      proof: proof.toLocaleString('en-US') + ' kN',
      mass: mass.toFixed(2) + ' kg/m',
      lead,
      stock: leadStock ? { label: 'IN STOCK · ROTTERDAM · 4,212 t', kind: 'ok' }
                       : { label: 'INDENT · 6 – 10 WEEKS', kind: 'indent' },
      name: g.name,
      desc: g.desc,
    };
  }

  function serial(grade, dia) {
    const yr = '2026';
    const tag = grade.replace('S', 'S');
    const n = String(Math.floor(1000 + (dia * 7 + grade.length * 31) % 8999));
    return `CC-${tag}-${String(dia).padStart(3, '0')}-${yr}-${n}`;
  }

  function bindConfigurator() {
    const root = document.querySelector('[data-config]');
    if (!root) return;
    const gradeSel = root.querySelector('[name=grade]');
    const diaSel = root.querySelector('[name=dia]');

    // Populate sizes
    diaSel.innerHTML = SIZES.map(s => `<option value="${s}">Ø ${s} mm</option>`).join('');

    const els = {
      grade: root.querySelector('[data-out=grade]'),
      gradeName: root.querySelector('[data-out=grade-name]'),
      desc: root.querySelector('[data-out=desc]'),
      serial: root.querySelector('[data-out=serial]'),
      mbl: root.querySelector('[data-out=mbl]'),
      proof: root.querySelector('[data-out=proof]'),
      mass: root.querySelector('[data-out=mass]'),
      lead: root.querySelector('[data-out=lead]'),
      stock: root.querySelector('[data-out=stock]'),
    };

    function update() {
      const grade = gradeSel.value;
      const dia = parseInt(diaSel.value, 10);
      const r = calc(grade, dia);
      els.grade.textContent = grade;
      els.gradeName.textContent = `Ø ${dia} mm · STUD-LINK`;
      els.desc.textContent = r.desc;
      els.serial.textContent = serial(grade, dia);
      els.mbl.textContent = r.mbl;
      els.proof.textContent = r.proof;
      els.mass.textContent = r.mass;
      els.lead.textContent = r.lead;
      els.stock.textContent = r.stock.label;
      els.stock.classList.toggle('indent', r.stock.kind === 'indent');
    }

    gradeSel.addEventListener('change', update);
    diaSel.addEventListener('change', update);
    update();
  }

  // ---------- COUNT-UP ------------------------------------------------------
  function bindCountUp() {
    const els = document.querySelectorAll('[data-countup]');
    if (!els.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const raw = el.getAttribute('data-countup');
        const target = parseFloat(raw);
        const suffix = el.getAttribute('data-countup-suffix') || '';
        const dur = 900;
        const start = performance.now();
        function step(t) {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3); // ease-out, mechanical
          const v = target * eased;
          const num = (target >= 100) ? Math.round(v).toLocaleString('en-US')
                                      : (v).toFixed(target % 1 === 0 ? 0 : 1);
          el.textContent = num + suffix;
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = raw + suffix;
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    els.forEach((el) => io.observe(el));
  }

  // ---------- TICKER (duplicate track for seamless scroll) ------------------
  function bindTicker() {
    const track = document.querySelector('.ticker__track');
    if (!track) return;
    track.innerHTML += track.innerHTML;
  }

  // ---------- 3D MODEL DETECTION -------------------------------------------
  // No probe. Load model-viewer once, mount each slot. If a model errors
  // (404 / broken / blocked), restore the original photo fallback.
  function bindModelSlots() {
    const slots = document.querySelectorAll('[data-model]');
    if (!slots.length) return;
    console.log('[cc] model slots:', slots.length);
    loadModelViewer()
      .then(() => {
        console.log('[cc] model-viewer ready');
        slots.forEach((slot) => {
          const raw = (slot.getAttribute('data-model') || '').trim();
          const src = raw.split('|')[0].trim(); // first candidate only
          if (!src) return;
          mountModel(slot, src);
        });
      })
      .catch((err) => console.warn('[cc] model-viewer failed to load:', err));
  }

  let _mvPromise = null;
  function loadModelViewer() {
    if (window.customElements && window.customElements.get('model-viewer')) {
      return Promise.resolve();
    }
    if (_mvPromise) return _mvPromise;
    _mvPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.type = 'module';
      s.src = 'https://unpkg.com/@google/model-viewer@3.5.0/dist/model-viewer.min.js';
      s.onload = () => resolve();
      s.onerror = (e) => reject(e);
      document.head.appendChild(s);
    });
    return _mvPromise;
  }

  // Galvanised-steel PBR override applied to every CAD-default material.
  // Real metal needs a real environment to reflect — neutral IBL = clay look.
  const STEEL = {
    base: [0.58, 0.61, 0.65, 1.0], // cool desaturated steel grey
    metallic: 0.95,
    roughness: 0.32,
  };
  // Studio HDR from model-viewer's own CDN (CORS-enabled).
  const ENV_HDR = 'https://modelviewer.dev/shared-assets/environments/aircraft_workshop_01_1k.hdr';

  function applySteelMaterial(mv) {
    try {
      const mats = mv && mv.model && mv.model.materials;
      if (!mats || !mats.length) return;
      mats.forEach((m) => {
        const pbr = m && m.pbrMetallicRoughness;
        if (!pbr) return;
        if (pbr.setBaseColorFactor) pbr.setBaseColorFactor(STEEL.base);
        if (pbr.setMetallicFactor)  pbr.setMetallicFactor(STEEL.metallic);
        if (pbr.setRoughnessFactor) pbr.setRoughnessFactor(STEEL.roughness);
      });
    } catch (e) { console.warn('[cc] steel override failed:', e); }
  }

  function mountModel(slot, src) {
    const fig = slot.getAttribute('data-fig') || '00';
    const isAnatomy = slot.getAttribute('data-hotspots') === 'on';
    const orient = slot.getAttribute('data-orient');
    const orbit  = slot.getAttribute('data-orbit');
    const usdz = src.replace(/\.glb$/, '.usdz');
    const originalHTML = slot.innerHTML;
    const mv = document.createElement('model-viewer');
    mv.setAttribute('src', src);
    mv.setAttribute('ios-src', usdz);
    mv.setAttribute('camera-controls', '');
    mv.setAttribute('auto-rotate', '');
    mv.setAttribute('rotation-per-second', '14deg');
    mv.setAttribute('interaction-prompt', 'none');
    mv.setAttribute('exposure', '1.0');
    mv.setAttribute('shadow-intensity', '0.85');
    mv.setAttribute('shadow-softness', '0.8');
    mv.setAttribute('environment-image', ENV_HDR);
    mv.setAttribute('tone-mapping', 'commerce');
    mv.setAttribute('loading', 'eager');
    mv.setAttribute('reveal', 'auto');
    mv.setAttribute('camera-orbit', orbit || '15deg 75deg auto');
    // Tight zoom range so the model always stays inside its box. The third
    // value of camera-orbit is the camera radius — clamping that clamps zoom.
    // 75%..115% of the auto-framed default gives a controlled, gentle range.
    mv.setAttribute('min-camera-orbit', 'auto auto 75%');
    mv.setAttribute('max-camera-orbit', 'auto auto 115%');
    // Slow the wheel-to-zoom decay so each scroll click moves less.
    mv.setAttribute('interpolation-decay', '120');
    if (orient) {
      const parts = orient.trim().split(/\s+/);
      mv.setAttribute('orientation', `${parts[0]||0}deg ${parts[1]||0}deg ${parts[2]||0}deg`);
    }
    if (isAnatomy) {
      mv.setAttribute('ar', '');
      mv.setAttribute('ar-modes', 'webxr scene-viewer quick-look');
    }

    mv.addEventListener('load', () => {
      console.log('[cc] model loaded:', src);
      applySteelMaterial(mv);
    });
    mv.addEventListener('error', (e) => {
      console.warn('[cc] model failed:', src, e && e.detail);
      slot.innerHTML = originalHTML;
    });

    // Stop two browser behaviors that interfere with model interaction:
    //   1. dragstart on an <a> wants to drag the link itself.
    //   2. pointerup → click on an <a> navigates, even if the user was rotating.
    const card = slot.closest('a') || slot.closest('.product-card') || slot;
    if (card.tagName === 'A') card.setAttribute('draggable', 'false');
    const killDrag = (e) => e.preventDefault();
    card.addEventListener('dragstart', killDrag, true);
    slot.addEventListener('dragstart', killDrag, true);
    mv.addEventListener('dragstart', killDrag, true);

    // Click-after-drag suppression: if the pointer moved more than 5px
    // between pointerdown and pointerup on the model, swallow the click.
    let downXY = null;
    let wasDrag = false;
    const DRAG_PX_SQ = 25; // 5px²
    mv.addEventListener('pointerdown', (e) => {
      downXY = [e.clientX, e.clientY];
      wasDrag = false;
    });
    mv.addEventListener('pointermove', (e) => {
      if (!downXY) return;
      const dx = e.clientX - downXY[0];
      const dy = e.clientY - downXY[1];
      if (dx * dx + dy * dy > DRAG_PX_SQ) wasDrag = true;
    });
    mv.addEventListener('pointerup', () => {
      // Reset on next tick so the click handler sees the final wasDrag value.
      setTimeout(() => { downXY = null; wasDrag = false; }, 80);
    });
    if (card.tagName === 'A') {
      card.addEventListener('click', (e) => {
        if (wasDrag) { e.preventDefault(); e.stopPropagation(); }
      }, true);
    }

    // Full reset to load state when the mouse leaves the slot.
    const initialOrbit = orbit || '15deg 75deg auto';
    slot.addEventListener('mouseleave', () => {
      try {
        mv.setAttribute('camera-orbit', initialOrbit);
        if (mv.resetTurntableRotation) mv.resetTurntableRotation();
        if (mv.jumpCameraToGoal) mv.jumpCameraToGoal();
      } catch (e) { /* no-op */ }
    });

    slot.setAttribute('data-fig', fig);
    const keep = Array.from(slot.querySelectorAll('.product-card__stock'));
    slot.innerHTML = '';
    slot.appendChild(mv);
    keep.forEach((el) => slot.appendChild(el));
  }

  // ---------- BOOT ----------------------------------------------------------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  function init() {
    bindTicker();
    bindConfigurator();
    bindCountUp();
    bindModelSlots();
  }
})();
