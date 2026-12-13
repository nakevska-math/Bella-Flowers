/*
 * Reservation form validation.
 * Pure functions with no DOM access, so they can be used in the browser
 * (as window.BellaValidation) and in Node tests (via require).
 */
(function (root) {
  'use strict';

  var LIMITS = {
    nameMax: 80,
    quantityMin: 1,
    quantityMax: 20,
    messageMax: 300,
    phoneMinDigits: 6,
    phoneMaxDigits: 15
  };

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_CHARS_RE = /^\+?[0-9\s\-().\/]+$/;
  var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  /** Returns today's local date as "YYYY-MM-DD". */
  function todayISO(now) {
    var d = now || new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function trim(v) {
    return typeof v === 'string' ? v.trim() : '';
  }

  /**
   * Validates reservation data.
   * @param {object} data  Raw form values.
   * @param {object} [options]  { bouquets: string[], today: "YYYY-MM-DD" }
   * @returns {{ valid: boolean, errors: object }}
   */
  function validateReservation(data, options) {
    data = data || {};
    options = options || {};
    var errors = {};
    var today = options.today || todayISO();

    var name = trim(data.name);
    if (!name) errors.name = 'Please enter your full name.';
    else if (name.length < 2) errors.name = 'Name must be at least 2 characters.';
    else if (name.length > LIMITS.nameMax) errors.name = 'Name must be ' + LIMITS.nameMax + ' characters or fewer.';

    var email = trim(data.email);
    if (!email) errors.email = 'Please enter your email address.';
    else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email, e.g. name@example.com.';

    var phone = trim(data.phone);
    var digits = phone.replace(/\D/g, '');
    if (!phone) errors.phone = 'Please enter your phone number.';
    else if (!PHONE_CHARS_RE.test(phone)) errors.phone = 'Phone can only contain numbers, spaces and + - ( ).';
    else if (digits.length < LIMITS.phoneMinDigits || digits.length > LIMITS.phoneMaxDigits) {
      errors.phone = 'Please enter a valid phone number.';
    }

    var bouquet = trim(data.bouquet);
    if (!bouquet) errors.bouquet = 'Please choose a bouquet.';
    else if (options.bouquets && options.bouquets.indexOf(bouquet) === -1) errors.bouquet = 'Please choose a bouquet from the list.';

    var qtyRaw = trim(String(data.quantity == null ? '' : data.quantity));
    var qty = Number(qtyRaw);
    if (!qtyRaw) errors.quantity = 'Please enter a quantity.';
    else if (!/^\d+$/.test(qtyRaw) || !Number.isInteger(qty)) errors.quantity = 'Quantity must be a whole number.';
    else if (qty < LIMITS.quantityMin || qty > LIMITS.quantityMax) {
      errors.quantity = 'Quantity must be between ' + LIMITS.quantityMin + ' and ' + LIMITS.quantityMax + '.';
    }

    var date = trim(data.date);
    if (!date) errors.date = 'Please choose a date.';
    else if (!DATE_RE.test(date) || isNaN(new Date(date + 'T00:00:00').getTime())) errors.date = 'Please enter a valid date.';
    else if (date < today) errors.date = 'The date cannot be in the past.';

    var fulfilment = trim(data.fulfilment);
    if (fulfilment !== 'pickup' && fulfilment !== 'delivery') {
      errors.fulfilment = 'Please choose pickup or delivery.';
    }

    if (fulfilment === 'delivery') {
      var address = trim(data.address);
      if (!address) errors.address = 'Please enter a delivery address.';
      else if (address.length < 5) errors.address = 'Please enter a full delivery address.';
    }

    var message = typeof data.message === 'string' ? data.message : '';
    if (message.length > LIMITS.messageMax) {
      errors.message = 'Message must be ' + LIMITS.messageMax + ' characters or fewer.';
    }

    return { valid: Object.keys(errors).length === 0, errors: errors };
  }

  var api = { validateReservation: validateReservation, todayISO: todayISO, LIMITS: LIMITS };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BellaValidation = api;
})(typeof window !== 'undefined' ? window : this);
