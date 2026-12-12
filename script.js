(() => {
  const img = document.getElementById("avatar-img");
  const fallback = document.getElementById("avatar-fallback");

  if (!img || !fallback) return;

  const showFallback = () => {
    img.hidden = true;
    fallback.hidden = false;
  };

  img.addEventListener("error", showFallback, { once: true });

  // Catch images that already failed before the script executed
  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
})();
