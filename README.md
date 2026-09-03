# Walker Academy - Official Admission Portal

An elegant, modern, and fully responsive admissions portal web application for **Walker Academy**, designed with a collegiate visual identity, accessible application forms, and seamless device responsiveness.

![Walker Academy Admission Portal](https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80)

---

## Features

- **Collegiate Visual Identity**: Built with classic Oxford Navy (`#0A2540`) and Academic Gold (`#C59B27`) aesthetics, typography using *Playfair Display* and *Plus Jakarta Sans*.
- **Responsive Navigation**: Sticky header with scroll detection, anchor links, and mobile drawer navigation.
- **Hero & Institutional Stats**: High-impact hero section with key institutional metrics (100% matriculation, 11:1 student-faculty ratio, AP offerings, financial aid volume).
- **Academic Divisions**: Showcasing Lower School (K-5), Middle School (6-8), and Upper School (9-12).
- **Admissions Roadmap**: 4-step clear visual pathway from inquiry to enrollment.
- **Tuition & Aid Information**: Overview of scholarships and need-based financial aid.
- **Interactive Admission Form**:
  - Multi-section inputs for student, parent/guardian, and academic background.
  - Client-side input validation and error feedback.
  - Interactive submission state with spinner.
  - Confirmation modal that generates an application reference ID (`WA-2025-XXXX`) and printable receipt.
- **Interactive FAQ Accordion**: Accessible question and answer toggles for common parent inquiries.
- **Campus Visit Scheduler & Directorate Footer**: Complete contact points, office hours, and social channels.

---

## Project Structure

```text
website.admission/
├── index.html              # Main landing page & application portal
├── css/
│   └── styles.css          # Responsive design system & custom CSS variables
├── js/
│   └── script.js           # Navigation, FAQ accordion, validation & modal logic
└── README.md               # Project documentation
```

---

## Quick Start (Running Locally)

You can run this project locally using any simple HTTP static server:

### Option A: VS Code Live Server
1. Open the project folder in VS Code.
2. Right-click `index.html` and click **"Open with Live Server"**.

### Option B: Python Simple HTTP Server
Open your terminal in the project directory and run:
```bash
python -m http.server 8000
```
Then open your browser to [http://localhost:8000](http://localhost:8000).

---

## Hosting on GitHub Pages

1. In your GitHub repository (`davidselorm/website.admission`), navigate to **Settings**.
2. Click **Pages** in the left sidebar.
3. Under **Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `/(root)`
4. Click **Save**. Your site will be live at `https://davidselorm.github.io/website.admission/` within a couple minutes!

---

## Connecting Real Form Submissions

The form currently simulates submission on the frontend with validation and modal confirmation. To connect it to real email inboxes or backends:
- **Formspree**: Set `<form action="https://formspree.io/f/{your-id}" method="POST">`
- **EmailJS**: Initialize EmailJS SDK in `js/script.js` to dispatch notification emails directly.
- **Custom API / Webhook**: Replace the `setTimeout` simulation in `js/script.js` with a `fetch()` call to your API endpoint.

---

## License
&copy; 2025 Walker Academy. All rights reserved.
