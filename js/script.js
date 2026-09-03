/**
 * AdmissionHub - Universal School Admissions Platform
 * Handles dynamic school catalog, filtering & search, quick-apply preselection,
 * multi-school form validation, local application storage, live status tracking,
 * and partner institution onboarding.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSchoolsDirectory();
  initUniversalForm();
  initApplicationTracker();
  initModals();
  initFaqAccordion();
});

/* ==========================================================================
   School Catalog Dataset
   ========================================================================== */
const SCHOOLS_DATA = [
  {
    id: 'walker',
    name: 'Walker Academy',
    category: 'College Preparatory',
    location: 'Boston, MA',
    grades: 'Grades K–12',
    size: '850 Students',
    aid: '35% Receive Aid',
    desc: 'Premier college-preparatory institution renowned for academic rigor, character development, and collegiate honors placement.',
    icon: 'fa-landmark',
    tags: ['all', 'lower', 'middle', 'upper', 'arts']
  },
  {
    id: 'oakridge',
    name: 'Oakridge International Preparatory',
    category: 'IB World & Boarding',
    location: 'San Francisco, CA',
    grades: 'Grades 6–12',
    size: '620 Students',
    aid: '40% Receive Aid',
    desc: 'Globally recognized International Baccalaureate boarding school fostering cross-cultural diplomacy and bilingual fluency.',
    icon: 'fa-globe',
    tags: ['all', 'middle', 'upper', 'boarding']
  },
  {
    id: 'vanguard',
    name: 'Vanguard STEM Academy',
    category: 'STEM & Robotics',
    location: 'Austin, TX',
    grades: 'Grades 6–12',
    size: '540 Students',
    aid: '45% Receive Aid',
    desc: 'Specialized technology and laboratory incubator curriculum featuring artificial intelligence, aerospace engineering, and research capstones.',
    icon: 'fa-atom',
    tags: ['all', 'middle', 'upper', 'stem']
  },
  {
    id: 'st-augustine',
    name: 'St. Augustine Preparatory School',
    category: 'Tradition & Honor',
    location: 'Chicago, IL',
    grades: 'Grades 9–12',
    size: '720 Students',
    aid: '50% Receive Aid',
    desc: 'Historic preparatory day and boarding academy with 100% university matriculation and 16 championship varsity sports programs.',
    icon: 'fa-graduation-cap',
    tags: ['all', 'upper', 'boarding']
  },
  {
    id: 'beacon-hill',
    name: 'Beacon Hill Academy',
    category: 'Inquiry & Arts',
    location: 'Seattle, WA',
    grades: 'Grades K–8',
    size: '480 Students',
    aid: '30% Receive Aid',
    desc: 'Child-centered experiential academy integrating classical literature, environmental sciences, and conservatory-level music.',
    icon: 'fa-palette',
    tags: ['all', 'lower', 'middle', 'arts']
  },
  {
    id: 'summit',
    name: 'Summit Classical Day School',
    category: 'Liberal Arts & Logic',
    location: 'Denver, CO',
    grades: 'Grades K–12',
    size: '660 Students',
    aid: '25% Receive Aid',
    desc: 'Classical trivium approach teaching logic, rhetoric, and moral philosophy to cultivate articulate and thoughtful citizens.',
    icon: 'fa-book-open',
    tags: ['all', 'lower', 'middle', 'upper']
  },
  {
    id: 'cambridge',
    name: 'Cambridge Collegiate Institute',
    category: 'Advanced Research',
    location: 'New York, NY',
    grades: 'Grades 9–12',
    size: '580 Students',
    aid: '38% Receive Aid',
    desc: 'Rigorous preparatory environment partnered with university labs for student internships, medical sciences, and economics.',
    icon: 'fa-microscope',
    tags: ['all', 'upper', 'stem', 'boarding']
  },
  {
    id: 'pinecrest',
    name: 'Pinecrest Early Learning & Lower School',
    category: 'Foundations & Play',
    location: 'Atlanta, GA',
    grades: 'Grades K–5',
    size: '340 Students',
    aid: '28% Receive Aid',
    desc: 'Dedicated early childhood and primary division focusing on Singapore Math, phonetic reading mastery, and hands-on maker labs.',
    icon: 'fa-seedling',
    tags: ['all', 'lower']
  },
  {
    id: 'pacific-arts',
    name: 'Pacific Coast Arts Conservatory',
    category: 'Visual & Performing Arts',
    location: 'Los Angeles, CA',
    grades: 'Grades 7–12',
    size: '420 Students',
    aid: '42% Receive Aid',
    desc: 'Dual-curriculum arts high school combining intensive conservatory training in theater, dance, cinema, and college-prep academics.',
    icon: 'fa-masks-theater',
    tags: ['all', 'middle', 'upper', 'arts']
  }
];

/* ==========================================================================
   Navigation Bar & Mobile Drawer
   ========================================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta-btn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = navMenu.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', isActive);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

/* ==========================================================================
   Schools Directory & Explorer
   ========================================================================== */
function initSchoolsDirectory() {
  const grid = document.getElementById('schoolsGrid');
  const searchInput = document.getElementById('schoolSearch');
  const clearBtn = document.getElementById('clearSearchBtn');
  const filterPills = document.querySelectorAll('.filter-pill');
  const noResults = document.getElementById('noResults');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');

  // Hero Search integration
  const heroSearchInput = document.getElementById('heroSearchInput');
  const heroSearchBtn = document.getElementById('heroSearchBtn');

  let currentCategory = 'all';
  let currentQuery = '';

  const renderSchools = () => {
    const filtered = SCHOOLS_DATA.filter((school) => {
      const matchesCategory = currentCategory === 'all' || school.tags.includes(currentCategory);
      const query = currentQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        school.name.toLowerCase().includes(query) ||
        school.location.toLowerCase().includes(query) ||
        school.category.toLowerCase().includes(query) ||
        school.desc.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    grid.innerHTML = '';

    if (filtered.length === 0) {
      noResults.style.display = 'block';
    } else {
      noResults.style.display = 'none';
      filtered.forEach((school) => {
        const card = document.createElement('article');
        card.className = 'school-card';
        card.innerHTML = `
          <div class="school-card-header">
            <div class="school-icon-badge">
              <i class="fa-solid ${school.icon}"></i>
            </div>
            <span class="school-category-tag">${school.category}</span>
          </div>
          <h3 class="school-card-title">${school.name}</h3>
          <div class="school-location">
            <i class="fa-solid fa-location-dot"></i>
            <span>${school.location}</span>
          </div>
          <div class="school-specs">
            <span class="spec-badge"><i class="fa-solid fa-graduation-cap"></i> ${school.grades}</span>
            <span class="spec-badge"><i class="fa-solid fa-users"></i> ${school.size}</span>
            <span class="spec-badge"><i class="fa-solid fa-hand-holding-dollar"></i> ${school.aid}</span>
          </div>
          <p class="school-card-desc">${school.desc}</p>
          <div class="school-card-actions">
            <button type="button" class="btn btn-primary apply-school-btn" data-school="${school.name}">
              <i class="fa-solid fa-pen-nib"></i> Apply to This School
            </button>
          </div>
        `;
        grid.appendChild(card);
      });

      // Attach click listeners to "Apply to This School"
      document.querySelectorAll('.apply-school-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          const schoolName = e.currentTarget.getAttribute('data-school');
          selectSchoolInForm(schoolName);
        });
      });
    }
  };

  // Initial render
  renderSchools();

  // Search typing
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentQuery = e.target.value;
      if (clearBtn) {
        clearBtn.style.display = currentQuery ? 'block' : 'none';
      }
      renderSchools();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      currentQuery = '';
      clearBtn.style.display = 'none';
      renderSchools();
      searchInput.focus();
    });
  }

  // Category Filter Pills
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.getAttribute('data-filter');
      renderSchools();
    });
  });

  // Reset Filters button in empty state
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      currentCategory = 'all';
      currentQuery = '';
      if (searchInput) searchInput.value = '';
      if (clearBtn) clearBtn.style.display = 'none';
      filterPills.forEach((p) => p.classList.toggle('active', p.getAttribute('data-filter') === 'all'));
      renderSchools();
    });
  }

  // Hero Search Button
  const triggerHeroSearch = () => {
    const query = heroSearchInput ? heroSearchInput.value.trim() : '';
    if (query) {
      currentQuery = query;
      if (searchInput) {
        searchInput.value = query;
        if (clearBtn) clearBtn.style.display = 'block';
      }
      renderSchools();
      document.getElementById('schools').scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (heroSearchBtn) heroSearchBtn.addEventListener('click', triggerHeroSearch);
  if (heroSearchInput) {
    heroSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        triggerHeroSearch();
      }
    });
  }
}

/**
 * Pre-selects a school in the universal application form and scrolls to it
 */
function selectSchoolInForm(schoolName) {
  const schoolSelect = document.getElementById('primarySchool');
  const applySection = document.getElementById('apply');
  const customField = document.getElementById('customSchoolField');

  if (!schoolSelect || !applySection) return;

  // Check if option exists in dropdown
  let optionFound = false;
  for (let i = 0; i < schoolSelect.options.length; i++) {
    if (schoolSelect.options[i].value === schoolName) {
      schoolSelect.selectedIndex = i;
      optionFound = true;
      break;
    }
  }

  // If not found in primary dropdown, select "custom" and set custom school input
  if (!optionFound) {
    schoolSelect.value = 'custom';
    if (customField) {
      customField.style.display = 'block';
      const customInput = document.getElementById('customSchoolName');
      if (customInput) customInput.value = schoolName;
    }
  } else if (customField) {
    customField.style.display = 'none';
  }

  // Clear any existing error state
  const parent = schoolSelect.closest('.input-field');
  if (parent) parent.classList.remove('has-error');

  // Smooth scroll to form
  applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Brief highlight effect on dropdown
  schoolSelect.style.transition = 'all 0.3s ease';
  schoolSelect.style.borderColor = 'var(--accent-gold)';
  schoolSelect.style.boxShadow = '0 0 0 4px rgba(197, 155, 39, 0.35)';
  setTimeout(() => {
    schoolSelect.style.borderColor = '';
    schoolSelect.style.boxShadow = '';
  }, 1600);
}

/* ==========================================================================
   Universal Form Handling & Storage
   ========================================================================== */
function initUniversalForm() {
  const form = document.getElementById('admissionForm');
  const schoolSelect = document.getElementById('primarySchool');
  const customField = document.getElementById('customSchoolField');
  const agreementCheckbox = document.getElementById('agreement');
  const agreementError = document.getElementById('agreementError');

  if (!form) return;

  // Toggle custom school name input
  if (schoolSelect && customField) {
    schoolSelect.addEventListener('change', () => {
      if (schoolSelect.value === 'custom') {
        customField.style.display = 'block';
        document.getElementById('customSchoolName').focus();
      } else {
        customField.style.display = 'none';
      }
    });
  }

  // Clear errors on input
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
    let firstInvalid = null;

    const validateField = (id, condition) => {
      const el = document.getElementById(id);
      if (!el) return true;
      const parent = el.closest('.input-field');
      if (!condition(el.value.trim())) {
        isValid = false;
        if (parent) parent.classList.add('has-error');
        if (!firstInvalid) firstInvalid = el;
        return false;
      } else {
        if (parent) parent.classList.remove('has-error');
        return true;
      }
    };

    // Validate target school
    validateField('primarySchool', (v) => v !== '');
    if (schoolSelect && schoolSelect.value === 'custom') {
      validateField('customSchoolName', (v) => v.length > 0);
    }

    // Validate Student Details
    validateField('studentFirstName', (v) => v.length > 0);
    validateField('studentLastName', (v) => v.length > 0);
    validateField('studentDob', (v) => v.length > 0);
    validateField('studentGender', (v) => v !== '');
    validateField('gradeApplying', (v) => v !== '');

    // Validate Guardian Details
    validateField('guardianName', (v) => v.length > 0);
    validateField('guardianRelationship', (v) => v !== '');
    validateField('guardianEmail', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    validateField('guardianPhone', (v) => v.replace(/\D/g, '').length >= 7);
    validateField('homeAddress', (v) => v.length > 0);
    validateField('statement', (v) => v.length >= 10);

    // Agreement Checkbox
    if (agreementCheckbox && !agreementCheckbox.checked) {
      isValid = false;
      if (agreementError) agreementError.style.display = 'block';
      if (!firstInvalid) firstInvalid = agreementCheckbox;
    } else if (agreementError) {
      agreementError.style.display = 'none';
    }

    if (!isValid) {
      if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Processing simulation
    form.classList.add('is-submitting');

    setTimeout(() => {
      form.classList.remove('is-submitting');

      // Generate Reference Code: ADM-2025-XXXX
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const referenceId = `ADM-2025-${randomCode}`;

      const studentFirstName = document.getElementById('studentFirstName').value.trim();
      const studentLastName = document.getElementById('studentLastName').value.trim();
      const fullName = `${studentFirstName} ${studentLastName}`;
      const grade = document.getElementById('gradeApplying').value;
      const guardianEmail = document.getElementById('guardianEmail').value.trim();

      let targetSchool = schoolSelect.value;
      if (targetSchool === 'custom') {
        targetSchool = document.getElementById('customSchoolName').value.trim();
      }

      // Gather any secondary schools selected
      const secondarySelect = document.getElementById('secondarySchools');
      const allSelectedSchools = [targetSchool];
      if (secondarySelect) {
        for (let i = 0; i < secondarySelect.options.length; i++) {
          if (secondarySelect.options[i].selected && secondarySelect.options[i].value !== targetSchool) {
            allSelectedSchools.push(secondarySelect.options[i].value);
          }
        }
      }

      // Save application to localStorage (mock database)
      const appRecord = {
        refId: referenceId,
        studentName: fullName,
        grade: grade,
        guardianEmail: guardianEmail,
        schools: allSelectedSchools,
        timestamp: new Date().toISOString(),
        currentStep: 2 // 1: Submitted, 2: Records Review, 3: Interview, 4: Decision
      };

      try {
        const savedApps = JSON.parse(localStorage.getItem('admissionhub_applications') || '[]');
        savedApps.push(appRecord);
        localStorage.setItem('admissionhub_applications', JSON.stringify(savedApps));
      } catch (err) {
        console.warn('LocalStorage unavailable:', err);
      }

      // Populate Modal
      document.getElementById('modalRefId').textContent = referenceId;
      document.getElementById('modalStudentName').textContent = fullName;
      document.getElementById('modalGrade').textContent = grade;
      document.getElementById('modalPrimarySchool').textContent = targetSchool;
      document.getElementById('modalGuardianEmail').textContent = guardianEmail;

      openConfirmationModal();
      form.reset();
      if (customField) customField.style.display = 'none';
    }, 1200);
  });
}

/* ==========================================================================
   Live Application Status Tracker
   ========================================================================== */
function initApplicationTracker() {
  const trackerForm = document.getElementById('trackerForm');
  const trackerInput = document.getElementById('trackerInput');
  const trackerResult = document.getElementById('trackerResult');
  const trackerNotFound = document.getElementById('trackerNotFound');

  if (!trackerForm) return;

  trackerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = trackerInput.value.trim().toLowerCase();
    if (!query) return;

    let savedApps = [];
    try {
      savedApps = JSON.parse(localStorage.getItem('admissionhub_applications') || '[]');
    } catch (err) {
      console.warn(err);
    }

    // Default mock applications if database is empty
    const demoRecords = [
      {
        refId: 'ADM-2025-8491',
        studentName: 'Alexander Hamilton',
        grade: 'Grade 9 (Freshman)',
        guardianEmail: 'hamilton.family@example.com',
        schools: ['Walker Academy', 'Cambridge Collegiate Institute'],
        currentStep: 2
      },
      {
        refId: 'ADM-2025-1024',
        studentName: 'Sophia Chen',
        grade: 'Grade 6',
        guardianEmail: 'chen.parents@example.com',
        schools: ['Vanguard STEM Academy', 'Beacon Hill Academy'],
        currentStep: 3
      }
    ];

    const allRecords = [...savedApps, ...demoRecords];

    const match = allRecords.find((rec) =>
      rec.refId.toLowerCase() === query ||
      rec.guardianEmail.toLowerCase() === query ||
      rec.studentName.toLowerCase().includes(query)
    );

    if (match) {
      trackerNotFound.style.display = 'none';
      trackerResult.style.display = 'block';

      document.getElementById('trackStudentName').textContent = match.studentName;
      document.getElementById('trackRefId').textContent = match.refId;

      // Render schools tags
      const schoolsContainer = document.getElementById('trackSchoolsList');
      schoolsContainer.innerHTML = '';
      (match.schools || ['Walker Academy']).forEach((s) => {
        const span = document.createElement('span');
        span.className = 'tag-pill';
        span.innerHTML = `<i class="fa-solid fa-school"></i> ${s}`;
        schoolsContainer.appendChild(span);
      });

      // Update Stepper
      const steps = ['step1', 'step2', 'step3', 'step4'];
      const targetStep = match.currentStep || 2;

      steps.forEach((stepId, idx) => {
        const el = document.getElementById(stepId);
        if (!el) return;
        el.className = 'stepper-step';
        if (idx + 1 < targetStep) {
          el.classList.add('completed');
        } else if (idx + 1 === targetStep) {
          el.classList.add('in-progress');
        }
      });
    } else {
      trackerResult.style.display = 'none';
      trackerNotFound.style.display = 'block';
    }
  });
}

/* ==========================================================================
   Modals Handling
   ========================================================================== */
function initModals() {
  // 1. Universal Confirmation Modal
  const confirmModal = document.getElementById('confirmationModal');
  const confirmClose = document.getElementById('modalCloseBtn');
  const confirmOk = document.getElementById('modalOkBtn');

  const closeConfirm = () => {
    if (confirmModal) {
      confirmModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (confirmClose) confirmClose.addEventListener('click', closeConfirm);
  if (confirmOk) confirmOk.addEventListener('click', closeConfirm);

  // 2. School Partner Modal
  const partnerModal = document.getElementById('schoolPartnerModal');
  const partnerClose = document.getElementById('partnerModalCloseBtn');
  const partnerForm = document.getElementById('partnerRegisterForm');

  const openPartnerModal = (e) => {
    if (e) e.preventDefault();
    if (partnerModal) {
      partnerModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closePartnerModal = () => {
    if (partnerModal) {
      partnerModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  const partnerTriggers = [
    document.getElementById('openSchoolPartnerModalTop'),
    document.getElementById('openSchoolPartnerModal'),
    document.getElementById('footerListSchool')
  ];

  partnerTriggers.forEach((trigger) => {
    if (trigger) trigger.addEventListener('click', openPartnerModal);
  });

  if (partnerClose) partnerClose.addEventListener('click', closePartnerModal);

  if (partnerForm) {
    partnerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for registering your institution! Our accreditation team will verify your school details and contact you within 24 hours.');
      partnerForm.reset();
      closePartnerModal();
    });
  }

  // Backdrop & Escape key
  [confirmModal, partnerModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (confirmModal && confirmModal.classList.contains('active')) closeConfirm();
      if (partnerModal && partnerModal.classList.contains('active')) closePartnerModal();
    }
  });
}

function openConfirmationModal() {
  const modal = document.getElementById('confirmationModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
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

      faqItems.forEach((other) => {
        if (other !== item && other.classList.contains('active')) {
          other.classList.remove('active');
          const otherBtn = other.querySelector('.faq-question');
          const otherAns = other.querySelector('.faq-answer');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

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
