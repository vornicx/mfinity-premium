(() => {
  const labels = {
    en: {
      navBook: 'Request availability',
      reserveNow: 'Request availability ↗',
      reserveCar: 'Request this car',
      mobileBook: 'Request a car'
    },
    es: {
      navBook: 'Consultar disponibilidad',
      reserveNow: 'Consultar disponibilidad ↗',
      reserveCar: 'Consultar este coche',
      mobileBook: 'Consultar coche'
    }
  };

  function applyEnquiryLanguage() {
    const language = document.documentElement.lang === 'es' ? 'es' : 'en';
    const copy = labels[language];

    Object.entries(copy).forEach(([key, value]) => {
      document.querySelectorAll(`[data-t="${key}"]`).forEach((element) => {
        element.textContent = value;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyEnquiryLanguage();

    const languageToggle = document.querySelector('[data-lang-toggle]');
    languageToggle?.addEventListener('click', applyEnquiryLanguage);
  });
})();
