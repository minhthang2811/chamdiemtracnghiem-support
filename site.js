// Small helpers for the public pages. Nothing here loads from, or sends to, another site.
(function () {
  document.documentElement.classList.remove('no-js');

  // Phones: keep the download button in reach once the first one has scrolled away.
  var first = document.querySelector('[data-first-cta]') || document.querySelector('.site-header .btn'), dock = document.querySelector('.dock');
  if (first && dock && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      dock.classList.toggle('show', !e[0].isIntersecting && e[0].boundingClientRect.top < 0);
    }).observe(first);
  }

  // "Gửi cho đồng nghiệp": the system share sheet (Zalo, Messenger, Mail…), or copy the link.
  document.querySelectorAll('[data-share]').forEach(function (b) {
    var status = b.parentElement.parentElement.querySelector('.share-status');
    b.hidden = false;
    b.addEventListener('click', function () {
      var url = document.querySelector('link[rel=canonical]').href, text = b.getAttribute('data-share');
      if (navigator.share) { navigator.share({ title: document.title, text: text, url: url }).catch(function () {}); return; }
      var done = function (ok) { status.textContent = ok ? 'Đã chép liên kết. Thầy cô dán vào Zalo hoặc nhóm chuyên môn.' : url; };
      if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url).then(function () { done(true); }, function () { done(false); });
      else done(false);
    });
  });
})();
