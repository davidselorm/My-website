# AdmissionHub & School Management System (SMS)

A unified educational operating ecosystem combining a **Universal Admissions Portal** (the "Common Application" for K–12 and preparatory institutions) with a full-featured, multi-tenant **School Management System (SMS / SIS)**.

Before an institution can use the SMS, schools must register their institution or sign in through the **School Gateway**. Newly registered schools are immediately published to the public directory for student discovery and universal applications!

![AdmissionHub SMS Platform](https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80)

---

## What's New: School Registration & Authentication Gateway

### 1. Mandatory School Onboarding & Registration
- Any new school administrator can register their institution via the **"Register Your School"** portal.
- **Onboarding Wizard**:
  - **Institutional Identity**: School Name, Category (College Prep, STEM, Arts, Boarding, Classical), Location, Grade Span, and Capacity.
  - **Administrator Credentials**: Head of School/Dean Name, Official Email, Phone, and Password.
- **Automatic Multi-Tenant Setup**:
  - Automatically provisions an isolated operational tenant in the SMS.
  - **Dynamic Public Directory Sync**: The newly registered school is instantly added to the public school directory and application forms so prospective families can find and apply to it immediately!
  - Auto-logs in the administrator and launches their personalized console with an onboarding welcome banner.

### 2. Gated Access & Multi-Role Gateway
- Clicking **"Launch SMS Console"** or **"SMS Portal"** requires authentication.
- **1-Click Quick Demo Sign-Ins**:
  - Reviewers and evaluators can instantly test the system with 1-click presets:
    - *Walker Academy (Administrator)*
    - *Oakridge Prep (Dean)*
    - *Science Faculty (Teacher)*

---

## Core System Modules

### Public Admissions Portal
- **Universal Directory & Live Search**: Filter schools by division (Lower, Middle, Upper), STEM, Arts, or Boarding.
- **Universal Standardized Application**: One form to apply to any partner school or enter custom institutions. Applications immediately feed into the institution's SMS queue.
- **Live Status Tracker**: Real-time progress tracker using unique Application Reference IDs (`ADM-2025-XXXX`).

### School Management System (SMS Console)
- **Admissions-to-SIS Pipeline (The Bridge)**: Review public submissions, inspect family details, and click **"Approve & Enroll"** to automatically assign a Student ID (`STU-2025-XXXX`) and transfer the student into the active SIS directory.
- **Executive Overview Dashboard**: Live KPIs (*Active Students*, *Pending Admissions*, *Daily Attendance %*, *Tuition Collected*), division charts, and live activity audit log.
- **Student Information System (SIS Directory)**: Searchable and grade-filtered student records with GPAs, attendance, and guardian contacts. Direct *"Add New Student"* modal.
- **Daily Classroom Attendance Taker**: Interactive 3-way toggle buttons (**Present [P]**, **Absent [A]**, **Excused [E]**) with live percentage calculation.
- **Digital Gradebook**: Coursework and exam score inputs that automatically compute **Total %**, **Letter Grade (A+, A, B)**, and **GPA**.
- **Tuition & Billing Module**: Student fee invoice table with status badges (`Paid`, `Pending`, `Overdue`) and 1-click payment recording with digital receipts.
- **School Profile & Settings**: Manage institutional profile, motto, accreditation, and preview public directory listing.
- **Student & Parent Portal**: Digital Student ID card with crest and barcode, GPA summary, attendance rate, and class schedule.

---

## Quick Start (Running Locally)

```bash
# Using Python
python -m http.server 8000
```
Then open [http://localhost:8000](http://localhost:8000) in your browser.

---

## Deploying to GitHub Pages

1. Navigate to your GitHub repository: `https://github.com/davidselorm/website.admission`.
2. Go to **Settings** &rarr; **Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, choose branch `main` and folder `/(root)`.
4. Click **Save**. The website will be live at:
   `https://davidselorm.github.io/website.admission/`

---

## License
&copy; 2025 AdmissionHub &amp; SMS Network. All rights reserved.
