(() => {
  const config = window.YYX_SITE_CONFIG || {};
  const downloadUrl = config.downloadUrl || "./downloads/2.exe";

  document.querySelectorAll("[data-download-link]").forEach((link) => {
    link.href = downloadUrl;
  });

  document.querySelectorAll("[data-version]").forEach((node) => {
    node.textContent = config.version || "2.0";
  });

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
})();
