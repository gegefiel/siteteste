(function () {
  try {
    var ALLOWED_HOSTS = ["vigorboost.men","www.vigorboost.men"];
    var host = (window.location && window.location.hostname || '').toLowerCase();
    var isLocalPreview = host === 'localhost' || host === '127.0.0.1' || host === '' || host.endsWith('.local');
    var isAllowed = isLocalPreview || ALLOWED_HOSTS.indexOf(host) !== -1;
    if (isAllowed) return; // domínio real: não faz nada

    var REAL_LINKS = {
      "1": "https://order.wealthpay.io/xbhdoacvt16u?hid=b2lkPW9mZl8yMjc4OTkxJmFpZD1hZmZfNDAyMzczMSZ1aWQ9YmxfMDMzMDE3Ng%3D%3D&affid=aff_4023731"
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
