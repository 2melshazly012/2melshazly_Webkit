(function(){
  var ps4 = /PlayStation 4/i.test(navigator.userAgent);
  if (!ps4) return;
  if (location.protocol === 'http:') { window.name = ''; return; }
  var attempted = window.name === 'theMZHttpAttempted' || /(?:\?|&)mzHttpAttempt=1(?:&|$)/.test(location.search);
  if (attempted) { window.mzHttpUnavailable = true; return; }
  if (localStorage.getItem('theMZHttpChoice') === 'stayHttps') { window.mzHttpsChosen = true; return; }
  if (confirm('This PS4 payload host uses local HTTP payload loaders. HTTPS can block them. Switch this page to HTTP?')) {
    window.name = 'theMZHttpAttempted';
    var parts = location.href.split('#');
    var base = parts[0].replace(/^https:/i, 'http:');
    base += (base.indexOf('?') === -1 ? '?' : '&') + 'mzHttpAttempt=1';
    location.replace(base + (parts.length > 1 ? '#' + parts.slice(1).join('#') : ''));
  } else {
    localStorage.setItem('theMZHttpChoice', 'stayHttps');
    window.mzHttpsChosen = true;
  }
})();
