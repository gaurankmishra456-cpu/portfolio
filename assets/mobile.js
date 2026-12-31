/* While a viewer or menu is open, everything behind it is inert, so keyboard and screen reader users stay inside it. */
window.siteModal = function (el, on) {
  [].forEach.call(document.body.children, function (c) { if (c !== el) c.inert = on; });
};

/* Phone menu shared by every page: adds a Menu button to the header and a full-screen link list. */
(function () {
  var header = document.querySelector('header.top, .hero__header');
  if (!header || document.querySelector('.m-btn')) return;

  var here = location.pathname.replace(/\/index\.html$/, '/');
  var links = [
    ['/', 'Home'],
    ['/#archive', 'Work'],
    ['/films.html', 'Films'],
    ['/services.html', 'Services'],
    ['/#footage', 'Edit my footage'],
    ['/interior-design-films.html', 'Interior & design films'],
    ['/ngo-documentary-films.html', 'NGO films'],
    ['/workshops.html', 'Workshops'],
    ['/video-essays.html', 'Video essays'],
    ['/photography.html', 'Photography'],
    ['/blog.html', 'Writing'],
    ['/#about', 'About'],
    ['/#contact', 'Contact']
  ];

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'm-btn';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'm-menu');
  btn.innerHTML = '<span aria-hidden="true"></span>Menu';
  header.appendChild(btn);

  var menu = document.createElement('div');
  menu.className = 'm-menu';
  menu.id = 'm-menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-modal', 'true');
  menu.setAttribute('aria-label', 'Site menu');
  var html = '<div class="m-top"><b>Lallan Chitra</b><button type="button" class="m-x" aria-label="Close menu">×</button></div><nav aria-label="Site">';
  links.forEach(function (l) {
    var cur = l[0] === here ? ' aria-current="page"' : '';
    html += '<a href="' + l[0] + '"' + cur + '>' + l[1] + '</a>';
  });
  html += '</nav><div class="m-cta">' +
    '<a class="wa" href="https://wa.me/917303741997?text=Hi%20Gaurank%2C%20I%20found%20you%20on%20lallanchitra.com%20and%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener">WhatsApp</a>' +
    '<a class="mail" href="mailto:gaurank@lallanchitra.com">Email</a></div>';
  menu.innerHTML = html;
  document.body.appendChild(menu);

  var x = menu.querySelector('.m-x');
  function open() {
    menu.classList.add('on');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    window.siteModal(menu, true);
    x.focus();
  }
  function close() {
    menu.classList.remove('on');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    window.siteModal(menu, false);
    btn.focus();
  }
  btn.addEventListener('click', open);
  x.addEventListener('click', close);
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('on')) close(); });
})();
