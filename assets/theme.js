// Mega Menu Functionality
class MegaMenu {
  constructor() {
    this.init();
  }

  init() {
    this.setupMegaMenu();
    this.setupMobileMenu();
    this.setupAccessibility();
  }

  setupMegaMenu() {
    const megaMenuItems = document.querySelectorAll('.has-mega-menu');
    
    megaMenuItems.forEach(item => {
      const link = item.querySelector('.nav-link');
      const megaMenu = item.querySelector('.mega-menu');
      
      if (!link || !megaMenu) return;

      let hoverTimeout;

      // Desktop hover behavior
      item.addEventListener('mouseenter', () => {
        clearTimeout(hoverTimeout);
        link.setAttribute('aria-expanded', 'true');
        this.showMegaMenu(megaMenu);
      });

      item.addEventListener('mouseleave', () => {
        hoverTimeout = setTimeout(() => {
          link.setAttribute('aria-expanded', 'false');
          this.hideMegaMenu(megaMenu);
        }, 100);
      });

      // Mobile touch behavior
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          const isExpanded = link.getAttribute('aria-expanded') === 'true';
          
          if (isExpanded) {
            this.hideMegaMenu(megaMenu);
            link.setAttribute('aria-expanded', 'false');
          } else {
            this.showMegaMenu(megaMenu);
            link.setAttribute('aria-expanded', 'true');
          }
        }
      });
    });

    // Close mega menus when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.has-mega-menu')) {
        this.hideAllMegaMenus();
      }
    });

    // Close mega menus on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.hideAllMegaMenus();
      }
    });
  }

  setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const header = document.querySelector('.store-header');
    
    if (!mobileToggle) return;

    mobileToggle.addEventListener('click', () => {
      this.toggleMobileMenu();
    });

    // Create mobile menu if it doesn't exist
    this.createMobileMenu();
  }

  createMobileMenu() {
    const existingMobileNav = document.querySelector('.mobile-nav');
    if (existingMobileNav) return;

    const headerNav = document.querySelector('.header-nav');
    if (!headerNav) return;

    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    mobileNav.innerHTML = `
      <button class="mobile-nav-close" aria-label="Close mobile menu">&times;</button>
      <ul class="mobile-nav-links"></ul>
    `;

    const mobileNavLinks = mobileNav.querySelector('.mobile-nav-links');
    const navItems = headerNav.querySelectorAll('.nav-item');

    navItems.forEach(item => {
      const link = item.querySelector('.nav-link');
      const megaMenu = item.querySelector('.mega-menu');
      
      const li = document.createElement('li');
      li.innerHTML = `<a href="${link.href}">${link.textContent.trim()}</a>`;
      
      if (megaMenu) {
        const subMenu = document.createElement('div');
        subMenu.className = 'mobile-sub-menu';
        
        const megaMenuLinks = megaMenu.querySelectorAll('.mega-menu-sublinks a');
        megaMenuLinks.forEach(subLink => {
          const subA = document.createElement('a');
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
    const overlay = document.createElement('div');
    overlay.className = 'mobile-nav-overlay';
    document.body.appendChild(overlay);

    // Setup close functionality
    const closeBtn = mobileNav.querySelector('.mobile-nav-close');
    closeBtn.addEventListener('click', () => this.closeMobileMenu());
    overlay.addEventListener('click', () => this.closeMobileMenu());
  }

  toggleMobileMenu() {
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.mobile-nav-overlay');
    
    if (mobileNav && overlay) {
      mobileNav.classList.toggle('active');
      overlay.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    }
  }

  closeMobileMenu() {
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.mobile-nav-overlay');
    
    if (mobileNav && overlay) {
      mobileNav.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  showMegaMenu(megaMenu) {
    megaMenu.style.opacity = '1';
    megaMenu.style.visibility = 'visible';
    megaMenu.style.transform = window.innerWidth > 768 ? 
      'translateY(0)' : 'none';
  }

  hideMegaMenu(megaMenu) {
    megaMenu.style.opacity = '0';
    megaMenu.style.visibility = 'hidden';
    megaMenu.style.transform = window.innerWidth > 768 ? 
      'translateY(-10px)' : 'none';
  }

  hideAllMegaMenus() {
    const megaMenus = document.querySelectorAll('.mega-menu');
    const navLinks = document.querySelectorAll('.has-mega-menu .nav-link');
    
    megaMenus.forEach(menu => this.hideMegaMenu(menu));
    navLinks.forEach(link => link.setAttribute('aria-expanded', 'false'));
  }

  setupAccessibility() {
    // Keyboard navigation for mega menus
    const navLinks = document.querySelectorAll('.has-mega-menu .nav-link');
    
    navLinks.forEach(link => {
      link.addEventListener('keydown', (e) => {
        const megaMenu = link.parentElement.querySelector('.mega-menu');
        
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const isExpanded = link.getAttribute('aria-expanded') === 'true';
          
          if (isExpanded) {
            this.hideMegaMenu(megaMenu);
            link.setAttribute('aria-expanded', 'false');
          } else {
            this.showMegaMenu(megaMenu);
            link.setAttribute('aria-expanded', 'true');
            // Focus first link in mega menu
            const firstLink = megaMenu.querySelector('a');
            if (firstLink) firstLink.focus();
          }
        }
      });
    });

    // Tab navigation within mega menus
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const focusedElement = document.activeElement;
        const megaMenu = focusedElement.closest('.mega-menu');
        
        if (megaMenu) {
          const focusableElements = megaMenu.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])');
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

// Initialize mega menu when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new MegaMenu();
});

// Handle window resize
window.addEventListener('resize', () => {
  const mobileNav = document.querySelector('.mobile-nav');
  const overlay = document.querySelector('.mobile-nav-overlay');
  
  if (window.innerWidth > 768 && mobileNav && overlay) {
    mobileNav.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Smooth scrolling for internal links
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (link && link.getAttribute('href') !== '#') {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
});