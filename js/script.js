/**
 * Walker Academy - Admission Portal Interactive Scripts
 * Provides responsive navigation, interactive FAQ accordion, client-side validation,
 * and application submission modal handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFaqAccordion();
  initAdmissionForm();
  initConfirmationModal();
});

/* ==========================================================================
   Navigation Bar & Mobile Drawer
   ========================================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta-btn');

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = navMenu.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', isActive);
    });

    // Close menu when clicking nav links
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

/* ==========================================================================
   FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!questionBtn || !answer) return;

    questionBtn.addEventListener('click', () => {
      const isAlreadyActive = item.classList.contains('active');

      // Close all other active items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          const otherBtn = otherItem.querySelector('.faq-question');
          const otherAns = otherItem.querySelector('.faq-answer');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isAlreadyActive) {
        item.classList.remove('active');
        questionBtn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ==========================================================================
   Admission Form Validation & Submission
   ========================================================================== */
function initAdmissionForm() {
  const form = document.getElementById('admissionForm');
  if (!form) return;

  const agreementCheckbox = document.getElementById('agreement');
  const agreementError = document.getElementById('agreementError');

  // Clear errors when typing or changing values
  form.querySelectorAll('input, select, textarea').forEach((input) => {
    input.addEventListener('input', () => {
      const parent = input.closest('.input-field');
      if (parent) parent.classList.remove('has-error');
      if (input.id === 'agreement' && agreementError) {
        agreementError.style.display = 'none';
      }
    });

    input.addEventListener('change', () => {
      const parent = input.closest('.input-field');
      if (parent) parent.classList.remove('has-error');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    let firstInvalidElement = null;

    // Helper to validate single field
    const validateField = (id, condition) => {
      const element = document.getElementById(id);
      if (!element) return true;
      const parent = element.closest('.input-field');
      
      if (!condition(element.value.trim())) {
        isValid = false;
        if (parent) parent.classList.add('has-error');
        if (!firstInvalidElement) firstInvalidElement = element;
        return false;
      } else {
        if (parent) parent.classList.remove('has-error');
        return true;
      }
    };

    // Validations
    validateField('studentFirstName', (val) => val.length > 0);
    validateField('studentLastName', (val) => val.length > 0);
    validateField('studentDob', (val) => val.length > 0);
    validateField('studentGender', (val) => val !== '');
    validateField('gradeApplying', (val) => val !== '');
    validateField('guardianName', (val) => val.length > 0);
    validateField('guardianRelationship', (val) => val !== '');
    validateField('guardianEmail', (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
    validateField('guardianPhone', (val) => val.replace(/\D/g, '').length >= 7);
    validateField('homeAddress', (val) => val.length > 0);
    validateField('statement', (val) => val.length >= 10);

    // Agreement Checkbox
    if (agreementCheckbox && !agreementCheckbox.checked) {
      isValid = false;
      if (agreementError) agreementError.style.display = 'block';
      if (!firstInvalidElement) firstInvalidElement = agreementCheckbox;
    } else if (agreementError) {
      agreementError.style.display = 'none';
    }

    // If invalid, smoothly scroll to first error
    if (!isValid) {
      if (firstInvalidElement) {
        firstInvalidElement.focus();
        firstInvalidElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Submit Simulation
    form.classList.add('is-submitting');

    setTimeout(() => {
      form.classList.remove('is-submitting');

      // Generate Reference ID: WA-2025-XXXX
      const randomId = Math.floor(1000 + Math.random() * 9000);
      const referenceId = `WA-2025-${randomId}`;

      const studentName = `${document.getElementById('studentFirstName').value.trim()} ${document.getElementById('studentLastName').value.trim()}`;
      const grade = document.getElementById('gradeApplying').value;
      const guardianEmail = document.getElementById('guardianEmail').value.trim();

      // Populate Modal
      document.getElementById('modalRefId').textContent = referenceId;
      document.getElementById('modalStudentName').textContent = studentName;
      document.getElementById('modalGrade').textContent = grade;
      document.getElementById('modalGuardianEmail').textContent = guardianEmail;

      // Open Modal
      openModal();

      // Reset Form
      form.reset();
    }, 1200);
  });
}

/* ==========================================================================
   Confirmation Modal Handling
   ========================================================================== */
function initConfirmationModal() {
  const modal = document.getElementById('confirmationModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const okBtn = document.getElementById('modalOkBtn');

  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (okBtn) okBtn.addEventListener('click', closeModal);

  // Close when clicking outer backdrop
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

function openModal() {
  const modal = document.getElementById('confirmationModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}
