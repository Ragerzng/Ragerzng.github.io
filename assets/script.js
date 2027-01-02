const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => nav.classList.remove('open'))
  );
}

document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b =>
      b.classList.remove('active')
    );

    btn.classList.add('active');

    const filter = btn.dataset.filter;

    document.querySelectorAll('[data-category]').forEach(card => {
      card.hidden =
        filter !== 'all' &&
        !card.dataset.category.split(' ').includes(filter);
    });
  });
});

const form = document.querySelector('#project-form');

if (form) {
  form.addEventListener('submit', async event => {
    event.preventDefault();

    const status = form.querySelector('.form-status');
    const button = form.querySelector('#submit-enquiry');
    const endpoint = form.dataset.endpoint;

    if (!endpoint || !endpoint.trim()) {
      status.textContent = 'The enquiry service is not configured yet. Please email me directly.';
      return;
    }

    if (!form.reportValidity()) return;

    const data = Object.fromEntries(
      new FormData(form).entries()
    );

    data.submittedAt = new Date().toISOString();
    data.source = 'Michael Sanni Portfolio';

    button.disabled = true;
    button.textContent = 'Sending enquiry...';
    status.textContent = 'Please wait while your enquiry is submitted.';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error('Webhook returned an error.');
      }

      status.textContent =
        'Thank you! Your enquiry has been received successfully.';

      form.reset();

    } catch (error) {
      console.error('Enquiry submission error:', error);

      status.textContent =
        'We could not submit your enquiry. Please try again or email michaelsanni.pro@gmail.com.';
    } finally {
      button.disabled = false;
      button.textContent = 'Send Project Enquiry ↗';
    }
  });
}
