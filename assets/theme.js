// Mega Menu Functionality
class MegaMenu {
  constructor() {
    this.init();
  }

  init() {
    this.setupMegaMenu();
    this.setupDrawerMenu();
    this.setupMobileMenu();
    this.setupAccessibility();
  }

  setupMegaMenu() {
    const megaMenuItems = document.querySelectorAll(
      ".has-mega-menu:not(.has-drawer-menu)"
    );

    megaMenuItems.forEach((item) => {
      const link = item.querySelector(".nav-link");
      const megaMenu = item.querySelector(".mega-menu");

      if (!link || !megaMenu) return;

      let hoverTimeout;

      // Desktop hover behavior
      item.addEventListener("mouseenter", () => {
        clearTimeout(hoverTimeout);
        link.setAttribute("aria-expanded", "true");
        this.showMegaMenu(megaMenu);
      });

      item.addEventListener("mouseleave", () => {
        hoverTimeout = setTimeout(() => {
          link.setAttribute("aria-expanded", "false");
          this.hideMegaMenu(megaMenu);
        }, 100);
      });

      // Mobile touch behavior
      link.addEventListener("click", (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          const isExpanded = link.getAttribute("aria-expanded") === "true";

          if (isExpanded) {
            this.hideMegaMenu(megaMenu);
            link.setAttribute("aria-expanded", "false");
          } else {
            this.showMegaMenu(megaMenu);
            link.setAttribute("aria-expanded", "true");
          }
        }
      });
    });

    // Close mega menus when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".has-mega-menu")) {
        this.hideAllMegaMenus();
      }
    });

    // Close mega menus on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.hideAllMegaMenus();
        this.closeAllDrawers();
      }
    });
  }

  setupDrawerMenu() {
    const drawerMenuItems = document.querySelectorAll(".has-drawer-menu");

    drawerMenuItems.forEach((item) => {
      const link = item.querySelector(".nav-link");
      const drawerMenu = item.querySelector(".drawer-mega-menu");
      const overlay = item.querySelector(".drawer-overlay");

      if (!link || !drawerMenu || !overlay) return;

      let hoverTimeout;

      // Desktop hover behavior
      item.addEventListener("mouseenter", () => {
        clearTimeout(hoverTimeout);
        this.openDrawer(drawerMenu, overlay);
        link.setAttribute("aria-expanded", "true");
      });

      item.addEventListener("mouseleave", () => {
        hoverTimeout = setTimeout(() => {
          this.closeDrawer(drawerMenu, overlay);
          link.setAttribute("aria-expanded", "false");
        }, 100);
      });

      // Keep drawer open when hovering over it
      drawerMenu.addEventListener("mouseenter", () => {
        clearTimeout(hoverTimeout);
      });

      drawerMenu.addEventListener("mouseleave", () => {
        this.closeDrawer(drawerMenu, overlay);
        link.setAttribute("aria-expanded", "false");
      });

      // Mobile touch behavior
      link.addEventListener("click", (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          const isOpen = drawerMenu.classList.contains("active");

          if (isOpen) {
            this.closeDrawer(drawerMenu, overlay);
            link.setAttribute("aria-expanded", "false");
          } else {
            this.openDrawer(drawerMenu, overlay);
            link.setAttribute("aria-expanded", "true");
          }
        }
      });

      // Close button functionality
      const closeBtn = drawerMenu.querySelector(".drawer-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          this.closeDrawer(drawerMenu, overlay);
          link.setAttribute("aria-expanded", "false");
        });
      }

      // Overlay click to close
      overlay.addEventListener("click", () => {
        this.closeDrawer(drawerMenu, overlay);
        link.setAttribute("aria-expanded", "false");
      });

      // Setup expandable menu items
      this.setupExpandableMenus(drawerMenu);
    });
  }

  setupExpandableMenus(drawerMenu) {
    const expandTogbles = drawerMenu.querySelectorAll(".expand-toggle");

    expandTogbles.forEach((toggle) => {
      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        const submenu = toggle.parentElement.nextElementSibling;
        const isExpanded = toggle.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
          toggle.setAttribute("aria-expanded", "false");
          submenu.classList.remove("expanded");
        } else {
          toggle.setAttribute("aria-expanded", "true");
          submenu.classList.add("expanded");
        }
      });
    });
  }

  openDrawer(drawer, overlay) {
    drawer.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  closeDrawer(drawer, overlay) {
    drawer.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeAllDrawers() {
    const activeDrawers = document.querySelectorAll(".drawer-mega-menu.active");
    const activeOverlays = document.querySelectorAll(".drawer-overlay.active");
    const drawerLinks = document.querySelectorAll(".has-drawer-menu .nav-link");

    activeDrawers.forEach((drawer) => drawer.classList.remove("active"));
    activeOverlays.forEach((overlay) => overlay.classList.remove("active"));
    drawerLinks.forEach((link) => link.setAttribute("aria-expanded", "false"));
    document.body.style.overflow = "";
  }

  setupMobileMenu() {
    const mobileToggle = document.querySelector(".mobile-menu-toggle");
    const header = document.querySelector(".store-header");

    if (!mobileToggle) return;

    mobileToggle.addEventListener("click", () => {
      this.toggleMobileMenu();
    });

    // Create mobile menu if it doesn't exist
    this.createMobileMenu();
  }

  createMobileMenu() {
    const existingMobileNav = document.querySelector(".mobile-nav");
    if (existingMobileNav) return;

    const headerNav = document.querySelector(".header-nav");
    if (!headerNav) return;

    const mobileNav = document.createElement("div");
    mobileNav.className = "mobile-nav";
    mobileNav.innerHTML = `
      <button class="mobile-nav-close" aria-label="Close mobile menu">&times;</button>
      <ul class="mobile-nav-links"></ul>
    `;

    const mobileNavLinks = mobileNav.querySelector(".mobile-nav-links");
    const navItems = headerNav.querySelectorAll(".nav-item");

    navItems.forEach((item) => {
      const link = item.querySelector(".nav-link");
      const megaMenu = item.querySelector(".mega-menu");

      const li = document.createElement("li");
      li.innerHTML = `<a href="${link.href}">${link.textContent.trim()}</a>`;

      if (megaMenu) {
        const subMenu = document.createElement("div");
        subMenu.className = "mobile-sub-menu";

        const megaMenuLinks = megaMenu.querySelectorAll(
          ".mega-menu-sublinks a"
        );
        megaMenuLinks.forEach((subLink) => {
          const subA = document.createElement("a");
          subA.href = subLink.href;
          subA.textContent = subLink.textContent;
          subMenu.appendChild(subA);
        });

        li.appendChild(subMenu);
      }

      mobileNavLinks.appendChild(li);
    });

    document.body.appendChild(mobileNav);

    // Add overlay
    const overlay = document.createElement("div");
    overlay.className = "mobile-nav-overlay";
    document.body.appendChild(overlay);

    // Setup close functionality
    const closeBtn = mobileNav.querySelector(".mobile-nav-close");
    closeBtn.addEventListener("click", () => this.closeMobileMenu());
    overlay.addEventListener("click", () => this.closeMobileMenu());
  }

  toggleMobileMenu() {
    const mobileNav = document.querySelector(".mobile-nav");
    const overlay = document.querySelector(".mobile-nav-overlay");

    if (mobileNav && overlay) {
      mobileNav.classList.toggle("active");
      overlay.classList.toggle("active");
      document.body.style.overflow = mobileNav.classList.contains("active")
        ? "hidden"
        : "";
    }
  }

  closeMobileMenu() {
    const mobileNav = document.querySelector(".mobile-nav");
    const overlay = document.querySelector(".mobile-nav-overlay");

    if (mobileNav && overlay) {
      mobileNav.classList.remove("active");
      overlay.classList.remove("active");
      document.body.style.overflow = "";
    }
  }

  showMegaMenu(megaMenu) {
    megaMenu.style.opacity = "1";
    megaMenu.style.visibility = "visible";
    megaMenu.style.transform =
      window.innerWidth > 768 ? "translateY(0)" : "none";
  }

  hideMegaMenu(megaMenu) {
    megaMenu.style.opacity = "0";
    megaMenu.style.visibility = "hidden";
    megaMenu.style.transform =
      window.innerWidth > 768 ? "translateY(-10px)" : "none";
  }

  hideAllMegaMenus() {
    const megaMenus = document.querySelectorAll(".mega-menu");
    const navLinks = document.querySelectorAll(
      ".has-mega-menu:not(.has-drawer-menu) .nav-link"
    );

    megaMenus.forEach((menu) => this.hideMegaMenu(menu));
    navLinks.forEach((link) => link.setAttribute("aria-expanded", "false"));
  }

  setupAccessibility() {
    // Keyboard navigation for mega menus
    const navLinks = document.querySelectorAll(
      ".has-mega-menu:not(.has-drawer-menu) .nav-link"
    );

    navLinks.forEach((link) => {
      link.addEventListener("keydown", (e) => {
        const megaMenu = link.parentElement.querySelector(".mega-menu");

        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const isExpanded = link.getAttribute("aria-expanded") === "true";

          if (isExpanded) {
            this.hideMegaMenu(megaMenu);
            link.setAttribute("aria-expanded", "false");
          } else {
            this.showMegaMenu(megaMenu);
            link.setAttribute("aria-expanded", "true");
            // Focus first link in mega menu
            const firstLink = megaMenu.querySelector("a");
            if (firstLink) firstLink.focus();
          }
        }
      });
    });

    // Keyboard navigation for drawer menus
    const drawerLinks = document.querySelectorAll(".has-drawer-menu .nav-link");

    drawerLinks.forEach((link) => {
      link.addEventListener("keydown", (e) => {
        const drawerMenu =
          link.parentElement.querySelector(".drawer-mega-menu");
        const overlay = link.parentElement.querySelector(".drawer-overlay");

        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const isExpanded = link.getAttribute("aria-expanded") === "true";

          if (isExpanded) {
            this.closeDrawer(drawerMenu, overlay);
            link.setAttribute("aria-expanded", "false");
          } else {
            this.openDrawer(drawerMenu, overlay);
            link.setAttribute("aria-expanded", "true");
            // Focus first link in drawer
            const firstLink = drawerMenu.querySelector("a");
            if (firstLink) firstLink.focus();
          }
        }
      });
    });

    // Tab navigation within mega menus and drawers
    document.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        const focusedElement = document.activeElement;
        const container = focusedElement.closest(
          ".mega-menu, .drawer-mega-menu"
        );

        if (container) {
          const focusableElements = container.querySelectorAll(
            'a, button, [tabindex]:not([tabindex="-1"])'
          );
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (e.shiftKey && focusedElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          } else if (!e.shiftKey && focusedElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    });
  }
}

// Product Metafields Functionality
class ProductMetafields {
  constructor() {
    this.init();
  }

  init() {
    this.setupMetafieldToggles();
  }

  setupMetafieldToggles() {
    const metafieldToggles = document.querySelectorAll(".metafield-toggle");

    metafieldToggles.forEach((toggle) => {
      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        this.toggleMetafield(toggle);
      });

      // Keyboard support
      toggle.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.toggleMetafield(toggle);
        }
      });
    });
  }

  toggleMetafield(toggle) {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    const content = toggle.nextElementSibling;

    if (isExpanded) {
      // Collapse
      toggle.setAttribute("aria-expanded", "false");
      content.classList.remove("expanded");
    } else {
      // Expand
      toggle.setAttribute("aria-expanded", "true");
      content.classList.add("expanded");
    }
  }
}

// Initialize mega menu when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new MegaMenu();
  new ProductMetafields();
});

// Handle window resize
window.addEventListener("resize", () => {
  const mobileNav = document.querySelector(".mobile-nav");
  const overlay = document.querySelector(".mobile-nav-overlay");

  if (window.innerWidth > 768 && mobileNav && overlay) {
    mobileNav.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  // Close drawers on resize
  if (window.innerWidth > 768) {
    const megaMenuInstance = new MegaMenu();
    megaMenuInstance.closeAllDrawers();
  }
});

// Smooth scrolling for internal links
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (link && link.getAttribute("href") !== "#") {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }
});
