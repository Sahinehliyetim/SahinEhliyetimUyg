(function () {
  const dark = localStorage.getItem("theme") === "true";
  document.body.classList.toggle("dark", dark);
  if (document.documentElement) document.documentElement.classList.toggle("dark", dark);

  if (!document.getElementById("seh-premium-theme-sync")) {
    const style = document.createElement("style");
    style.id = "seh-premium-theme-sync";
    style.textContent = `
      body.dark {
        --bg: #11110f !important; --card: #191916 !important;
        --surface: #191916 !important; --surface-2: #24231e !important;
        --text: #f7f6ef !important; --muted: #aaa89e !important;
        --line: #39372d !important; --shadow: 0 14px 38px rgba(0,0,0,.32) !important;
      }
      html.dark, body.dark, body.dark .container {
        background: #11110f !important; color: #f7f6ef !important;
      }
      body.dark .app-header {
        background: linear-gradient(135deg,#29271f,#191916) !important;
        color: #f4c430 !important; border-color: rgba(244,196,48,.22) !important;
      }
      body.dark .app-title, body.dark .header h2 { color: #f4c430 !important; }
      body.dark .header, body.dark .test-btn, body.dark .lock-box {
        background: #1b1b17 !important; color: #f7f6ef !important;
        border-color: #39372d !important; box-shadow: 0 10px 28px rgba(0,0,0,.28) !important;
      }
      body.dark .header p, body.dark .lock-box p { color: #aaa89e !important; }
      body.dark .test-btn.completed {
        background: #173326 !important; border-color: #285f43 !important; color: #b5e8c8 !important;
      }
      body.dark .back-btn { background: #24231e !important; color: #f4c430 !important; border: 1px solid #494532 !important; }
      body.dark .bottom-nav { background: rgba(25,25,22,.97) !important; border-color: rgba(244,196,48,.22) !important; }
      body.dark .bottom-nav button { color: #aaa89e !important; }
      body.dark .bottom-nav button.active, body.dark .bottom-nav .premium-btn { color: #f4c430 !important; }
      body.dark .premium-modal, body.dark .premium-box-modern, body.dark .choice-card,
      body.dark .modal-content, body.dark .popup, body.dark .popup-content {
        background: #1b1b17 !important; color: #f7f6ef !important; border-color: #39372d !important;
      }
      body.dark .premium-box-modern p, body.dark .choice-card p, body.dark .modal-content p { color: #aaa89e !important; }
    `;
    (document.head || document.documentElement).appendChild(style);
  }
})();
