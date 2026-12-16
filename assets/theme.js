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
// Vérifier si cookies déjà acceptés
  if(localStorage.getItem('cookiesAccepted') === 'true'){
    document.getElementById('cookie-banner').style.display = 'none';
    initAnalytics(); // activer GA
  }

  // Bouton accepter
  document.getElementById('accept-cookies').onclick = function() {
    localStorage.setItem('cookiesAccepted','true');
    document.getElementById('cookie-banner').style.display = 'none';
    initAnalytics();
  }

  // Fonction pour init GA4
  function initAnalytics(){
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

