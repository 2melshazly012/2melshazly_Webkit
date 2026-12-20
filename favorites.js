(function () {
  var key = "theMZFavorites";

  function list() {
    try {
      var items = JSON.parse(localStorage.getItem(key) || "[]");
      return items.filter(function (item) { return item && typeof item.url === "string"; });
    } catch (e) { return []; }
  }

  window.MZFavorites = {
    list: list,
    has: function (url) {
      return list().some(function (item) { return item.url === url; });
    },
    toggle: function (item) {
      var items = list(), index = items.findIndex(function (saved) { return saved.url === item.url; });
      if (index >= 0) items.splice(index, 1);
      else items.push({
        name: item.name,
        url: item.url,
        image: item.image || "",
        group: item.group || "",
        method: item.method || "payload",
        kind: item.kind || "tools"
      });
      try { localStorage.setItem(key, JSON.stringify(items)); } catch (e) {}
      return index < 0;
    }
  };
})();
