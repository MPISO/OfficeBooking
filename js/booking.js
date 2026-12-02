/*
 * Velune – the booking page (booking.html?office=<id>).
 * The office data lives in js/offices-data.js (load it BEFORE this file).
 *
 * This is a demo: nothing is sent anywhere. A valid form only shows a confirmation.
 *
 * SAFETY: the value in the address bar is only COMPARED with our own office ids
 * (findOffice). It is never written into the page. Text typed by the visitor is
 * only ever put on the page with textContent, never as HTML.
 */
(function () {
  'use strict';

  var OFFICES = window.VELUNE_OFFICES;
  var H = window.VELUNE_HELPERS || {};
  var FALLBACK_IMAGE = H.FALLBACK_IMAGE || 'images/frontpageoffice.jpg';

  function $(id) {
    return document.getElementById(id);
  }

  var el = {
    layout: $('booking-layout'),
    missing: $('booking-missing'),
    missingText: $('booking-missing-text'),
    missingList: $('booking-missing-list'),
    form: $('booking-form'),
    office: $('booking-office'),
    date: $('booking-date'),
    slotWrap: $('booking-slot-wrap'),
    slotGroup: $('booking-slot-group'),
    fullTime: $('booking-fulltime'),
    people: $('booking-people'),
    peopleHint: $('booking-people-hint'),
    name: $('booking-name'),
    email: $('booking-email'),
    phone: $('booking-phone'),
    note: $('booking-note'),
    noteCount: $('booking-note-count'),
    terms: $('booking-terms'),
    img: $('booking-sum-img'),
    sumName: $('booking-sum-name'),
    sumAddress: $('booking-sum-address'),
    sumRows: $('booking-sum-rows'),
    confirm: $('booking-confirm'),
    confirmTitle: $('booking-confirm-title'),
    confirmRef: $('booking-ref'),
    confirmRows: $('booking-confirm-rows'),
    live: $('booking-live')
  };

  // Guard: if the data or a part of the page is missing, do nothing (the page stays hidden).
  if (!OFFICES || !OFFICES.length) return;
  for (var k in el) {
    if (Object.prototype.hasOwnProperty.call(el, k) && !el[k]) return;
  }

  var SLOTS = {
    morning: { label: 'Morning', time: '08:00–12:00' },
    afternoon: { label: 'Afternoon', time: '13:00–17:00' }
  };
  var FULL_DAY_TIME = '08:00–17:00';
  var NOTE_MAX = 300;

  var office = null;      // the office that is selected now
  var submitted = false;  // true after the first submit: fields are then checked while typing
  var confirmed = false;  // true once the confirmation is shown

  /* ---------- Small helpers ---------- */

  // Compares the id from the address bar with our own ids (never inserts it anywhere).
  function findOffice(id) {
    for (var i = 0; i < OFFICES.length; i++) {
      if (OFFICES[i].id === id) return OFFICES[i];
    }
    return null;
  }

  // The data stores capacity as free text ("1 person", "2–6 people", "4–14 people").
  // The biggest number in that text is the most people the space holds.
  function maxPeople(o) {
    var numbers = String(o.capacity).match(/\d+/g);
    if (!numbers) return 1;
    return Math.max.apply(null, numbers.map(Number));
  }

  function peopleText(n) {
    return n + (n === 1 ? ' person' : ' people');
  }

  function money(n) {
    return '€' + (n % 1 === 0 ? n : n.toFixed(2));
  }

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  // Today in the visitor's own time zone, as YYYY-MM-DD (such strings compare correctly with < and >).
  function todayString() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  // YYYY-MM-DD string -> Date, or null if it is not a real calendar date (e.g. 2026-02-31).
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return null;
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    var date = new Date(y, mo - 1, d);
    if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) return null;
    return date;
  }

  function formatDate(s) {
    var date = parseDate(s);
    if (!date) return s;
    try {
      return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      return s;
    }
  }

  function checkedValue(name) {
    var input = el.form.querySelector('input[name="' + name + '"]:checked');
    return input ? input.value : '';
  }

  // Short messages for screen readers. Clearing first makes a repeated message be read again.
  function announce(text) {
    el.live.textContent = '';
    window.setTimeout(function () {
      el.live.textContent = text;
    }, 30);
  }

  /* ---------- Office: switcher, capacity, photo ---------- */

  function fillSwitcher() {
    OFFICES.forEach(function (o) {
      var option = document.createElement('option');
      option.value = o.id;
      option.textContent = o.name + ' (' + o.capacity + ')';
      el.office.appendChild(option);
    });
  }

  function setPhoto(o) {
    var photo = o.photos && o.photos[0];
    el.img.dataset.fallbackUsed = ''; // a new photo gets a new chance to load
    if (photo) {
      el.img.src = H.photoUrl ? H.photoUrl(photo.url, 800) : photo.url;
      el.img.alt = photo.alt || o.name;
    } else {
      el.img.src = FALLBACK_IMAGE;
      el.img.alt = o.name;
    }
  }

  // A photo that cannot be loaded is replaced once by the fallback image (no endless loop).
  el.img.addEventListener('error', function () {
    if (el.img.dataset.fallbackUsed === 'true') return;
    el.img.dataset.fallbackUsed = 'true';
    el.img.src = FALLBACK_IMAGE;
    el.img.alt = office ? office.name : '';
  });

  function setOffice(o, announceChange) {
    office = o;
    var cap = maxPeople(o);

    el.office.value = o.id;
    el.people.max = String(cap);
    el.peopleHint.textContent = 'Up to ' + peopleText(cap) + '.';
    el.sumName.textContent = o.name;
    el.sumAddress.textContent = o.address;
    setPhoto(o);
    document.title = 'Book ' + o.name + ' | Velune';

    // A number that was fine for the old space may be too big for this one (or the other way round).
    if (submitted || hasError('people') || Number(el.people.value) > cap) validateField('people');

    renderSummary();
    if (announceChange) announce('Space changed to ' + o.name + '. Up to ' + peopleText(cap) + '.');
  }

  // Writes the chosen office into the address bar. Some browsers do not allow this for
  // pages opened from disk (file://); then we just carry on without changing the URL.
  function updateUrl(id) {
    try {
      history.replaceState(null, '', '?office=' + encodeURIComponent(id));
    } catch (e) { /* URL stays as it is */ }
  }

  /* ---------- Summary card and confirmation rows ---------- */

  // Rows of the booking, read from the form right now. Unfilled values get a placeholder.
  function bookingRows() {
    var full = checkedValue('duration') === 'full';
    var slot = SLOTS[checkedValue('slot')];
    var dateOk = !!parseDate(el.date.value);
    var n = /^\d+$/.test(el.people.value) ? Number(el.people.value) : 0;
    var price = full ? office.priceFull : office.priceHalf;

    var when = [
      { label: 'Date', value: dateOk ? formatDate(el.date.value) : 'Select a date', placeholder: !dateOk }
    ];
    if (full) {
      when.push({ label: 'Time', value: FULL_DAY_TIME });
    } else if (slot) {
      when.push({ label: 'Time', value: slot.label + ' ' + slot.time });
    } else {
      when.push({ label: 'Time', value: 'Select a time slot', placeholder: true });
    }
    when.push(n >= 1
      ? { label: 'People', value: peopleText(n) }
      : { label: 'People', value: 'Enter number of people', placeholder: true });

    var priceRows = [
      { label: 'Price', value: money(price) + (full ? ' per full day' : ' per half day') },
      { label: 'Total', value: money(price), total: true }
    ];
    return { when: when, price: priceRows };
  }

  // Draws rows into a <dl>. Only textContent is used, so typed text can never become HTML.
  function renderRows(dl, rows) {
    dl.textContent = '';
    rows.forEach(function (r) {
      var row = document.createElement('div');
      row.className = 'booking-row' + (r.total ? ' booking-row-total' : '');
      var dt = document.createElement('dt');
      dt.textContent = r.label;
      var dd = document.createElement('dd');
      dd.textContent = r.value;
      if (r.placeholder) dd.className = 'booking-placeholder';
      row.appendChild(dt);
      row.appendChild(dd);
      dl.appendChild(row);
    });
  }

  function renderSummary() {
    if (!office) return;
    var rows = bookingRows();
    renderRows(el.sumRows, rows.when.concat(rows.price));
  }

  /* ---------- Duration and time slot ---------- */

  // Half day: the visitor picks Morning or Afternoon. Full day: the time is fixed.
  function updateDuration() {
    var full = checkedValue('duration') === 'full';
    el.slotWrap.hidden = full;
    el.fullTime.hidden = !full;
  }

  /* ---------- Validation ---------- */

  // Order = order on the page, so focus goes to the first invalid field from the top.
  var KEYS = ['date', 'slot', 'people', 'name', 'email', 'phone', 'note', 'terms'];

  var controls = {
    date: el.date,
    slot: el.slotGroup,      // radiogroup: carries aria-invalid
    people: el.people,
    name: el.name,
    email: el.email,
    phone: el.phone,
    note: el.note,
    terms: el.terms
  };

  var errorEls = {};
  var baseDescribedBy = {}; // what aria-describedby contained before an error was added
  KEYS.forEach(function (key) {
    errorEls[key] = $('booking-err-' + key);
    baseDescribedBy[key] = controls[key].getAttribute('aria-describedby') || '';
  });

  var ERROR_ICON =
    '<svg class="booking-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 17h.01"/></svg>';

  // Each check returns an error message, or '' when the field is fine.
  var checks = {
    date: function () {
      var value = el.date.value;
      if (!value) {
        // A half-typed date has no value but is flagged by the browser.
        return el.date.validity && el.date.validity.badInput ? 'Enter a complete, valid date.' : 'Choose a date.';
      }
      if (!parseDate(value)) return 'Enter a valid date.';
      if (value < todayString()) return 'Choose today or a later date. Past dates cannot be booked.';
      return '';
    },

    slot: function () {
      if (checkedValue('duration') !== 'half') return ''; // full day has no slot
      return checkedValue('slot') ? '' : 'Choose a time slot, morning or afternoon.';
    },

    people: function () {
      var cap = maxPeople(office);
      var raw = el.people.value.trim();
      if (raw === '') {
        return 'Enter the number of people, from 1 to ' + cap + '.';
      }
      if (!/^\d+$/.test(raw)) return 'Enter a whole number, from 1 to ' + cap + '.';
      var n = Number(raw);
      if (n < 1) return 'Enter at least 1 person.';
      if (n > cap) return 'This space holds up to ' + peopleText(cap) + '. Choose a smaller number or another space.';
      return '';
    },

    name: function () {
      var value = el.name.value.trim();
      if (!value) return 'Enter your name.';
      if (value.length > 100) return 'Your name can be at most 100 characters.';
      return '';
    },

    email: function () {
      var value = el.email.value.trim();
      if (!value) return 'Enter your email address.';
      if (value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        return 'Enter a valid email address, like name@example.com.';
      }
      return '';
    },

    phone: function () {
      var value = el.phone.value.trim();
      if (!value) return ''; // optional
      var digits = value.replace(/\D/g, '').length;
      if (!/^[0-9+()\-.\s]+$/.test(value) || digits < 6 || digits > 15) {
        return 'Enter a valid phone number, or leave this field empty.';
      }
      return '';
    },

    note: function () {
      return el.note.value.length > NOTE_MAX ? 'Your note can be at most ' + NOTE_MAX + ' characters.' : '';
    },

    terms: function () {
      return el.terms.checked ? '' : 'Accept the booking terms to continue.';
    }
  };

  function hasError(key) {
    return !errorEls[key].hidden;
  }

  function showError(key, message) {
    var box = errorEls[key];
    box.innerHTML = ERROR_ICON + '<span class="booking-sr">Error: </span><span class="booking-error-text"></span>';
    box.querySelector('.booking-error-text').textContent = message; // message text, not HTML
    box.hidden = false;
    controls[key].setAttribute('aria-invalid', 'true');
    controls[key].setAttribute('aria-describedby', (baseDescribedBy[key] + ' ' + box.id).trim());
  }

  function clearError(key) {
    errorEls[key].hidden = true;
    errorEls[key].textContent = '';
    controls[key].removeAttribute('aria-invalid');
    if (baseDescribedBy[key]) controls[key].setAttribute('aria-describedby', baseDescribedBy[key]);
    else controls[key].removeAttribute('aria-describedby');
  }

  // Checks one field, shows or clears its error, and returns the message.
  function validateField(key) {
    var message = checks[key]();
    if (message) showError(key, message);
    else clearError(key);
    return message;
  }

  // The element that receives focus for a field (for the radio group: its first radio button).
  function focusTarget(key) {
    return key === 'slot' ? el.slotGroup.querySelector('input') : controls[key];
  }

  function validateAll() {
    var firstInvalid = null;
    var count = 0;
    el.date.min = todayString(); // in case the page was left open past midnight
    KEYS.forEach(function (key) {
      if (validateField(key)) {
        count++;
        if (!firstInvalid) firstInvalid = key;
      }
    });
    return { count: count, first: firstInvalid };
  }

  /* ---------- Events ---------- */

  // Which field a changed form control belongs to (for re-checking while the visitor fixes it).
  function keyFor(target) {
    if (target.name === 'slot' || target.name === 'duration') return 'slot';
    return KEYS.indexOf(target.name) !== -1 ? target.name : null;
  }

  function onFormChange(event) {
    var target = event.target;
    if (target === el.office) return; // handled by its own listener below

    if (target.name === 'duration') updateDuration();
    if (target === el.note) {
      el.noteCount.textContent = el.note.value.length + ' / ' + NOTE_MAX + ' characters';
    }

    // After the first failed submit (or while an error is showing) fix-ups are checked immediately.
    var key = keyFor(target);
    if (key && (submitted || hasError(key))) validateField(key);

    renderSummary();
  }

  el.form.addEventListener('input', onFormChange);
  el.form.addEventListener('change', onFormChange);

  el.office.addEventListener('change', function () {
    var chosen = findOffice(el.office.value);
    if (!chosen) return;
    setOffice(chosen, true);
    updateUrl(chosen.id);
  });

  el.form.addEventListener('submit', function (event) {
    event.preventDefault(); // nothing is ever sent to a server
    if (confirmed) return;
    submitted = true;

    var result = validateAll();
    if (result.count > 0) {
      announce(result.count === 1
        ? 'The form has 1 error. Please correct it and try again.'
        : 'The form has ' + result.count + ' errors. Please correct them and try again.');
      focusTarget(result.first).focus();
      return;
    }
    showConfirmation();
  });

  /* ---------- Confirmation ---------- */

  // Random reference like VEL-7K3QX9 (no 0/O or 1/I, which are easy to mix up).
  function makeReference() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var bytes = null;
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        bytes = new Uint8Array(6);
        window.crypto.getRandomValues(bytes);
      }
    } catch (e) { bytes = null; }

    var out = '';
    for (var i = 0; i < 6; i++) {
      var index = bytes ? bytes[i] % chars.length : Math.floor(Math.random() * chars.length);
      out += chars.charAt(index);
    }
    return 'VEL-' + out;
  }

  function showConfirmation() {
    confirmed = true;
    var rows = bookingRows();
    var details = [
      { label: 'Space', value: office.name },
      { label: 'Address', value: office.address }
    ].concat(rows.when, [
      { label: 'Name', value: el.name.value.trim() },
      { label: 'Email', value: el.email.value.trim() }
    ], rows.price);

    el.confirmRef.textContent = makeReference();
    renderRows(el.confirmRows, details);

    el.layout.hidden = true;
    el.confirm.hidden = false;
    document.title = 'Booking confirmed | Velune';
    el.confirmTitle.focus(); // screen readers announce the heading
  }

  /* ---------- Unknown or missing office ---------- */

  function showMissing(hadParam) {
    el.missingText.textContent = hadParam
      ? 'We could not find that space. Please choose one of our spaces to book:'
      : 'Please choose the space you would like to book:';

    OFFICES.forEach(function (o) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = 'booking.html?office=' + encodeURIComponent(o.id);
      a.textContent = o.name + ' ';
      var small = document.createElement('small');
      small.textContent = o.capacity;
      a.appendChild(small);
      li.appendChild(a);
      el.missingList.appendChild(li);
    });

    el.missing.hidden = false;
    document.title = 'Choose a space | Velune';
  }

  /* ---------- Start ---------- */

  var requested = null;
  var hadParam = false;
  try {
    var params = new URLSearchParams(window.location.search);
    hadParam = params.has('office');
    requested = params.get('office');
  } catch (e) { /* very old browser: treat as "no office" */ }

  var first = requested ? findOffice(requested) : null;
  if (!first) {
    showMissing(hadParam);
    return;
  }

  fillSwitcher();
  el.date.min = todayString(); // past dates cannot be picked
  updateDuration();
  setOffice(first, false);
  el.layout.hidden = false;
})();
