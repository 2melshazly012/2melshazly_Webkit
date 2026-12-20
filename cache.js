(function () {
  function updateCache() {
    var button = document.getElementById("cacheUpdateBtn") || document.getElementById("reload");
    if (button) {
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      button.innerHTML = "⟳ Updating page...";
    }

    try { localStorage.removeItem("theMZKitCacheReady"); } catch (e) {}
    location.href = "cache.html?update=" + new Date().getTime();
  }

  window.updateSiteCache = updateCache;
  var button = document.getElementById("cacheUpdateBtn");
  if (button) button.onclick = updateCache;
})();
