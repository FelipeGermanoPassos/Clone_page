(() => {
  const qs = (s, r = document) => r.querySelector(s);
  const qsa = (s, r = document) => Array.from(r.querySelectorAll(s));

  const navToggle = qs(".nav-toggle");
  const mobileMenu = qs("#mobile-menu");
  let menuOpen = false;

  const setMenuState = (open) => {
    menuOpen = open;
    if (!mobileMenu) return;
    if (open) {
      mobileMenu.hidden = false;
      mobileMenu.classList.add("open");
      navToggle?.setAttribute("aria-expanded", "true");
      document.documentElement.style.overflow = "hidden";
    } else {
      mobileMenu.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
      document.documentElement.style.overflow = "";
      // Delay hiding to allow animation out
      setTimeout(() => {
        if (!menuOpen) mobileMenu.hidden = true;
      }, 200);
    }
  };

  navToggle?.addEventListener("click", () => setMenuState(!menuOpen));

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuOpen) setMenuState(false);
  });

  // Close when clicking outside
  mobileMenu?.addEventListener("click", (e) => {
    if (e.target === mobileMenu) setMenuState(false);
  });

  // Improve focus visibility for keyboard users
  let hadKeyboardEvent = false;
  const setFocusVisible = () =>
    document.documentElement.classList.add("focus-visible");
  const removeFocusVisible = () =>
    document.documentElement.classList.remove("focus-visible");
  document.addEventListener("keydown", (e) => {
    hadKeyboardEvent = true;
    if (
      e.key === "Tab" ||
      e.key === "ArrowUp" ||
      e.key === "ArrowDown" ||
      e.key === "ArrowLeft" ||
      e.key === "ArrowRight"
    ) {
      setFocusVisible();
    }
  });
  document.addEventListener("mousedown", () => {
    if (hadKeyboardEvent) {
      hadKeyboardEvent = false;
      removeFocusVisible();
    }
  });
})();
