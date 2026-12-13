# AI-Based Fake Identity & Document Screening System
### Officer-Facing Document Verification Console (Prototype Demonstration)

An enterprise-grade, realistic officer screening dashboard designed for law-enforcement, immigration intake, and border control document inspection. The portal empowers verification officers to ingest travel and civil identity documents (Passports, Visas, Government IDs), process them through an automated simulated 9-stage screening pipeline, inspect explainable risk factor dossiers, and record formal human-in-the-loop adjudications.

---

## 🚀 Quick Start Instructions

1. **No build step, Node, or server required!**
2. Simply double-click [`index.html`](file:///c:/Users/Deekshitha%20Y/OneDrive/Desktop/DEMO/index.html) or open it in any modern browser (Google Chrome, Microsoft Edge, Firefox, Safari, Brave).
3. The dashboard is preloaded with realistic demonstration datasets and preset test scenarios.

---

## 🛠️ Technology Stack

- **HTML5**: Semantic, accessible markup with structured modal overlays, SVG document graphics, and audit tables.
- **CSS3**: Professional enterprise design system with custom CSS variables, restrained law-enforcement color palette (deep navy, slate, emerald, amber, crimson), responsive flex/grid layouts, print stylesheets, and zero external framework dependencies.
- **Vanilla JavaScript (ES6+)**: Pure client-side application logic, state machine architecture, interval-driven 9-stage pipeline simulation, HTML5 Canvas charting engine, and `localStorage` persistence.
- **No Frameworks**: Completely free of React, Vue, Angular, jQuery, or bloated external CDNs.

---

## 🔍 Key Feature Walkthrough

### 1. Operations Dashboard
- **Real-Time KPI Cards**: Documents Processed, Verified (Clean), Flagged (High Risk), and Pending Review.
- **Priority Screening Notices**: Tactical advisory banner for checkpoint intake officers.
- **Recent Verification Queue**: Filter by All, Flagged Only, or Review Queue with one-click **Inspect** audit triggers.

### 2. Document Intake & Verification Pipeline
- **Quick Test Presets (Hackathon Feature)**:
  - 🟢 **Valid Passport (Sarah Jenkins - USA)**: Low risk (8/100), verified security guilloche patterns, ICAO MRZ hash parity, 98.7% face biometric match.
  - 🔴 **Tampered National ID (Carlos Mendez - ESP)**: High risk (86/100), font kerning distortion, altered birth year digits (1985 spliced from 1998), Error Level Analysis (ELA) anomaly.
  - 🔴 **Counterfeit Visa (David Kowalski - POL)**: High risk (92/100), missing kinegram holographic diffraction, failing MRZ line 2 checksum algorithm.
  - 🟠 **Expired Credential (Aisha Al-Mansoor - ARE)**: Moderate risk (64/100), genuine physical security marks with expired validity window.
  - 🟠 **Blur / Glare Obstruction (Michael Chang - SGP)**: Moderate risk (48/100), specular reflection obscuring issue date with partial OCR confidence.
- **Custom Scan Upload**:
  - Drag-and-drop zone supporting JPG, PNG, WEBP, and PDF up to 10MB.
  - Interactive document viewport with zoom in/out, view reset, and **Tamper Overlay Layer** toggle (visual bounding boxes).
- **Simulated 9-Stage AI Screening Stepper**:
  1. *Document Preprocessing* (Geometry alignment & boundary cropping)
  2. *Image Quality Enhancement* (Illumination normalization & glare reduction)
  3. *OCR & Field Extraction* (Optical character transcription)
  4. *MRZ Parsing* (ICAO Doc 9303 checksum computation)
  5. *Field Cross-Validation* (OCR vs MRZ text parity comparison)
  6. *Expiry & Rule Validation* (Date logic & validity rules)
  7. *Tamper / Anomaly Detection* (Error Level Analysis & font kerning scans)
  8. *Face Verification* (Biometric facial parity & morph detection)
  9. *Risk Assessment* (Explainable weighted risk synthesis)

### 3. Explainable Risk Score & Verification Dossier
- **Dynamic Circular Gauge**: Animated score calculation from 0 to 100 with clear threshold brackets (Low < 35, Moderate 35–70, High > 70).
- **Explainable Risk Factor Breakdown**: Transparently explains each contributing mathematical factor and point weight.
- **6 Sub-System Validation Cards**: Document Authenticity, OCR Transcription, Field Cross-Validation, Expiry & Rules, Tamper ELA, and Biometric Face.
- **OCR Structured Extraction**: Alphanumeric biodata table (Full Name, Date of Birth, Document Number, Nationality, Issue/Expiry) with active MRZ checksum verification.

### 4. Human-in-the-Loop Officer Review
- Dedicated adjudication panel clearly separated from the simulated AI findings.
- **Decision Actions**:
  - `[Approve Credential]`
  - `[Request Secondary Review]`
  - `[Reject / Flag Credential]`
- **Officer Remarks & Quick Tags**: Pre-filled inspection notes ("Hologram Verified", "Microprint Clean", "Font Mismatch Found", "Escalated to Desk") plus custom commentary.
- Committing an adjudication updates the live history ledger, recalculates dashboard KPIs, updates audit logs, and triggers a toast notification.

### 5. Verification History & Audit Trail
- Comprehensive ledger of all processed documents.
- Real-time search by applicant name, doc ID, doc number, or nationality.
- Filters by **Status**, **Document Type**, and **Risk Bracket**.
- **Inspect** button opens a full modal audit report.
- **Export CSV** generates a live, downloadable CSV spreadsheet of the entire session history.

### 6. Reports & Risk Intelligence
- Native HTML5 Canvas charts rendered with retina clarity:
  - *Outcomes Distribution Donut Chart*
  - *Risk Score Histogram (0–100 Brackets)*
  - *Intake Volume by Document Type*
  - *Detected Tamper & Anomaly Breakdown*
- System Activity & Audit Timeline.
- Printable analytics report (`window.print()`).

### 7. System Settings & Demo Management
- Officer workstation profile (Officer Name, Badge ID, Checkpoint Terminal, Clearance Level).
- Adjustable AI Sensitivity Thresholds (High Risk Slider, Manual Review Slider, Face Match Confidence Slider, Strict Expiry toggle).
- One-click **Reset to Default Demo Data** and **Export Demo JSON** for hackathon presentations.

---

## ⚖️ Hackathon Prototype Disclaimer

> **Note on Prototype Status**: This application is a frontend demonstration prototype built for academic and hackathon evaluation. All document classification, OCR recognition, risk scores, and anomaly detections are generated via simulated client-side logic. The application **does not** claim connection to live civil registries, law-enforcement databases, or official government APIs.
> 
---

## Live Demo

🚀 [View VERIDOC AI Website](https://ai-fake-identity-document-screening.netlify.app/)

## Deployment

Hosted on Netlify.

