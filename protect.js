(function () {
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });

  ["copy", "cut"].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
      e.preventDefault();
    });
  });

  document.addEventListener("dragstart", function (e) {
    if (e.target.tagName === "IMG") e.preventDefault();
  });

  document.addEventListener("keydown", function (e) {
    var key = e.key ? e.key.toUpperCase() : "";
    var blockCombo =
      key === "F12" ||
      ((e.ctrlKey || e.metaKey) && e.shiftKey && (key === "I" || key === "J" || key === "C")) ||
      ((e.ctrlKey || e.metaKey) && key === "U");
    if (blockCombo) e.preventDefault();
  });
})();
