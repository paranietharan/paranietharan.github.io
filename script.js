(() => {
  const img = document.getElementById("avatar-img");
  const fallback = document.getElementById("avatar-fallback");

  if (img && fallback) {
    const showFallback = () => {
      img.hidden = true;
      fallback.hidden = false;
    };

    img.addEventListener("error", showFallback, { once: true });

    // Catch images that already failed before the script executed
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  }

  const liveStatus = document.getElementById("live-status");
  const announce = (message) => {
    if (!liveStatus) return;
    liveStatus.textContent = "";
    requestAnimationFrame(() => {
      liveStatus.textContent = message;
    });
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const flashCopied = (button, onLabelReset) => {
    button.classList.add("is-copied");
    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(() => {
      button.classList.remove("is-copied");
      if (onLabelReset) onLabelReset();
    }, 1800);
  };

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      if (!value) return;
      try {
        await copyText(value);
        flashCopied(button);
        announce(`Copied ${value} to clipboard.`);
      } catch {
        announce("Unable to copy to clipboard.");
      }
    });
  });

  const shareBtn = document.getElementById("share-btn");
  if (shareBtn) {
    const shareUrl = "https://paranietharan.github.io/";
    const labelEl = shareBtn.querySelector(".action-label");

    shareBtn.addEventListener("click", async () => {
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Paranietharan | Business Card",
            url: shareUrl,
          });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      try {
        await copyText(shareUrl);
        if (labelEl) labelEl.textContent = "Copied";
        flashCopied(shareBtn, () => {
          if (labelEl) labelEl.textContent = "Share";
        });
        announce("Copied business card link to clipboard.");
      } catch {
        announce("Unable to share link.");
      }
    });
  }

  const qrModal = document.getElementById("qr-modal");
  const qrTrigger = document.getElementById("qr-trigger");
  const qrExpandBtn = document.getElementById("qr-expand-btn");
  const qrModalClose = document.getElementById("qr-modal-close");

  if (qrModal && typeof qrModal.showModal === "function") {
    const openModal = () => {
      if (!qrModal.open) {
        qrModal.showModal();
      }
    };

    const closeModal = () => {
      if (qrModal.open) {
        qrModal.close();
      }
    };

    if (qrTrigger) qrTrigger.addEventListener("click", openModal);
    if (qrExpandBtn) qrExpandBtn.addEventListener("click", openModal);
    if (qrModalClose) qrModalClose.addEventListener("click", closeModal);

    qrModal.addEventListener("click", (event) => {
      if (event.target === qrModal) {
        closeModal();
      }
    });
  }

  const bcard = document.getElementById("bcard");
  const canMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (bcard && canMotion.matches && canHover.matches) {
    const maxTilt = 3.5;

    bcard.addEventListener("pointermove", (event) => {
      const rect = bcard.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;
      const tiltY = (relX - 0.5) * maxTilt * 2;
      const tiltX = (0.5 - relY) * maxTilt * 2;

      bcard.classList.add("is-tilting");
      bcard.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      bcard.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      bcard.style.setProperty("--sheen-x", `${(relX * 100).toFixed(1)}%`);
      bcard.style.setProperty("--sheen-y", `${(relY * 100).toFixed(1)}%`);
    });

    const resetTilt = () => {
      bcard.classList.remove("is-tilting");
      bcard.style.setProperty("--tilt-x", "0deg");
      bcard.style.setProperty("--tilt-y", "0deg");
    };

    bcard.addEventListener("pointerleave", resetTilt);
    bcard.addEventListener("pointercancel", resetTilt);
  }
})();
