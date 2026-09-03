# AdmissionHub - Universal School Admissions Platform

A centralized, accessible, and responsive multi-school admissions platform (the "Common Application" for K–12, preparatory, and international schools). Built for families to discover institutions and apply through a unified portal, and for schools to streamline digital admissions.

![AdmissionHub Platform](https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80)

---

## Key Features

### 1. For Families & Students
- **Universal School Directory**:
  - Filter schools by division (*Lower School K–5*, *Middle School 6–8*, *Upper School 9–12*, *STEM*, *Visual & Performing Arts*, *Boarding Academies*).
  - Real-time search by school name, city, or curriculum keywords.
  - **"Apply to This School"** quick action that automatically scrolls and pre-selects that institution in the form.
- **Universal Standardized Application**:
  - One unified application to apply to any partner school or enter custom unlisted institutions.
  - Optional multi-school selection for concurrent dual submission.
  - Client-side validation, error handling, and animated submission status.
  - Generates a unique Application Reference ID (`ADM-2025-XXXX`) with a printable confirmation receipt.
- **Live Application Status Tracker**:
  - Enter your Reference ID or email anytime to track your application milestones (*Application Received &rarr; Records Review &rarr; Family Interview &rarr; Admission Decision*).
  - Stores submissions in local storage so tracking works immediately out-of-the-box.

### 2. For Schools & Admissions Offices
- **Partner School Onboarding**: Dedicated "List Your School" registration modal for headmasters and admissions officers.
- **Standardized Data Model**: Clean, structured application pipelines eliminating disparate paper forms.
- **Privacy & Security**: Built with FERPA and COPPA standards in mind with 256-bit SSL encryption.

---

## Project Structure

```text
website.admission/
├── index.html              # Main multi-school portal & application system
├── css/
│   └── styles.css          # Design system, directory filters, tracker & responsive rules
├── js/
│   └── script.js           # Dynamic catalog, search & filtering, form storage, tracker & modals
└── README.md               # Documentation & deployment guide
```

---

## Quick Start (Running Locally)

You can run this project locally with any simple HTTP static server:

### Option A: VS Code Live Server
1. Open the project folder in VS Code.
2. Right-click `index.html` and click **"Open with Live Server"**.

### Option B: Python Simple Server
In your terminal, navigate to the project directory and run:
```bash
python -m http.server 8000
```
Then visit [http://localhost:8000](http://localhost:8000).

---

## Deploying to GitHub Pages

1. In your GitHub repository (`davidselorm/website.admission`), navigate to **Settings**.
2. Select **Pages** from the sidebar.
3. Under **Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `/(root)`
4. Click **Save**. Your site will be live at:
   `https://davidselorm.github.io/website.admission/`

---

## Customization & Backend Integration

- **Adding / Modifying Partner Schools**: Edit the `SCHOOLS_DATA` array in `js/script.js` or connect it to a REST/GraphQL API.
- **Connecting a Live Database**: Replace the `localStorage` simulation in `js/script.js` with your backend endpoint (Firebase, Supabase, Node/Express, Django, or Formspree).

---

## License
&copy; 2025 AdmissionHub Network. All rights reserved.
