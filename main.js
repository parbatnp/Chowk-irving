/* ========================================
   CHOWK IRVING — Main JavaScript
   Tab system, mobile nav, scroll effects
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Nav Toggle ---
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Header scroll effect ---
  const header = document.getElementById('site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  // --- Generic Tab System ---
  // Handles all tab groups on the page (menu tabs, sub-tabs, FAQ tabs)
  function initTabs(tablistSelector, panelParent) {
    const tabButtons = document.querySelectorAll(tablistSelector);
    if (!tabButtons.length) return;

    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const panelId = btn.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        if (!panel) return;

        // Find sibling tabs (within the same tablist)
        const tablist = btn.closest('[role="tablist"]');
        if (!tablist) return;

        const siblingBtns = tablist.querySelectorAll('[role="tab"]');
        const siblingPanels = [];

        siblingBtns.forEach(sib => {
          sib.classList.remove('active');
          sib.setAttribute('aria-selected', 'false');
          const sibPanel = document.getElementById(sib.getAttribute('aria-controls'));
          if (sibPanel) {
            sibPanel.classList.remove('active');
            sibPanel.hidden = true;
            siblingPanels.push(sibPanel);
          }
        });

        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        panel.classList.add('active');
        panel.hidden = false;
      });
    });
  }

  // Initialize all tab systems
  initTabs('.tab-btn');
  initTabs('.sub-tab-btn');
  initTabs('.faq-tab-btn');
});
