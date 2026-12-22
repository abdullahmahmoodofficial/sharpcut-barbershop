/*
 * SharpCut Barbershop — Website #32 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, services, barbers,
 * booking, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: bookings show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }
  function rs(n) { return 'Rs. ' + Number(n).toLocaleString('en-PK'); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Services filter by category (services page) --------------------- */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var cats = (card.getAttribute('data-cat') || '').split(' ');
          var show = f === 'all' || cats.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all 7 services — every price includes a hot-towel finish and styling.'
            : 'Showing ' + shown + ' service' + (shown === 1 ? '' : 's') +
              ' — every price includes a hot-towel finish and styling.';
        }
      });
    });
  }

  /* --- Barber filter by specialty (barbers page) ----------------------- */
  var teamGrid = $('teamGrid'), teamNote = $('teamNote');
  var teamBtns = document.querySelectorAll('.team-filter-btn');
  if (teamGrid && teamBtns.length) {
    teamBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        teamBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        teamGrid.querySelectorAll('.doc').forEach(function (card) {
          var specs = (card.getAttribute('data-spec') || '').split(' ');
          var show = f === 'all' || specs.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (teamNote) {
          teamNote.textContent = f === 'all'
            ? 'All 3 master barbers — every one is available for walk-ins and bookings.'
            : 'Showing ' + shown + ' barber' + (shown === 1 ? '' : 's') +
              ' for this specialty — pick your favourite when you book.';
        }
      });
    });
  }

  /* --- Booking form + live cost estimate + reference + WhatsApp -------- */
  var svcPick = $('svcPick'), barberPick = $('barberPick'), addonPick = $('addonPick');
  var custName = $('custName'), phone = $('phone');
  var bookDate = $('bookDate'), bookTime = $('bookTime');
  var sumSvc = $('sumSvc'), sumBarber = $('sumBarber'), sumFee = $('sumFee');
  var sumAddons = $('sumAddons'), sumWhen = $('sumWhen'), sumTotal = $('sumTotal');
  if (svcPick && barberPick && addonPick) {
    var svc = 'Classic Haircut', svcFee = 800, svcMins = 30;
    var barber = 'Any barber';
    var addons = { wash: false, massage: false, facial: false };
    var ADDON_PRICES = { wash: 300, massage: 1000, facial: 2500 };
    var ADDON_NAMES = { wash: 'Hair Wash', massage: 'Head Massage', facial: 'Facial Upgrade' };
    var today = new Date();
    if (bookDate) bookDate.min = today.toISOString().split('T')[0];
    function fmtDate(v) {
      if (!v) return 'Select a date';
      var d = new Date(v + 'T00:00:00');
      return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }
    function calc() {
      var addonFee = 0, names = [];
      Object.keys(addons).forEach(function (k) {
        if (addons[k]) { addonFee += ADDON_PRICES[k]; names.push(ADDON_NAMES[k]); }
      });
      return { addonFee: addonFee, names: names, total: svcFee + addonFee };
    }
    function update() {
      var c = calc();
      if (sumSvc) sumSvc.textContent = svc + ' · ' + svcMins + ' min';
      if (sumBarber) sumBarber.textContent = barber;
      if (sumFee) sumFee.textContent = rs(svcFee);
      if (sumAddons) sumAddons.textContent = c.names.length
        ? c.names.join(', ') + ' · ' + rs(c.addonFee)
        : 'None';
      if (sumWhen) sumWhen.textContent = fmtDate(bookDate ? bookDate.value : '') +
        (bookTime && bookTime.value ? ' · ' + bookTime.value : '');
      if (sumTotal) sumTotal.textContent = rs(c.total);
    }
    svcPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      svcPick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      svc = e.target.getAttribute('data-svc');
      svcFee = Number(e.target.getAttribute('data-fee'));
      svcMins = Number(e.target.getAttribute('data-mins'));
      update();
    });
    barberPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      barberPick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      barber = e.target.getAttribute('data-barber');
      update();
    });
    addonPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      var key = e.target.getAttribute('data-addon');
      addons[key] = !addons[key];
      e.target.classList.toggle('active', addons[key]);
      update();
    });
    [bookDate, bookTime].forEach(function (el) {
      if (el) el.addEventListener('change', update);
    });
    update();

    // Confirmation messages are built with DOM nodes + textContent only,
    // so anything the visitor types is shown as plain text and can never
    // inject markup into the page.
    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var bookForm = $('bookForm');
    if (bookForm) bookForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!custName.value.trim() || !phone.value.trim() || !bookDate.value || !bookTime.value) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in your name, mobile number, a date and a time, then submit again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Booking reference, e.g. SC-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'SC-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      var c = calc();
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Appointment booked!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + custName.value.trim() + '! Your '));
      box.appendChild(msgEl('b', svc));
      box.appendChild(msgText(' with '));
      box.appendChild(msgEl('b', barber));
      box.appendChild(msgText(' is booked for '));
      box.appendChild(msgEl('b', fmtDate(bookDate.value) + ' at ' + bookTime.value));
      box.appendChild(msgText('. Estimated total: '));
      box.appendChild(msgEl('b', rs(c.total)));
      box.appendChild(msgText('. Your booking reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Please arrive 5 minutes early. We will call '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' to confirm your slot.'));
      // WhatsApp confirmation: opens a pre-filled message to the barbershop.
      if (waWrap && waLink) {
        var msg = 'Hello SharpCut! I would like to confirm booking ' + ref + ': ' +
          svc + ' with ' + barber + ' on ' + fmtDate(bookDate.value) + ' at ' + bookTime.value +
          '. Estimated total: ' + rs(c.total) + '. My name is ' + custName.value.trim() + '.';
        waLink.href = 'https://wa.me/923001234567?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Inquiry received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('The shop will reply to ' + ph + ' during opening hours. To talk now, call 0300 123 4567.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Open Now" only during the shop's own ------------- */
  /* opening hours (see the hours table); otherwise closed. Times are   */
  /* minutes after midnight: Mon–Thu & Sat 10:00=600 to 22:00=1320,     */
  /* Fri 10:00–13:00 and 15:00–22:00, Sun 12:00=720 to 20:00=1200.      */
  function openAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return within(720, 1200);                  // Sunday 12:00 PM – 8:00 PM
    if (dow === 5) return within(600, 780) || within(900, 1320); // Friday, Jummah break 1–3 PM
    return within(600, 1320);                                 // Mon–Thu & Sat 10:00 AM – 10:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = openAt(new Date());
      statusTitle.textContent = open ? 'Open Now' : 'Closed — Opens 10:00 AM';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();
