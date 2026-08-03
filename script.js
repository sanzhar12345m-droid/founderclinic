(function () {
  'use strict';

  document.querySelectorAll('.js-whatsapp').forEach(function (link) {
    link.addEventListener('click', function () {
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead', {
          content_name: 'Clinic Founder Landing WhatsApp',
          content_category: 'Clinic Leadgen',
          destination: 'whatsapp',
          cta_position: this.dataset.ctaPosition || 'unknown'
        });
      }
    });
  });
})();
