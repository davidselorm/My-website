/**
 * AdmissionHub & School Management System (SMS)
 * Full unified engine with School Registration, Authentication Gateway, Multi-Tenant SIS,
 * Dynamic Directory Sync, Attendance, Gradebook, and Tuition Billing.
 */

document.addEventListener('DOMContentLoaded', () => {
  initSchoolsDataStore();
  initPublicPortal();
  initSchoolsDirectory();
  initUniversalForm();
  initApplicationTracker();
  initPublicModals();
  initFaqAccordion();

  // Initialize SMS and Auth
  initSmsDatabase();
  initSchoolAuthGateway();
  initSmsConsole();
});

/* ==========================================================================
   MULTI-TENANT REGISTERED SCHOOLS & CATALOG DATASET
   ========================================================================== */
const DEFAULT_SCHOOLS = [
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
    tags: ['all', 'lower', 'middle', 'upper', 'arts'],
    adminName: 'Dr. Eleanor Walker',
    adminEmail: 'admissions@walkeracademy.edu'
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
    tags: ['all', 'middle', 'upper', 'boarding'],
    adminName: 'Marcus Vance',
    adminEmail: 'dean@oakridge.edu'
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
    tags: ['all', 'middle', 'upper', 'stem'],
    adminName: 'Dr. Alan Turing-Chen',
    adminEmail: 'director@vanguardstem.org'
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
    tags: ['all', 'upper', 'boarding'],
    adminName: 'Father Michael James',
    adminEmail: 'headmaster@staugustine.edu'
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
    tags: ['all', 'lower', 'middle', 'arts'],
    adminName: 'Sarah Sterling',
    adminEmail: 'principal@beaconhill.org'
  },
  {
    id: 'summit',
    name: 'Summit Classical Day School',
    category: 'Classical Day School',
    location: 'Denver, CO',
    grades: 'Grades K–12',
    size: '660 Students',
    aid: '25% Receive Aid',
    desc: 'Classical trivium approach teaching logic, rhetoric, and moral philosophy to cultivate articulate and thoughtful citizens.',
    icon: 'fa-book-open',
    tags: ['all', 'lower', 'middle', 'upper'],
    adminName: 'Julian Hayes',
    adminEmail: 'admin@summitclassical.edu'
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
    tags: ['all', 'upper', 'stem', 'boarding'],
    adminName: 'Dr. Rebecca Hastings',
    adminEmail: 'head@cambridgecollegiate.edu'
  },
  {
    id: 'pinecrest',
    name: 'Pinecrest Early Learning & Lower School',
    category: 'Montessori / Primary',
    location: 'Atlanta, GA',
    grades: 'Grades K–5',
    size: '340 Students',
    aid: '28% Receive Aid',
    desc: 'Dedicated early childhood and primary division focusing on Singapore Math, phonetic reading mastery, and hands-on maker labs.',
    icon: 'fa-seedling',
    tags: ['all', 'lower'],
    adminName: 'Miriam O\'Neal',
    adminEmail: 'info@pinecrestearly.edu'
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
    tags: ['all', 'middle', 'upper', 'arts'],
    adminName: 'Clara Dubois',
    adminEmail: 'admissions@pacificarts.edu'
  }
];

let SCHOOLS_DATA = [];

function initSchoolsDataStore() {
  try {
    const stored = localStorage.getItem('admissionhub_schools');
    if (stored) {
      SCHOOLS_DATA = JSON.parse(stored);
    } else {
      SCHOOLS_DATA = [...DEFAULT_SCHOOLS];
      localStorage.setItem('admissionhub_schools', JSON.stringify(SCHOOLS_DATA));
    }
  } catch (e) {
    SCHOOLS_DATA = [...DEFAULT_SCHOOLS];
  }
}

function saveSchoolsDataStore() {
  try {
    localStorage.setItem('admissionhub_schools', JSON.stringify(SCHOOLS_DATA));
  } catch (e) {
    console.warn(e);
  }
}

/* ==========================================================================
   SCHOOL AUTHENTICATION & MULTI-TENANT SESSION ENGINE
   ========================================================================== */
const SMS_AUTH = {
  getCurrentSession() {
    try {
      const s = localStorage.getItem('sms_current_session');
      return s ? JSON.parse(s) : null;
    } catch (e) {
      return null;
    }
  },

  setCurrentSession(sessionObj) {
    try {
      localStorage.setItem('sms_current_session', JSON.stringify(sessionObj));
    } catch (e) {
      console.warn(e);
    }
  },

  clearSession() {
    try {
      localStorage.removeItem('sms_current_session');
    } catch (e) {
      console.warn(e);
    }
  },

  loginSchool(email, role = 'admin') {
    const school = SCHOOLS_DATA.find((s) => s.adminEmail && s.adminEmail.toLowerCase() === email.toLowerCase()) || SCHOOLS_DATA[0];
    const session = {
      schoolId: school.id,
      schoolName: school.name,
      schoolLocation: school.location,
      schoolCategory: school.category,
      adminName: school.adminName || 'Dr. Eleanor Walker',
      adminEmail: school.adminEmail || 'admin@school.edu',
      role: role,
      token: 'sms-token-' + Date.now(),
      isNewlyRegistered: false
    };
    this.setCurrentSession(session);
    return session;
  },

  registerNewSchool(formData) {
    const newId = 'sch-' + Date.now().toString(36);
    const newSchool = {
      id: newId,
      name: formData.name,
      category: formData.category,
      location: formData.location,
      grades: formData.grades,
      size: formData.size,
      aid: '30% Receive Aid',
      desc: `${formData.name} is a premier accredited institution in ${formData.location} offering comprehensive education for ${formData.grades}.`,
      icon: 'fa-building-columns',
      tags: ['all', 'lower', 'middle', 'upper'],
      adminName: formData.adminName,
      adminEmail: formData.adminEmail
    };

    // Prepend to catalog so it appears first in the public directory!
    SCHOOLS_DATA.unshift(newSchool);
    saveSchoolsDataStore();

    // Create active session
    const session = {
      schoolId: newSchool.id,
      schoolName: newSchool.name,
      schoolLocation: newSchool.location,
      schoolCategory: newSchool.category,
      adminName: newSchool.adminName,
      adminEmail: newSchool.adminEmail,
      role: 'admin',
      token: 'sms-token-' + Date.now(),
      isNewlyRegistered: true
    };
    this.setCurrentSession(session);

    // Refresh public directory & form dropdown
    initSchoolsDirectory();
    updatePublicSchoolDropdown(newSchool.name);

    return session;
  }
};

/* ==========================================================================
   SCHOOL AUTHENTICATION GATEWAY MODAL
   ========================================================================== */
function initSchoolAuthGateway() {
  const authModal = document.getElementById('schoolAuthModal');
  const closeBtn = document.getElementById('authModalCloseBtn');
  const tabSignIn = document.getElementById('tabBtnSignIn');
  const tabRegister = document.getElementById('tabBtnRegister');
  const formSignIn = document.getElementById('schoolSignInForm');
  const formRegister = document.getElementById('schoolRegisterForm');
  const linkToRegister = document.getElementById('authSwitchToRegister');
  const linkToSignIn = document.getElementById('authSwitchToSignIn');

  const openAuthModal = (defaultTab = 'signin') => {
    if (authModal) {
      authModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (defaultTab === 'register') {
        activateTab('register');
      } else {
        activateTab('signin');
      }
    }
  };

  const closeAuthModal = () => {
    if (authModal) {
      authModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  const activateTab = (tab) => {
    if (tab === 'register') {
      tabRegister.classList.add('active');
      tabSignIn.classList.remove('active');
      formRegister.classList.add('active');
      formSignIn.classList.remove('active');
      document.getElementById('authModalTitle').textContent = 'Register Your School';
    } else {
      tabSignIn.classList.add('active');
      tabRegister.classList.remove('active');
      formSignIn.classList.add('active');
      formRegister.classList.remove('active');
      document.getElementById('authModalTitle').textContent = 'School Management Gateway';
    }
  };

  if (tabSignIn) tabSignIn.addEventListener('click', () => activateTab('signin'));
  if (tabRegister) tabRegister.addEventListener('click', () => activateTab('register'));
  if (linkToRegister) linkToRegister.addEventListener('click', (e) => { e.preventDefault(); activateTab('register'); });
  if (linkToSignIn) linkToSignIn.addEventListener('click', (e) => { e.preventDefault(); activateTab('signin'); });
  if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);

  // Triggers that require registration
  const registerTriggers = [
    document.getElementById('openSchoolAuthModalRegister'),
    document.getElementById('openSchoolAuthRegisterHero'),
    document.getElementById('footerRegisterSchool')
  ];

  registerTriggers.forEach((trig) => {
    if (trig) trig.addEventListener('click', (e) => {
      e.preventDefault();
      openAuthModal('register');
    });
  });

  // 1-Click Quick Demo Sign-Ins
  document.querySelectorAll('.demo-pill-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const demoType = e.currentTarget.getAttribute('data-demo');
      let email = 'admissions@walkeracademy.edu';
      let role = 'admin';

      if (demoType === 'oakridge') {
        email = 'dean@oakridge.edu';
      } else if (demoType === 'teacher') {
        email = 'admissions@walkeracademy.edu';
        role = 'teacher';
      }

      SMS_AUTH.loginSchool(email, role);
      closeAuthModal();
      showToast(`Signed in as ${role === 'admin' ? 'Administrator' : 'Faculty'}!`, 'fa-user-check');
      launchSmsConsoleUI();
    });
  });

  // Sign In Form Submission
  if (formSignIn) {
    formSignIn.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('authLoginEmail').value.trim();
      SMS_AUTH.loginSchool(email, 'admin');
      closeAuthModal();
      showToast('Signed in successfully!', 'fa-right-to-bracket');
      launchSmsConsoleUI();
    });
  }

  // Register New School Submission
  if (formRegister) {
    formRegister.addEventListener('submit', (e) => {
      e.preventDefault();
      const schoolName = document.getElementById('regSchoolName').value.trim();
      const schoolCategory = document.getElementById('regSchoolCategory').value;
      const schoolLocation = document.getElementById('regSchoolLocation').value.trim();
      const schoolGrades = document.getElementById('regSchoolGrades').value;
      const schoolSize = document.getElementById('regSchoolSize').value.trim();
      const adminName = document.getElementById('regAdminName').value.trim();
      const adminEmail = document.getElementById('regAdminEmail').value.trim();

      const session = SMS_AUTH.registerNewSchool({
        name: schoolName,
        category: schoolCategory,
        location: schoolLocation,
        grades: schoolGrades,
        size: schoolSize,
        adminName: adminName,
        adminEmail: adminEmail
      });

      closeAuthModal();
      formRegister.reset();

      showToast(`Congratulations! ${schoolName} is registered and active!`, 'fa-school-flag');
      launchSmsConsoleUI();
    });
  }

  // Backdrop click & escape
  if (authModal) {
    authModal.addEventListener('click', (e) => {
      if (e.target === authModal) closeAuthModal();
    });
  }
}

function updatePublicSchoolDropdown(newSchoolName) {
  const select = document.getElementById('primarySchool');
  if (!select) return;

  const newOpt = document.createElement('option');
  newOpt.value = newSchoolName;
  newOpt.textContent = `${newSchoolName} (Newly Registered &bull; Verified)`;
  newOpt.selected = true;

  // Insert near top
  select.insertBefore(newOpt, select.children[1]);
}

/* ==========================================================================
   PUBLIC PORTAL DIRECTORY & APPLICATION
   ========================================================================== */
function initPublicPortal() {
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

function initSchoolsDirectory() {
  const grid = document.getElementById('schoolsGrid');
  const searchInput = document.getElementById('schoolSearch');
  const clearBtn = document.getElementById('clearSearchBtn');
  const filterPills = document.querySelectorAll('.filter-pill');
  const noResults = document.getElementById('noResults');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const heroSearchInput = document.getElementById('heroSearchInput');
  const heroSearchBtn = document.getElementById('heroSearchBtn');

  if (!grid) return;

  let currentCategory = 'all';
  let currentQuery = '';

  const renderSchools = () => {
    const filtered = SCHOOLS_DATA.filter((school) => {
      const matchesCategory = currentCategory === 'all' || (school.tags && school.tags.includes(currentCategory));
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
      if (noResults) noResults.style.display = 'block';
    } else {
      if (noResults) noResults.style.display = 'none';
      filtered.forEach((school) => {
        const card = document.createElement('article');
        card.className = 'school-card';
        card.innerHTML = `
          <div class="school-card-header">
            <div class="school-icon-badge">
              <i class="fa-solid ${school.icon || 'fa-landmark'}"></i>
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

      document.querySelectorAll('.apply-school-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          const schoolName = e.currentTarget.getAttribute('data-school');
          selectSchoolInForm(schoolName);
        });
      });
    }
  };

  renderSchools();

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentQuery = e.target.value;
      if (clearBtn) clearBtn.style.display = currentQuery ? 'block' : 'none';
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

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.getAttribute('data-filter');
      renderSchools();
    });
  });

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

function selectSchoolInForm(schoolName) {
  const schoolSelect = document.getElementById('primarySchool');
  const applySection = document.getElementById('apply');
  const customField = document.getElementById('customSchoolField');

  if (!schoolSelect || !applySection) return;

  let optionFound = false;
  for (let i = 0; i < schoolSelect.options.length; i++) {
    if (schoolSelect.options[i].value === schoolName) {
      schoolSelect.selectedIndex = i;
      optionFound = true;
      break;
    }
  }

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

  const parent = schoolSelect.closest('.input-field');
  if (parent) parent.classList.remove('has-error');

  applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  schoolSelect.style.transition = 'all 0.3s ease';
  schoolSelect.style.borderColor = 'var(--accent-gold)';
  schoolSelect.style.boxShadow = '0 0 0 4px rgba(197, 155, 39, 0.35)';
  setTimeout(() => {
    schoolSelect.style.borderColor = '';
    schoolSelect.style.boxShadow = '';
  }, 1600);
}

function initUniversalForm() {
  const form = document.getElementById('admissionForm');
  const schoolSelect = document.getElementById('primarySchool');
  const customField = document.getElementById('customSchoolField');
  const agreementCheckbox = document.getElementById('agreement');
  const agreementError = document.getElementById('agreementError');

  if (!form) return;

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

  form.querySelectorAll('input, select, textarea').forEach((input) => {
    input.addEventListener('input', () => {
      const parent = input.closest('.input-field');
      if (parent) parent.classList.remove('has-error');
      if (input.id === 'agreement' && agreementError) agreementError.style.display = 'none';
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

    validateField('primarySchool', (v) => v !== '');
    if (schoolSelect && schoolSelect.value === 'custom') {
      validateField('customSchoolName', (v) => v.length > 0);
    }

    validateField('studentFirstName', (v) => v.length > 0);
    validateField('studentLastName', (v) => v.length > 0);
    validateField('studentDob', (v) => v.length > 0);
    validateField('studentGender', (v) => v !== '');
    validateField('gradeApplying', (v) => v !== '');

    validateField('guardianName', (v) => v.length > 0);
    validateField('guardianRelationship', (v) => v !== '');
    validateField('guardianEmail', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    validateField('guardianPhone', (v) => v.replace(/\D/g, '').length >= 7);
    validateField('homeAddress', (v) => v.length > 0);
    validateField('statement', (v) => v.length >= 10);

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

    form.classList.add('is-submitting');

    setTimeout(() => {
      form.classList.remove('is-submitting');

      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const referenceId = `ADM-2025-${randomCode}`;

      const studentFirstName = document.getElementById('studentFirstName').value.trim();
      const studentLastName = document.getElementById('studentLastName').value.trim();
      const fullName = `${studentFirstName} ${studentLastName}`;
      const grade = document.getElementById('gradeApplying').value;
      const guardianEmail = document.getElementById('guardianEmail').value.trim();
      const guardianName = document.getElementById('guardianName').value.trim();
      const guardianPhone = document.getElementById('guardianPhone').value.trim();

      let targetSchool = schoolSelect.value;
      if (targetSchool === 'custom') {
        targetSchool = document.getElementById('customSchoolName').value.trim();
      }

      const appRecord = {
        refId: referenceId,
        studentName: fullName,
        firstName: studentFirstName,
        lastName: studentLastName,
        grade: grade,
        guardianName: guardianName,
        guardianEmail: guardianEmail,
        guardianPhone: guardianPhone,
        schools: [targetSchool],
        timestamp: new Date().toISOString(),
        currentStep: 2,
        status: 'Pending Review'
      };

      try {
        const savedApps = JSON.parse(localStorage.getItem('admissionhub_applications') || '[]');
        savedApps.unshift(appRecord);
        localStorage.setItem('admissionhub_applications', JSON.stringify(savedApps));
      } catch (err) {
        console.warn(err);
      }

      addApplicationToSmsQueue(appRecord);

      document.getElementById('modalRefId').textContent = referenceId;
      document.getElementById('modalStudentName').textContent = fullName;
      document.getElementById('modalGrade').textContent = grade;
      document.getElementById('modalPrimarySchool').textContent = targetSchool;
      document.getElementById('modalGuardianEmail').textContent = guardianEmail;

      openConfirmationModal();
      form.reset();
      if (customField) customField.style.display = 'none';

      showToast(`Application ${referenceId} submitted to ${targetSchool}!`, 'fa-paper-plane');
    }, 1100);
  });
}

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

    const demoRecords = [
      {
        refId: 'ADM-2025-8491',
        studentName: 'Maya Lin',
        grade: 'Grade 9 (Freshman)',
        guardianEmail: 'lin.family@example.com',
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

      const schoolsContainer = document.getElementById('trackSchoolsList');
      schoolsContainer.innerHTML = '';
      (match.schools || ['Walker Academy']).forEach((s) => {
        const span = document.createElement('span');
        span.className = 'tag-pill';
        span.innerHTML = `<i class="fa-solid fa-school"></i> ${s}`;
        schoolsContainer.appendChild(span);
      });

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

function initPublicModals() {
  const confirmModal = document.getElementById('confirmationModal');
  const confirmClose = document.getElementById('modalCloseBtn');
  const confirmOk = document.getElementById('modalOkBtn');
  const modalOpenSmsReviewBtn = document.getElementById('modalOpenSmsReviewBtn');

  const closeConfirm = () => {
    if (confirmModal) confirmModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (confirmClose) confirmClose.addEventListener('click', closeConfirm);
  if (confirmOk) confirmOk.addEventListener('click', closeConfirm);

  if (modalOpenSmsReviewBtn) {
    modalOpenSmsReviewBtn.addEventListener('click', () => {
      closeConfirm();
      gateOrLaunchSmsConsole('admissions');
    });
  }

  if (confirmModal) {
    confirmModal.addEventListener('click', (e) => {
      if (e.target === confirmModal) closeConfirm();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && confirmModal && confirmModal.classList.contains('active')) {
      closeConfirm();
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

/* ==========================================================================
   SMS DATA STORE & INITIAL SEEDING
   ========================================================================== */
let SMS_STORE = {
  students: [],
  admissions: [],
  invoices: []
};

function initSmsDatabase() {
  const defaultStudents = [
    {
      id: 'STU-2025-0104',
      name: 'Alexander Hamilton',
      grade: 'Grade 9',
      section: 'Section A',
      guardian: 'Patricia Hamilton',
      phone: '(617) 555-0192',
      attendanceRate: '98.2%',
      gpa: '3.88',
      status: 'Active'
    },
    {
      id: 'STU-2025-0105',
      name: 'Sophia Chen',
      grade: 'Grade 6',
      section: 'Section A',
      guardian: 'Wei Chen',
      phone: '(617) 555-4821',
      attendanceRate: '99.1%',
      gpa: '4.00',
      status: 'Active'
    },
    {
      id: 'STU-2025-0106',
      name: 'Liam O\'Connor',
      grade: 'Grade 11',
      section: 'Section A',
      guardian: 'Sean O\'Connor',
      phone: '(617) 555-7389',
      attendanceRate: '94.5%',
      gpa: '3.65',
      status: 'Active'
    },
    {
      id: 'STU-2025-0107',
      name: 'Amara Diallo',
      grade: 'Grade 10',
      section: 'Section A',
      guardian: 'Fatou Diallo',
      phone: '(617) 555-6612',
      attendanceRate: '97.8%',
      gpa: '3.92',
      status: 'Active'
    },
    {
      id: 'STU-2025-0108',
      name: 'Lucas Silva',
      grade: 'Grade 12',
      section: 'Section A',
      guardian: 'Elena Silva',
      phone: '(617) 555-8903',
      attendanceRate: '96.0%',
      gpa: '3.75',
      status: 'Active'
    },
    {
      id: 'STU-2025-0109',
      name: 'Julian Vance',
      grade: 'Grade 9',
      section: 'Section A',
      guardian: 'Marcus Vance',
      phone: '(617) 555-3211',
      attendanceRate: '98.0%',
      gpa: '3.80',
      status: 'Active'
    }
  ];

  const defaultAdmissions = [
    {
      refId: 'ADM-2025-8491',
      studentName: 'Maya Lin',
      grade: 'Grade 9 (Freshman)',
      school: 'Walker Academy',
      guardianEmail: 'lin.family@example.com',
      guardianPhone: '(617) 555-9012',
      status: 'Pending Review',
      timestamp: '2025-09-02'
    },
    {
      refId: 'ADM-2025-4122',
      studentName: 'Ethan Wright',
      grade: 'Grade 7',
      school: 'Vanguard STEM Academy',
      guardianEmail: 'wright.home@example.com',
      guardianPhone: '(512) 555-3341',
      status: 'Interview Scheduled',
      timestamp: '2025-09-01'
    },
    {
      refId: 'ADM-2025-3310',
      studentName: 'Zoe Washington',
      grade: 'Grade 10 (Sophomore)',
      school: 'Oakridge Preparatory',
      guardianEmail: 'zwashington@example.com',
      guardianPhone: '(415) 555-7822',
      status: 'Pending Review',
      timestamp: '2025-08-30'
    }
  ];

  const defaultInvoices = [
    {
      id: 'INV-2025-104',
      studentName: 'Alexander Hamilton',
      desc: 'Term 1 Tuition & Comprehensive Fee',
      dueDate: 'Oct 15, 2025',
      amount: '$4,500',
      status: 'Paid'
    },
    {
      id: 'INV-2025-105',
      studentName: 'Sophia Chen',
      desc: 'Lower Division STEM & Lab Fee',
      dueDate: 'Oct 20, 2025',
      amount: '$3,800',
      status: 'Pending'
    },
    {
      id: 'INV-2025-106',
      studentName: 'Liam O\'Connor',
      desc: 'Varsity Athletics & Term Tuition',
      dueDate: 'Sep 15, 2025',
      amount: '$4,950',
      status: 'Overdue'
    },
    {
      id: 'INV-2025-107',
      studentName: 'Amara Diallo',
      desc: 'Term 1 Tuition & Arts Studio Fee',
      dueDate: 'Oct 15, 2025',
      amount: '$4,200',
      status: 'Paid'
    }
  ];

  try {
    const storedStudents = localStorage.getItem('sms_students');
    SMS_STORE.students = storedStudents ? JSON.parse(storedStudents) : defaultStudents;

    const storedAdmissions = localStorage.getItem('sms_admissions');
    SMS_STORE.admissions = storedAdmissions ? JSON.parse(storedAdmissions) : defaultAdmissions;

    const storedInvoices = localStorage.getItem('sms_invoices');
    SMS_STORE.invoices = storedInvoices ? JSON.parse(storedInvoices) : defaultInvoices;
  } catch (err) {
    SMS_STORE.students = defaultStudents;
    SMS_STORE.admissions = defaultAdmissions;
    SMS_STORE.invoices = defaultInvoices;
  }
}

function saveSmsStore() {
  try {
    localStorage.setItem('sms_students', JSON.stringify(SMS_STORE.students));
    localStorage.setItem('sms_admissions', JSON.stringify(SMS_STORE.admissions));
    localStorage.setItem('sms_invoices', JSON.stringify(SMS_STORE.invoices));
  } catch (e) {
    console.warn(e);
  }
}

function addApplicationToSmsQueue(appRecord) {
  const queueEntry = {
    refId: appRecord.refId,
    studentName: appRecord.studentName,
    firstName: appRecord.firstName,
    lastName: appRecord.lastName,
    grade: appRecord.grade,
    school: appRecord.schools ? appRecord.schools[0] : 'Walker Academy',
    guardianEmail: appRecord.guardianEmail,
    guardianPhone: appRecord.guardianPhone,
    status: 'Pending Review',
    timestamp: new Date().toISOString().split('T')[0]
  };

  SMS_STORE.admissions.unshift(queueEntry);
  saveSmsStore();
  updateAdmissionsBadge();
  renderAdmissionsTable();
  updateKpiMetrics();
}

/* ==========================================================================
   SMS CONSOLE WORKSPACE INTERACTIONS
   ========================================================================== */
function gateOrLaunchSmsConsole(targetView = 'dashboard', targetRole = 'admin') {
  const session = SMS_AUTH.getCurrentSession();
  if (!session) {
    const authModal = document.getElementById('schoolAuthModal');
    if (authModal) {
      authModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    return;
  }
  launchSmsConsoleUI(targetView, targetRole);
}

function launchSmsConsoleUI(targetView = 'dashboard', roleOverride = null) {
  const session = SMS_AUTH.getCurrentSession();
  const consoleEl = document.getElementById('smsConsole');
  const publicPortal = document.getElementById('publicPortal');
  const roleSelect = document.getElementById('smsRoleSelect');
  const schoolNameHeader = document.getElementById('smsCurrentSchoolName');
  const userAvatar = document.getElementById('smsUserAvatar');
  const userName = document.getElementById('smsUserName');
  const userRoleBadge = document.getElementById('smsUserRoleBadge');
  const onboardingBanner = document.getElementById('onboardingBanner');

  if (!consoleEl || !publicPortal) return;

  publicPortal.style.display = 'none';
  consoleEl.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  const activeRole = roleOverride || (session ? session.role : 'admin');
  if (roleSelect) roleSelect.value = activeRole;

  // Multi-tenant School Identity
  if (session) {
    if (schoolNameHeader) {
      schoolNameHeader.textContent = `${session.schoolName} (${session.schoolLocation || 'Accredited'})`;
    }

    // Avatar initials
    if (userAvatar) {
      const initials = session.schoolName.split(' ').map((n) => n[0]).slice(0, 2).join('');
      userAvatar.textContent = initials || 'SC';
    }

    if (userName) userName.textContent = session.adminName || 'Dr. Eleanor Walker';
    if (userRoleBadge) userRoleBadge.textContent = 'Head of School / Admin';

    // Show onboarding banner if newly registered
    if (session.isNewlyRegistered && onboardingBanner) {
      onboardingBanner.style.display = 'flex';
    } else if (onboardingBanner) {
      onboardingBanner.style.display = 'none';
    }

    // Update School Settings View Fields
    const setSchoolName = document.getElementById('settingSchoolName');
    const setCategory = document.getElementById('settingSchoolCategory');
    const setLocation = document.getElementById('settingSchoolLocation');
    const setAdmin = document.getElementById('settingAdminName');
    const setAdminEmail = document.getElementById('settingAdminEmail');
    const previewTitle = document.getElementById('previewCardTitle');
    const previewSub = document.getElementById('previewCardSub');
    const idCardSchoolName = document.getElementById('idCardSchoolName');

    if (setSchoolName) setSchoolName.value = session.schoolName;
    if (setCategory) setCategory.value = session.schoolCategory || 'College Preparatory';
    if (setLocation) setLocation.value = session.schoolLocation || 'Boston, MA';
    if (setAdmin) setAdmin.value = session.adminName;
    if (setAdminEmail) setAdminEmail.value = session.adminEmail;
    if (previewTitle) previewTitle.textContent = session.schoolName;
    if (previewSub) previewSub.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${session.schoolLocation || 'Boston, MA'} &bull; Verified`;
    if (idCardSchoolName) idCardSchoolName.textContent = session.schoolName.toUpperCase();
  }

  applyRoleView(activeRole);
  switchSmsView(targetView);
}

function initSmsConsole() {
  const closeBtn = document.getElementById('closeSmsConsoleBtn');
  const roleSelect = document.getElementById('smsRoleSelect');
  const navItems = document.querySelectorAll('.sms-nav-item');
  const dismissOnboardingBtn = document.getElementById('dismissOnboardingBtn');
  const btnPreviewPublicDirectory = document.getElementById('btnPreviewPublicDirectory');
  const btnSaveSchoolSettings = document.getElementById('btnSaveSchoolSettings');

  // Launch buttons
  [
    document.getElementById('launchSmsTopBtn'),
    document.getElementById('launchSmsNavBtn'),
    document.getElementById('launchSmsHeroBtn'),
    document.getElementById('launchSmsBannerBtn'),
    document.getElementById('footerOpenSmsAdmin'),
    document.getElementById('footerOpenSmsTeacher'),
    document.getElementById('footerOpenSmsStudent')
  ].forEach((trigger) => {
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      let targetRole = 'admin';
      let targetView = 'dashboard';

      if (trigger.id === 'footerOpenSmsTeacher') {
        targetRole = 'teacher';
        targetView = 'attendance';
      } else if (trigger.id === 'footerOpenSmsStudent') {
        targetRole = 'student';
        targetView = 'studentPortal';
      }

      gateOrLaunchSmsConsole(targetView, targetRole);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      SMS_AUTH.clearSession();
      document.getElementById('smsConsole').style.display = 'none';
      document.getElementById('publicPortal').style.display = 'block';
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
      showToast('Signed out of School Management Console.', 'fa-arrow-right-from-bracket');
    });
  }

  if (dismissOnboardingBtn) {
    dismissOnboardingBtn.addEventListener('click', () => {
      document.getElementById('onboardingBanner').style.display = 'none';
      const session = SMS_AUTH.getCurrentSession();
      if (session) {
        session.isNewlyRegistered = false;
        SMS_AUTH.setCurrentSession(session);
      }
    });
  }

  if (btnPreviewPublicDirectory) {
    btnPreviewPublicDirectory.addEventListener('click', () => {
      document.getElementById('smsConsole').style.display = 'none';
      document.getElementById('publicPortal').style.display = 'block';
      document.body.style.overflow = '';
      document.getElementById('schools').scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (btnSaveSchoolSettings) {
    btnSaveSchoolSettings.addEventListener('click', () => {
      const session = SMS_AUTH.getCurrentSession();
      if (session) {
        const newName = document.getElementById('settingSchoolName').value.trim();
        const newLoc = document.getElementById('settingSchoolLocation').value.trim();
        session.schoolName = newName;
        session.schoolLocation = newLoc;
        SMS_AUTH.setCurrentSession(session);
        document.getElementById('smsCurrentSchoolName').textContent = `${newName} (${newLoc})`;
        showToast('Institutional profile settings updated!', 'fa-circle-check');
      }
    });
  }

  navItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const viewId = btn.getAttribute('data-view');
      switchSmsView(viewId);
    });
  });

  if (roleSelect) {
    roleSelect.addEventListener('change', (e) => {
      applyRoleView(e.target.value);
    });
  }

  // Quick enroll modal
  const btnQuickEnroll = document.getElementById('btnQuickEnroll');
  const btnOpenAddStudentModal = document.getElementById('btnOpenAddStudentModal');
  const addStudentModal = document.getElementById('addStudentModal');
  const addStudentCloseBtn = document.getElementById('addStudentCloseBtn');
  const addStudentForm = document.getElementById('addStudentForm');

  const openAddStudent = () => {
    if (addStudentModal) addStudentModal.classList.add('active');
  };

  if (btnQuickEnroll) btnQuickEnroll.addEventListener('click', openAddStudent);
  if (btnOpenAddStudentModal) btnOpenAddStudentModal.addEventListener('click', openAddStudent);
  if (addStudentCloseBtn) {
    addStudentCloseBtn.addEventListener('click', () => {
      addStudentModal.classList.remove('active');
    });
  }

  if (addStudentForm) {
    addStudentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fn = document.getElementById('newStudentFirstName').value.trim();
      const ln = document.getElementById('newStudentLastName').value.trim();
      const grade = document.getElementById('newStudentGrade').value;
      const section = document.getElementById('newStudentSection').value;
      const guardian = document.getElementById('newStudentGuardian').value.trim();
      const phone = document.getElementById('newStudentPhone').value.trim();

      const randomIdNum = Math.floor(100 + Math.random() * 900);
      const studentId = `STU-2025-0${randomIdNum}`;

      const newStudent = {
        id: studentId,
        name: `${fn} ${ln}`,
        grade: grade,
        section: section,
        guardian: guardian,
        phone: phone,
        attendanceRate: '100%',
        gpa: '3.75',
        status: 'Active'
      };

      SMS_STORE.students.unshift(newStudent);
      saveSmsStore();
      renderStudentsTable();
      updateKpiMetrics();

      addStudentModal.classList.remove('active');
      addStudentForm.reset();
      showToast(`Student ${newStudent.name} enrolled with ID: ${studentId}`, 'fa-user-check');
    });
  }

  const btnSaveAttendance = document.getElementById('btnSaveAttendance');
  if (btnSaveAttendance) {
    btnSaveAttendance.addEventListener('click', () => {
      showToast('Daily attendance saved & synchronized with SIS records!', 'fa-clipboard-check');
      updateKpiMetrics();
    });
  }

  const btnSaveGradebook = document.getElementById('btnSaveGradebook');
  if (btnSaveGradebook) {
    btnSaveGradebook.addEventListener('click', () => {
      showToast('Exam scores & term GPAs calculated and committed!', 'fa-graduation-cap');
    });
  }

  renderAdmissionsTable();
  renderStudentsTable();
  renderAttendanceRoster();
  renderGradebookTable();
  renderFinanceTable();
  updateAdmissionsBadge();
  updateKpiMetrics();

  const attDateInput = document.getElementById('attendanceDateInput');
  if (attDateInput) attDateInput.value = new Date().toISOString().split('T')[0];
}

function applyRoleView(role) {
  const userAvatar = document.getElementById('smsUserAvatar');
  const userName = document.getElementById('smsUserName');
  const userRoleBadge = document.getElementById('smsUserRoleBadge');
  const navAdmissionsBtn = document.getElementById('navAdmissionsBtn');
  const navSettingsBtn = document.getElementById('navSettingsBtn');
  const session = SMS_AUTH.getCurrentSession();

  if (role === 'admin') {
    if (userName) userName.textContent = session ? session.adminName : 'Dr. Eleanor Walker';
    if (userRoleBadge) userRoleBadge.textContent = 'Head of School / Admin';
    if (navAdmissionsBtn) navAdmissionsBtn.style.display = 'flex';
    if (navSettingsBtn) navSettingsBtn.style.display = 'flex';
  } else if (role === 'teacher') {
    if (userAvatar) userAvatar.textContent = 'RD';
    if (userName) userName.textContent = 'Robert Davis, M.Ed.';
    if (userRoleBadge) userRoleBadge.textContent = 'Faculty Head - Science';
    if (navAdmissionsBtn) navAdmissionsBtn.style.display = 'none';
    if (navSettingsBtn) navSettingsBtn.style.display = 'none';
  } else if (role === 'student') {
    if (userAvatar) userAvatar.textContent = 'AH';
    if (userName) userName.textContent = 'Alexander Hamilton';
    if (userRoleBadge) userRoleBadge.textContent = 'Enrolled Student &bull; Grade 9';
    if (navAdmissionsBtn) navAdmissionsBtn.style.display = 'none';
    if (navSettingsBtn) navSettingsBtn.style.display = 'none';
    switchSmsView('studentPortal');
  }
}

function switchSmsView(viewId) {
  document.querySelectorAll('.sms-view-panel').forEach((panel) => {
    panel.classList.remove('active');
  });

  document.querySelectorAll('.sms-nav-item').forEach((item) => {
    item.classList.toggle('active', item.getAttribute('data-view') === viewId);
  });

  const targetPanel = document.getElementById(`view-${viewId}`);
  if (targetPanel) {
    targetPanel.classList.add('active');
  }
}

function updateAdmissionsBadge() {
  const pendingCount = SMS_STORE.admissions.filter((a) => a.status === 'Pending Review').length;
  const badge = document.getElementById('admissionsBadgeCount');
  const kpiPending = document.getElementById('kpiPendingApps');
  if (badge) badge.textContent = pendingCount;
  if (kpiPending) kpiPending.textContent = pendingCount;
}

function updateKpiMetrics() {
  const totalStudents = document.getElementById('kpiTotalStudents');
  if (totalStudents) totalStudents.textContent = SMS_STORE.students.length + 836;
  updateAdmissionsBadge();
}

/* ==========================================================================
   RENDER TABLES: ADMISSIONS, STUDENTS, ATTENDANCE, GRADEBOOK, FINANCE
   ========================================================================== */
function renderAdmissionsTable() {
  const tbody = document.getElementById('admissionsTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  SMS_STORE.admissions.forEach((app, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${app.refId}</strong></td>
      <td>${app.studentName}</td>
      <td>${app.grade}</td>
      <td><span class="tag-pill">${app.school}</span></td>
      <td>${app.guardianEmail}</td>
      <td>
        <span class="badge-status-pill ${app.status === 'Enrolled' ? 'success' : app.status === 'Interview Scheduled' ? 'pending' : 'blue'}">
          ${app.status}
        </span>
      </td>
      <td>
        <div class="table-actions">
          ${
            app.status !== 'Enrolled'
              ? `<button type="button" class="btn btn-primary btn-sm enroll-applicant-btn" data-idx="${idx}" title="Approve & Enroll into SIS">
                   <i class="fa-solid fa-user-check"></i> Approve &amp; Enroll
                 </button>`
              : `<span class="badge-status-pill success"><i class="fa-solid fa-check"></i> In SIS</span>`
          }
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll('.enroll-applicant-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const idx = e.currentTarget.getAttribute('data-idx');
      enrollApplicantFromQueue(idx);
    });
  });
}

function enrollApplicantFromQueue(idx) {
  const app = SMS_STORE.admissions[idx];
  if (!app) return;

  app.status = 'Enrolled';

  const randomIdNum = Math.floor(110 + Math.random() * 880);
  const studentId = `STU-2025-0${randomIdNum}`;

  const enrolledStudent = {
    id: studentId,
    name: app.studentName,
    grade: app.grade.split('(')[0].trim(),
    section: 'Section A',
    guardian: app.guardianName || 'Guardian',
    phone: app.guardianPhone || '(555) 000-0000',
    attendanceRate: '100%',
    gpa: '3.85',
    status: 'Active'
  };

  SMS_STORE.students.unshift(enrolledStudent);
  saveSmsStore();

  renderAdmissionsTable();
  renderStudentsTable();
  renderAttendanceRoster();
  renderGradebookTable();
  updateKpiMetrics();

  showToast(`Applicant ${app.studentName} approved! Enrolled into SIS as ${studentId}`, 'fa-graduation-cap');
}

function renderStudentsTable() {
  const tbody = document.getElementById('studentsTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  SMS_STORE.students.forEach((s) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${s.id}</strong></td>
      <td>${s.name}</td>
      <td>${s.grade} &bull; ${s.section}</td>
      <td>${s.guardian} <br><small class="text-muted">${s.phone}</small></td>
      <td><strong>${s.attendanceRate}</strong></td>
      <td><span class="badge-status-pill ${parseFloat(s.gpa) >= 3.8 ? 'success' : 'blue'}">${s.gpa}</span></td>
      <td><span class="badge-status-pill success">${s.status}</span></td>
      <td>
        <button type="button" class="btn-icon" title="View Profile" onclick="alert('Viewing full student record for ${s.name} (${s.id})')">
          <i class="fa-solid fa-eye"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function renderAttendanceRoster() {
  const tbody = document.getElementById('attendanceTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  let presentCount = 0;
  let absentCount = 0;
  let excusedCount = 0;

  SMS_STORE.students.slice(0, 6).forEach((s, idx) => {
    presentCount++;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${s.id}</strong></td>
      <td>${s.name}</td>
      <td>${s.attendanceRate}</td>
      <td>
        <div class="att-toggle-group">
          <button type="button" class="att-btn present active" data-idx="${idx}" data-state="P">P</button>
          <button type="button" class="att-btn absent" data-idx="${idx}" data-state="A">A</button>
          <button type="button" class="att-btn excused" data-idx="${idx}" data-state="E">E</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  const countPresentEl = document.getElementById('attCountPresent');
  const countAbsentEl = document.getElementById('attCountAbsent');
  const countExcusedEl = document.getElementById('attCountExcused');

  if (countPresentEl) countPresentEl.textContent = presentCount;
  if (countAbsentEl) countAbsentEl.textContent = absentCount;
  if (countExcusedEl) countExcusedEl.textContent = excusedCount;

  tbody.querySelectorAll('.att-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const parentGroup = e.currentTarget.parentElement;
      parentGroup.querySelectorAll('.att-btn').forEach((b) => b.classList.remove('active'));
      e.currentTarget.classList.add('active');

      let p = 0, a = 0, ex = 0;
      tbody.querySelectorAll('.att-btn.active').forEach((b) => {
        const state = b.getAttribute('data-state');
        if (state === 'P') p++;
        if (state === 'A') a++;
        if (state === 'E') ex++;
      });
      if (countPresentEl) countPresentEl.textContent = p;
      if (countAbsentEl) countAbsentEl.textContent = a;
      if (countExcusedEl) countExcusedEl.textContent = ex;
    });
  });
}

function renderGradebookTable() {
  const tbody = document.getElementById('gradebookTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  const sampleGrades = [
    { cw: 38, ex: 56 },
    { cw: 40, ex: 58 },
    { cw: 35, ex: 51 },
    { cw: 39, ex: 54 },
    { cw: 36, ex: 52 },
    { cw: 37, ex: 55 }
  ];

  SMS_STORE.students.slice(0, 6).forEach((s, idx) => {
    const g = sampleGrades[idx] || { cw: 37, ex: 53 };
    const total = g.cw + g.ex;
    const letter = total >= 93 ? 'A' : total >= 90 ? 'A-' : total >= 87 ? 'B+' : total >= 83 ? 'B' : 'B-';
    const gpa = total >= 93 ? '4.00' : total >= 90 ? '3.70' : total >= 87 ? '3.30' : '3.00';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${s.id}</strong></td>
      <td>${s.name}</td>
      <td><input type="number" class="grade-input cw-input" value="${g.cw}" max="40" min="0" /> / 40</td>
      <td><input type="number" class="grade-input ex-input" value="${g.ex}" max="60" min="0" /> / 60</td>
      <td><strong class="total-score">${total}%</strong></td>
      <td><span class="badge-status-pill success letter-badge">${letter}</span></td>
      <td><span class="gpa-val">${gpa}</span></td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('.cw-input, .ex-input').forEach((input) => {
    input.addEventListener('input', (e) => {
      const tr = e.currentTarget.closest('tr');
      const cw = parseFloat(tr.querySelector('.cw-input').value) || 0;
      const ex = parseFloat(tr.querySelector('.ex-input').value) || 0;
      const total = Math.min(100, Math.max(0, cw + ex));
      const letter = total >= 93 ? 'A' : total >= 90 ? 'A-' : total >= 87 ? 'B+' : total >= 83 ? 'B' : 'B-';
      const gpa = total >= 93 ? '4.00' : total >= 90 ? '3.70' : total >= 87 ? '3.30' : '3.00';

      tr.querySelector('.total-score').textContent = `${total}%`;
      tr.querySelector('.letter-badge').textContent = letter;
      tr.querySelector('.gpa-val').textContent = gpa;
    });
  });
}

function renderFinanceTable() {
  const tbody = document.getElementById('financeTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  SMS_STORE.invoices.forEach((inv, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${inv.id}</strong></td>
      <td>${inv.studentName}</td>
      <td>${inv.desc}</td>
      <td>${inv.dueDate}</td>
      <td><strong>${inv.amount}</strong></td>
      <td>
        <span class="badge-status-pill ${inv.status === 'Paid' ? 'success' : inv.status === 'Pending' ? 'pending' : 'danger'}">
          ${inv.status}
        </span>
      </td>
      <td>
        <div class="table-actions">
          ${
            inv.status !== 'Paid'
              ? `<button type="button" class="btn btn-primary btn-sm pay-invoice-btn" data-idx="${idx}">
                   <i class="fa-solid fa-credit-card"></i> Record Payment
                 </button>`
              : `<span class="badge-status-pill success"><i class="fa-solid fa-receipt"></i> Receipt Issued</span>`
          }
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll('.pay-invoice-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const idx = e.currentTarget.getAttribute('data-idx');
      SMS_STORE.invoices[idx].status = 'Paid';
      saveSmsStore();
      renderFinanceTable();
      showToast(`Payment recorded for Invoice ${SMS_STORE.invoices[idx].id}! Receipt generated.`, 'fa-receipt');
    });
  });
}

/* ==========================================================================
   TOAST NOTIFICATION HELPER
   ========================================================================== */
function showToast(message, iconClass = 'fa-circle-check') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="fa-solid ${iconClass} text-gold"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'all 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
