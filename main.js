/**
 * MainCrafts Landing Page JavaScript
 * Handles Navigation, Dropdowns, Mobile Drawer, Modals & Form Submission.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const navbarHeader = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const servicesDropdownToggle = document.getElementById('servicesDropdownToggle');
  const servicesDropdownParent = servicesDropdownToggle ? servicesDropdownToggle.closest('.nav-item.dropdown') : null;
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Modals
  const contactModal = document.getElementById('contactModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const contactForm = document.getElementById('contactForm');
  const modalSuccess = document.getElementById('modalSuccess');
  const closeSuccessBtn = document.getElementById('closeSuccessBtn');

  // Privacy & Terms Modal
  const infoModal = document.getElementById('infoModal');
  const closeInfoModalBtn = document.getElementById('closeInfoModalBtn');
  const infoModalTitle = document.getElementById('infoModalTitle');
  const infoModalContent = document.getElementById('infoModalContent');
  const privacyLinks = [document.getElementById('privacyLink'), document.getElementById('privacyLinkBottom')];
  const termsLinks = [document.getElementById('termsLink'), document.getElementById('termsLinkBottom')];

  // 1. Scroll-triggered Navbar Header styling
  const handleScroll = () => {
    if (window.scrollY > 30) {
      navbarHeader.classList.add('scrolled');
    } else {
      navbarHeader.classList.remove('scrolled');
    }

    // Active Section Link Highlighting
    const sections = document.querySelectorAll('section[id], footer[id]');
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-menu a[href*='${sectionId}']`);

      if (targetNavLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetNavLink.classList.add('active');
        } else {
          targetNavLink.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // 2. Mobile Menu Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('mobile-open');
      mobileToggle.classList.toggle('active', isOpen);

      const hamburgerIcon = mobileToggle.querySelector('.hamburger-icon');
      const closeIcon = mobileToggle.querySelector('.close-icon');

      if (isOpen) {
        hamburgerIcon.style.display = 'none';
        closeIcon.style.display = 'inline-block';
        document.body.style.overflow = 'hidden';
      } else {
        hamburgerIcon.style.display = 'inline-block';
        closeIcon.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  }

  // 3. Dropdown Menu Handling (Desktop & Mobile)
  if (servicesDropdownToggle && servicesDropdownParent) {
    // Toggle on click for mobile or touch devices
    servicesDropdownToggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        servicesDropdownParent.classList.toggle('mobile-expanded');
      }
    });
  }

  // Close Mobile Menu on Nav Item Click
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      // If not expanding mobile dropdown toggle
      if (href && href.startsWith('#') && !link.classList.contains('dropdown-toggle')) {
        if (navMenu.classList.contains('mobile-open')) {
          navMenu.classList.remove('mobile-open');
          document.body.style.overflow = '';
          const hamburgerIcon = mobileToggle.querySelector('.hamburger-icon');
          const closeIcon = mobileToggle.querySelector('.close-icon');
          if (hamburgerIcon && closeIcon) {
            hamburgerIcon.style.display = 'inline-block';
            closeIcon.style.display = 'none';
          }
        }
      }
    });
  });

  // Dropdown items close mobile nav menu when clicked
  const dropdownItems = document.querySelectorAll('.dropdown-item');
  dropdownItems.forEach((item) => {
    item.addEventListener('click', () => {
      if (navMenu.classList.contains('mobile-open')) {
        navMenu.classList.remove('mobile-open');
        document.body.style.overflow = '';
        const hamburgerIcon = mobileToggle.querySelector('.hamburger-icon');
        const closeIcon = mobileToggle.querySelector('.close-icon');
        if (hamburgerIcon && closeIcon) {
          hamburgerIcon.style.display = 'inline-block';
          closeIcon.style.display = 'none';
        }
      }
    });
  });

  // 4. Contact Modal Logic
  const openModal = () => {
    if (contactModal) {
      contactModal.classList.add('active');
      contactModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = () => {
    if (contactModal) {
      contactModal.classList.remove('active');
      contactModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      // Reset form after exit
      setTimeout(() => {
        if (contactForm) contactForm.style.display = 'flex';
        if (modalSuccess) modalSuccess.style.display = 'none';
        if (contactForm) contactForm.reset();
      }, 300);
    }
  };

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        closeModal();
      }
    });
  }

  // Handle Contact Form Submit
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Simulate submission
      contactForm.style.display = 'none';
      if (modalSuccess) modalSuccess.style.display = 'block';
    });
  }

  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', closeModal);
  }

  // 5. Info Modal Logic (Privacy Policy & Terms)
  const openInfoModal = (title, contentHtml) => {
    if (infoModal && infoModalTitle && infoModalContent) {
      infoModalTitle.textContent = title;
      infoModalContent.innerHTML = contentHtml;
      infoModal.classList.add('active');
      infoModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeInfoModal = () => {
    if (infoModal) {
      infoModal.classList.remove('active');
      infoModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  };

  if (closeInfoModalBtn) {
    closeInfoModalBtn.addEventListener('click', closeInfoModal);
  }

  if (infoModal) {
    infoModal.addEventListener('click', (e) => {
      if (e.target === infoModal) {
        closeInfoModal();
      }
    });
  }

  // Content for Privacy Policy & Terms
  const privacyContent = `
    <p><strong>Effective Date: January 1, 2025</strong></p>
    <p>At MainCrafts, we take your privacy seriously. This Privacy Policy details how we collect, use, and safeguard your personal information when using our website and services.</p>
    <p><strong>1. Data Collection:</strong> We collect information provided directly by you when submitting contact forms or requesting service demonstrations.</p>
    <p><strong>2. Data Usage:</strong> Your data is used exclusively to deliver digital services, communicate updates, and enhance platform security.</p>
    <p><strong>3. Security:</strong> All collected records are stored behind industry-standard TLS encryption protocols with zero unauthorized third-party sharing.</p>
  `;

  const termsContent = `
    <p><strong>Effective Date: January 1, 2025</strong></p>
    <p>By accessing or utilizing the MainCrafts platform, you agree to comply with and be bound by the following Terms of Service.</p>
    <p><strong>1. Intellectual Property:</strong> All content, designs, source code, and assets provided by MainCrafts remain the exclusive property of MainCrafts Inc.</p>
    <p><strong>2. User Conduct:</strong> You agree not to reverse engineer, disrupt, or attempt unauthorized access to any infrastructure hosted by MainCrafts.</p>
    <p><strong>3. Liability:</strong> MainCrafts provides services on an "as-is" basis and shall not be liable for indirect, incidental, or consequential damages.</p>
  `;

  privacyLinks.forEach((link) => {
    if (link) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openInfoModal('Privacy Policy', privacyContent);
      });
    }
  });

  termsLinks.forEach((link) => {
    if (link) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openInfoModal('Terms of Service', termsContent);
      });
    }
  });

  // ESC Key to close active modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeInfoModal();
    }
  });
});
