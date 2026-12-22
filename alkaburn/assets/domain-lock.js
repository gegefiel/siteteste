(function () {
  try {
    var ALLOWED_HOSTS = ["us-alkaburn.site","www.us-alkaburn.site"];
    var host = (window.location && window.location.hostname || '').toLowerCase();
    var isLocalPreview = host === 'localhost' || host === '127.0.0.1' || host === '' || host.endsWith('.local');
    var isAllowed = isLocalPreview || ALLOWED_HOSTS.indexOf(host) !== -1;
    if (isAllowed) return; // domínio real: não faz nada

    var REAL_LINKS = {
      "1": "https://buygoods.com/secure/checkout.html?account_id=12994&product_codename=PP_AKB2UNITS_AFF&redirect=aHR0cHM6Ly9pbXByb3ZpbmdvdXJoZWFsdGguY29tL2FrYi1hZmYtYnV5LXVwMS8=&aff_id=154&subid5=b2lkPW9mZl83MTM5MDk0JmFpZD1hZmZfNDAyMzczMSZ1aWQ9YmxfMTkyNDUwNg%3D%3D",
      "2": "https://buygoods.com/secure/checkout.html?account_id=12994&product_codename=PP_AKB6UNITS_AFF&redirect=aHR0cHM6Ly9pbXByb3ZpbmdvdXJoZWFsdGguY29tL2FrYi1hZmYtYnV5LXVwMS8=&aff_id=154&subid5=b2lkPW9mZl83MTM5MDk0JmFpZD1hZmZfNDAyMzczMSZ1aWQ9YmxfMzQ5OTk0Ng%3D%3D",
      "3": "https://buygoods.com/secure/checkout.html?account_id=12994&product_codename=PP_AKB3UNITS_AFF&redirect=aHR0cHM6Ly9pbXByb3ZpbmdvdXJoZWFsdGguY29tL2FrYi1hZmYtYnV5LXVwMS8=&aff_id=154&subid5=b2lkPW9mZl83MTM5MDk0JmFpZD1hZmZfNDAyMzczMSZ1aWQ9YmxfNjU4Njk0Mw%3D%3D"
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
