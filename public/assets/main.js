(function(){
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  // Node app mounted at /api via Passenger
  const API_BASE = '/api';

  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Sending...';
      const fd = new FormData(form);
      if (fd.get('company')) { status.textContent = 'Thanks!'; form.reset(); return; } // honeypot

      const payload = {
        name: fd.get('name'),
        email: fd.get('email'),
        message: fd.get('message')
      };

      try {
        const res = await fetch(API_BASE + '/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const body = await res.json().catch(()=>({}));
        if (!res.ok) throw new Error(body.message || 'Failed to send');
        status.textContent = 'Message sent. Thank you!';
        status.className = 'text-green-700';
        form.reset();
      } catch (err) {
        status.textContent = 'Error: ' + err.message;
        status.className = 'text-red-700';
      }
    });
  }
})();