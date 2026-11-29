(function () {
  if (window.__sahinCopyProtectionLoaded) return;
  window.__sahinCopyProtectionLoaded = true;

  const style = document.createElement("style");
  style.id = "sahin-global-copy-protection";
  style.textContent = `
    html, body, body * {
      -webkit-user-select: none !important;
      -moz-user-select: none !important;
      -ms-user-select: none !important;
      user-select: none !important;
      -webkit-touch-callout: none !important;
    }
    input, textarea, [contenteditable="true"], [contenteditable=""] {
      -webkit-user-select: text !important;
      -moz-user-select: text !important;
      -ms-user-select: text !important;
      user-select: text !important;
    }
    img, svg { -webkit-user-drag: none !important; user-drag: none !important; }
  `;
  (document.head || document.documentElement).appendChild(style);

  ["contextmenu", "copy", "cut", "dragstart", "selectstart"].forEach(function (type) {
    document.addEventListener(type, function (event) {
      event.preventDefault();
      event.stopPropagation();
    }, true);
  });
})();
