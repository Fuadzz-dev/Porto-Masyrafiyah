/* ==========================================================================
   main.js — perilaku situs Masyrafiyah
   1. Skala frame desktop untuk 768–1439px (--k)
   2. Tautan sosial dari site.js
   3. Sorotan tautan navigasi aktif
   4. Formulir kontak: validasi, penghitung, submit async, status
   ========================================================================== */
(function () {
  'use strict';

  var cfg = window.SITE_CONFIG || {};
  var root = document.documentElement;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* ------------------------------------------------------------------
     1. Skala frame desktop
     >= 1440px      : --k = 1 (frame 1440px di tengah)
     1200–1439px    : --k = lebar layar / 1440 (frame mengecil proporsional)
     < 1200px       : --k = 1 (layout alur mobile/tablet, tidak memakai frame)
     ------------------------------------------------------------------ */
  function updateScale() {
    var w = window.innerWidth;
    var k = (w >= 1200 && w < 1440) ? w / 1440 : 1;
    root.style.setProperty('--k', String(Math.round(k * 100000) / 100000));
  }
  updateScale();
  var scaleRaf = 0;
  window.addEventListener('resize', function () {
    if (scaleRaf) return;
    scaleRaf = window.requestAnimationFrame(function () {
      scaleRaf = 0;
      updateScale();
    });
  }, { passive: true });

  /* ------------------------------------------------------------------
     2. Tautan sosial dari konfigurasi
     ------------------------------------------------------------------ */
  var social = cfg.social || {};
  document.querySelectorAll('[data-social]').forEach(function (el) {
    var key = el.getAttribute('data-social');
    var url = typeof social[key] === 'string' ? social[key].trim() : '';
    if (!url) return; // biarkan sebagai teks biasa
    var a = document.createElement('a');
    a.className = el.className;
    a.setAttribute('data-social', key);
    ['style', 'data-label', 'aria-label'].forEach(function (attr) {
      if (el.getAttribute(attr)) a.setAttribute(attr, el.getAttribute(attr));
    });
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.innerHTML = el.innerHTML;
    el.replaceWith(a);
  });

  /* ------------------------------------------------------------------
     3. Sorotan tautan navigasi aktif (opsional, bertahap)
     ------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var linkById = {};
    navLinks.forEach(function (a) { linkById[a.getAttribute('href').slice(1)] = a; });
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });
      // tautan terakhir yang terlihat (urutan dokumen) yang disorot
      var activeId = null;
      ['keahlian', 'proyek', 'pendidikan'].forEach(function (id) {
        if (visible[id]) activeId = id;
      });
      navLinks.forEach(function (a) {
        if (a.getAttribute('href').slice(1) === activeId) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    Object.keys(linkById).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  }

  /* ------------------------------------------------------------------
     4. Formulir kontak
     ------------------------------------------------------------------ */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var card = form.closest('.form-card');
  var submitBtn = document.getElementById('submit-btn');
  var submitLabel = submitBtn ? submitBtn.querySelector('.btn--send__label') : null;
  var counter = document.getElementById('pesan-counter');
  var statusOk = document.getElementById('form-ok');
  var statusErr = document.getElementById('form-err');
  var openedAt = Date.now();
  var inFlight = false;

  var fields = [
    { key: 'name', el: document.getElementById('nama'), hint: 'nama', validate: function (v) {
        var t = v.trim();
        if (t.length < 2) return 'Nama minimal 2 karakter.';
        if (t.length > 80) return 'Nama maksimal 80 karakter.';
        return '';
      } },
    { key: 'email', el: document.getElementById('email'), hint: 'email', validate: function (v) {
        var t = v.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)) return 'Masukkan alamat email yang valid.';
        if (t.length > 254) return 'Alamat email terlalu panjang.';
        return '';
      } },
    { key: 'subject', el: document.getElementById('subjek'), hint: 'subjek', validate: function (v) {
        var t = v.trim();
        if (t.length < 3) return 'Subjek minimal 3 karakter.';
        if (t.length > 120) return 'Subjek maksimal 120 karakter.';
        return '';
      } },
    { key: 'message', el: document.getElementById('pesan'), hint: 'pesan', validate: function (v) {
        var t = v.trim();
        if (t.length < 10) return 'Pesan minimal 10 karakter.';
        if (t.length > 500) return 'Pesan maksimal 500 karakter.';
        return '';
      } },
    { key: 'consent', el: document.getElementById('consent'), hint: 'consent', validate: function (v, el) {
        return el.checked ? '' : 'Centang persetujuan untuk melanjutkan.';
      } }
  ];

  function fieldOf(el) { return el ? el.closest('.field') : null; }
  function errorOf(item) { return document.getElementById(item.hint + '-error'); }

  function setFieldError(item, message) {
    var wrap = fieldOf(item.el);
    var err = errorOf(item);
    if (message) {
      wrap.classList.add('is-invalid');
      item.el.setAttribute('aria-invalid', 'true');
      err.textContent = message;
      err.hidden = false;
    } else {
      wrap.classList.remove('is-invalid');
      item.el.removeAttribute('aria-invalid');
      err.textContent = '';
      err.hidden = true;
    }
  }

  function validateField(item, silent) {
    var message = item.validate(item.el.value, item.el);
    if (!message) { setFieldError(item, ''); return true; }
    var wrap = fieldOf(item.el);
    // saat mengetik: jangan tampilkan error baru sebelum field pernah gagal / blur
    if (silent && !wrap.classList.contains('is-invalid')) return false;
    setFieldError(item, message);
    return false;
  }

  function updateCounter() {
    if (!counter) return;
    var len = document.getElementById('pesan').value.length;
    counter.textContent = len + '/500';
  }

  function hideStatuses() {
    [statusOk, statusErr].forEach(function (el) {
      if (!el) return;
      el.classList.remove('is-visible');
      el.textContent = '';
    });
    if (card) card.classList.remove('is-tall');
  }

  function showStatus(kind, message, focusIt) {
    hideStatuses();
    var el = kind === 'ok' ? statusOk : statusErr;
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    if (kind === 'ok') {
      if (card) card.classList.add('is-tall');
      el.setAttribute('tabindex', '-1');
      if (focusIt) el.focus({ preventScroll: false });
    }
  }

  function setSubmitting(on) {
    inFlight = on;
    if (!submitBtn) return;
    submitBtn.disabled = on;
    submitBtn.setAttribute('aria-busy', on ? 'true' : 'false');
    if (submitLabel) submitLabel.textContent = on ? 'Mengirim…' : 'Kirim';
  }

  fields.forEach(function (item) {
    if (!item.el) return;
    item.el.addEventListener('input', function () {
      if (item.key === 'message') updateCounter();
      validateField(item, true);
    });
    item.el.addEventListener('change', function () {
      validateField(item, true);
    });
    item.el.addEventListener('blur', function () {
      // validasi saat blur hanya jika field sudah disentuh / ada isi
      if (item.key === 'consent' || item.el.value.trim() !== '') validateField(item, false);
    });
  });

  form.addEventListener('input', function () {
    if (statusOk && statusOk.classList.contains('is-visible')) hideStatuses();
  });

  var MSG_OK = 'Terima kasih! Pesan Anda sudah terkirim. Balasan akan dikirim ke email yang Anda cantumkan.';
  var MSG_ERR = 'Maaf, pesan belum terkirim. Periksa koneksi Anda lalu coba lagi.';

  function resetForm() {
    form.reset();
    fields.forEach(function (item) { setFieldError(item, ''); });
    updateCounter();
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (inFlight) return;

    // validasi semua field
    var firstInvalid = null;
    fields.forEach(function (item) {
      if (!item.el) return;
      var ok = validateField(item, false);
      if (!ok && !firstInvalid) firstInvalid = item.el;
    });
    if (firstInvalid) {
      hideStatuses();
      firstInvalid.focus();
      return;
    }

    // honeypot + cek waktu buka halaman (< 3 detik dianggap bot)
    var honeypot = form.querySelector('input[name="company"]');
    var tooFast = (Date.now() - openedAt) < 3000;
    if ((honeypot && honeypot.value !== '') || tooFast) {
      // tolak diam-diam: tampilkan sukses palsu tanpa mengirim ke server
      resetForm();
      showStatus('ok', MSG_OK, true);
      return;
    }

    var endpoint = (cfg.formEndpoint || form.getAttribute('action') || '').trim();
    if (!endpoint) {
      showStatus('err', MSG_ERR, false);
      return;
    }

    var payload = {
      name: document.getElementById('nama').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subjek').value.trim(),
      message: document.getElementById('pesan').value.trim(),
      consent: document.getElementById('consent').checked,
      company: ''
    };

    hideStatuses();
    setSubmitting(true);

    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = controller ? window.setTimeout(function () { controller.abort(); }, 15000) : 0;

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res;
    }).then(function () {
      resetForm();
      setSubmitting(false);
      showStatus('ok', MSG_OK, true);
    }).catch(function () {
      setSubmitting(false);
      showStatus('err', MSG_ERR, false);
    }).finally(function () {
      if (timer) window.clearTimeout(timer);
    });
  });

  updateCounter();
})();
