# AdmissionHub & School Management System (SMS)

A unified educational operating ecosystem combining a **Universal Admissions Portal** (the "Common Application" for K–12 and preparatory institutions) with a full-featured **School Management System (SMS / SIS)** for administrators, teachers, students, and parents.

![AdmissionHub SMS Platform](https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80)

---

## Key Modules & Capabilities

### 1. Public Admissions & School Explorer
- **Universal Directory & Live Search**: Filter partner institutions by division (Lower, Middle, Upper), STEM, Arts, or Boarding.
- **Universal Standardized Application**: One form to apply to any partner school or enter custom institutions.
- **Live Status Tracker**: Real-time progress tracker using unique Application Reference IDs (`ADM-2025-XXXX`).

### 2. School Management System (SMS Console)
Launch the operational dashboard anytime by clicking **"Launch SMS Console"** or **"SMS Portal"** in the top navigation bar.

- **Admissions-to-SIS Pipeline (The Bridge)**:
  - Public applications immediately flow into the Admin Review Queue.
  - Admissions teams can review documents and click **"Approve & Enroll"** to automatically assign a formal Student ID (`STU-2025-XXXX`) and transfer the student into the active SIS directory.
- **Executive Overview Dashboard**:
  - Live KPI metrics: Active Enrolled Students, Pending Admissions, Today's Attendance %, Tuition Collected.
  - Division distribution bars and real-time audit activity feed.
- **Student Information System (SIS Directory)**:
  - Searchable student directory with grade filters, contact details, attendance rates, and cumulative GPAs.
  - Direct "Add New Student" registration modal.
- **Daily Classroom Attendance Taker**:
  - Interactive 3-way attendance toggles: **Present (P)**, **Absent (A)**, and **Excused (E)**.
  - Automatic calculation of daily attendance percentages.
- **Digital Gradebook**:
  - Subject course selector, midterm & final exam score inputs with real-time percentage, letter grade (A, B, C), and GPA calculation.
- **Tuition & Billing Module**:
  - Student billing records with invoice status badges (`Paid`, `Pending`, `Overdue`) and 1-click payment recording.
- **Student & Parent Portal**:
  - Digital Student ID card with barcode and crest, term attendance, GPA summary, and daily classroom timetable.
- **Role Switcher**:
  - Toggle between **Administrator / Principal**, **Teacher / Faculty**, and **Student / Parent View**.

---

## Project Structure

```text
website.admission/
├── index.html              # Unified Public Portal + School Management Console (SMS)
├── css/
│   └── styles.css          # Design system, directory, SMS dashboard & responsive styles
├── js/
│   └── script.js           # Admissions engine, SMS data store, attendance, gradebook & billing
└── README.md               # Documentation & deployment guide
```

---

## Running Locally

You can preview the project with any simple HTTP server:

```bash
# Using Python
python -m http.server 8000
```
Then visit [http://localhost:8000](http://localhost:8000) in your browser.

---

## Hosting on GitHub Pages

1. Navigate to your repository settings on GitHub: `https://github.com/davidselorm/website.admission`.
2. Go to **Settings** &rarr; **Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, choose branch `main` and folder `/(root)`.
4. Click **Save**. The website will be live at:
   `https://davidselorm.github.io/website.admission/`

---

## License
&copy; 2025 AdmissionHub & SMS Network. All rights reserved.
