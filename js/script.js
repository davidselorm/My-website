/**
 * EduSuite SMS - 3D Cloud School Management Operating System
 * Full unified engine: 3D Mouse Parallax & Card Tilt Physics, Floating Navigation,
 * Multi-Tenant SIS, Document Vault, Attendance, Gradebook, Official Report Card Generator,
 * Communications, Tuition Billing, SaaS Pricing Engine, and CSV Data Exports.
 */

document.addEventListener('DOMContentLoaded', () => {
  initPublicNav();
  initPricingToggle();
  initSchoolAuthGateway();
  initFaqAccordion();

  // 3D Visual Physics & Micro-Interactions
  init3dHeroCockpit();
  initCard3dTilt();

  // Initialize SMS Data Store & Modules
  initSmsDatabase();
  initSmsConsole();
  initDocumentVault();
  initReportCardGenerator();
  initCommunicationsCenter();
  initCsvExportEngine();
});

/* ==========================================================================
   INTERACTIVE 3D HERO COCKPIT MOUSE PARALLAX
   ========================================================================== */
function init3dHeroCockpit() {
  const stage = document.getElementById('hero3dStage');
  const scene = document.getElementById('cockpitScene');
  const card1 = document.getElementById('floatCard1');
  const card2 = document.getElementById('floatCard2');
  const card3 = document.getElementById('floatCard3');

  if (!stage || !scene) return;

  let mouseX = 0, mouseY = 0;
  let currentX = -8, currentY = 6;

  window.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) / (window.innerWidth / 2);
    const deltaY = (e.clientY - centerY) / (window.innerHeight / 2);

    mouseX = deltaX * 18; // Max 18 deg Y rotation
    mouseY = -deltaY * 14; // Max 14 deg X rotation
  });

  const animateCockpit = () => {
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;

    scene.style.transform = `rotateY(${currentX}deg) rotateX(${currentY}deg)`;

    if (card1) card1.style.transform = `translateZ(55px) translateY(${-currentY * 0.8}px) translateX(${currentX * 0.5}px)`;
    if (card2) card2.style.transform = `translateZ(85px) translateY(${currentY * 0.9}px) translateX(${-currentX * 0.6}px)`;
    if (card3) card3.style.transform = `translateZ(110px) translateY(${-currentY * 1.1}px) translateX(${currentX * 0.8}px)`;

    requestAnimationFrame(animateCockpit);
  };

  animateCockpit();
}

/* ==========================================================================
   3D CARD TILT & SPECULAR GLARE PHYSICS
   ========================================================================== */
function initCard3dTilt() {
  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach((card) => {
    const glare = card.querySelector('.card-glare');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

      if (glare) {
        glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.25) 0%, transparent 60%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/* ==========================================================================
   PUBLIC SAAS NAVBAR & INTERACTIVE PRICING
   ========================================================================== */
function initPublicNav() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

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
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

function initPricingToggle() {
  const toggle = document.getElementById('pricingBillingToggle');
  const labelMonthly = document.getElementById('labelMonthly');
  const labelAnnual = document.getElementById('labelAnnual');
  const proBilledText = document.getElementById('proBilledText');
  const entBilledText = document.getElementById('entBilledText');
  const amounts = document.querySelectorAll('.price-box .amount');

  if (!toggle) return;

  const updatePricing = () => {
    const isAnnual = toggle.checked;

    if (isAnnual) {
      if (labelAnnual) labelAnnual.classList.add('active');
      if (labelMonthly) labelMonthly.classList.remove('active');
      if (proBilledText) proBilledText.textContent = 'Billed annually ($1,908/yr)';
      if (entBilledText) entBilledText.textContent = 'Billed annually ($4,788/yr)';
    } else {
      if (labelMonthly) labelMonthly.classList.add('active');
      if (labelAnnual) labelAnnual.classList.remove('active');
      if (proBilledText) proBilledText.textContent = 'Billed monthly ($199/mo)';
      if (entBilledText) entBilledText.textContent = 'Billed monthly ($499/mo)';
    }

    amounts.forEach((el) => {
      const val = isAnnual ? el.getAttribute('data-annual') : el.getAttribute('data-monthly');
      if (val !== null) el.textContent = val;
    });
  };

  toggle.addEventListener('change', updatePricing);

  document.querySelectorAll('.btn-plan-select').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const plan = e.currentTarget.getAttribute('data-plan');
      openAuthModal('register', plan);
    });
  });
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
   SCHOOL AUTHENTICATION & MULTI-TENANT ENGINE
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
    const defaultSchools = [
      { id: 'walker', name: 'Walker Academy', location: 'Boston, MA', adminName: 'Dr. Eleanor Walker', category: 'College Preparatory' },
      { id: 'oakridge', name: 'Oakridge Preparatory', location: 'San Francisco, CA', adminName: 'Marcus Thorne', category: 'IB World & Boarding' }
    ];

    const school = email.includes('oakridge') ? defaultSchools[1] : defaultSchools[0];
    const session = {
      schoolId: school.id,
      schoolName: school.name,
      schoolLocation: school.location,
      schoolCategory: school.category,
      adminName: school.adminName,
      adminEmail: email,
      role: role,
      plan: 'Growth Pro Plan',
      token: 'sms-token-' + Date.now(),
      isNewlyRegistered: false
    };
    this.setCurrentSession(session);
    return session;
  },

  registerNewSchool(formData) {
    const newId = 'sch-' + Date.now().toString(36);
    const session = {
      schoolId: newId,
      schoolName: formData.name,
      schoolLocation: formData.location,
      schoolCategory: formData.category,
      adminName: formData.adminName,
      adminEmail: formData.adminEmail,
      role: 'admin',
      plan: formData.plan || 'Growth Pro Plan',
      token: 'sms-token-' + Date.now(),
      isNewlyRegistered: true
    };
    this.setCurrentSession(session);
    return session;
  }
};

function openAuthModal(defaultTab = 'signin', planSelection = 'Growth Pro') {
  const authModal = document.getElementById('schoolAuthModal');
  const tabSignIn = document.getElementById('tabBtnSignIn');
  const tabRegister = document.getElementById('tabBtnRegister');
  const formSignIn = document.getElementById('schoolSignInForm');
  const formRegister = document.getElementById('schoolRegisterForm');
  const title = document.getElementById('authModalTitle');

  if (!authModal) return;

  authModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (defaultTab === 'register') {
    tabRegister.classList.add('active');
    tabSignIn.classList.remove('active');
    formRegister.classList.add('active');
    formSignIn.classList.remove('active');
    title.textContent = `Register Institution (${planSelection})`;
  } else {
    tabSignIn.classList.add('active');
    tabRegister.classList.remove('active');
    formSignIn.classList.add('active');
    formRegister.classList.remove('active');
    title.textContent = 'School Management Gateway';
  }
}

function closeAuthModal() {
  const authModal = document.getElementById('schoolAuthModal');
  if (authModal) {
    authModal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function initSchoolAuthGateway() {
  const authModal = document.getElementById('schoolAuthModal');
  const closeBtn = document.getElementById('authModalCloseBtn');
  const tabSignIn = document.getElementById('tabBtnSignIn');
  const tabRegister = document.getElementById('tabBtnRegister');
  const formSignIn = document.getElementById('schoolSignInForm');
  const formRegister = document.getElementById('schoolRegisterForm');
  const linkToRegister = document.getElementById('authSwitchToRegister');
  const linkToSignIn = document.getElementById('authSwitchToSignIn');

  if (tabSignIn) tabSignIn.addEventListener('click', () => openAuthModal('signin'));
  if (tabRegister) tabRegister.addEventListener('click', () => openAuthModal('register'));
  if (linkToRegister) linkToRegister.addEventListener('click', (e) => { e.preventDefault(); openAuthModal('register'); });
  if (linkToSignIn) linkToSignIn.addEventListener('click', (e) => { e.preventDefault(); openAuthModal('signin'); });
  if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);

  [
    document.getElementById('openSchoolAuthModalRegister'),
    document.getElementById('navBtnGetStarted'),
    document.getElementById('heroBtnRegister'),
    document.getElementById('featuresBtnRegister'),
    document.getElementById('footerRegisterSchool')
  ].forEach((trig) => {
    if (trig) trig.addEventListener('click', (e) => {
      e.preventDefault();
      openAuthModal('register');
    });
  });

  // 1-Click Demo Sign-Ins
  document.querySelectorAll('.demo-pill-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const demoType = e.currentTarget.getAttribute('data-demo');
      let email = 'admissions@walkeracademy.edu';
      let role = 'admin';

      if (demoType === 'oakridge') {
        email = 'dean@oakridge.edu';
      } else if (demoType === 'teacher') {
        email = 'faculty@walkeracademy.edu';
        role = 'teacher';
      }

      SMS_AUTH.loginSchool(email, role);
      closeAuthModal();
      showToast(`Signed in as ${role === 'admin' ? 'Administrator' : 'Faculty'}!`, 'fa-user-check');
      launchSmsConsoleUI();
    });
  });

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

  if (formRegister) {
    formRegister.addEventListener('submit', (e) => {
      e.preventDefault();
      const schoolName = document.getElementById('regSchoolName').value.trim();
      const schoolCategory = document.getElementById('regSchoolCategory').value;
      const schoolLocation = document.getElementById('regSchoolLocation').value.trim();
      const adminName = document.getElementById('regAdminName').value.trim();
      const adminEmail = document.getElementById('regAdminEmail').value.trim();

      SMS_AUTH.registerNewSchool({
        name: schoolName,
        category: schoolCategory,
        location: schoolLocation,
        adminName: adminName,
        adminEmail: adminEmail
      });

      closeAuthModal();
      formRegister.reset();

      showToast(`Congratulations! ${schoolName} is registered and active!`, 'fa-school-flag');
      launchSmsConsoleUI();
    });
  }

  if (authModal) {
    authModal.addEventListener('click', (e) => {
      if (e.target === authModal) closeAuthModal();
    });
  }
}

/* ==========================================================================
   SMS CONSOLE WORKSPACE & DATA STORE
   ========================================================================== */
let SMS_STORE = {
  students: [],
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
      docsStatus: 'Verified',
      docsCount: '4/4'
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
      docsStatus: 'Under Review',
      docsCount: '3/4'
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
      docsStatus: 'Verified',
      docsCount: '4/4'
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
      docsStatus: 'Verified',
      docsCount: '4/4'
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
      docsStatus: 'Under Review',
      docsCount: '2/4'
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
      docsStatus: 'Verified',
      docsCount: '4/4'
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

    const storedInvoices = localStorage.getItem('sms_invoices');
    SMS_STORE.invoices = storedInvoices ? JSON.parse(storedInvoices) : defaultInvoices;
  } catch (err) {
    SMS_STORE.students = defaultStudents;
    SMS_STORE.invoices = defaultInvoices;
  }
}

function saveSmsStore() {
  try {
    localStorage.setItem('sms_students', JSON.stringify(SMS_STORE.students));
    localStorage.setItem('sms_invoices', JSON.stringify(SMS_STORE.invoices));
  } catch (e) {
    console.warn(e);
  }
}

function gateOrLaunchSmsConsole(targetView = 'dashboard', targetRole = 'admin') {
  const session = SMS_AUTH.getCurrentSession();
  if (!session) {
    openAuthModal('signin');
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

  if (session) {
    if (schoolNameHeader) {
      schoolNameHeader.textContent = `${session.schoolName} (${session.schoolLocation || 'Accredited'})`;
    }

    if (userAvatar) {
      const initials = session.schoolName.split(' ').map((n) => n[0]).slice(0, 2).join('');
      userAvatar.textContent = initials || 'SC';
    }

    if (userName) userName.textContent = session.adminName || 'Dr. Eleanor Walker';
    if (userRoleBadge) userRoleBadge.textContent = 'Head of School / Admin';

    if (session.isNewlyRegistered && onboardingBanner) {
      onboardingBanner.style.display = 'flex';
    } else if (onboardingBanner) {
      onboardingBanner.style.display = 'none';
    }

    const setSchoolName = document.getElementById('settingSchoolName');
    const setCategory = document.getElementById('settingSchoolCategory');
    const setLocation = document.getElementById('settingSchoolLocation');
    const setAdmin = document.getElementById('settingAdminName');
    const setAdminEmail = document.getElementById('settingAdminEmail');
    const idCardSchoolName = document.getElementById('idCardSchoolName');
    const rcSchoolName = document.getElementById('rcSchoolName');

    if (setSchoolName) setSchoolName.value = session.schoolName;
    if (setCategory) setCategory.value = session.schoolCategory || 'College Preparatory';
    if (setLocation) setLocation.value = session.schoolLocation || 'Boston, MA';
    if (setAdmin) setAdmin.value = session.adminName;
    if (setAdminEmail) setAdminEmail.value = session.adminEmail;
    if (idCardSchoolName) idCardSchoolName.textContent = session.schoolName.toUpperCase();
    if (rcSchoolName) rcSchoolName.textContent = session.schoolName.toUpperCase();
  }

  applyRoleView(activeRole);
  switchSmsView(targetView);
}

function initSmsConsole() {
  const closeBtn = document.getElementById('closeSmsConsoleBtn');
  const roleSelect = document.getElementById('smsRoleSelect');
  const navItems = document.querySelectorAll('.sms-nav-item');
  const dismissOnboardingBtn = document.getElementById('dismissOnboardingBtn');
  const btnSaveSchoolSettings = document.getElementById('btnSaveSchoolSettings');
  const btnQuickEnroll = document.getElementById('btnQuickEnroll');
  const btnOpenAddStudentModal = document.getElementById('btnOpenAddStudentModal');
  const addStudentModal = document.getElementById('addStudentModal');
  const addStudentCloseBtn = document.getElementById('addStudentCloseBtn');
  const addStudentForm = document.getElementById('addStudentForm');

  [
    document.getElementById('launchSmsTopBtn'),
    document.getElementById('launchSmsNavBtn'),
    document.getElementById('launchSmsHeroBtn'),
    document.getElementById('featuresBtnDemo'),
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
        gpa: '3.80',
        docsStatus: 'Under Review',
        docsCount: '2/4'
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

  const btnUpgradePlanModal = document.getElementById('btnUpgradePlanModal');
  if (btnUpgradePlanModal) {
    btnUpgradePlanModal.addEventListener('click', () => {
      showToast('Enterprise Consortium requested! An institutional account manager will contact you.', 'fa-bolt');
    });
  }

  renderStudentsTable();
  renderAttendanceRoster();
  renderGradebookTable();
  renderFinanceTable();
  updateKpiMetrics();

  const attDateInput = document.getElementById('attendanceDateInput');
  if (attDateInput) attDateInput.value = new Date().toISOString().split('T')[0];
}

function applyRoleView(role) {
  const userAvatar = document.getElementById('smsUserAvatar');
  const userName = document.getElementById('smsUserName');
  const userRoleBadge = document.getElementById('smsUserRoleBadge');
  const navSettingsBtn = document.getElementById('navSettingsBtn');
  const navSubscriptionBtn = document.getElementById('navSubscriptionBtn');
  const session = SMS_AUTH.getCurrentSession();

  if (role === 'admin') {
    if (userName) userName.textContent = session ? session.adminName : 'Dr. Eleanor Walker';
    if (userRoleBadge) userRoleBadge.textContent = 'Head of School / Admin';
    if (navSettingsBtn) navSettingsBtn.style.display = 'flex';
    if (navSubscriptionBtn) navSubscriptionBtn.style.display = 'flex';
  } else if (role === 'teacher') {
    if (userAvatar) userAvatar.textContent = 'RD';
    if (userName) userName.textContent = 'Robert Davis, M.Ed.';
    if (userRoleBadge) userRoleBadge.textContent = 'Faculty Head - Science';
    if (navSettingsBtn) navSettingsBtn.style.display = 'none';
    if (navSubscriptionBtn) navSubscriptionBtn.style.display = 'none';
  } else if (role === 'student') {
    if (userAvatar) userAvatar.textContent = 'AH';
    if (userName) userName.textContent = 'Alexander Hamilton';
    if (userRoleBadge) userRoleBadge.textContent = 'Enrolled Student &bull; Grade 9';
    if (navSettingsBtn) navSettingsBtn.style.display = 'none';
    if (navSubscriptionBtn) navSubscriptionBtn.style.display = 'none';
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

function updateKpiMetrics() {
  const totalStudents = document.getElementById('kpiTotalStudents');
  if (totalStudents) totalStudents.textContent = SMS_STORE.students.length + 836;

  const seatCount = document.getElementById('seatCountLabel');
  const seatFill = document.getElementById('seatProgressFill');
  const totalCount = SMS_STORE.students.length + 836;
  if (seatCount) seatCount.textContent = `${totalCount} / 1,000 Seats (${(totalCount / 10).toFixed(1)}%)`;
  if (seatFill) seatFill.style.width = `${(totalCount / 10).toFixed(1)}%`;
}

/* ==========================================================================
   TABLE RENDERING: STUDENTS, ATTENDANCE, GRADEBOOK, FINANCE
   ========================================================================== */
function renderStudentsTable() {
  const tbody = document.getElementById('studentsTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  SMS_STORE.students.forEach((s, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${s.id}</strong></td>
      <td>${s.name}</td>
      <td>${s.grade} &bull; ${s.section}</td>
      <td>${s.guardian} <br><small class="text-muted">${s.phone}</small></td>
      <td><strong>${s.attendanceRate}</strong></td>
      <td><span class="badge-status-pill ${parseFloat(s.gpa) >= 3.8 ? 'success' : 'blue'}">${s.gpa}</span></td>
      <td>
        <span class="badge-status-pill ${s.docsStatus === 'Verified' ? 'success' : 'pending'}">
          <i class="fa-solid ${s.docsStatus === 'Verified' ? 'fa-check' : 'fa-clock'}"></i> ${s.docsCount}
        </span>
      </td>
      <td>
        <div class="table-actions">
          <button type="button" class="btn btn-primary btn-sm view-docs-btn" data-idx="${idx}" title="Inspect Document Vault">
            <i class="fa-solid fa-file-shield"></i> Vault
          </button>
          <button type="button" class="btn-icon generate-single-rc-btn" data-idx="${idx}" title="Generate Official Report Card">
            <i class="fa-solid fa-stamp"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll('.view-docs-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const idx = e.currentTarget.getAttribute('data-idx');
      openDocumentVaultForStudent(idx);
    });
  });

  document.querySelectorAll('.generate-single-rc-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const idx = e.currentTarget.getAttribute('data-idx');
      openReportCardForStudent(idx);
    });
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
   UPGRADE 1: DIGITAL DOCUMENT VERIFICATION VAULT
   ========================================================================== */
let activeVaultStudentIndex = 0;

function initDocumentVault() {
  const modal = document.getElementById('docVerifyModal');
  const closeBtn = document.getElementById('docModalCloseBtn');
  const doneBtn = document.getElementById('docModalDoneBtn');
  const markAllBtn = document.getElementById('btnMarkAllDocsVerified');

  const closeModal = () => {
    if (modal) modal.classList.remove('active');
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (doneBtn) doneBtn.addEventListener('click', closeModal);

  if (markAllBtn) {
    markAllBtn.addEventListener('click', () => {
      const student = SMS_STORE.students[activeVaultStudentIndex];
      if (student) {
        student.docsStatus = 'Verified';
        student.docsCount = '4/4';
        saveSmsStore();
        renderStudentsTable();
        showToast(`All compliance documents verified for ${student.name}!`, 'fa-shield-check');
        closeModal();
      }
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
}

function openDocumentVaultForStudent(idx) {
  activeVaultStudentIndex = idx;
  const student = SMS_STORE.students[idx];
  const modal = document.getElementById('docVerifyModal');
  if (!student || !modal) return;

  document.getElementById('docStudentName').textContent = student.name;
  document.getElementById('docStudentId').textContent = student.id;

  modal.classList.add('active');
}

/* ==========================================================================
   UPGRADE 2: COMMUNICATIONS & PARENT MESSAGING
   ========================================================================== */
function initCommunicationsCenter() {
  const broadcastForm = document.getElementById('broadcastForm');
  const broadcastsList = document.getElementById('broadcastsList');
  const chatForm = document.getElementById('chatInputForm');
  const chatMessagesBox = document.getElementById('chatMessagesBox');
  const chatInputText = document.getElementById('chatInputText');

  if (broadcastForm && broadcastsList) {
    broadcastForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('broadcastTitle').value.trim();
      const body = document.getElementById('broadcastBody').value.trim();

      const li = document.createElement('li');
      li.className = 'activity-item';
      li.innerHTML = `
        <div class="act-dot gold"></div>
        <div class="act-text">
          <strong>${title}</strong>
          <span>${body}</span>
        </div>
        <span class="act-time">Just now</span>
      `;

      broadcastsList.insertBefore(li, broadcastsList.firstChild);
      broadcastForm.reset();
      showToast('Campus broadcast dispatched to faculty & parents!', 'fa-bullhorn');
    });
  }

  if (chatForm && chatMessagesBox && chatInputText) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInputText.value.trim();
      if (!text) return;

      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const outBubble = document.createElement('div');
      outBubble.className = 'chat-bubble outgoing';
      outBubble.innerHTML = `
        <p>${text}</p>
        <span class="chat-time">${timeStr}</span>
      `;
      chatMessagesBox.appendChild(outBubble);
      chatInputText.value = '';
      chatMessagesBox.scrollTop = chatMessagesBox.scrollHeight;

      setTimeout(() => {
        const inBubble = document.createElement('div');
        inBubble.className = 'chat-bubble incoming';
        inBubble.innerHTML = `
          <p>Thank you so much for the prompt update! We will ensure Alexander arrives prepared.</p>
          <span class="chat-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        `;
        chatMessagesBox.appendChild(inBubble);
        chatMessagesBox.scrollTop = chatMessagesBox.scrollHeight;
        showToast('New incoming message from Patricia Hamilton!', 'fa-comment-dots');
      }, 1200);
    });
  }
}

/* ==========================================================================
   UPGRADE 3: OFFICIAL REPORT CARD GENERATOR
   ========================================================================== */
function initReportCardGenerator() {
  const modal = document.getElementById('reportCardModal');
  const closeBtn = document.getElementById('reportCardModalCloseBtn');
  const doneBtn = document.getElementById('reportCardCloseBtn');
  const quickTrigger = document.getElementById('btnQuickReportCard');
  const openReportCardModalBtn = document.getElementById('btnOpenReportCardModal');

  const closeModal = () => {
    if (modal) modal.classList.remove('active');
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (doneBtn) doneBtn.addEventListener('click', closeModal);

  if (quickTrigger) {
    quickTrigger.addEventListener('click', () => openReportCardForStudent(0));
  }

  if (openReportCardModalBtn) {
    openReportCardModalBtn.addEventListener('click', () => openReportCardForStudent(0));
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
}

function openReportCardForStudent(idx) {
  const student = SMS_STORE.students[idx] || SMS_STORE.students[0];
  const modal = document.getElementById('reportCardModal');
  if (!student || !modal) return;

  const session = SMS_AUTH.getCurrentSession();
  const schoolName = session ? session.schoolName : 'Walker Academy';
  const schoolLocation = session ? session.schoolLocation : 'Boston, MA';

  document.getElementById('rcSchoolName').textContent = schoolName.toUpperCase();
  document.getElementById('rcSchoolLocation').textContent = `${schoolLocation} • Accredited Institution`;
  document.getElementById('rcStudentName').textContent = student.name;
  document.getElementById('rcStudentId').textContent = student.id;
  document.getElementById('rcGradeLevel').textContent = `${student.grade} • ${student.section}`;
  document.getElementById('rcAttendance').textContent = `${student.attendanceRate} (Honors Attendance)`;
  document.getElementById('rcGpa').textContent = `${student.gpa} / 4.00 (High Honors Standing)`;

  modal.classList.add('active');
}

/* ==========================================================================
   UPGRADE 4: CSV DATA EXPORT ENGINE
   ========================================================================== */
function initCsvExportEngine() {
  const toggleBtn = document.getElementById('btnExportMenuToggle');
  const menu = document.getElementById('exportDropdownMenu');

  if (toggleBtn && menu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.style.display = menu.style.display === 'none' ? 'flex' : 'none';
    });

    document.addEventListener('click', () => {
      menu.style.display = 'none';
    });
  }

  const exportRosterBtn = document.getElementById('exportRosterCsvBtn');
  const exportStudentsTableBtn = document.getElementById('btnExportStudentsTable');
  if (exportRosterBtn) exportRosterBtn.addEventListener('click', downloadRosterCsv);
  if (exportStudentsTableBtn) exportStudentsTableBtn.addEventListener('click', downloadRosterCsv);

  const exportAttBtn = document.getElementById('exportAttendanceCsvBtn');
  const exportAttTableBtn = document.getElementById('btnExportAttendanceTable');
  if (exportAttBtn) exportAttBtn.addEventListener('click', downloadAttendanceCsv);
  if (exportAttTableBtn) exportAttTableBtn.addEventListener('click', downloadAttendanceCsv);

  const exportFinanceBtn = document.getElementById('exportFinanceCsvBtn');
  const exportFinanceTableBtn = document.getElementById('btnExportFinanceTable');
  if (exportFinanceBtn) exportFinanceBtn.addEventListener('click', downloadFinanceCsv);
  if (exportFinanceTableBtn) exportFinanceTableBtn.addEventListener('click', downloadFinanceCsv);
}

function triggerCsvDownload(csvContent, filename) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast(`Exported ${filename} successfully!`, 'fa-file-csv');
}

function downloadRosterCsv() {
  const headers = ['StudentID', 'FullName', 'Grade', 'Section', 'GuardianName', 'GuardianPhone', 'AttendanceRate', 'CumulativeGPA', 'DocumentStatus'];
  const rows = SMS_STORE.students.map((s) => [
    `"${s.id}"`,
    `"${s.name}"`,
    `"${s.grade}"`,
    `"${s.section}"`,
    `"${s.guardian}"`,
    `"${s.phone}"`,
    `"${s.attendanceRate}"`,
    `"${s.gpa}"`,
    `"${s.docsStatus || 'Verified'}"`
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  triggerCsvDownload(csv, 'students_roster_2025.csv');
}

function downloadAttendanceCsv() {
  const headers = ['StudentID', 'FullName', 'AcademicDate', 'GradeSection', 'AttendanceStatus', 'TermPercentage'];
  const today = new Date().toISOString().split('T')[0];
  const rows = SMS_STORE.students.map((s) => [
    `"${s.id}"`,
    `"${s.name}"`,
    `"${today}"`,
    `"${s.grade} - ${s.section}"`,
    `"Present"`,
    `"${s.attendanceRate}"`
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  triggerCsvDownload(csv, 'daily_attendance_report.csv');
}

function downloadFinanceCsv() {
  const headers = ['InvoiceID', 'StudentName', 'Description', 'DueDate', 'Amount', 'PaymentStatus'];
  const rows = SMS_STORE.invoices.map((inv) => [
    `"${inv.id}"`,
    `"${inv.studentName}"`,
    `"${inv.desc}"`,
    `"${inv.dueDate}"`,
    `"${inv.amount}"`,
    `"${inv.status}"`
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  triggerCsvDownload(csv, 'tuition_financial_ledger.csv');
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
