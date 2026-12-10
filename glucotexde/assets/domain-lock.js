(function () {
  try {
    var ALLOWED_HOSTS = ["glucotex-deutschland.site","www.glucotex-deutschland.site"];
    var host = (window.location && window.location.hostname || '').toLowerCase();
    var isLocalPreview = host === 'localhost' || host === '127.0.0.1' || host === '' || host.endsWith('.local');
    var isAllowed = isLocalPreview || ALLOWED_HOSTS.indexOf(host) !== -1;
    if (isAllowed) return; // domínio real: não faz nada

    var REAL_LINKS = {
      "1": "https://www.klickzoid.com/FR6NFMX/8HX4736/?uid=14884"
    };

    document.addEventListener('click', function (e) {
      try {
        var target = e.target;
        if (!target || !target.closest) return;
        var link = target.closest('a[data-offer]');
        if (!link) return;
        var realUrl = REAL_LINKS[link.getAttribute('data-offer')];
        if (!realUrl) return;
        e.preventDefault();
        e.stopPropagation();
        window.open(realUrl, '_blank', 'noopener');
      } catch (innerErr) { /* nunca quebra a página */ }
    }, true);
  } catch (err) { /* nunca quebra a página */ }
})();
