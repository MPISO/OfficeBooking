/*
 * Velune – the details page of one office (officedetails.html?office=<id>).
 * The office data lives in js/offices-data.js (edit offices there).
 *
 * SAFETY: the value in the address bar is only used to LOOK UP an office in our
 * own list (with ===). It is never written into the page. Everything on the page
 * comes from the matching record of js/offices-data.js.
 */
(function () {
  'use strict';

  var OFFICES = window.VELUNE_OFFICES;
  var H = window.VELUNE_HELPERS;
  var root = document.getElementById('office-detail');
  if (!OFFICES || !H || !root) return;

  /* ---------- Find the office ---------- */

  // Looks an office up by id. The id from the address bar is only COMPARED with our
  // own ids here; the text from the URL is never inserted into the page.
  function findOffice(id) {
    var found = null;
    OFFICES.forEach(function (o) {
      if (o.id === id) found = o;
    });
    return found;
  }

  function officeFromUrl() {
    return findOffice(new URLSearchParams(window.location.search).get('office'));
  }

  /* ---------- Pieces of HTML ---------- */

  // Left side: one large photo and a row of 5 thumbnail buttons.
  function buildGallery(o) {
    var first = o.photos[0];
    var thumbs = o.photos.map(function (photo, i) {
      return '<button type="button" class="office-thumb"' + (i === 0 ? ' aria-current="true"' : '') +
        ' data-full="' + H.esc(H.photoUrl(photo.url, 1600)) + '" data-alt="' + H.esc(photo.alt) + '">' +
        '<img src="' + H.esc(H.photoUrl(photo.url, 400)) + '" alt="' + H.esc(photo.alt) + '" width="400" height="300" loading="lazy">' +
        '</button>';
    }).join('');

    return '<div class="office-gallery">' +
      '<div class="office-photo">' +
        '<img class="office-photo-large" src="' + H.esc(H.photoUrl(first.url, 1600)) + '" alt="' + H.esc(first.alt) + '"' +
        ' width="1600" height="1067">' +
      '</div>' +
      '<div class="office-thumbs" role="group" aria-label="Photos of the ' + H.esc(o.name) + '">' + thumbs + '</div>' +
    '</div>';
  }

  // Right side: tag, name, texts, prices, location, map and booking button.
  function buildInfo(o) {
    var chips = o.features.map(function (f) {
      return '<li>' + H.icon(f.icon, 'office-icon') + H.esc(f.text) + '</li>';
    }).join('');
    var directions = 'https://www.google.com/maps/dir/?api=1&destination=' + o.latitude + ',' + o.longitude;

    return '<div class="office-info">' +
      '<p class="eyebrow office-tag">' + H.esc(o.tag) + '</p>' +
      '<h1 id="office-title">' + H.esc(o.name) + '</h1>' +
      '<p class="office-description">' + H.esc(o.description) + '</p>' +
      '<ul class="office-features">' + chips + '</ul>' +
      '<p class="office-capacity">' + H.icon('people', 'office-icon') +
        '<span class="office-label">Capacity</span> <strong>' + H.esc(o.capacity) + '</strong></p>' +

      '<h2>Prices</h2>' +
      '<dl class="office-prices">' +
        '<div><dt>Half day</dt><dd><strong>€' + o.priceHalf + '</strong><span>' + H.timeText(o.halfDayText) + '</span></dd></div>' +
        '<div><dt>Full day</dt><dd><strong>€' + o.priceFull + '</strong><span>' + H.timeText(o.fullDayText) + '</span></dd></div>' +
      '</dl>' +

      '<h2>Location</h2>' +
      '<div class="office-location">' + H.icon('pin', 'office-icon office-pin') +
        '<div><p class="office-area">' + H.esc(o.area) + '</p>' +
        '<address>' + H.esc(o.address) + '</address>' +
        '<p class="office-getting"><strong>Getting there:</strong> ' + H.esc(o.gettingThere) + '</p></div>' +
      '</div>' +
      '<iframe class="office-map" title="Map of ' + H.esc(o.area) + ', Helsinki, showing the area of the ' + H.esc(o.name) + '"' +
        ' src="' + H.esc(H.mapUrl(o.latitude, o.longitude)) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
      '<p class="office-map-links">' +
        '<a class="office-directions" href="' + H.esc(directions) + '" target="_blank" rel="noopener">Get directions ' +
        H.icon('arrow', 'office-icon') + '<span class="office-sr">(opens Google Maps in a new tab)</span></a>' +
        '<span class="office-note">Addresses are fictional. The map shows the area.</span>' +
      '</p>' +

      '<a class="button office-book" href="booking.html?office=' + encodeURIComponent(o.id) + '">Book this office ' +
        H.icon('arrow', 'office-icon') + '</a>' +
    '</div>';
  }

  // Space switcher: one real link per office. Without JavaScript it works as a normal
  // link; with JavaScript a click switches the office in place (see "Switching" below).
  // The link of the office that is shown now gets aria-current="page".
  function buildSwitcher(current) {
    var tabs = OFFICES.map(function (o) {
      return '<a class="office-tab" data-office="' + H.esc(o.id) + '" href="officedetails.html?office=' + encodeURIComponent(o.id) + '"' +
        (o.id === current.id ? ' aria-current="page"' : '') + '>' +
        '<span class="office-tab-name">' + H.esc(o.name) + '</span> ' + // the space keeps the spoken name "Team Room 2-6 people"
        '<span class="office-tab-cap">' + H.esc(o.capacity) + '</span></a>';
    }).join('');
    return '<nav class="office-switcher" aria-label="Spaces">' + tabs + '</nav>';
  }

  // Friendly message when the office is missing or unknown.
  function buildNotFound() {
    var links = OFFICES.map(function (o) {
      return '<li><a href="officedetails.html?office=' + encodeURIComponent(o.id) + '">' + H.esc(o.name) + '</a></li>';
    }).join('');
    return '<div class="office-missing">' +
      '<h1 id="office-title">We could not find that space.</h1>' +
      '<p>Please choose one of our spaces:</p>' +
      '<ul>' + links + '</ul>' +
      '<p><a href="index.html">Go to the front page</a></p>' +
    '</div>';
  }

  /* ---------- Draw the page ---------- */

  // The page has three fixed parts inside #office-detail. Only the middle part is
  // replaced when the visitor switches office, so the switcher itself does not flicker.
  root.innerHTML = '';
  var switcherSlot = document.createElement('div'); // holds the switcher (created once)
  var content = document.createElement('div');      // gallery + information (replaced)
  var live = document.createElement('p');           // screen reader announcements
  live.className = 'office-sr';
  live.setAttribute('aria-live', 'polite');
  root.appendChild(switcherSlot);
  root.appendChild(content);
  root.appendChild(live);

  var current = null; // the office that is shown now (null = "not found" message)

  // Draws one office (or the "not found" message when office is null).
  function render(o) {
    current = o;
    var cta = document.querySelector('.site-header .site-cta');

    if (!o) {
      document.title = 'Space not found | Velune';
      switcherSlot.innerHTML = '';
      content.innerHTML = buildNotFound();
      if (cta) cta.setAttribute('href', 'index.html#offices');
      return;
    }

    document.title = o.name + ' | Velune';
    if (!switcherSlot.firstChild) switcherSlot.innerHTML = buildSwitcher(o);
    // Only move the "current page" mark to the right tab.
    switcherSlot.querySelectorAll('.office-tab').forEach(function (tab) {
      if (tab.dataset.office === o.id) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
    content.innerHTML = '<div class="office-layout">' + buildGallery(o) + buildInfo(o) + '</div>';
    // "Book now" in the header goes to the booking page of this office.
    if (cta) cta.setAttribute('href', 'booking.html?office=' + encodeURIComponent(o.id));
  }

  // Replaces the office in place. The content keeps its old height until the new
  // photo has started loading, so the footer does not jump and the scroll position stays.
  function switchTo(o) {
    content.style.minHeight = content.offsetHeight + 'px';
    render(o);
    var release = function () { content.style.minHeight = ''; };
    var photo = content.querySelector('.office-photo-large');
    if (photo) {
      photo.addEventListener('load', release, { once: true });
      photo.addEventListener('error', release, { once: true });
    }
    setTimeout(release, 1500); // safety net
    live.textContent = o ? 'Showing ' + o.name : '';
  }

  render(officeFromUrl()); // first load: exactly like before

  /* ---------- Switching (no page reload) ---------- */

  // Writes the new office into the address bar. Some browsers do not allow this for
  // pages opened from disk (file://); then we just carry on without changing the URL.
  function updateUrl(id) {
    var url = '?office=' + encodeURIComponent(id);
    try {
      history.pushState({ office: id }, '', url);
    } catch (e) {
      try {
        history.replaceState({ office: id }, '', url);
      } catch (e2) { /* URL stays as it is */ }
    }
  }

  // Click on a tab: stay on the page. Clicks with Ctrl/Cmd/Shift/Alt or a non-left
  // button are left alone, so "open in new tab" still works.
  root.addEventListener('click', function (event) {
    var tab = event.target.closest('.office-tab');
    if (!tab) return;
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    var target = findOffice(tab.dataset.office);
    if (!target || (current && current.id === target.id)) return; // same office: do nothing
    switchTo(target);
    updateUrl(target.id);
  });

  // Browser Back / Forward: show the office of the address bar, in place.
  window.addEventListener('popstate', function () {
    switchTo(officeFromUrl());
  });

  /* ---------- Gallery behaviour ---------- */

  // One click listener for the thumbnails (event delegation).
  // <button> elements also react to Enter and Space, so the keyboard works too.
  root.addEventListener('click', function (event) {
    var thumb = event.target.closest('.office-thumb');
    if (!thumb) return;
    var gallery = thumb.closest('.office-gallery');
    var large = gallery.querySelector('.office-photo-large');

    large.dataset.fallbackUsed = ''; // a new photo gets a new chance to load
    large.src = thumb.dataset.full;
    large.alt = thumb.dataset.alt;

    gallery.querySelectorAll('.office-thumb').forEach(function (t) {
      if (t === thumb) t.setAttribute('aria-current', 'true');
      else t.removeAttribute('aria-current');
    });
  });

  // A photo that cannot be loaded is replaced once by the fallback image
  // (no endless loop). "error" events do not bubble, so we use the capture phase.
  root.addEventListener('error', function (event) {
    var img = event.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.fallbackUsed === 'true') return;
    img.dataset.fallbackUsed = 'true';
    img.src = H.FALLBACK_IMAGE;
  }, true);
})();
