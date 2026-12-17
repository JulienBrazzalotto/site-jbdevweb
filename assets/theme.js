// ===================== Animation de l'ombre du logo (footer) =====================
const blurNode = document.querySelector('#shadow-j-green feGaussianBlur');
const floodNode = document.querySelector('#shadow-j-green feFlood');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (blurNode && floodNode && !reduceMotion) {
  const duration = 4000; // cycle complet pour la pulsation
  let startTime;

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;

    // Pulsation de l'ombre
    const factor = Math.sin((elapsed / duration) * 2 * Math.PI) * 0.5 + 0.5;
    floodNode.setAttribute('flood-opacity', 0.3 + factor * 0.7);
    blurNode.setAttribute('stdDeviation', 3 + factor * 7);

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}



  function afficherAnneeEnCours() {
  const annee = new Date().getFullYear();
  document.getElementById('annee').textContent = annee;
}

// Appeler la fonction pour mettre à jour l'élément HTML
afficherAnneeEnCours();



// ===================== BANNIÈRE COOKIES + GA4 =====================
// Choix stocké : 'true' (accepté) ou 'false' (refusé), valable 6 mois (recommandation CNIL).
const CONSENT_KEY = 'cookiesAccepted';
const CONSENT_DATE_KEY = 'cookiesConsentDate';
const CONSENT_MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;
const cookieBanner = document.getElementById('cookie-banner');
let analyticsLoaded = false;

function readConsent() {
  const value = localStorage.getItem(CONSENT_KEY);
  if (value !== 'true' && value !== 'false') return null;
  const date = Number(localStorage.getItem(CONSENT_DATE_KEY));
  if (!date) {
    // Choix enregistré avant l'ajout de la date : on le date d'aujourd'hui
    localStorage.setItem(CONSENT_DATE_KEY, String(Date.now()));
    return value;
  }
  if (Date.now() - date > CONSENT_MAX_AGE_MS) {
    localStorage.removeItem(CONSENT_KEY);
    localStorage.removeItem(CONSENT_DATE_KEY);
    return null;
  }
  return value;
}

function saveConsent(value) {
  localStorage.setItem(CONSENT_KEY, value);
  localStorage.setItem(CONSENT_DATE_KEY, String(Date.now()));
}

function hideCookieBanner() {
  if (cookieBanner) cookieBanner.style.display = 'none';
}

function showCookieBanner() {
  if (cookieBanner) cookieBanner.style.display = '';
}

// Supprime les cookies Google Analytics (_ga, _ga_XXXX) déjà déposés
function deleteAnalyticsCookies() {
  const host = location.hostname;
  const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')];
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (!name.startsWith('_ga')) return;
    domains.forEach((d) => {
      document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
    });
  });
}

// Fonction pour init GA4
function initAnalytics() {
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  // Définir dataLayer AVANT de charger le script
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag; // pour l’utiliser globalement

  gtag('js', new Date());
  gtag('config', 'G-34Y7FCRYMK');

  // Charger le script GA
  const script = document.createElement('script');
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=G-34Y7FCRYMK";
  document.head.appendChild(script);
}

const consent = readConsent();
if (consent === 'true') {
  hideCookieBanner();
  initAnalytics();
} else if (consent === 'false') {
  hideCookieBanner();
}

const acceptBtn = document.getElementById('accept-cookies');
const refuseBtn = document.getElementById('refuse-cookies');

if (acceptBtn) {
  acceptBtn.addEventListener('click', () => {
    saveConsent('true');
    hideCookieBanner();
    initAnalytics();
  });
}

if (refuseBtn) {
  refuseBtn.addEventListener('click', () => {
    saveConsent('false');
    hideCookieBanner();
    deleteAnalyticsCookies();
  });
}

// Lien « Gérer les cookies » (pied de page) : rouvre le bandeau
document.querySelectorAll('[data-cookie-settings]').forEach((btn) => {
  btn.addEventListener('click', () => {
    showCookieBanner();
    if (refuseBtn) refuseBtn.focus();
  });
});




// ===================== HAMBURGER MENU =====================
const burger = document.querySelector('.nav-burger');
const panel  = document.querySelector('.nav-panel');

if (burger && panel) {
  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('open');
    panel.classList.toggle('open', isOpen);
    panel.style.display = isOpen ? 'flex' : 'none';
    document.body.style.overflow = isOpen ? 'hidden' : '';
    burger.setAttribute('aria-expanded', isOpen);
  });

  panel.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      panel.classList.remove('open');
      panel.style.display = 'none';
      document.body.style.overflow = '';
    });
  });
}

// ===================== DARK / LIGHT MODE =====================
const toggleBtn = document.getElementById('theme-toggle');
const root = document.documentElement;

function updateThemeTooltip() {
  if (!toggleBtn) return;
  const theme = root.getAttribute('data-theme') || 'dark';
  const lang = window.JBDevWebI18n?.getLang?.() || 'fr';
  const tipKey = theme === 'dark' ? 'theme.light' : 'theme.dark';
  const ariaKey = tipKey + '_aria';
  if (lang === 'en' && window.I18N_EN) {
    toggleBtn.setAttribute('title', window.I18N_EN[tipKey] || '');
    toggleBtn.setAttribute('aria-label', window.I18N_EN[ariaKey] || window.I18N_EN[tipKey] || '');
  } else {
    toggleBtn.setAttribute('title', theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre');
    toggleBtn.setAttribute('aria-label', 'Changer le thème');
  }
}

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeTooltip();
  });

  const savedTheme = localStorage.getItem('theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);
  updateThemeTooltip();
  document.addEventListener('langChanged', updateThemeTooltip);
}

