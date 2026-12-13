(function () {
  'use strict';

  var V = window.BellaValidation;
  document.documentElement.classList.add('js');

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function setNav(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function () {
    setNav(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setNav(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setNav(false);
      toggle.focus();
    }
  });

  /* ---------- Form elements ---------- */
  var form = document.getElementById('reservation-form');
  var success = document.getElementById('form-success');
  var submitBtn = document.getElementById('submit-btn');
  var bouquetSelect = document.getElementById('bouquet');
  var dateInput = document.getElementById('date');
  var addressField = document.getElementById('address-field');
  var addressInput = document.getElementById('address');
  var message = document.getElementById('message');
  var messageCount = document.getElementById('message-count');

  var bouquets = Array.prototype.map.call(bouquetSelect.options, function (o) { return o.value; })
    .filter(Boolean);

  dateInput.min = V.todayISO();

  /* ---------- "Reserve" buttons on product cards ---------- */
  document.querySelectorAll('.reserve-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      bouquetSelect.value = btn.dataset.product;
      clearError('bouquet');
      document.getElementById('reserve').scrollIntoView({ behavior: 'smooth' });
      // Focus after scrolling starts, without jumping the page.
      setTimeout(function () { bouquetSelect.focus({ preventScroll: true }); }, 400);
    });
  });

  /* ---------- Pickup / delivery ---------- */
  function getFulfilment() {
    var checked = form.querySelector('input[name="fulfilment"]:checked');
    return checked ? checked.value : '';
  }

  function updateAddressVisibility() {
    var isDelivery = getFulfilment() === 'delivery';
    addressField.classList.toggle('is-hidden', !isDelivery);
    addressInput.required = isDelivery;
    if (!isDelivery) clearError('address');
  }

  form.querySelectorAll('input[name="fulfilment"]').forEach(function (r) {
    r.addEventListener('change', updateAddressVisibility);
  });
  updateAddressVisibility();

  /* ---------- Message counter ---------- */
  message.addEventListener('input', function () {
    messageCount.textContent = message.value.length;
  });

  /* ---------- Errors ---------- */
  var FIELDS = ['name', 'email', 'phone', 'bouquet', 'quantity', 'date', 'fulfilment', 'address', 'message'];

  function fieldInput(name) {
    return name === 'fulfilment'
      ? form.querySelector('input[name="fulfilment"]')
      : document.getElementById(name);
  }

  function showError(name, text) {
    document.getElementById(name + '-error').textContent = text;
    var input = fieldInput(name);
    if (input && name !== 'fulfilment') input.setAttribute('aria-invalid', 'true');
  }

  function clearError(name) {
    document.getElementById(name + '-error').textContent = '';
    var input = fieldInput(name);
    if (input) input.removeAttribute('aria-invalid');
  }

  // Clear a field's error as soon as the user edits it.
  FIELDS.forEach(function (name) {
    var el = name === 'fulfilment' ? null : document.getElementById(name);
    if (el) el.addEventListener('input', function () { clearError(name); });
  });

  /* ---------- Submit ---------- */
  function readForm() {
    return {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      bouquet: bouquetSelect.value,
      quantity: document.getElementById('quantity').value,
      date: dateInput.value,
      fulfilment: getFulfilment(),
      address: addressInput.value,
      message: message.value
    };
  }

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatDate(iso) {
    var d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  function showSuccess(data) {
    var how = data.fulfilment === 'delivery'
      ? 'Delivery to ' + escapeHTML(data.address.trim())
      : 'Pickup in store';
    success.innerHTML =
      '<h3>Thank you, ' + escapeHTML(data.name.trim()) + '!</h3>' +
      '<p>Your reservation has been received. Here is a summary:</p>' +
      '<ul>' +
        '<li>' + escapeHTML(data.quantity) + ' × ' + escapeHTML(data.bouquet) + '</li>' +
        '<li>' + escapeHTML(formatDate(data.date)) + '</li>' +
        '<li>' + how + '</li>' +
      '</ul>' +
      '<p>We\'ll contact you at ' + escapeHTML(data.email.trim()) + ' to confirm.</p>';
    success.hidden = false;
    success.focus();
  }

  var submitting = false;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (submitting) return;

    FIELDS.forEach(clearError);
    success.hidden = true;

    var data = readForm();
    var result = V.validateReservation(data, { bouquets: bouquets });

    if (!result.valid) {
      var first = null;
      FIELDS.forEach(function (name) {
        if (result.errors[name]) {
          showError(name, result.errors[name]);
          if (!first) first = name;
        }
      });
      var firstInput = fieldInput(first);
      if (firstInput) firstInput.focus();
      return;
    }

    // No backend yet: simulate a short submit to prevent double-clicks.
    submitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(function () {
      showSuccess(data);
      form.reset();
      messageCount.textContent = '0';
      updateAddressVisibility();
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Reserve my bouquet';
    }, 600);
  });
})();
