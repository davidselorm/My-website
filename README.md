# EduSuite SMS | Cloud School Management Operating System

A dedicated, multi-tenant cloud **School Management System (SMS / SIS)** engineered for independent day schools, preparatory academies, and K–12 networks.

EduSuite SMS replaces paper archives, disparate spreadsheets, and disconnected tools with a single institutional platform covering student records, digital compliance document vaults, daily classroom attendance, digital gradebooks, seal-stamped academic report cards, tuition fee ledgers, and direct parent messaging.

![EduSuite SMS Platform](https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80)

---

## Key Enterprise Modules

### 1. B2B SaaS Product & Pricing Matrix
- **SaaS Marketing Portal**: Product capabilities, enterprise compliance certifications (FERPA, COPPA, GDPR), and principal testimonials.
- **Interactive SaaS Pricing Calculator**:
  - Monthly vs. Annual toggle (Save 20%)
  - **Starter Academy**: Up to 250 students (Free forever)
  - **Growth Pro**: Up to 1,000 students, document vault, gradebook, and parent messenger (\$159/mo billed annually)
  - **Enterprise Consortium**: Unlimited students, multi-campus, and custom branding (\$399/mo billed annually)

### 2. Digital Document Verification Vault
- Compliance tracking for enrolled student records:
  - *Academic Transcripts*
  - *Immunization & Health Forms*
  - *Birth Certificates / Proof of Age*
  - *Guardian Identification*
- Administrative inspection with 1-click **"Mark All as Verified"** compliance validation.

### 3. Parent–School Communications & Messaging Center
- **Campus Announcement Broadcasts**: Dispatch school-wide bulletins with targeted audience selectors (All Parents & Faculty, Upper School, Grade 9 Parents).
- **Direct Parent–Faculty Messenger**: Real-time two-way direct chat interface between teachers/administrators and guardians.

### 4. Official Seal-Stamped Report Card Generator
- Generates a collegiate, print-ready academic transcript and report card:
  - Formal institutional crest, student particulars, and term attendance
  - Course-by-course breakdown with Coursework (40%) and Exam (60%) weightings
  - Cumulative GPA calculation (e.g. 3.88 / 4.00)
  - Official embossed seal badge, headmaster remarks, and signature lines

### 5. Browser CSV Data Export Engine
- 1-click browser download of clean, compliant `.csv` spreadsheets:
  - **Student Roster Export**: `students_roster_2025.csv`
  - **Daily Attendance Export**: `daily_attendance_report.csv`
  - **Tuition Financial Ledger Export**: `tuition_financial_ledger.csv`

### 6. Classroom Attendance & Digital Gradebook
- Fast 3-way daily attendance taker (**Present [P]**, **Absent [A]**, **Excused [E]**) with live campus rate calculations.
- Weighted gradebook with dynamic percentage, letter grade, and grade point calculation.

### 7. SaaS Subscription & License Management
- Live student license utilization meter (e.g. 842 / 1,000 seats utilized).
- Payment method previews and billing renewal tracking.

---

## Project Structure

```text
website.admission/
├── index.html              # Dedicated SaaS Product Landing Page + Full SMS Console
├── css/
│   └── styles.css          # Design system, SaaS pricing matrix, report cards, chat & modals
├── js/
│   └── script.js           # Multi-tenant state, CSV export engine, document vault & messaging
└── README.md               # Documentation & setup guide
```

---

## Quick Start (Running Locally)

```bash
# Using Python
python -m http.server 8000
```
Then visit [http://localhost:8000](http://localhost:8000) in your web browser.

---

## Deploying to GitHub Pages

1. Navigate to your repository settings on GitHub: `https://github.com/davidselorm/website.admission`.
2. Go to **Settings** &rarr; **Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, select branch `main` and folder `/(root)`.
4. Click **Save**. Your site is hosted live at:
   `https://davidselorm.github.io/website.admission/`

---

## License
&copy; 2025 EduSuite SMS Network. All rights reserved.
