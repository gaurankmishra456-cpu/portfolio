/* Film tiles: tap a tile with data-yt, data-drive or data-list (YouTube playlist) to watch it in a full-screen 16:9 viewer. */
(function () {
  var tiles = [].slice.call(document.querySelectorAll('.film[data-yt], .film[data-drive], .film[data-list]'));
  if (!tiles.length) return;

  var box = document.createElement('div');
  box.className = 'flb';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Film viewer');
  box.innerHTML = '<div class="flb-in"><div class="flb-frame"></div><div class="flb-bar"><span class="flb-t"></span><a class="flb-out" target="_blank" rel="noopener"></a></div></div>' +
    '<button type="button" class="flb-x" aria-label="Close">×</button>' +
    '<button type="button" class="flb-pv" aria-label="Previous film">‹</button><button type="button" class="flb-nx" aria-label="Next film">›</button>';
  document.body.appendChild(box);

  var frame = box.querySelector('.flb-frame'), title = box.querySelector('.flb-t'), out = box.querySelector('.flb-out');
  var i = 0, last;

  function show(k) {
    i = (k + tiles.length) % tiles.length;
    var t = tiles[i], yt = t.getAttribute('data-yt'), dr = t.getAttribute('data-drive'), pl = t.getAttribute('data-list'), src, href, label;
    if (yt) {
      src = 'https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0&playsinline=1';
      href = 'https://youtu.be/' + yt; label = 'Open on YouTube ↗';
    } else if (pl) {
      src = 'https://www.youtube-nocookie.com/embed/videoseries?list=' + pl + '&autoplay=1&rel=0&playsinline=1';
      href = 'https://www.youtube.com/playlist?list=' + pl; label = 'All episodes on YouTube ↗';
    } else {
      src = 'https://drive.google.com/file/d/' + dr + '/preview';
      href = 'https://drive.google.com/file/d/' + dr + '/view'; label = 'Open in Google Drive ↗';
    }
    frame.innerHTML = '<iframe src="' + src + '" title="' + t.querySelector('h3').textContent.replace(/"/g, '&quot;') +
      '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    title.textContent = t.querySelector('h3').textContent + '  ·  ' + (i + 1) + ' / ' + tiles.length;
    out.href = href; out.textContent = label;
  }
  function open(k) {
    last = document.activeElement;
    box.classList.add('on');
    document.body.style.overflow = 'hidden';
    show(k);
    if (window.siteModal) window.siteModal(box, true);
    box.querySelector('.flb-x').focus();
  }
  function close() {
    frame.innerHTML = '';
    box.classList.remove('on');
    document.body.style.overflow = '';
    if (window.siteModal) window.siteModal(box, false);
    if (last) last.focus();
  }

  tiles.forEach(function (t, k) {
    t.addEventListener('click', function (e) { e.preventDefault(); open(k); });
  });
  box.querySelector('.flb-x').onclick = close;
  box.querySelector('.flb-pv').onclick = function () { show(i - 1); };
  box.querySelector('.flb-nx').onclick = function () { show(i + 1); };
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(i + 1);
    else if (e.key === 'ArrowLeft') show(i - 1);
  });
})();
