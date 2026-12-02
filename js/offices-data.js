/*
 * Velune – the office data, shared by the home page (js/offices.js)
 * and the details page (js/officedetails.js).
 *
 * HOW TO EDIT AN OFFICE
 * ---------------------
 * Everything about an office lives in the OFFICES list below.
 * Change a text, a price or a photo there and save. You do not need to touch
 * any other file. To change the order of the offices, move a whole { ... } block.
 *
 * Fields:
 *   id               used in the link officedetails.html?office=<id> (lowercase, no spaces)
 *   name, tag        the office name and the small label above it
 *   shortDescription 1-2 sentences, shown on the card on the home page
 *   description      2-3 sentences, shown on the details page
 *   features         chips; "icon" must be one of: monitor, chair, wifi, coffee,
 *                    screen, board, lock, projector, video, easel, catering
 *   capacity         free text, shown as "Capacity"
 *   priceHalf/Full   price in euros for a half day (4 hours) / a full day (8 hours)
 *   halfDayText / fullDayText   the time texts under the prices
 *   area, address, gettingThere   the location texts
 *   latitude, longitude           place of the map marker (decimal degrees)
 *   photos           exactly 5: url (Unsplash address WITHOUT "?..." at the end) and
 *                    alt (describes the photo for screen readers). The first photo
 *                    is also the card picture on the home page.
 */
(function () {
  'use strict';

  /* ======================================================================
     OFFICE DATA  (edit here)
     ====================================================================== */
  var OFFICES = [
    {
      id: 'focus-desk',
      name: 'Focus Desk',
      tag: 'For one',
      shortDescription: 'A quiet, modern desk for a focused day on your own, with an ergonomic chair, a 27" monitor and fast Wi-Fi.',
      description:
        'A quiet, modern desk for a focused day on your own. Plug in your laptop, adjust the ergonomic chair and get to work by the window. Coffee and tea are included, so you can stay focused all day.',
      features: [
        { icon: 'monitor', text: '27" monitor' },
        { icon: 'chair', text: 'Ergonomic chair' },
        { icon: 'wifi', text: 'Fast Wi-Fi' },
        { icon: 'coffee', text: 'Coffee & tea' }
      ],
      capacity: '1 person',
      priceHalf: 20,
      priceFull: 35,
      halfDayText: '4 hours · 08:00–12:00 or 13:00–17:00',
      fullDayText: '8 hours · 08:00–17:00',
      area: 'Kamppi',
      address: 'Malminkatu 18 B, 00100 Helsinki',
      gettingThere: 'Kamppi Center, with a metro station and a bus terminal, is close by.',
      latitude: 60.1686,
      longitude: 24.9317,
      photos: [
        { url: 'https://images.unsplash.com/photo-1497215842964-222b430dc094', alt: 'Desktop computer on a clean white desk beside a bright window with a city view' },
        { url: 'https://images.unsplash.com/photo-1718220216044-006f43e3a9b1', alt: 'Bright open workspace with rows of desks, monitors and ergonomic chairs' },
        { url: 'https://images.unsplash.com/photo-1765366417030-16d9765d920a', alt: 'White desks with black ergonomic chairs next to glass partitions' },
        { url: 'https://images.unsplash.com/photo-1782406747294-10dd7e3bec06', alt: 'Office desks with monitors and mesh chairs under bright ceiling lights' },
        { url: 'https://images.unsplash.com/photo-1575318633968-0383e7d07ca0', alt: 'Desk with a monitor and keyboard in a quiet, minimal room' }
      ]
    },
    {
      id: 'team-room',
      name: 'Team Room',
      tag: 'Most popular',
      shortDescription: 'A private room for small teams, with a 55-inch screen and a whiteboard for workshops and video calls.',
      description:
        'A private room for small teams. Share ideas around one table, run a workshop on the big screen and keep the door closed when you need to focus. The 55-inch screen makes it easy to present or to join a video call together.',
      features: [
        { icon: 'screen', text: '55" screen' },
        { icon: 'board', text: 'Whiteboard' },
        { icon: 'lock', text: 'Private room' },
        { icon: 'coffee', text: 'Coffee & tea' }
      ],
      capacity: '2–6 people',
      priceHalf: 90,
      priceFull: 150,
      halfDayText: '4 hours · 08:00–12:00 or 13:00–17:00',
      fullDayText: '8 hours · 08:00–17:00',
      area: 'Kallio',
      address: 'Fleminginkatu 20, 00530 Helsinki',
      gettingThere: 'Hakaniemi and Sörnäinen metro stations are within walking distance.',
      latitude: 60.1840,
      longitude: 24.9500,
      photos: [
        { url: 'https://images.unsplash.com/photo-1571624436279-b272aff752b5', alt: 'Oval meeting table with orange chairs in a room with glass walls' },
        { url: 'https://images.unsplash.com/photo-1661169399398-dd271af8f651', alt: 'Small glass-walled meeting room with a wall-mounted screen and a laptop on the table' },
        { url: 'https://images.unsplash.com/photo-1631247046812-20381f66a8e5', alt: 'Compact meeting room with a white table, grey chairs and a wall screen' },
        { url: 'https://images.unsplash.com/photo-1572025442811-aa5146a780fb', alt: 'Small meeting table with black chairs in front of a whiteboard wall' },
        { url: 'https://images.unsplash.com/photo-1542089363-bba089ffaa25', alt: 'Bright white meeting room with a dark table, a laptop and large windows' }
      ]
    },
    {
      id: 'harbour-room',
      name: 'Harbour Room',
      tag: 'For groups',
      shortDescription: 'Our largest room for meetings, training days and workshops, with a projector and space for everyone.',
      description:
        'Our largest room for meetings, training days and workshops. Plenty of light, a projector and space for everyone around the same table. Catering is available on request.',
      features: [
        { icon: 'projector', text: 'Projector' },
        { icon: 'video', text: 'Video calls' },
        { icon: 'easel', text: 'Flip chart' },
        { icon: 'catering', text: 'Catering on request' }
      ],
      capacity: '4–14 people',
      priceHalf: 180,
      priceFull: 300,
      halfDayText: '4 hours · 08:00–12:00 or 13:00–17:00',
      fullDayText: '8 hours · 08:00–17:00',
      area: 'Katajanokka',
      address: 'Laivastokatu 8, 00160 Helsinki',
      gettingThere: 'On Katajanokka island, with Uspenski Cathedral nearby and the Market Square a short stroll to the west.',
      latitude: 60.1672,
      longitude: 24.9647,
      photos: [
        { url: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407', alt: 'Large conference room with a long table and tall windows over the city' },
        { url: 'https://images.unsplash.com/photo-1723810392439-a3bb30b2d5c0', alt: 'Long conference table with black chairs in a glass-walled room' },
        { url: 'https://images.unsplash.com/photo-1764810815228-b7f9432eec5c', alt: 'Wood-panelled meeting room with an oval table and wall screens' },
        { url: 'https://images.unsplash.com/photo-1697059361461-b81d0e98c3af', alt: 'Long wooden table with grey chairs in front of a brick wall and a whiteboard' },
        { url: 'https://images.unsplash.com/photo-1694253988732-816ab6e60caa', alt: 'Training room with a very long table and rows of chairs' }
      ]
    }
  ];

  /* ======================================================================
     SMALL HELPERS shared by both pages  (no need to edit)
     ====================================================================== */

  // Shown when a photo cannot be loaded.
  const FALLBACK_IMAGE = 'images/frontpageoffice.jpg';

  // Simple icon shapes (24x24 grid). Each value is the inside of an <svg>.
  const ICONS = {
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    people: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="9" cy="7" r="4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    chair: '<path d="M7 3h10a1 1 0 0 1 1 1v7H6V4a1 1 0 0 1 1-1zM5 14h14M12 14v5M8 21h8"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/>',
    coffee: '<path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3"/>',
    screen: '<rect x="2" y="7" width="20" height="15" rx="2"/><path d="M17 2l-5 5-5-5"/>',
    board: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M7 9h6M7 12h10M8 20l2-4M16 20l-2-4"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    projector: '<rect x="2" y="7" width="20" height="10" rx="2"/><circle cx="16" cy="12" r="2.5"/><path d="M6 17v2M18 17v2M6 11h3"/>',
    video: '<rect x="1" y="5" width="15" height="14" rx="2"/><path d="M23 7l-7 5 7 5V7z"/>',
    easel: '<rect x="5" y="3" width="14" height="11" rx="1"/><path d="M12 14v7M8 21l4-7 4 7M12 1v2"/>',
    catering: '<path d="M3 2v7a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V2M6 2v20M19 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/>'
  };

  // Makes text safe to put inside HTML (so a "&" or a quote never breaks the page).
  function esc(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Escapes a time text and keeps each time range (08:00–12:00) together on one line.
  function timeText(text) {
    return esc(text).replace(/\d\d:\d\d–\d\d:\d\d/g, '<span class="office-nowrap">$&</span>');
  }

  // A small inline SVG icon.
  function icon(name, className) {
    return '<svg class="' + className + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      ICONS[name] + '</svg>';
  }

  // Unsplash lets us ask for a size in the address: large photo or small thumbnail.
  function photoUrl(url, width) {
    return url + '?w=' + width + '&q=75&auto=format&fit=crop';
  }

  // OpenStreetMap embed: a box around the point (±0.006° east-west, ±0.0035° north-south)
  // and a marker on the exact point.
  function mapUrl(lat, lon) {
    const bbox = [lon - 0.006, lat - 0.0035, lon + 0.006, lat + 0.0035]
      .map(function (n) { return n.toFixed(4); })
      .join(',');
    return 'https://www.openstreetmap.org/export/embed.html?bbox=' + encodeURIComponent(bbox) +
      '&layer=mapnik&marker=' + encodeURIComponent(lat.toFixed(4) + ',' + lon.toFixed(4));
  }

  // Share everything with the other scripts (they are plain scripts, not modules).
  window.VELUNE_OFFICES = OFFICES;
  window.VELUNE_HELPERS = {
    FALLBACK_IMAGE: FALLBACK_IMAGE,
    ICONS: ICONS,
    esc: esc,
    timeText: timeText,
    icon: icon,
    photoUrl: photoUrl,
    mapUrl: mapUrl
  };
})();
