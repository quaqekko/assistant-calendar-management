document.addEventListener('DOMContentLoaded', () => {
  const mobileToggle = document.querySelector('[data-mobile-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');
  const submenuParents = document.querySelectorAll('.has-submenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('mobile-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  submenuParents.forEach((item) => {
    const trigger = item.querySelector('[data-submenu-trigger]');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !item.classList.contains('open');
      submenuParents.forEach((other) => other.classList.remove('open'));
      item.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', (e) => {
    submenuParents.forEach((item) => {
      if (!item.contains(e.target)) {
        item.classList.remove('open');
        const trigger = item.querySelector('[data-submenu-trigger]');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Interactive preview tab switcher on homepage
  const mockTabs = document.querySelectorAll('[data-mock-tab]');
  const mockPanels = document.querySelectorAll('[data-mock-panel]');
  mockTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-mock-tab');
      mockTabs.forEach((t) => t.classList.toggle('active', t === tab));
      mockPanels.forEach((p) => {
        p.style.display = p.getAttribute('data-mock-panel') === target ? 'block' : 'none';
      });
    });
  });
});
