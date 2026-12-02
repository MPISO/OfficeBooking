/*
 * Velune – the office cards on the home page.
 * The office data lives in js/offices-data.js (edit offices there).
 * This script only draws one small card per office into <div id="offices-list">.
 * Load order in index.html: offices-data.js first, then this file.
 */
(function () {
  'use strict';

  var OFFICES = window.VELUNE_OFFICES;
  var H = window.VELUNE_HELPERS;
  var list = document.getElementById('offices-list');
  if (!OFFICES || !H || !list) return;

  // HTML of one card. Only text from our own data is used (escaped with H.esc).
  // The button is the only link, so screen readers do not announce the card twice.
  function buildCard(office) {
    var first = office.photos[0];
    return '<article class="office-card" aria-labelledby="card-' + H.esc(office.id) + '-title">' +
      '<div class="office-card-photo">' +
        '<img src="' + H.esc(H.photoUrl(first.url, 800)) + '" alt="' + H.esc(first.alt) + '"' +
        ' width="800" height="600" loading="lazy">' +
      '</div>' +
      '<div class="office-card-body">' +
        '<p class="eyebrow office-tag">' + H.esc(office.tag) + '</p>' +
        '<h3 id="card-' + H.esc(office.id) + '-title">' + H.esc(office.name) + '</h3>' +
        '<p class="office-card-text">' + H.esc(office.shortDescription) + '</p>' +
        '<p class="office-card-line">' + H.icon('people', 'office-icon') + H.esc(office.capacity) + '</p>' +
        '<p class="office-card-line">' + H.icon('pin', 'office-icon') + H.esc(office.area) + ', Helsinki</p>' +
        // lowest price = the half-day price
        '<p class="office-card-price"><span>From</span> <strong>€' + office.priceHalf + '</strong> <span>/ half day</span></p>' +
        '<a class="button office-more" href="officedetails.html?office=' + encodeURIComponent(office.id) + '">' +
          'More details ' + H.icon('arrow', 'office-icon') + '</a>' +
      '</div>' +
    '</article>';
  }

  // If a card photo cannot be loaded, show the fallback image – only once,
  // so a missing fallback can never cause an endless loop.
  // ("error" events do not bubble, so we listen in the capture phase.)
  function onImageError(event) {
    var img = event.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.fallbackUsed === 'true') return;
    img.dataset.fallbackUsed = 'true';
    img.src = H.FALLBACK_IMAGE;
  }

  list.innerHTML = OFFICES.map(buildCard).join('');
  list.addEventListener('error', onImageError, true);
})();
