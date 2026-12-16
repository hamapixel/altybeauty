(() => {
  'use strict';
  const config = window.ALTY_CONFIG || {};
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = $('.site-header');
  const menuButton = $('.menu-toggle');
  const mobileNav = $('#mobile-menu');

  // Navigation mobile accessible : Escape, inert, fermeture automatique.
  function toggleMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    mobileNav.classList.toggle('is-open', open);
    mobileNav.inert = !open;
    document.body.classList.toggle('menu-open', open);
    if (open) $('#mobile-menu a')?.focus();
    else menuButton.focus({preventScroll:true});
  }
  menuButton.addEventListener('click', () => toggleMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  $$('#mobile-menu a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') toggleMenu(false);
  });
  window.matchMedia('(min-width: 1081px)').addEventListener('change', e => { if (e.matches && mobileNav.classList.contains('is-open')) toggleMenu(false); });

  function onScroll() { header.classList.toggle('is-scrolled', scrollY > 18); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // Défilement et lien actif.
  const sections = ['accueil','prestations','galerie','salon','avis','faq'].map(id => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('.desktop-nav .nav-link').forEach(a => a.classList.toggle('is-active', a.hash === `#${entry.target.id}`));
      }
    }), {rootMargin:'-25% 0px -55% 0px'});
    sections.forEach(section => io.observe(section));
  }

  // Animation progressive sans masquer les contenus si JS est coupé.
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
    }), { threshold:.07, rootMargin:'0px 0px -24px 0px' });
    $$('.reveal').forEach((item, index) => { item.style.setProperty('--stagger', `${Math.min(index % 4, 3) * 65}ms`); revealObserver.observe(item); });
  }

  // Filtrage de la galerie : aucun scroll horizontal.
  const filters = $$('.filter-btn');
  filters.forEach(btn => btn.addEventListener('click', () => {
    const category = btn.dataset.filter;
    filters.forEach(b => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    $$('.gallery-item').forEach(item => { item.hidden = category !== 'tous' && item.dataset.category !== category; });
  }));

  // Lightbox avec navigation clavier, clic arrière-plan et image agrandie.
  const lightbox = $('#lightbox');
  let activePhoto = 0;
  const getVisiblePhotos = () => $('button.gallery-item:not([hidden])');
  function showPhoto(index) {
    const items = getVisiblePhotos(); if (!items.length) return;
    activePhoto = (index + items.length) % items.length;
    const item = items[activePhoto];
    const img = $('img', item);
    $('#lightbox-image').src = img.currentSrc || img.src;
    $('#lightbox-image').alt = img.alt;
    $('#lightbox-caption').textContent = `${item.dataset.caption} · Réalisation ALTY BEAUTY`;
  }
  $('button.gallery-item').forEach(item => item.addEventListener('click', () => {
    const items = getVisiblePhotos(); showPhoto(items.indexOf(item));
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
  }));
  $('#lightbox-close').addEventListener('click', () => lightbox.close());
  $('#lightbox-prev').addEventListener('click', () => showPhoto(activePhoto-1));
  $('#lightbox-next').addEventListener('click', () => showPhoto(activePhoto+1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.open) return;
    if (e.key === 'ArrowRight') showPhoto(activePhoto+1);
    if (e.key === 'ArrowLeft') showPhoto(activePhoto-1);
  });

  // FAQ : une question ouverte à la fois.
  $$('.faq-item').forEach(item => item.addEventListener('toggle', () => {
    if (!item.open) return;
    $$('.faq-item').forEach(other => { if (other !== item) other.open = false; });
  }));

  // Préremplissage de prestation depuis les cartes.
  $$('[data-service]').forEach(link => link.addEventListener('click', () => {
    $('#client-service').value = link.dataset.service;
  }));

  // Coordonnées vérifiées uniquement : pas de numéro fictif.
  const mapsUrl = typeof config.mapsUrl === 'string' && /^https:\/\//.test(config.mapsUrl) ? config.mapsUrl : null;
  if (mapsUrl) $$('[data-map-link]').forEach(a => a.href = mapsUrl);
  const social = $('#social-links');
  const socialConfigs = [['instagram','Instagram'], ['facebook','Facebook'], ['tiktok','TikTok']];
  socialConfigs.forEach(([key, label]) => {
    const url = config[key];
    if (typeof url !== 'string' || !/^https:\/\//.test(url)) return;
    const a = document.createElement('a'); a.href = url; a.textContent = label;
    a.target = '_blank'; a.rel = 'noopener noreferrer'; social.appendChild(a);
  });
  if (!social.childElementCount) social.innerHTML = '<span class="social-placeholder">Réseaux sociaux à renseigner</span>';
  $('#current-year').textContent = new Date().getFullYear();

  // Réservation : message WhatsApp pré-rempli, mais aucun créneau bloqué.
  const bookingForm = $('#booking-form');
  const dateInput = $('#client-date');
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  dateInput.min = localToday;
  const messageDialog = $('#message-dialog');
  const error = $('#form-error');
  const whatsapp = String(config.whatsapp || '').replace(/[^\d]/g, '');
  const validWhatsapp = /^223\d{8}$/.test(whatsapp);
  if (validWhatsapp) {
    $('.booking-details small:last-child');
    const text = $$('.booking-details small')[1]; if (text) text.textContent = `WhatsApp : +${whatsapp.slice(0,3)} ${whatsapp.slice(3)}`;
    $('.booking-form-wrap button[type="submit"] span:first-child').textContent = 'Envoyer sur WhatsApp';
    $('#dialog-description').textContent = 'Vous pouvez copier votre message et contacter le salon.';
  }
  bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    error.hidden = true; error.textContent = '';
    if (!bookingForm.checkValidity()) {
      const bad = $(':invalid', bookingForm);
      error.textContent = 'Complétez les champs obligatoires avant de continuer.'; error.hidden = false;
      bad?.focus(); return;
    }
    if (dateInput.value < localToday) {
      error.textContent = 'Choisissez une date à partir d’aujourd’hui.'; error.hidden = false;
      dateInput.focus(); return;
    }
    const data = new FormData(bookingForm);
    const date = new Date(`${data.get('date')}T12:00:00`);
    const dateFormatted = new Intl.DateTimeFormat('fr-FR',{weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(date);
    const message = [
      `Bonjour ${config.salonName || 'ALTY BEAUTY'} ! ✨`,
      'Je souhaiterais demander un rendez-vous au salon.',
      '',
      `Nom : ${String(data.get('name')).trim()}`,
      `Téléphone : ${String(data.get('phone')).trim()}`,
      `Prestation : ${data.get('service')}`,
      `Date souhaitée : ${dateFormatted}`,
      `Créneau : ${data.get('time')}`,
      String(data.get('message')).trim() ? `Précisions : ${String(data.get('message')).trim()}` : '',
      '',
      'Pouvez-vous me confirmer vos disponibilités ? Merci !'
    ].filter(line => line !== null && line !== undefined).join('\n');
    if (validWhatsapp) {
      const link = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
      const win = window.open(link, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = link;
      return;
    }
    $('#message-preview').value = message;
    $('#dialog-feedback').textContent = '';
    messageDialog.showModal();
  });
  $('#close-dialog').addEventListener('click', () => messageDialog.close());
  messageDialog.addEventListener('click', e => { if (e.target === messageDialog) messageDialog.close(); });
  $('#copy-message').addEventListener('click', async () => {
    const txt = $('#message-preview');
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(txt.value);
      } else { txt.focus(); txt.select(); document.execCommand('copy'); }
      $('#dialog-feedback').textContent = 'Message copié ! Vous pouvez le coller dans votre application de messagerie.';
    } catch (_) {
      txt.focus(); txt.select();
      $('#dialog-feedback').textContent = 'Sélectionnez le texte et copiez-le avec Ctrl+C.';
    }
  });

  // Laisser visibles les espaces image si une image distante n'est pas chargée.
  $$('img').forEach(img => img.addEventListener('error', () => img.classList.add('image-unavailable')));
})();