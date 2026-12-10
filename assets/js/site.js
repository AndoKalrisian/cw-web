/* Coastal Watchtower: one-page site behaviour */

/* ---------- Mobile nav + Services dropdown ---------- */
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
const ddToggle = document.querySelector('.dd-toggle');

const closeMenus = () => {
  nav?.classList.remove('is-open');
  toggle?.setAttribute('aria-expanded', 'false');
  ddToggle?.setAttribute('aria-expanded', 'false');
};

toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('is-open', !open);
});
ddToggle?.addEventListener('click', () => {
  ddToggle.setAttribute('aria-expanded', String(ddToggle.getAttribute('aria-expanded') !== 'true'));
});
nav?.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenus(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeMenus(); toggle?.focus(); }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) ddToggle?.setAttribute('aria-expanded', 'false');
});

/* ---------- Highlight the nav link for the section in view ---------- */
const links = [...document.querySelectorAll('.nav-link[href^="#"]')];
const byId = new Map(links.map((l) => [l.getAttribute('href').slice(1), l]));
if ('IntersectionObserver' in window && byId.size) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((l) => l.classList.remove('is-active'));
        byId.get(en.target.id)?.classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------- Contact form -> Web3Forms (https://web3forms.com) ---------- */
const form = document.getElementById('quote-form');
if (form) {
  const homeWatch = document.getElementById('svc-home-watch');
  const trip = document.getElementById('trip');
  const callback = document.getElementById('svc-callback');
  const callbackBox = document.getElementById('callback');
  const phoneOpt = document.getElementById('phone-opt');
  // Show trip dates for home watch, and callback options (phone required) for callback requests
  const syncTrip = () => {
    if (trip && homeWatch) trip.hidden = !homeWatch.checked;
    if (callbackBox && callback) {
      callbackBox.hidden = !callback.checked;
      if (phoneOpt) phoneOpt.textContent = callback.checked ? '(Required for a callback)' : '(Optional)';
    }
  };
  homeWatch?.addEventListener('change', syncTrip);
  callback?.addEventListener('change', syncTrip);
  syncTrip();

  // Buttons marked data-topic preselect that option when they jump to the form
  document.querySelectorAll('a[data-topic]').forEach((a) => {
    a.addEventListener('click', () => {
      const box = form.querySelector('input[data-topic="' + a.dataset.topic + '"]');
      if (box) { box.checked = true; syncTrip(); }
    });
  });

  const status = form.querySelector('.form-status');
  const errorText = form.querySelector('.form-error-text');
  const success = form.querySelector('.form-success');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorText.hidden = true;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      status.hidden = false;
      status.textContent = 'Please enter your name and a valid email address.';
      (name ? form.email : form.name).focus();
      return;
    }

    if (callback?.checked && !form.phone.value.trim()) {
      status.hidden = false;
      status.textContent = 'Please add your phone number so I can call you back.';
      form.phone.focus();
      return;
    }

    const services = [...form.querySelectorAll('input[name="svc"]:checked')].map((i) => i.value).join(', ');
    const payload = {
      access_key: form.dataset.key,
      subject: form.dataset.subject,
      from_name: 'Coastal Watchtower website',
      name, email,
      phone: form.phone.value.trim(),
      address: form.address.value.trim(),
      community: form.community.value,
      services,
      message: form.message.value.trim(),
      departure: homeWatch?.checked ? form.depart.value : '',
      return_date: homeWatch?.checked ? form.return.value : '',
      check_ins: homeWatch?.checked ? form.visits.value : '',
      callback_time: callback?.checked ? form.calltime.value : '',
      botcheck: form.botcheck.checked,
    };

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    status.hidden = false;
    status.textContent = 'Sending...';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'Request failed');
      form.classList.add('is-sent');
      success.hidden = false;
      success.focus();
    } catch (err) {
      status.hidden = true;
      errorText.hidden = false;
      btn.disabled = false;
    }
  });
}
