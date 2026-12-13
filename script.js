/**
 * AI-Based Fake Identity & Document Screening System
 * script.js - Pure Vanilla JavaScript Implementation
 * Architecture: Clean state-driven officer screening console
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. DEFAULT SEED DATASET (Hackathon Prototype Mock Data)
  // ==========================================================================
  const DEFAULT_HISTORY_RECORDS = [
    {
      id: "DOC-2026-8819",
      type: "Passport",
      applicant: "Sarah Jenkins",
      nationality: "United States (USA)",
      docNumber: "P204891048",
      dob: "1991-04-12",
      age: "35 yrs",
      issueDate: "2021-05-18",
      expiryDate: "2031-05-17",
      status: "Verified",
      riskScore: 8,
      timestamp: "2026-09-26 12:45:00 UTC",
      officerDecision: "Approved",
      officerRemarks: "Physical security holographic overlay inspected and authentic. Microprint verified under 10x loupe.",
      checks: {
        authenticity: "pass",
        ocrQuality: "pass",
        fieldConsistency: "pass",
        expiry: "pass",
        tamper: "pass",
        face: "pass"
      },
      factors: [
        { title: "ICAO MRZ Checksum Match", detail: "Line 1 and Line 2 check-digits correlate with OCR biodata", weight: "0", type: "pass" },
        { title: "Substrate & Guilloche Pattern", detail: "Micro-fine background patterns show no digital compression artifacts", weight: "0", type: "pass" },
        { title: "Biometric Facial Parity", detail: "Extracted photograph aligns with high-frequency ghost watermark at 98.7%", weight: "0", type: "pass" },
        { title: "Standard Optical Kerning", detail: "Glyph metrics and font spacing match standard ICAO Doc 9303 template", weight: "0", type: "pass" }
      ],
      mrz: "P<USAJENKINS<<SARAH<<<<<<<<<<<<<<<<<<<<<<<<<\n2048910488USA9104128F3105174<<<<<<<<<<<<<<04",
      tamperDetected: false,
      tamperNotes: "No anomalous pixel gradients or font kerning distortions detected within the primary bio-data sector."
    },
    {
      id: "DOC-2026-8812",
      type: "Government ID",
      applicant: "Carlos Mendez",
      nationality: "Spain (ESP)",
      docNumber: "ID-77391024",
      dob: "1985-11-20",
      age: "40 yrs",
      issueDate: "2022-03-10",
      expiryDate: "2032-03-09",
      status: "Flagged",
      riskScore: 86,
      timestamp: "2026-09-26 12:20:14 UTC",
      officerDecision: "Rejected / Confiscated",
      officerRemarks: "Font weight inconsistency confirmed on birth year digits under optical loupe. Applicant detained for secondary interview.",
      checks: {
        authenticity: "review",
        ocrQuality: "pass",
        fieldConsistency: "fail",
        expiry: "pass",
        tamper: "fail",
        face: "review"
      },
      factors: [
        { title: "Font Kerning & Weight Distortions", detail: "Birth year digit '5' rendered in non-standard font face (tampered from 1998)", weight: "+35", type: "neg" },
        { title: "Error Level Analysis (ELA) Splicing", detail: "Compression gradient variance detected around biographical date fields", weight: "+28", type: "neg" },
        { title: "Biometric Secondary Ghost Mismatch", detail: "Ghost watermark contrast does not correlate with primary portrait (61.2% match)", weight: "+23", type: "warn" }
      ],
      mrz: "IDESP77391024<5<<<<<<<<<<<<<<<\n8511204M3203098ESP<<<<<<<<<<<4",
      tamperDetected: true,
      tamperBoxes: [
        { top: "42%", left: "48%", width: "24%", height: "14%", label: "Altered DOB Field" },
        { top: "68%", left: "75%", width: "18%", height: "22%", label: "Ghost Photo Splicing" }
      ],
      tamperNotes: "CRITICAL: Pixel gradient anomaly and font kerning deviation detected in Date of Birth section. High probability of physical overlay."
    },
    {
      id: "DOC-2026-8798",
      type: "Visa",
      applicant: "David Kowalski",
      nationality: "Poland (POL)",
      docNumber: "V-88219033",
      dob: "1988-06-15",
      age: "38 yrs",
      issueDate: "2023-01-05",
      expiryDate: "2025-01-04",
      status: "Flagged",
      riskScore: 92,
      timestamp: "2026-09-26 11:58:32 UTC",
      officerDecision: "Rejected / Confiscated",
      officerRemarks: "Counterfeit security hologram and failing check digit in MRZ line 2.",
      checks: {
        authenticity: "fail",
        ocrQuality: "pass",
        fieldConsistency: "fail",
        expiry: "pass",
        tamper: "fail",
        face: "fail"
      },
      factors: [
        { title: "MRZ Checksum Algorithm Failure", detail: "Line 2 check digit calculation fails standard modulo 7/3/1 algorithm", weight: "+40", type: "neg" },
        { title: "Security Hologram Missing", detail: "Kinegram optical diffraction pattern missing in high-angle reflected light", weight: "+32", type: "neg" },
        { title: "Facial Feature Inconsistency", detail: "Facial contour landmarks do not align with reference chip database", weight: "+20", type: "neg" }
      ],
      mrz: "V<POLKOWALSKI<<DAVID<<<<<<<<<<<<<<<<<<<<<<<\n88219033<4POL8806152M2501049<<<<<<<<<<<<<<00",
      tamperDetected: true,
      tamperBoxes: [
        { top: "15%", left: "65%", width: "28%", height: "30%", label: "Invalid Hologram" },
        { top: "82%", left: "20%", width: "60%", height: "14%", label: "MRZ Hash Fail" }
      ],
      tamperNotes: "Counterfeit security laminate. Machine readable zone hash fails mathematical parity."
    },
    {
      id: "DOC-2026-8785",
      type: "Passport",
      applicant: "Aisha Al-Mansoor",
      nationality: "United Arab Emirates (ARE)",
      docNumber: "PA-9901428",
      dob: "1994-09-03",
      age: "32 yrs",
      issueDate: "2013-01-10",
      expiryDate: "2023-01-09",
      status: "Needs Manual Review",
      riskScore: 64,
      timestamp: "2026-09-26 11:34:10 UTC",
      officerDecision: "Needs Secondary Review",
      officerRemarks: "Passport is authentic physical document but expired 3 years ago. Referred to visa supervisor for valid emergency transit permit.",
      checks: {
        authenticity: "pass",
        ocrQuality: "pass",
        fieldConsistency: "pass",
        expiry: "fail",
        tamper: "pass",
        face: "pass"
      },
      factors: [
        { title: "Document Expiry Violation", detail: "Credential expired on 2023-01-09 (> 3 years past allowable validity)", weight: "+50", type: "neg" },
        { title: "Valid Physical Security Marks", detail: "Guilloche background and optical thread match Emirates passport specifications", weight: "-15", type: "pass" },
        { title: "Biometric Parity Verified", detail: "Facial recognition matches biometric chip photo at 96.4%", weight: "0", type: "pass" }
      ],
      mrz: "P<AREAL<MANSOOR<<AISHA<<<<<<<<<<<<<<<<<<<<<\n9901428<8ARE9409038F2301095<<<<<<<<<<<<<<08",
      tamperDetected: false,
      tamperNotes: "Physical security features are genuine; however, document has lapsed expiration window."
    },
    {
      id: "DOC-2026-8761",
      type: "Government ID",
      applicant: "Michael Chang",
      nationality: "Singapore (SGP)",
      docNumber: "GID-55019284",
      dob: "1990-12-01",
      age: "35 yrs",
      issueDate: "2020-04-14",
      expiryDate: "2030-04-13",
      status: "Needs Manual Review",
      riskScore: 48,
      timestamp: "2026-09-26 10:45:19 UTC",
      officerDecision: "Approved",
      officerRemarks: "Glare artifact verified caused by reflective sleeve. Re-scanned and confirmed authentic manually.",
      checks: {
        authenticity: "review",
        ocrQuality: "review",
        fieldConsistency: "pass",
        expiry: "pass",
        tamper: "review",
        face: "pass"
      },
      factors: [
        { title: "Specular Glare Obstruction", detail: "Surface glare in upper-right quadrant reduced optical character confidence to 76%", weight: "+28", type: "warn" },
        { title: "Ambiguous Character Segment", detail: "Issue date year '2020' partially obscured by reflection", weight: "+20", type: "warn" },
        { title: "Face Landmark Verification", detail: "Portrait symmetry and facial structure verified cleanly (94.1%)", weight: "0", type: "pass" }
      ],
      mrz: "IDSGP55019284<2<<<<<<<<<<<<<<<\n9012015M3004132SGP<<<<<<<<<<<8",
      tamperDetected: true,
      tamperBoxes: [
        { top: "18%", left: "55%", width: "25%", height: "20%", label: "Optical Glare / Low OCR" }
      ],
      tamperNotes: "Optical glare obstruction over issue date field. Requires physical inspection to corroborate text."
    },
    {
      id: "DOC-2026-8740",
      type: "Passport",
      applicant: "Elena Rostova",
      nationality: "Estonia (EST)",
      docNumber: "P-44810294",
      dob: "1993-07-22",
      age: "33 yrs",
      issueDate: "2022-08-11",
      expiryDate: "2032-08-10",
      status: "Verified",
      riskScore: 12,
      timestamp: "2026-09-26 10:15:02 UTC",
      officerDecision: "Approved",
      officerRemarks: "Estonian e-Passport biometric chip authenticated. Clean scan.",
      checks: { authenticity: "pass", ocrQuality: "pass", fieldConsistency: "pass", expiry: "pass", tamper: "pass", face: "pass" },
      factors: [
        { title: "ICAO Cryptographic Hash Verified", detail: "Active passive authentication passed with Estonian PKI root certificate", weight: "0", type: "pass" },
        { title: "Facial Similarity 98.1%", detail: "Live photograph matches embedded chip portrait", weight: "0", type: "pass" }
      ],
      mrz: "P<ESTROSTOVA<<ELENA<<<<<<<<<<<<<<<<<<<<<<<<\n44810294<1EST9307224F3208103<<<<<<<<<<<<<<02",
      tamperDetected: false,
      tamperNotes: "All electronic and visual security markers pass validation."
    },
    {
      id: "DOC-2026-8722",
      type: "Visa",
      applicant: "Tariq Mansour",
      nationality: "Jordan (JOR)",
      docNumber: "V-33910481",
      dob: "1987-03-14",
      age: "39 yrs",
      issueDate: "2024-02-01",
      expiryDate: "2026-02-01",
      status: "Verified",
      riskScore: 16,
      timestamp: "2026-09-26 09:44:28 UTC",
      officerDecision: "Approved",
      officerRemarks: "Business transit visa verified with consular manifest.",
      checks: { authenticity: "pass", ocrQuality: "pass", fieldConsistency: "pass", expiry: "pass", tamper: "pass", face: "pass" },
      factors: [
        { title: "Consular Watermark Check", detail: "Diffractive security seal confirmed intact", weight: "0", type: "pass" }
      ],
      mrz: "V<JORMANSOUR<<TARIQ<<<<<<<<<<<<<<<<<<<<<<<<\n33910481<2JOR8703141M2602018<<<<<<<<<<<<<<06",
      tamperDetected: false,
      tamperNotes: "Genuine visa foil. No digital alterations detected."
    },
    {
      id: "DOC-2026-8705",
      type: "Government ID",
      applicant: "Liam O'Connor",
      nationality: "Ireland (IRL)",
      docNumber: "ID-11029482",
      dob: "1996-08-30",
      age: "30 yrs",
      issueDate: "2021-09-15",
      expiryDate: "2031-09-14",
      status: "Verified",
      riskScore: 6,
      timestamp: "2026-09-26 09:12:44 UTC",
      officerDecision: "Approved",
      officerRemarks: "Irish passport card verified. Optical laser engraving intact.",
      checks: { authenticity: "pass", ocrQuality: "pass", fieldConsistency: "pass", expiry: "pass", tamper: "pass", face: "pass" },
      factors: [
        { title: "Laser Engraving Density", detail: "Tactile relief and micro-perforations confirmed authentic", weight: "0", type: "pass" }
      ],
      mrz: "IDIRL11029482<4<<<<<<<<<<<<<<<\n9608302M3109144IRL<<<<<<<<<<<2",
      tamperDetected: false,
      tamperNotes: "No anomalies found."
    },
    {
      id: "DOC-2026-8688",
      type: "Passport",
      applicant: "Kenji Sato",
      nationality: "Japan (JPN)",
      docNumber: "TK-7891230",
      dob: "1989-10-18",
      age: "37 yrs",
      issueDate: "2020-11-20",
      expiryDate: "2030-11-19",
      status: "Verified",
      riskScore: 5,
      timestamp: "2026-09-26 08:30:15 UTC",
      officerDecision: "Approved",
      officerRemarks: "Diplomatic scan protocol. Zero anomalies.",
      checks: { authenticity: "pass", ocrQuality: "pass", fieldConsistency: "pass", expiry: "pass", tamper: "pass", face: "pass" },
      factors: [
        { title: "Standard Security Print Integrity", detail: "Color-shifting ink on page header confirmed active", weight: "0", type: "pass" }
      ],
      mrz: "P<JPNSATO<<KENJI<<<<<<<<<<<<<<<<<<<<<<<<<<<\nTK78912308JPN8910185M3011197<<<<<<<<<<<<<<00",
      tamperDetected: false,
      tamperNotes: "Genuine credential."
    },
    {
      id: "DOC-2026-8650",
      type: "Government ID",
      applicant: "Arthur Pendelton",
      nationality: "United Kingdom (GBR)",
      docNumber: "DL-90812401",
      dob: "1978-04-05",
      age: "48 yrs",
      issueDate: "2018-05-01",
      expiryDate: "2028-05-01",
      status: "Flagged",
      riskScore: 78,
      timestamp: "2026-09-26 07:55:00 UTC",
      officerDecision: "Needs Secondary Review",
      officerRemarks: "Suspected photo substitution. Edge bleed around photo box.",
      checks: { authenticity: "review", ocrQuality: "pass", fieldConsistency: "pass", expiry: "pass", tamper: "fail", face: "fail" },
      factors: [
        { title: "Photo Perimeter Edge Bleed", detail: "Microscopic cutting and glue residue detected around portrait zone", weight: "+45", type: "neg" },
        { title: "Portrait Re-compression Artifacts", detail: "Double JPEG compression grid detected in photo rectangular bounds", weight: "+33", type: "neg" }
      ],
      mrz: "IDGBR90812401<9<<<<<<<<<<<<<<<\n7804051M2805014GBR<<<<<<<<<<<6",
      tamperDetected: true,
      tamperBoxes: [
        { top: "25%", left: "12%", width: "26%", height: "50%", label: "Photo Substitution" }
      ],
      tamperNotes: "Suspicious physical boundary line along photo edge. High indication of physical photo replacement."
    }
  ];

  // Presets definition for testing
  const SCENARIO_PRESETS = {
    valid_passport: {
      type: "Passport",
      fileName: "valid_us_passport_sample.jpg",
      fileSize: "2.4 MB • image/jpeg",
      applicant: "Sarah Jenkins",
      nationality: "United States (USA)",
      docNumber: "P204891048",
      dob: "1991-04-12",
      age: "35 yrs",
      issueDate: "2021-05-18",
      expiryDate: "2031-05-17",
      status: "Verified",
      riskScore: 8,
      confidence: "98.4%",
      checks: { authenticity: "pass", ocrQuality: "pass", fieldConsistency: "pass", expiry: "pass", tamper: "pass", face: "pass" },
      factors: [
        { title: "ICAO MRZ Checksum Match", detail: "Line 1 and Line 2 check-digits correlate with OCR biodata", weight: "0", type: "pass" },
        { title: "Substrate & Guilloche Pattern", detail: "Micro-fine background patterns show no digital compression artifacts", weight: "0", type: "pass" },
        { title: "Biometric Facial Parity", detail: "Extracted photograph aligns with high-frequency ghost watermark at 98.7%", weight: "0", type: "pass" },
        { title: "Standard Optical Kerning", detail: "Glyph metrics and font spacing match standard ICAO Doc 9303 template", weight: "0", type: "pass" }
      ],
      mrz: "P<USAJENKINS<<SARAH<<<<<<<<<<<<<<<<<<<<<<<<<\n2048910488USA9104128F3105174<<<<<<<<<<<<<<04",
      tamperDetected: false,
      tamperBoxes: [],
      tamperNotes: "No anomalous pixel gradients or font kerning distortions detected within the primary bio-data sector."
    },
    tampered_id: {
      type: "Government ID",
      fileName: "tampered_national_id_esp.jpg",
      fileSize: "1.9 MB • image/jpeg",
      applicant: "Carlos Mendez",
      nationality: "Spain (ESP)",
      docNumber: "ID-77391024",
      dob: "1985-11-20",
      age: "40 yrs",
      issueDate: "2022-03-10",
      expiryDate: "2032-03-09",
      status: "Flagged",
      riskScore: 86,
      confidence: "94.2%",
      checks: { authenticity: "review", ocrQuality: "pass", fieldConsistency: "fail", expiry: "pass", tamper: "fail", face: "review" },
      factors: [
        { title: "Font Kerning & Weight Distortions", detail: "Birth year digit '5' rendered in non-standard font face (tampered from 1998)", weight: "+35", type: "neg" },
        { title: "Error Level Analysis (ELA) Splicing", detail: "Compression gradient variance detected around biographical date fields", weight: "+28", type: "neg" },
        { title: "Biometric Secondary Ghost Mismatch", detail: "Ghost watermark contrast does not correlate with primary portrait (61.2% match)", weight: "+23", type: "warn" }
      ],
      mrz: "IDESP77391024<5<<<<<<<<<<<<<<<\n8511204M3203098ESP<<<<<<<<<<<4",
      tamperDetected: true,
      tamperBoxes: [
        { top: "42%", left: "48%", width: "24%", height: "14%", label: "Altered DOB Field" },
        { top: "68%", left: "75%", width: "18%", height: "22%", label: "Ghost Photo Splicing" }
      ],
      tamperNotes: "CRITICAL: Pixel gradient anomaly and font kerning deviation detected in Date of Birth section. High probability of physical overlay."
    },
    fake_visa: {
      type: "Visa",
      fileName: "counterfeit_visa_schengen.png",
      fileSize: "3.1 MB • image/png",
      applicant: "David Kowalski",
      nationality: "Poland (POL)",
      docNumber: "V-88219033",
      dob: "1988-06-15",
      age: "38 yrs",
      issueDate: "2023-01-05",
      expiryDate: "2025-01-04",
      status: "Flagged",
      riskScore: 92,
      confidence: "97.6%",
      checks: { authenticity: "fail", ocrQuality: "pass", fieldConsistency: "fail", expiry: "pass", tamper: "fail", face: "fail" },
      factors: [
        { title: "MRZ Checksum Algorithm Failure", detail: "Line 2 check digit calculation fails standard modulo 7/3/1 algorithm", weight: "+40", type: "neg" },
        { title: "Security Hologram Missing", detail: "Kinegram optical diffraction pattern missing in high-angle reflected light", weight: "+32", type: "neg" },
        { title: "Facial Feature Inconsistency", detail: "Facial contour landmarks do not align with reference chip database", weight: "+20", type: "neg" }
      ],
      mrz: "V<POLKOWALSKI<<DAVID<<<<<<<<<<<<<<<<<<<<<<<\n88219033<4POL8806152M2501049<<<<<<<<<<<<<<00",
      tamperDetected: true,
      tamperBoxes: [
        { top: "15%", left: "65%", width: "28%", height: "30%", label: "Invalid Hologram" },
        { top: "82%", left: "20%", width: "60%", height: "14%", label: "MRZ Hash Fail" }
      ],
      tamperNotes: "Counterfeit security laminate. Machine readable zone hash fails mathematical parity."
    },
    expired_doc: {
      type: "Passport",
      fileName: "expired_passport_uae.jpg",
      fileSize: "1.7 MB • image/jpeg",
      applicant: "Aisha Al-Mansoor",
      nationality: "United Arab Emirates (ARE)",
      docNumber: "PA-9901428",
      dob: "1994-09-03",
      age: "32 yrs",
      issueDate: "2013-01-10",
      expiryDate: "2023-01-09",
      status: "Needs Manual Review",
      riskScore: 64,
      confidence: "99.1%",
      checks: { authenticity: "pass", ocrQuality: "pass", fieldConsistency: "pass", expiry: "fail", tamper: "pass", face: "pass" },
      factors: [
        { title: "Document Expiry Violation", detail: "Credential expired on 2023-01-09 (> 3 years past allowable validity)", weight: "+50", type: "neg" },
        { title: "Valid Physical Security Marks", detail: "Guilloche background and optical thread match Emirates passport specifications", weight: "-15", type: "pass" },
        { title: "Biometric Parity Verified", detail: "Facial recognition matches biometric chip photo at 96.4%", weight: "0", type: "pass" }
      ],
      mrz: "P<AREAL<MANSOOR<<AISHA<<<<<<<<<<<<<<<<<<<<<\n9901428<8ARE9409038F2301095<<<<<<<<<<<<<<08",
      tamperDetected: false,
      tamperBoxes: [],
      tamperNotes: "Physical security features are genuine; however, document has lapsed expiration window."
    },
    low_quality: {
      type: "Government ID",
      fileName: "glare_scan_singapore_id.jpg",
      fileSize: "2.1 MB • image/jpeg",
      applicant: "Michael Chang",
      nationality: "Singapore (SGP)",
      docNumber: "GID-55019284",
      dob: "1990-12-01",
      age: "35 yrs",
      issueDate: "2020-04-14",
      expiryDate: "2030-04-13",
      status: "Needs Manual Review",
      riskScore: 48,
      confidence: "81.5%",
      checks: { authenticity: "review", ocrQuality: "review", fieldConsistency: "pass", expiry: "pass", tamper: "review", face: "pass" },
      factors: [
        { title: "Specular Glare Obstruction", detail: "Surface glare in upper-right quadrant reduced optical character confidence to 76%", weight: "+28", type: "warn" },
        { title: "Ambiguous Character Segment", detail: "Issue date year '2020' partially obscured by reflection", weight: "+20", type: "warn" },
        { title: "Face Landmark Verification", detail: "Portrait symmetry and facial structure verified cleanly (94.1%)", weight: "0", type: "pass" }
      ],
      mrz: "IDSGP55019284<2<<<<<<<<<<<<<<<\n9012015M3004132SGP<<<<<<<<<<<8",
      tamperDetected: true,
      tamperBoxes: [
        { top: "18%", left: "55%", width: "25%", height: "20%", label: "Optical Glare / Low OCR" }
      ],
      tamperNotes: "Optical glare obstruction over issue date field. Requires physical inspection to corroborate text."
    }
  };

  // ==========================================================================
  // 2. APPLICATION STATE MANAGEMENT
  // ==========================================================================
  const AppState = {
    currentView: "dashboard",
    historyRecords: [],
    settings: {
      officerName: "Off. J. Vance",
      badgeNumber: "BDR-7842",
      station: "Station Alpha • Terminal 2 (Air Border)",
      clearance: "Level 2 - Border Screening Officer",
      highRiskThreshold: 70,
      manualReviewThreshold: 35,
      faceMatchThreshold: 85,
      autoFlagExpired: true
    },
    notifications: [
      { id: 1, title: "High-Risk Flag Intercepted", desc: "Doc #DOC-2026-8812 flagged for altered birth date.", time: "12m ago", type: "crimson", unread: true },
      { id: 2, title: "MRZ Checksum Anomaly", desc: "Doc #DOC-2026-8798 counterfeit visa intercepted at Terminal 2.", time: "46m ago", type: "crimson", unread: true },
      { id: 3, title: "System Calibration Done", desc: "Simulated neural OCR models updated to engine v3.2-sim.", time: "2h ago", type: "blue", unread: true }
    ],
    // Current Active Verification State
    activeDoc: null,
    activeDocType: "Passport",
    activeFile: null,
    activePresetKey: null,
    tamperOverlayVisible: true,
    zoomLevel: 100,
    selectedDecision: null,
    isVerifying: false,
    historyFilter: {
      search: "",
      status: "ALL",
      type: "ALL",
      risk: "ALL",
      page: 1,
      pageSize: 10
    }
  };

  // ==========================================================================
  // 3. INITIALIZATION & STORAGE PERSISTENCE
  // ==========================================================================
  function initApp() {
    loadSettingsFromStorage();
    loadHistoryFromStorage();
    initClock();
    setupNavigation();
    setupGlobalSearch();
    setupNotifications();
    setupDashboard();
    setupVerificationWorkflow();
    setupHistoryView();
    setupReportsView();
    setupSettingsView();
    setupModals();

    // Default load preset to valid passport so user has instant interactive demo ready!
    loadPreset("valid_passport");
  }

  function loadSettingsFromStorage() {
    try {
      const stored = localStorage.getItem("veridoc_settings");
      if (stored) {
        AppState.settings = Object.assign(AppState.settings, JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not read veridoc_settings from localStorage", e);
    }
    applySettingsToDOM();
  }

  function saveSettingsToStorage() {
    try {
      localStorage.setItem("veridoc_settings", JSON.stringify(AppState.settings));
    } catch (e) {
      console.warn("Could not write veridoc_settings to localStorage", e);
    }
  }

  function applySettingsToDOM() {
    const offNameElems = document.querySelectorAll(".officer-name");
    offNameElems.forEach(el => el.textContent = AppState.settings.officerName);
    const badgeElems = document.querySelectorAll(".officer-badge");
    badgeElems.forEach(el => el.textContent = "ID: #" + AppState.settings.badgeNumber);
    const signingNote = document.getElementById("signingOfficerName");
    if (signingNote) {
      signingNote.textContent = `${AppState.settings.officerName} (Badge #${AppState.settings.badgeNumber})`;
    }
  }

  function loadHistoryFromStorage() {
    try {
      const stored = localStorage.getItem("veridoc_history");
      if (stored) {
        AppState.historyRecords = JSON.parse(stored);
      } else {
        AppState.historyRecords = [...DEFAULT_HISTORY_RECORDS];
        saveHistoryToStorage();
      }
    } catch (e) {
      console.warn("Failed reading history, using defaults", e);
      AppState.historyRecords = [...DEFAULT_HISTORY_RECORDS];
    }
    updateHistoryCounter();
  }

  function saveHistoryToStorage() {
    try {
      localStorage.setItem("veridoc_history", JSON.stringify(AppState.historyRecords));
    } catch (e) {
      console.warn("Failed writing history to localStorage", e);
    }
    updateHistoryCounter();
  }

  function updateHistoryCounter() {
    const badge = document.getElementById("sidebarHistoryBadge");
    if (badge) {
      badge.textContent = AppState.historyRecords.length;
    }
  }

  // ==========================================================================
  // 4. LIVE SYSTEM CLOCK (UTC Time)
  // ==========================================================================
  function initClock() {
    const clockEl = document.getElementById("liveClockText");
    function tick() {
      const now = new Date();
      const h = String(now.getUTCHours()).padStart(2, "0");
      const m = String(now.getUTCMinutes()).padStart(2, "0");
      const s = String(now.getUTCSeconds()).padStart(2, "0");
      if (clockEl) {
        clockEl.textContent = `${h}:${m}:${s} UTC`;
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  // ==========================================================================
  // 5. VIEW NAVIGATION & ROUTING
  // ==========================================================================
  function setupNavigation() {
    const navItems = document.querySelectorAll(".sidebar-menu .nav-item");
    const views = {
      dashboard: document.getElementById("viewDashboard"),
      verify: document.getElementById("viewVerify"),
      history: document.getElementById("viewHistory"),
      reports: document.getElementById("viewReports"),
      settings: document.getElementById("viewSettings")
    };

    function switchView(viewName) {
      if (!views[viewName]) viewName = "dashboard";
      AppState.currentView = viewName;

      // Update Nav links
      navItems.forEach(item => {
        if (item.dataset.view === viewName) {
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
      });

      // Update view pages
      Object.keys(views).forEach(key => {
        if (key === viewName) {
          views[key].classList.add("active");
        } else {
          views[key].classList.remove("active");
        }
      });

      // Trigger redraws if switching to charts / history
      if (viewName === "reports") {
        renderAllCharts();
      } else if (viewName === "history") {
        renderHistoryTable();
      } else if (viewName === "dashboard") {
        renderDashboardStats();
        renderRecentTable();
      }

      // Close mobile sidebar if open
      closeMobileSidebar();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    navItems.forEach(item => {
      item.addEventListener("click", function (e) {
        e.preventDefault();
        const targetView = this.dataset.view;
        switchView(targetView);
      });
    });

    // In-page anchor triggers
    document.querySelectorAll("[data-view]").forEach(elem => {
      if (!elem.classList.contains("nav-item")) {
        elem.addEventListener("click", function (e) {
          e.preventDefault();
          const target = this.dataset.view;
          switchView(target);
        });
      }
    });

    // Mobile sidebar toggle
    const toggleBtn = document.getElementById("toggleSidebarBtn");
    const closeBtn = document.getElementById("closeSidebarBtn");
    const sidebar = document.getElementById("appSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");

    if (toggleBtn && sidebar && backdrop) {
      toggleBtn.addEventListener("click", () => {
        sidebar.classList.add("open");
        backdrop.classList.add("active");
      });
    }

    function closeMobileSidebar() {
      if (sidebar) sidebar.classList.remove("open");
      if (backdrop) backdrop.classList.remove("active");
    }

    if (closeBtn) closeBtn.addEventListener("click", closeMobileSidebar);
    if (backdrop) backdrop.addEventListener("click", closeMobileSidebar);

    // Dashboard "New Verification" button
    const dashNewBtn = document.getElementById("dashNewVerifyBtn");
    if (dashNewBtn) {
      dashNewBtn.addEventListener("click", () => switchView("verify"));
    }
  }

  // ==========================================================================
  // 6. GLOBAL SEARCH & NOTIFICATIONS
  // ==========================================================================
  function setupGlobalSearch() {
    const input = document.getElementById("globalSearchInput");
    const dropdown = document.getElementById("searchResultsDropdown");
    if (!input || !dropdown) return;

    input.addEventListener("input", function () {
      const q = this.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.add("hidden");
        dropdown.innerHTML = "";
        return;
      }

      const matches = AppState.historyRecords.filter(r => 
        r.applicant.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.docNumber.toLowerCase().includes(q) ||
        r.nationality.toLowerCase().includes(q)
      ).slice(0, 5);

      if (matches.length === 0) {
        dropdown.innerHTML = `<div class="search-item" style="color:var(--slate-500);cursor:default;">No matching documents found</div>`;
      } else {
        dropdown.innerHTML = matches.map(m => `
          <div class="search-item" data-id="${m.id}">
            <div>
              <div class="search-item-title">${escapeHtml(m.applicant)}</div>
              <div class="search-item-sub">${m.id} • ${m.type} • ${escapeHtml(m.nationality)}</div>
            </div>
            <div>${getStatusBadgeHtml(m.status)}</div>
          </div>
        `).join("");

        dropdown.querySelectorAll(".search-item").forEach(item => {
          item.addEventListener("click", function () {
            const docId = this.dataset.id;
            if (docId) {
              const doc = AppState.historyRecords.find(r => r.id === docId);
              if (doc) openAuditModal(doc);
              dropdown.classList.add("hidden");
              input.value = "";
            }
          });
        });
      }

      dropdown.classList.remove("hidden");
    });

    document.addEventListener("click", function (e) {
      if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.add("hidden");
      }
    });
  }

  function setupNotifications() {
    const notifBtn = document.getElementById("notificationsBtn");
    const notifDropdown = document.getElementById("notificationsDropdown");
    const notifList = document.getElementById("notifList");
    const notifBadge = document.getElementById("notifBadge");
    const markReadBtn = document.getElementById("markAllReadBtn");

    function renderNotifs() {
      if (!notifList) return;
      const unreadCount = AppState.notifications.filter(n => n.unread).length;
      if (notifBadge) {
        notifBadge.textContent = unreadCount;
        notifBadge.style.display = unreadCount > 0 ? "flex" : "none";
      }

      notifList.innerHTML = AppState.notifications.map(n => `
        <div class="notif-entry ${n.unread ? 'unread' : ''}">
          <div class="notif-icon ${n.type}">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          </div>
          <div class="notif-body">
            <div class="notif-text"><strong>${escapeHtml(n.title)}:</strong> ${escapeHtml(n.desc)}</div>
            <div class="notif-time">${n.time}</div>
          </div>
        </div>
      `).join("");
    }

    if (notifBtn && notifDropdown) {
      notifBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        notifDropdown.classList.toggle("hidden");
      });

      document.addEventListener("click", (e) => {
        if (!notifDropdown.contains(e.target) && !notifBtn.contains(e.target)) {
          notifDropdown.classList.add("hidden");
        }
      });
    }

    if (markReadBtn) {
      markReadBtn.addEventListener("click", () => {
        AppState.notifications.forEach(n => n.unread = false);
        renderNotifs();
        showToast("All security alerts marked as read.", "info");
      });
    }

    renderNotifs();
  }

  // ==========================================================================
  // 7. DASHBOARD METRICS & RECENT TABLE
  // ==========================================================================
  function setupDashboard() {
    renderDashboardStats();
    renderRecentTable();

    // Dash Quick Filters
    const pills = document.querySelectorAll(".filter-pill[data-dashfilter]");
    pills.forEach(pill => {
      pill.addEventListener("click", function () {
        pills.forEach(p => p.classList.remove("active"));
        this.classList.add("active");
        renderRecentTable(this.dataset.dashfilter);
      });
    });

    const refreshBtn = document.getElementById("refreshRecentBtn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => {
        renderDashboardStats();
        renderRecentTable();
        showToast("Dashboard metrics refreshed.", "info");
      });
    }

    const exportSummaryBtn = document.getElementById("dashExportReportBtn");
    if (exportSummaryBtn) {
      exportSummaryBtn.addEventListener("click", () => {
        window.print();
      });
    }
  }

  function renderDashboardStats() {
    const total = AppState.historyRecords.length;
    const verified = AppState.historyRecords.filter(r => r.status === "Verified").length;
    const flagged = AppState.historyRecords.filter(r => r.status === "Flagged").length;
    const pending = AppState.historyRecords.filter(r => r.status === "Needs Manual Review").length;

    const elTotal = document.getElementById("statProcessed");
    const elVer = document.getElementById("statVerified");
    const elFlag = document.getElementById("statFlagged");
    const elPend = document.getElementById("statPending");

    if (elTotal) elTotal.textContent = total;
    if (elVer) elVer.textContent = verified;
    if (elFlag) elFlag.textContent = flagged;
    if (elPend) elPend.textContent = pending;

    const verRateEl = document.getElementById("statVerifiedRate");
    const flagRateEl = document.getElementById("statFlaggedRate");
    const pendRateEl = document.getElementById("statPendingRate");

    if (verRateEl) verRateEl.textContent = total ? `${((verified / total) * 100).toFixed(1)}%` : "0%";
    if (flagRateEl) flagRateEl.textContent = total ? `${((flagged / total) * 100).toFixed(1)}%` : "0%";
    if (pendRateEl) pendRateEl.textContent = total ? `${((pending / total) * 100).toFixed(1)}%` : "0%";
  }

  function renderRecentTable(filter = "all") {
    const tbody = document.getElementById("recentTableBody");
    if (!tbody) return;

    let items = [...AppState.historyRecords];
    if (filter === "flagged") {
      items = items.filter(i => i.status === "Flagged");
    } else if (filter === "pending") {
      items = items.filter(i => i.status === "Needs Manual Review");
    }

    const displayItems = items.slice(0, 6);

    if (displayItems.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--slate-500);">No verification entries match filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = displayItems.map(row => {
      const riskColor = row.riskScore > 70 ? "#ef4444" : row.riskScore > 35 ? "#f59e0b" : "#10b981";
      return `
        <tr>
          <td><span class="table-doc-id">${escapeHtml(row.id)}</span></td>
          <td><span class="spec-badge">${escapeHtml(row.type)}</span></td>
          <td>
            <div class="applicant-cell">
              <span class="applicant-name">${escapeHtml(row.applicant)}</span>
              <span class="applicant-sub">${escapeHtml(row.nationality)} • Doc #${escapeHtml(row.docNumber)}</span>
            </div>
          </td>
          <td>${getStatusBadgeHtml(row.status)}</td>
          <td>
            <div class="risk-cell-wrapper">
              <div class="risk-mini-bar">
                <div class="risk-mini-fill" style="width:${row.riskScore}%;background:${riskColor};"></div>
              </div>
              <span class="risk-val-text" style="color:${riskColor};">${row.riskScore}</span>
            </div>
          </td>
          <td style="font-size:0.75rem;color:var(--slate-500);">${row.timestamp}</td>
          <td>${getDecisionBadgeHtml(row.officerDecision)}</td>
          <td class="text-right">
            <button class="btn btn-sm btn-outline inspect-row-btn" data-id="${row.id}">
              Inspect
            </button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".inspect-row-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        const docId = this.dataset.id;
        const target = AppState.historyRecords.find(r => r.id === docId);
        if (target) openAuditModal(target);
      });
    });
  }

  // ==========================================================================
  // 8. DOCUMENT VERIFICATION WORKFLOW (UPLOAD & 9-STAGE PIPELINE)
  // ==========================================================================
  function setupVerificationWorkflow() {
    // Document Type Selector pills
    const typePills = document.querySelectorAll("#docTypeSelector .type-pill");
    typePills.forEach(pill => {
      pill.addEventListener("click", function () {
        typePills.forEach(p => p.classList.remove("active"));
        this.classList.add("active");
        AppState.activeDocType = this.dataset.type;
        if (AppState.activeDoc) {
          AppState.activeDoc.type = AppState.activeDocType;
        }
      });
    });

    // Preset Buttons
    const presetButtons = document.querySelectorAll(".preset-btn");
    presetButtons.forEach(btn => {
      btn.addEventListener("click", function () {
        const key = this.dataset.preset;
        loadPreset(key);
      });
    });

    // File Drag & Drop
    const dropZone = document.getElementById("dropZone");
    const fileInput = document.getElementById("fileInput");
    const browseBtn = document.getElementById("browseFilesBtn");
    const replaceFileBtn = document.getElementById("replaceFileBtn");

    if (browseBtn && fileInput) {
      browseBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        fileInput.click();
      });
    }

    if (dropZone && fileInput) {
      dropZone.addEventListener("click", (e) => {
        if (e.target !== replaceFileBtn && !e.target.closest("#fileLoadedState")) {
          fileInput.click();
        }
      });

      ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.add('dragover');
        });
      });

      ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.remove('dragover');
        });
      });

      dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files && files.length > 0) {
          handleUserUploadedFile(files[0]);
        }
      });

      fileInput.addEventListener('change', function () {
        if (this.files && this.files.length > 0) {
          handleUserUploadedFile(this.files[0]);
        }
      });
    }

    if (replaceFileBtn && fileInput) {
      replaceFileBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        fileInput.click();
      });
    }

    // Reset Form button
    const clearBtn = document.getElementById("clearVerifyFormBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", resetVerificationForm);
    }

    // Zoom and preview toolbar controls
    setupPreviewToolbar();

    // Start Verification Button
    const startBtn = document.getElementById("startVerificationBtn");
    if (startBtn) {
      startBtn.addEventListener("click", startSimulatedPipeline);
    }

    // Print Verification Report Button
    const printReportBtn = document.getElementById("printReportBtn");
    if (printReportBtn) {
      printReportBtn.addEventListener("click", () => window.print());
    }

    // Human-in-the-loop Officer Review Controls
    setupOfficerReviewControls();
  }

  function resetVerificationForm() {
    document.getElementById("fileLoadedState").classList.add("hidden");
    document.getElementById("dropzoneEmptyState").classList.remove("hidden");
    document.getElementById("pipelineProgressCard").classList.add("hidden");
    document.getElementById("resultsSection").classList.add("hidden");
    document.getElementById("startVerificationBtn").disabled = true;
    AppState.activeDoc = null;
    AppState.activeFile = null;
    AppState.activePresetKey = null;
    AppState.selectedDecision = null;
    updateSelectedDecisionPill();
  }

  function loadPreset(presetKey) {
    const preset = SCENARIO_PRESETS[presetKey];
    if (!preset) return;

    AppState.activePresetKey = presetKey;
    AppState.activeDocType = preset.type;

    // Update Type Selector
    const typePills = document.querySelectorAll("#docTypeSelector .type-pill");
    typePills.forEach(p => {
      if (p.dataset.type === preset.type) p.classList.add("active");
      else p.classList.remove("active");
    });

    // Deep clone preset data into activeDoc with a fresh ID and timestamp
    const now = new Date();
    const docId = `DOC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const timeStr = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 8)} UTC`;

    AppState.activeDoc = JSON.parse(JSON.stringify(preset));
    AppState.activeDoc.id = docId;
    AppState.activeDoc.timestamp = timeStr;
    AppState.activeDoc.officerDecision = "Pending";
    AppState.activeDoc.officerRemarks = "";

    // Show loaded state in UI
    document.getElementById("dropzoneEmptyState").classList.add("hidden");
    document.getElementById("fileLoadedState").classList.remove("hidden");
    document.getElementById("loadedFileName").textContent = preset.fileName;
    document.getElementById("loadedFileSize").textContent = preset.fileSize;
    document.getElementById("previewSourceTag").textContent = `Preset: ${presetKey.replace('_', ' ').toUpperCase()}`;

    // Render realistic SVG Document graphic in canvas
    renderSvgDocumentGraphic(preset);

    // Hide previous results & pipeline
    document.getElementById("pipelineProgressCard").classList.add("hidden");
    document.getElementById("resultsSection").classList.add("hidden");

    // Enable Start button
    document.getElementById("startVerificationBtn").disabled = false;
    showToast(`Loaded Preset: ${preset.applicant} (${preset.type})`, "info");
  }

  function handleUserUploadedFile(file) {
    if (!file) return;

    // Validate size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      showToast("File exceeds 10MB limit. Please upload a smaller scan.", "error");
      return;
    }

    // Simulate upload progress
    const progressWrapper = document.getElementById("uploadProgressBarContainer");
    const progressFill = document.getElementById("uploadProgressFill");
    const progressPercent = document.getElementById("uploadPercent");
    const statusLabel = document.getElementById("uploadStatusLabel");

    progressWrapper.classList.remove("hidden");
    statusLabel.textContent = `Buffering: ${file.name}...`;

    let progress = 0;
    const interval = setInterval(() => {
      progress += 25;
      progressFill.style.width = progress + "%";
      progressPercent.textContent = progress + "%";

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          progressWrapper.classList.add("hidden");
          displayUploadedFile(file);
        }, 200);
      }
    }, 80);
  }

  function displayUploadedFile(file) {
    AppState.activeFile = file;
    AppState.activePresetKey = null;

    document.getElementById("dropzoneEmptyState").classList.add("hidden");
    document.getElementById("fileLoadedState").classList.remove("hidden");
    document.getElementById("loadedFileName").textContent = file.name;
    document.getElementById("loadedFileSize").textContent = `${(file.size / (1024 * 1024)).toFixed(2)} MB • ${file.type || 'image/jpeg'}`;
    document.getElementById("previewSourceTag").textContent = "Uploaded File Scan";

    // Read image into img tag
    const imgTag = document.getElementById("uploadedImageTag");
    const svgTarget = document.getElementById("svgDocumentTarget");

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = function (e) {
        imgTag.src = e.target.result;
        imgTag.classList.remove("hidden");
        svgTarget.innerHTML = "";
      };
      reader.readAsDataURL(file);
    } else {
      // PDF or other - render fallback vector card
      imgTag.classList.add("hidden");
      renderSvgDocumentGraphic({
        type: AppState.activeDocType,
        applicant: "Uploaded Scanned Subject",
        nationality: "Detected Origin",
        docNumber: `UPL-${Math.floor(100000 + Math.random() * 900000)}`,
        dob: "1992-05-14",
        issueDate: "2022-01-10",
        expiryDate: "2032-01-09"
      });
    }

    // Build realistic mock data for this uploaded file
    const docId = `DOC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const timeStr = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 8)} UTC`;

    AppState.activeDoc = {
      id: docId,
      type: AppState.activeDocType,
      fileName: file.name,
      fileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      applicant: "Alexandre Dupuis",
      nationality: "France (FRA)",
      docNumber: `FR-${Math.floor(20000000 + Math.random() * 80000000)}`,
      dob: "1989-08-24",
      age: "37 yrs",
      issueDate: "2021-04-10",
      expiryDate: "2031-04-09",
      status: "Verified",
      riskScore: 14,
      confidence: "96.2%",
      timestamp: timeStr,
      officerDecision: "Pending",
      officerRemarks: "",
      checks: { authenticity: "pass", ocrQuality: "pass", fieldConsistency: "pass", expiry: "pass", tamper: "pass", face: "pass" },
      factors: [
        { title: "Physical Geometry & Aspect Ratio", detail: "Standard ID-1 / TD-3 proportion verified within 0.2mm tolerance", weight: "0", type: "pass" },
        { title: "ICAO Optical OCR Consistency", detail: "Alphanumeric text corresponds cleanly with machine-readable format", weight: "0", type: "pass" },
        { title: "Biometric Facial Parity", detail: "Extracted photograph passes deep neural face verification at 95.8%", weight: "0", type: "pass" }
      ],
      mrz: "P<FRADUPUIS<<ALEXANDRE<<<<<<<<<<<<<<<<<<<<<<\n4489102488FRA8908246M3104092<<<<<<<<<<<<<<02",
      tamperDetected: false,
      tamperBoxes: [],
      tamperNotes: "No digital pixel splicing or font alterations detected on uploaded file."
    };

    document.getElementById("pipelineProgressCard").classList.add("hidden");
    document.getElementById("resultsSection").classList.add("hidden");
    document.getElementById("startVerificationBtn").disabled = false;
    showToast(`File scan loaded: ${file.name}`, "info");
  }

  // ==========================================================================
  // 9. HIGH-FIDELITY SVG DOCUMENT GRAPHIC GENERATOR
  // ==========================================================================
  function renderSvgDocumentGraphic(doc) {
    const imgTag = document.getElementById("uploadedImageTag");
    const svgTarget = document.getElementById("svgDocumentTarget");
    imgTag.classList.add("hidden");

    const isPassport = doc.type === "Passport";
    const isVisa = doc.type === "Visa";
    const headerTitle = isPassport ? "PASSPORT • OFFICIAL TRAVEL CREDENTIAL" : isVisa ? "SCHENGEN VISA • VALID FOR ENTRY" : "NATIONAL IDENTITY CARD";
    const headerColor = isPassport ? "#1e3a8a" : isVisa ? "#0f766e" : "#1e293b";
    const flagCode = doc.nationality ? doc.nationality.split("(")[1]?.replace(")", "") || "XXX" : "INT";

    const svg = `
      <svg width="520" height="340" viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg" style="border-radius:6px;box-shadow:0 10px 25px rgba(0,0,0,0.5);">
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="50%" stop-color="#f1f5f9"/>
            <stop offset="100%" stop-color="#e2e8f0"/>
          </linearGradient>
          <pattern id="guilloche" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 20 Q 10 5, 20 20 T 40 20 M0 10 Q 10 25, 20 10 T 40 10" fill="none" stroke="#94a3b8" stroke-width="0.5" opacity="0.3"/>
          </pattern>
        </defs>

        <!-- Card Base -->
        <rect width="520" height="340" rx="8" fill="url(#bgGrad)" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect width="520" height="340" rx="8" fill="url(#guilloche)"/>

        <!-- Top Header Strip -->
        <rect width="520" height="42" fill="${headerColor}"/>
        <text x="20" y="26" font-family="-apple-system, sans-serif" font-size="13" font-weight="700" fill="#ffffff" letter-spacing="1.5">${headerTitle}</text>
        <text x="495" y="26" font-family="monospace" font-size="12" font-weight="700" fill="#93c5fd" text-anchor="end">${flagCode}</text>

        <!-- Portrait Box -->
        <rect x="24" y="60" width="120" height="150" rx="4" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1"/>
        <!-- Portrait Silhouette / Avatar -->
        <circle cx="84" cy="115" r="32" fill="#64748b"/>
        <path d="M44 195 Q 84 155, 124 195 Z" fill="#64748b"/>
        <text x="84" y="202" font-family="-apple-system, sans-serif" font-size="9" fill="#ffffff" text-anchor="middle" font-weight="bold">BIOMETRIC PHOTO</text>

        <!-- Security Ghost Watermark Portrait -->
        <g opacity="0.28" transform="translate(380, 70) scale(0.65)">
          <circle cx="84" cy="115" r="32" fill="#334155"/>
          <path d="M44 195 Q 84 155, 124 195 Z" fill="#334155"/>
          <text x="84" y="195" font-family="sans-serif" font-size="12" fill="#000" text-anchor="middle">GHOST</text>
        </g>

        <!-- Optical Security Thread / Guilloche Emblem -->
        <circle cx="340" cy="130" r="38" fill="none" stroke="#3b82f6" stroke-width="1" opacity="0.35" stroke-dasharray="3,3"/>
        <circle cx="340" cy="130" r="26" fill="none" stroke="#2563eb" stroke-width="1" opacity="0.4"/>

        <!-- Text Fields Column -->
        <!-- Surname / Name -->
        <text x="165" y="80" font-family="sans-serif" font-size="9" font-weight="700" fill="#64748b" text-transform="uppercase">Full Name / Nom</text>
        <text x="165" y="98" font-family="sans-serif" font-size="15" font-weight="800" fill="#0f172a">${doc.applicant}</text>

        <!-- Nationality -->
        <text x="165" y="122" font-family="sans-serif" font-size="9" font-weight="700" fill="#64748b" text-transform="uppercase">Nationality / Nationalité</text>
        <text x="165" y="138" font-family="sans-serif" font-size="12" font-weight="700" fill="#1e293b">${doc.nationality}</text>

        <!-- Date of Birth -->
        <text x="165" y="162" font-family="sans-serif" font-size="9" font-weight="700" fill="#64748b" text-transform="uppercase">Date of Birth</text>
        <text x="165" y="178" font-family="monospace" font-size="13" font-weight="700" fill="#0f172a">${doc.dob}</text>

        <!-- Document Number -->
        <text x="270" y="162" font-family="sans-serif" font-size="9" font-weight="700" fill="#64748b" text-transform="uppercase">Doc Number</text>
        <text x="270" y="178" font-family="monospace" font-size="13" font-weight="700" fill="#1d4ed8">${doc.docNumber}</text>

        <!-- Issue & Expiry Dates -->
        <text x="165" y="202" font-family="sans-serif" font-size="9" font-weight="700" fill="#64748b" text-transform="uppercase">Issued</text>
        <text x="165" y="216" font-family="monospace" font-size="11" font-weight="600" fill="#334155">${doc.issueDate}</text>

        <text x="270" y="202" font-family="sans-serif" font-size="9" font-weight="700" fill="#64748b" text-transform="uppercase">Expires</text>
        <text x="270" y="216" font-family="monospace" font-size="11" font-weight="700" fill="${doc.status === 'Needs Manual Review' ? '#d97706' : '#334155'}">${doc.expiryDate}</text>

        <!-- Barcode / Optic Strip -->
        <g transform="translate(380, 165)">
          <rect x="0" y="0" width="110" height="30" fill="#ffffff" stroke="#94a3b8" stroke-width="0.5"/>
          <line x1="10" y1="5" x2="10" y2="25" stroke="#000" stroke-width="2"/>
          <line x1="16" y1="5" x2="16" y2="25" stroke="#000" stroke-width="1"/>
          <line x1="22" y1="5" x2="22" y2="25" stroke="#000" stroke-width="3"/>
          <line x1="30" y1="5" x2="30" y2="25" stroke="#000" stroke-width="1"/>
          <line x1="38" y1="5" x2="38" y2="25" stroke="#000" stroke-width="2.5"/>
          <line x1="48" y1="5" x2="48" y2="25" stroke="#000" stroke-width="1.5"/>
          <line x1="56" y1="5" x2="56" y2="25" stroke="#000" stroke-width="3"/>
          <line x1="68" y1="5" x2="68" y2="25" stroke="#000" stroke-width="1"/>
          <line x1="78" y1="5" x2="78" y2="25" stroke="#000" stroke-width="2"/>
          <line x1="88" y1="5" x2="88" y2="25" stroke="#000" stroke-width="1.5"/>
          <line x1="98" y1="5" x2="98" y2="25" stroke="#000" stroke-width="2"/>
        </g>

        <!-- MRZ Machine Readable Zone Strip Bottom -->
        <rect x="0" y="248" width="520" height="92" fill="#0b1120"/>
        <text x="24" y="278" font-family="monospace" font-size="12" font-weight="700" fill="#38bdf8" letter-spacing="3.2">
          ${doc.mrz ? doc.mrz.split('\n')[0] : 'P<UTOPIA<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<'}
        </text>
        <text x="24" y="306" font-family="monospace" font-size="12" font-weight="700" fill="#38bdf8" letter-spacing="3.2">
          ${doc.mrz ? doc.mrz.split('\n')[1] : '0000000000UTO0000000M0000000<<<<<<<<<<<<<<00'}
        </text>
      </svg>
    `;

    svgTarget.innerHTML = svg;
    updateTamperOverlayLayer();
  }

  function setupPreviewToolbar() {
    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");
    const resetZoomBtn = document.getElementById("resetZoomBtn");
    const zoomText = document.getElementById("zoomLevelText");
    const canvas = document.getElementById("docRenderCanvas");
    const toggleHeatmapBtn = document.getElementById("toggleHeatmapBtn");

    function applyZoom() {
      if (canvas) {
        canvas.style.transform = `scale(${AppState.zoomLevel / 100})`;
      }
      if (zoomText) {
        zoomText.textContent = `${AppState.zoomLevel}%`;
      }
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", () => {
        if (AppState.zoomLevel < 180) {
          AppState.zoomLevel += 15;
          applyZoom();
        }
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", () => {
        if (AppState.zoomLevel > 60) {
          AppState.zoomLevel -= 15;
          applyZoom();
        }
      });
    }

    if (resetZoomBtn) {
      resetZoomBtn.addEventListener("click", () => {
        AppState.zoomLevel = 100;
        applyZoom();
      });
    }

    if (toggleHeatmapBtn) {
      toggleHeatmapBtn.addEventListener("click", () => {
        AppState.tamperOverlayVisible = !AppState.tamperOverlayVisible;
        toggleHeatmapBtn.classList.toggle("active-tool", AppState.tamperOverlayVisible);
        updateTamperOverlayLayer();
      });
    }
  }

  function updateTamperOverlayLayer() {
    const overlay = document.getElementById("tamperOverlayLayer");
    if (!overlay) return;

    overlay.innerHTML = "";
    if (!AppState.tamperOverlayVisible || !AppState.activeDoc || !AppState.activeDoc.tamperBoxes || AppState.activeDoc.tamperBoxes.length === 0) {
      overlay.classList.add("hidden");
      return;
    }

    overlay.classList.remove("hidden");
    AppState.activeDoc.tamperBoxes.forEach(box => {
      const el = document.createElement("div");
      el.className = "tamper-box";
      el.style.top = box.top;
      el.style.left = box.left;
      el.style.width = box.width;
      el.style.height = box.height;
      el.innerHTML = `<span class="tamper-box-tag">${escapeHtml(box.label)}</span>`;
      overlay.appendChild(el);
    });
  }

  // ==========================================================================
  // 10. SIMULATED 9-STAGE SCREENING PIPELINE
  // ==========================================================================
  function startSimulatedPipeline() {
    if (AppState.isVerifying || !AppState.activeDoc) return;
    AppState.isVerifying = true;

    const pipelineCard = document.getElementById("pipelineProgressCard");
    const resultsSection = document.getElementById("resultsSection");
    const startBtn = document.getElementById("startVerificationBtn");
    const pipelineBar = document.getElementById("pipelineMainBar");
    const pipelinePercent = document.getElementById("pipelineOverallPercent");
    const currentStageText = document.getElementById("pipelineCurrentStageText");
    const stageItems = document.querySelectorAll(".stage-item");

    // Scroll to pipeline & lock button
    pipelineCard.classList.remove("hidden");
    resultsSection.classList.add("hidden");
    startBtn.disabled = true;
    startBtn.innerHTML = `<svg class="spinner-inline" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-linecap="round"></circle></svg> <span>Verifying Document...</span>`;
    pipelineCard.scrollIntoView({ behavior: "smooth", block: "start" });

    // Reset stages
    stageItems.forEach(item => {
      item.className = "stage-item";
      item.querySelector(".stage-status-badge").textContent = "Waiting";
    });
    pipelineBar.style.width = "0%";
    pipelinePercent.textContent = "0%";

    const stages = [
      { step: 1, name: "Document Preprocessing", desc: "Detecting borders, perspective skew & four-point geometry alignment..." },
      { step: 2, name: "Image Quality Enhancement", desc: "Normalizing illumination, contrast equalization & glare filtering..." },
      { step: 3, name: "OCR & Field Extraction", desc: "Executing neural optical character transcription on biographical lines..." },
      { step: 4, name: "MRZ Parsing", desc: "Extracting optical machine readable lines & computing 7-3-1 check-digit hashes..." },
      { step: 5, name: "Field Cross-Validation", desc: "Correlating visual alphanumeric text with extracted MRZ character data..." },
      { step: 6, name: "Expiry & Rule Validation", desc: "Checking validity windows, issuing authority codes & age consistency..." },
      { step: 7, name: "Tamper / Anomaly Detection", desc: "Running Error Level Analysis (ELA), edge slicing & font kerning scans..." },
      { step: 8, name: "Face Verification", desc: "Biometric feature extraction, secondary ghost comparison & morph detection..." },
      { step: 9, name: "Risk Assessment", desc: "Synthesizing explainable risk score & generating officer review dossier..." }
    ];

    let currentStepIndex = 0;
    const stageDuration = 260; // ms per step (~2.3s total)

    function runNextStep() {
      if (currentStepIndex > 0) {
        // Mark previous step as completed
        const prevItem = document.querySelector(`.stage-item[data-step="${currentStepIndex}"]`);
        if (prevItem) {
          prevItem.classList.remove("running");
          prevItem.classList.add("completed");
          prevItem.querySelector(".stage-status-badge").textContent = "Passed";
        }
      }

      if (currentStepIndex >= stages.length) {
        // Pipeline completed!
        pipelineBar.style.width = "100%";
        pipelinePercent.textContent = "100%";
        currentStageText.textContent = "Pipeline execution complete. Verification dossier ready.";

        setTimeout(() => {
          finishSimulatedPipeline();
        }, 300);
        return;
      }

      const stage = stages[currentStepIndex];
      const stepNum = stage.step;
      const currentItem = document.querySelector(`.stage-item[data-step="${stepNum}"]`);

      if (currentItem) {
        currentItem.classList.add("running");
        currentItem.querySelector(".stage-status-badge").textContent = "Processing...";
      }

      const percent = Math.round(((stepNum - 0.3) / stages.length) * 100);
      pipelineBar.style.width = `${percent}%`;
      pipelinePercent.textContent = `${percent}%`;
      currentStageText.textContent = `Stage ${stepNum}/9: ${stage.name} - ${stage.desc}`;

      currentStepIndex++;
      setTimeout(runNextStep, stageDuration);
    }

    runNextStep();
  }

  function finishSimulatedPipeline() {
    AppState.isVerifying = false;
    const startBtn = document.getElementById("startVerificationBtn");
    startBtn.disabled = false;
    startBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> <span>Re-run Verification</span>`;

    // Render Results Section
    renderVerificationResults();

    const resultsSection = document.getElementById("resultsSection");
    resultsSection.classList.remove("hidden");
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });

    showToast(`Verification complete: ${AppState.activeDoc.status} (Risk: ${AppState.activeDoc.riskScore}/100)`, AppState.activeDoc.status === "Verified" ? "success" : AppState.activeDoc.status === "Flagged" ? "error" : "warning");
  }

  // ==========================================================================
  // 11. VERIFICATION RESULTS & EXPLAINABLE RISK RENDERING
  // ==========================================================================
  function renderVerificationResults() {
    const doc = AppState.activeDoc;
    if (!doc) return;

    // Header Status Pill
    const heroBadge = document.getElementById("resultHeroBadge");
    const heroText = document.getElementById("resultHeroText");
    const resDocType = document.getElementById("resDocType");
    const resDocId = document.getElementById("resDocId");
    const resTimestamp = document.getElementById("resTimestamp");

    if (resDocType) resDocType.textContent = doc.type;
    if (resDocId) resDocId.textContent = doc.id;
    if (resTimestamp) resTimestamp.textContent = doc.timestamp;

    if (heroBadge && heroText) {
      heroBadge.className = "status-badge-hero";
      if (doc.status === "Verified") {
        heroBadge.classList.add("status-verified");
        heroText.textContent = "VERIFIED (CLEAN)";
      } else if (doc.status === "Flagged") {
        heroBadge.classList.add("status-flagged");
        heroText.textContent = "FLAGGED (HIGH RISK / ANOMALY DETECTED)";
      } else {
        heroBadge.classList.add("status-review");
        heroText.textContent = "NEEDS MANUAL REVIEW";
      }
    }

    // Explainable Risk Score Gauge
    const scoreNum = document.getElementById("riskScoreNumber");
    const gaugeFill = document.getElementById("scoreGaugeFill");
    const riskBadge = document.getElementById("riskLevelBadge");
    const riskSummary = document.getElementById("riskLevelSummary");
    const confidenceText = document.getElementById("modelConfidenceText");

    if (scoreNum) scoreNum.textContent = doc.riskScore;
    if (confidenceText) confidenceText.textContent = doc.confidence || "96.4%";

    // Circle circumference for r=50 is 2 * PI * 50 ≈ 314
    const circumference = 314;
    const offset = circumference - (circumference * (doc.riskScore / 100));

    if (gaugeFill) {
      gaugeFill.style.strokeDashoffset = offset;
      if (doc.riskScore > AppState.settings.highRiskThreshold) {
        gaugeFill.style.stroke = "var(--crimson-500)";
      } else if (doc.riskScore > AppState.settings.manualReviewThreshold) {
        gaugeFill.style.stroke = "var(--amber-500)";
      } else {
        gaugeFill.style.stroke = "var(--emerald-500)";
      }
    }

    if (riskBadge && riskSummary) {
      if (doc.riskScore > AppState.settings.highRiskThreshold) {
        riskBadge.className = "badge-pill badge-red";
        riskBadge.textContent = "HIGH RISK";
        riskSummary.textContent = "Elevated fraud probability. Splicing, font tampering or cryptographic hash failure detected.";
      } else if (doc.riskScore > AppState.settings.manualReviewThreshold) {
        riskBadge.className = "badge-pill badge-orange";
        riskBadge.textContent = "MODERATE RISK";
        riskSummary.textContent = "Ambiguous indicators or procedural rule violation (such as expiration) requires officer review.";
      } else {
        riskBadge.className = "badge-pill badge-green";
        riskBadge.textContent = "LOW RISK";
        riskSummary.textContent = "No critical structural, typographic, or biometric tampering identified.";
      }
    }

    // Render Factors List
    const factorsContainer = document.getElementById("factorsListContainer");
    if (factorsContainer && doc.factors) {
      factorsContainer.innerHTML = doc.factors.map(f => {
        const itemClass = f.type === "neg" ? "factor-item factor-negative" : f.type === "warn" ? "factor-item factor-warning" : "factor-item";
        const pillClass = f.type === "neg" ? "factor-weight-pill neg" : f.type === "warn" ? "factor-weight-pill warn" : "factor-weight-pill pass";
        return `
          <div class="${itemClass}">
            <div class="factor-name-row">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
                ${f.type === 'pass' ? '<polyline points="20 6 9 17 4 12"></polyline>' : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'}
              </svg>
              <div>
                <div class="factor-title">${escapeHtml(f.title)}</div>
                <div class="factor-detail">${escapeHtml(f.detail)}</div>
              </div>
            </div>
            <span class="${pillClass}">${f.weight} Risk</span>
          </div>
        `;
      }).join("");
    }

    // Render 6 Subsystem Checks
    renderCheckCard("chkAuthenticity", doc.checks?.authenticity || "pass");
    renderCheckCard("chkOCRQuality", doc.checks?.ocrQuality || "pass");
    renderCheckCard("chkFieldConsistency", doc.checks?.fieldConsistency || "pass");
    renderCheckCard("chkExpiry", doc.checks?.expiry || "pass");
    renderCheckCard("chkTamper", doc.checks?.tamper || "pass");
    renderCheckCard("chkFace", doc.checks?.face || "pass");

    // Render Structured OCR Fields
    document.getElementById("ocrFullName").textContent = doc.applicant;
    document.getElementById("ocrDOB").innerHTML = `${doc.dob} <span class="calc-age">(${doc.age || 'Valid'})</span>`;
    document.getElementById("ocrDocNumber").textContent = doc.docNumber;
    document.getElementById("ocrNationality").textContent = doc.nationality;
    document.getElementById("ocrIssueDate").textContent = doc.issueDate;
    document.getElementById("ocrExpiryDate").innerHTML = `${doc.expiryDate} <span class="calc-validity">${doc.checks?.expiry === 'fail' ? '(Expired)' : '(Valid)'}</span>`;

    const ocrExpiryStatus = document.getElementById("ocrExpiryStatus");
    if (ocrExpiryStatus) {
      if (doc.checks?.expiry === "fail") {
        ocrExpiryStatus.className = "badge-tag tag-mismatch";
        ocrExpiryStatus.textContent = "Expired";
      } else {
        ocrExpiryStatus.className = "badge-tag tag-pass";
        ocrExpiryStatus.textContent = "Active";
      }
    }

    const ocrMRZLines = document.getElementById("ocrMRZLines");
    if (ocrMRZLines) {
      ocrMRZLines.textContent = doc.mrz || "NO MRZ STRIP DETECTED";
    }

    const mrzPill = document.getElementById("mrzStatusPill");
    if (mrzPill) {
      if (doc.checks?.fieldConsistency === "fail") {
        mrzPill.textContent = "MRZ CHECKSUM: FAIL / MISMATCH";
        mrzPill.style.color = "var(--crimson-700)";
        mrzPill.style.backgroundColor = "var(--crimson-50)";
        mrzPill.style.borderColor = "var(--crimson-500)";
      } else {
        mrzPill.textContent = "MRZ CHECKSUM: VALID (ICAO 9303)";
        mrzPill.style.color = "var(--emerald-700)";
        mrzPill.style.backgroundColor = "var(--emerald-50)";
        mrzPill.style.borderColor = "var(--emerald-500)";
      }
    }

    // Inspection Visual Snapshot Clone
    const snapshotTarget = document.getElementById("inspectionSnapshotTarget");
    const sourceCanvas = document.getElementById("docRenderCanvas");
    if (snapshotTarget && sourceCanvas) {
      snapshotTarget.innerHTML = sourceCanvas.innerHTML;
    }

    const tamperNotesBody = document.getElementById("tamperNotesBody");
    const inspectionBadge = document.getElementById("inspectionBadge");
    if (tamperNotesBody) {
      tamperNotesBody.textContent = doc.tamperNotes || "No digital anomaly detected.";
    }
    if (inspectionBadge) {
      inspectionBadge.textContent = doc.tamperDetected ? "Tampering Detected" : "Clean Scan";
      inspectionBadge.style.color = doc.tamperDetected ? "var(--crimson-700)" : "var(--emerald-700)";
    }

    // Reset Officer Decision choice for current doc
    AppState.selectedDecision = null;
    updateSelectedDecisionPill();
    document.querySelectorAll(".decision-btn").forEach(b => b.classList.remove("active"));
    const remarksField = document.getElementById("officerRemarks");
    if (remarksField) remarksField.value = "";
  }

  function renderCheckCard(elemId, status) {
    const card = document.getElementById(elemId);
    if (!card) return;
    const badge = card.querySelector(".check-badge");
    if (!badge) return;

    badge.className = "check-badge";
    if (status === "pass") {
      badge.classList.add("pass");
      badge.textContent = "PASS";
    } else if (status === "fail") {
      badge.classList.add("fail");
      badge.textContent = "FAIL";
    } else {
      badge.classList.add("review");
      badge.textContent = "REVIEW";
    }
  }

  // ==========================================================================
  // 12. HUMAN-IN-THE-LOOP OFFICER REVIEW
  // ==========================================================================
  function setupOfficerReviewControls() {
    const decisionButtons = document.querySelectorAll(".decision-btn");
    decisionButtons.forEach(btn => {
      btn.addEventListener("click", function () {
        decisionButtons.forEach(b => b.classList.remove("active"));
        this.classList.add("active");
        AppState.selectedDecision = this.dataset.decision;
        updateSelectedDecisionPill();
      });
    });

    // Quick remarks tags
    const quickTags = document.querySelectorAll(".tag-quick");
    const remarksField = document.getElementById("officerRemarks");
    quickTags.forEach(tag => {
      tag.addEventListener("click", function () {
        const text = this.dataset.tag;
        if (remarksField) {
          remarksField.value = remarksField.value ? `${remarksField.value} ${text}` : text;
        }
      });
    });

    // Submit Decision button
    const submitBtn = document.getElementById("submitDecisionBtn");
    if (submitBtn) {
      submitBtn.addEventListener("click", commitOfficerDecision);
    }
  }

  function updateSelectedDecisionPill() {
    const pill = document.getElementById("selectedDecisionText");
    if (!pill) return;

    pill.className = "decision-pill-selected";
    if (!AppState.selectedDecision) {
      pill.classList.add("none");
      pill.textContent = "None selected yet";
    } else if (AppState.selectedDecision === "Approved") {
      pill.classList.add("approved");
      pill.textContent = "APPROVED CREDENTIAL";
    } else if (AppState.selectedDecision === "Needs Secondary Review") {
      pill.classList.add("review");
      pill.textContent = "SECONDARY REVIEW ESCALATION";
    } else {
      pill.classList.add("rejected");
      pill.textContent = "REJECT / CONFISCATE CREDENTIAL";
    }
  }

  function commitOfficerDecision() {
    if (!AppState.activeDoc) {
      showToast("No active document loaded to commit adjudication.", "error");
      return;
    }

    if (!AppState.selectedDecision) {
      showToast("Please select an adjudication decision (Approve, Review, or Reject).", "warning");
      return;
    }

    const remarks = document.getElementById("officerRemarks")?.value.trim() || "No additional remarks.";

    // Update document object
    AppState.activeDoc.officerDecision = AppState.selectedDecision;
    AppState.activeDoc.officerRemarks = remarks;

    // Check if document already exists in history; if not prepend, if yes update
    const existingIndex = AppState.historyRecords.findIndex(r => r.id === AppState.activeDoc.id);
    if (existingIndex >= 0) {
      AppState.historyRecords[existingIndex] = JSON.parse(JSON.stringify(AppState.activeDoc));
    } else {
      AppState.historyRecords.unshift(JSON.parse(JSON.stringify(AppState.activeDoc)));
    }

    saveHistoryToStorage();
    renderDashboardStats();
    renderRecentTable();

    // Add alert entry
    AppState.notifications.unshift({
      id: Date.now(),
      title: `Officer ${AppState.selectedDecision}`,
      desc: `Doc #${AppState.activeDoc.id} adjudicated as ${AppState.selectedDecision}.`,
      time: "Just now",
      type: AppState.selectedDecision === "Approved" ? "blue" : "crimson",
      unread: true
    });
    setupNotifications();

    showToast(`Adjudication committed: ${AppState.selectedDecision} for ${AppState.activeDoc.id}`, "success");
  }

  // ==========================================================================
  // 13. VERIFICATION HISTORY TABLE & EXPORT
  // ==========================================================================
  function setupHistoryView() {
    const searchInput = document.getElementById("historySearchInput");
    const statusSelect = document.getElementById("historyStatusFilter");
    const typeSelect = document.getElementById("historyTypeFilter");
    const riskSelect = document.getElementById("historyRiskFilter");

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        AppState.historyFilter.search = this.value.trim().toLowerCase();
        AppState.historyFilter.page = 1;
        renderHistoryTable();
      });
    }

    if (statusSelect) {
      statusSelect.addEventListener("change", function () {
        AppState.historyFilter.status = this.value;
        AppState.historyFilter.page = 1;
        renderHistoryTable();
      });
    }

    if (typeSelect) {
      typeSelect.addEventListener("change", function () {
        AppState.historyFilter.type = this.value;
        AppState.historyFilter.page = 1;
        renderHistoryTable();
      });
    }

    if (riskSelect) {
      riskSelect.addEventListener("change", function () {
        AppState.historyFilter.risk = this.value;
        AppState.historyFilter.page = 1;
        renderHistoryTable();
      });
    }

    // Export CSV
    const exportCsvBtn = document.getElementById("exportHistoryCsvBtn");
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener("click", exportHistoryAsCSV);
    }

    // Reset History
    const resetBtn = document.getElementById("historyResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Reset history ledger back to factory default mock data?")) {
          AppState.historyRecords = [...DEFAULT_HISTORY_RECORDS];
          saveHistoryToStorage();
          renderHistoryTable();
          renderDashboardStats();
          renderRecentTable();
          showToast("History ledger reset to default demonstration data.", "info");
        }
      });
    }

    renderHistoryTable();
  }

  function renderHistoryTable() {
    const tbody = document.getElementById("historyTableBody");
    const countText = document.getElementById("historyResultCountText");
    const footerCount = document.getElementById("historyFooterCount");
    const pagination = document.getElementById("historyPaginationControls");
    if (!tbody) return;

    let filtered = AppState.historyRecords.filter(row => {
      // Search filter
      if (AppState.historyFilter.search) {
        const q = AppState.historyFilter.search;
        const matches = row.applicant.toLowerCase().includes(q) ||
                        row.id.toLowerCase().includes(q) ||
                        row.docNumber.toLowerCase().includes(q) ||
                        row.nationality.toLowerCase().includes(q);
        if (!matches) return false;
      }
      // Status filter
      if (AppState.historyFilter.status !== "ALL") {
        if (row.status !== AppState.historyFilter.status) return false;
      }
      // Type filter
      if (AppState.historyFilter.type !== "ALL") {
        if (row.type !== AppState.historyFilter.type) return false;
      }
      // Risk filter
      if (AppState.historyFilter.risk !== "ALL") {
        if (AppState.historyFilter.risk === "LOW" && row.riskScore >= 35) return false;
        if (AppState.historyFilter.risk === "MEDIUM" && (row.riskScore < 35 || row.riskScore > 70)) return false;
        if (AppState.historyFilter.risk === "HIGH" && row.riskScore <= 70) return false;
      }
      return true;
    });

    const totalCount = filtered.length;
    const pageSize = AppState.historyFilter.pageSize;
    const totalPages = Math.ceil(totalCount / pageSize) || 1;
    if (AppState.historyFilter.page > totalPages) AppState.historyFilter.page = totalPages;

    const startIdx = (AppState.historyFilter.page - 1) * pageSize;
    const pageItems = filtered.slice(startIdx, startIdx + pageSize);

    if (countText) countText.textContent = `Showing ${pageItems.length} of ${totalCount} records`;
    if (footerCount) footerCount.textContent = totalCount ? `Showing ${startIdx + 1} to ${Math.min(startIdx + pageSize, totalCount)} of ${totalCount} entries` : "0 entries";

    if (pageItems.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:24px;color:var(--slate-500);">No history records match the selected filter criteria.</td></tr>`;
      if (pagination) pagination.innerHTML = "";
      return;
    }

    tbody.innerHTML = pageItems.map(row => {
      const riskColor = row.riskScore > 70 ? "#ef4444" : row.riskScore > 35 ? "#f59e0b" : "#10b981";
      return `
        <tr>
          <td><span class="table-doc-id">${escapeHtml(row.id)}</span></td>
          <td><span class="spec-badge">${escapeHtml(row.type)}</span></td>
          <td><strong>${escapeHtml(row.applicant)}</strong></td>
          <td>${escapeHtml(row.nationality)}</td>
          <td>${getStatusBadgeHtml(row.status)}</td>
          <td>
            <div class="risk-cell-wrapper">
              <div class="risk-mini-bar"><div class="risk-mini-fill" style="width:${row.riskScore}%;background:${riskColor};"></div></div>
              <span class="risk-val-text" style="color:${riskColor};">${row.riskScore}</span>
            </div>
          </td>
          <td>${getDecisionBadgeHtml(row.officerDecision)}</td>
          <td style="font-size:0.75rem;color:var(--slate-500);">${row.timestamp}</td>
          <td class="text-right">
            <button class="btn btn-sm btn-outline inspect-hist-btn" data-id="${row.id}">Inspect</button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".inspect-hist-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        const docId = this.dataset.id;
        const target = AppState.historyRecords.find(r => r.id === docId);
        if (target) openAuditModal(target);
      });
    });

    // Render pagination buttons
    if (pagination) {
      let pageHtml = "";
      for (let i = 1; i <= totalPages; i++) {
        pageHtml += `<button class="page-btn ${i === AppState.historyFilter.page ? 'active' : ''}" data-p="${i}">${i}</button>`;
      }
      pagination.innerHTML = pageHtml;
      pagination.querySelectorAll(".page-btn").forEach(b => {
        b.addEventListener("click", function () {
          AppState.historyFilter.page = parseInt(this.dataset.p, 10);
          renderHistoryTable();
        });
      });
    }
  }

  function exportHistoryAsCSV() {
    if (AppState.historyRecords.length === 0) {
      showToast("No history records to export.", "warning");
      return;
    }

    const headers = ["Document ID", "Type", "Applicant", "Nationality", "Doc Number", "DOB", "Issue Date", "Expiry Date", "AI Status", "Risk Score", "Officer Decision", "Remarks", "Timestamp"];
    const rows = AppState.historyRecords.map(r => [
      `"${r.id}"`,
      `"${r.type}"`,
      `"${r.applicant}"`,
      `"${r.nationality}"`,
      `"${r.docNumber}"`,
      `"${r.dob}"`,
      `"${r.issueDate}"`,
      `"${r.expiryDate}"`,
      `"${r.status}"`,
      r.riskScore,
      `"${r.officerDecision || 'Pending'}"`,
      `"${(r.officerRemarks || '').replace(/"/g, '""')}"`,
      `"${r.timestamp}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `VeriDoc_Screening_History_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Screening history exported as CSV.", "success");
  }

  // ==========================================================================
  // 14. REPORTS & ANALYTICS CHARTS (HTML5 Canvas Engine)
  // ==========================================================================
  function setupReportsView() {
    const printBtn = document.getElementById("printAnalyticsBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
    renderAllCharts();
  }

  function renderAllCharts() {
    const total = AppState.historyRecords.length;
    const verified = AppState.historyRecords.filter(r => r.status === "Verified").length;
    const flagged = AppState.historyRecords.filter(r => r.status === "Flagged").length;
    const review = AppState.historyRecords.filter(r => r.status === "Needs Manual Review").length;

    // KPI values
    const repTotal = document.getElementById("repTotalProcessed");
    const repSuccess = document.getElementById("repSuccessRate");
    const repFlagged = document.getElementById("repFlaggedTotal");
    const repManual = document.getElementById("repManualReviews");

    if (repTotal) repTotal.textContent = total;
    if (repSuccess) repSuccess.textContent = total ? `${((verified / total) * 100).toFixed(1)}%` : "0%";
    if (repFlagged) repFlagged.textContent = flagged;
    if (repManual) repManual.textContent = review;

    // Draw Chart 1: Outcomes Donut Chart
    drawOutcomesDonutChart(verified, flagged, review);

    // Draw Chart 2: Risk Score Distribution Histogram
    drawRiskDistributionChart();

    // Draw Chart 3: Volume by Document Type
    drawDocTypeBarChart();

    // Render Timeline logs
    renderActivityTimeline();
  }

  function drawOutcomesDonutChart(verified, flagged, review) {
    const canvas = document.getElementById("outcomesDonutCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const total = (verified + flagged + review) || 1;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 80;
    const holeRadius = 48;

    const data = [
      { label: "Verified", count: verified, color: "#10b981" },
      { label: "Flagged", count: flagged, color: "#ef4444" },
      { label: "Review", count: review, color: "#f59e0b" }
    ];

    let currentAngle = -0.5 * Math.PI;

    data.forEach(slice => {
      const sliceAngle = (slice.count / total) * 2 * Math.PI;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.arc(centerX, centerY, holeRadius, currentAngle + sliceAngle, currentAngle, true);
      ctx.closePath();
      ctx.fillStyle = slice.color;
      ctx.fill();
      currentAngle += sliceAngle;
    });

    // Center text
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 20px -apple-system, sans-serif";
    ctx.fillStyle = "#0f172a";
    ctx.fillText(`${total}`, centerX, centerY - 6);
    ctx.font = "10px -apple-system, sans-serif";
    ctx.fillStyle = "#64748b";
    ctx.fillText("DOCS", centerX, centerY + 14);

    // Custom HTML legend
    const legend = document.getElementById("outcomesLegend");
    if (legend) {
      legend.innerHTML = data.map(d => `
        <span class="legend-item">
          <span class="legend-box" style="background:${d.color};"></span>
          ${d.label}: <strong>${d.count}</strong> (${Math.round((d.count / total) * 100)}%)
        </span>
      `).join("");
    }
  }

  function drawRiskDistributionChart() {
    const canvas = document.getElementById("riskDistCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Bucket records into 5 ranges: 0-20, 21-40, 41-60, 61-80, 81-100
    const buckets = [
      { label: "0-20", count: 0, color: "#10b981" },
      { label: "21-40", count: 0, color: "#34d399" },
      { label: "41-60", count: 0, color: "#f59e0b" },
      { label: "61-80", count: 0, color: "#f97316" },
      { label: "81-100", count: 0, color: "#ef4444" }
    ];

    AppState.historyRecords.forEach(r => {
      const s = r.riskScore;
      if (s <= 20) buckets[0].count++;
      else if (s <= 40) buckets[1].count++;
      else if (s <= 60) buckets[2].count++;
      else if (s <= 80) buckets[3].count++;
      else buckets[4].count++;
    });

    const maxCount = Math.max(...buckets.map(b => b.count), 1);
    const chartHeight = 160;
    const chartBottom = 190;
    const startX = 40;
    const barWidth = 44;
    const gap = 20;

    // Draw baseline
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(30, chartBottom);
    ctx.lineTo(330, chartBottom);
    ctx.stroke();

    buckets.forEach((b, i) => {
      const x = startX + i * (barWidth + gap);
      const barH = (b.count / maxCount) * chartHeight;
      const y = chartBottom - barH;

      // Bar
      ctx.fillStyle = b.color;
      ctx.fillRect(x, y, barWidth, barH);

      // Value label on top
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 11px -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${b.count}`, x + barWidth / 2, y - 6);

      // X Axis label
      ctx.fillStyle = "#64748b";
      ctx.font = "10px -apple-system, sans-serif";
      ctx.fillText(b.label, x + barWidth / 2, chartBottom + 16);
    });
  }

  function drawDocTypeBarChart() {
    const canvas = document.getElementById("docTypeBarCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const passports = AppState.historyRecords.filter(r => r.type === "Passport").length;
    const visas = AppState.historyRecords.filter(r => r.type === "Visa").length;
    const ids = AppState.historyRecords.filter(r => r.type === "Government ID").length;

    const data = [
      { label: "Passport", count: passports, color: "#1e3a8a" },
      { label: "Visa", count: visas, color: "#0f766e" },
      { label: "Gov ID", count: ids, color: "#334155" }
    ];

    const maxCount = Math.max(...data.map(d => d.count), 1);
    const startY = 30;
    const barHeight = 28;
    const gap = 38;
    const maxWidth = 200;

    data.forEach((d, i) => {
      const y = startY + i * (barHeight + gap);
      const barW = (d.count / maxCount) * maxWidth;

      // Label
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 11px -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(d.label, 20, y + 18);

      // Track background
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(90, y, maxWidth, barHeight);

      // Bar fill
      ctx.fillStyle = d.color;
      ctx.fillRect(90, y, barW, barHeight);

      // Count text
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 11px monospace";
      ctx.fillText(`${d.count} scans`, 90 + barW + 10, y + 18);
    });
  }

  function renderActivityTimeline() {
    const timeline = document.getElementById("systemActivityTimeline");
    if (!timeline) return;

    const logs = [
      { text: "Officer Off. J. Vance completed audit review for DOC-2026-8819 (Approved).", time: "10 mins ago", type: "emerald" },
      { text: "Simulated tamper detection alert triggered on DOC-2026-8812 (Altered DOB).", time: "28 mins ago", type: "crimson" },
      { text: "Batch ingestion: 4 Schengen visas received via Consular intake terminal.", time: "1 hour ago", type: "amber" },
      { text: "Automated model self-check verified parity against ICAO Doc 9303 specs.", time: "3 hours ago", type: "emerald" },
      { text: "Officer session authenticated: Terminal #A2 • Station Alpha.", time: "4 hours ago", type: "emerald" }
    ];

    timeline.innerHTML = logs.map(l => `
      <div class="timeline-entry ${l.type}">
        <div class="timeline-point"></div>
        <div class="timeline-content">
          <div class="timeline-text">${escapeHtml(l.text)}</div>
          <div class="timeline-meta">${l.time} • System Audit Channel</div>
        </div>
      </div>
    `).join("");
  }

  // ==========================================================================
  // 15. SYSTEM SETTINGS
  // ==========================================================================
  function setupSettingsView() {
    const officerNameInput = document.getElementById("settingOfficerName");
    const badgeInput = document.getElementById("settingBadgeNumber");
    const stationInput = document.getElementById("settingStation");
    const clearanceSelect = document.getElementById("settingClearance");

    const highRiskSlider = document.getElementById("highRiskThreshold");
    const highRiskVal = document.getElementById("highRiskVal");
    const manualSlider = document.getElementById("manualReviewThreshold");
    const manualVal = document.getElementById("manualReviewVal");
    const faceSlider = document.getElementById("faceMatchThreshold");
    const faceVal = document.getElementById("faceMatchVal");
    const autoFlagToggle = document.getElementById("autoFlagExpiredToggle");

    // Populate current values
    if (officerNameInput) officerNameInput.value = AppState.settings.officerName;
    if (badgeInput) badgeInput.value = AppState.settings.badgeNumber;
    if (stationInput) stationInput.value = AppState.settings.station;
    if (clearanceSelect) clearanceSelect.value = AppState.settings.clearance;

    if (highRiskSlider) {
      highRiskSlider.value = AppState.settings.highRiskThreshold;
      highRiskVal.textContent = AppState.settings.highRiskThreshold;
      highRiskSlider.addEventListener("input", function () {
        highRiskVal.textContent = this.value;
      });
    }

    if (manualSlider) {
      manualSlider.value = AppState.settings.manualReviewThreshold;
      manualVal.textContent = AppState.settings.manualReviewThreshold;
      manualSlider.addEventListener("input", function () {
        manualVal.textContent = this.value;
      });
    }

    if (faceSlider) {
      faceSlider.value = AppState.settings.faceMatchThreshold;
      faceVal.textContent = `${AppState.settings.faceMatchThreshold}%`;
      faceSlider.addEventListener("input", function () {
        faceVal.textContent = `${this.value}%`;
      });
    }

    if (autoFlagToggle) autoFlagToggle.checked = AppState.settings.autoFlagExpired;

    // Save Settings
    const saveBtn = document.getElementById("saveSettingsBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        AppState.settings.officerName = officerNameInput.value.trim() || "Off. J. Vance";
        AppState.settings.badgeNumber = badgeInput.value.trim() || "BDR-7842";
        AppState.settings.station = stationInput.value.trim() || "Station Alpha";
        AppState.settings.clearance = clearanceSelect.value;
        AppState.settings.highRiskThreshold = parseInt(highRiskSlider.value, 10);
        AppState.settings.manualReviewThreshold = parseInt(manualSlider.value, 10);
        AppState.settings.faceMatchThreshold = parseInt(faceSlider.value, 10);
        AppState.settings.autoFlagExpired = autoFlagToggle.checked;

        saveSettingsToStorage();
        applySettingsToDOM();
        showToast("System settings and threshold parameters saved successfully.", "success");
      });
    }

    // Reset Factory Data Button
    const factoryResetBtn = document.getElementById("resetFactoryDataBtn");
    if (factoryResetBtn) {
      factoryResetBtn.addEventListener("click", () => {
        if (confirm("Reset all browser localStorage demo datasets to clean default state?")) {
          localStorage.removeItem("veridoc_history");
          localStorage.removeItem("veridoc_settings");
          AppState.historyRecords = [...DEFAULT_HISTORY_RECORDS];
          saveHistoryToStorage();
          applySettingsToDOM();
          renderDashboardStats();
          renderRecentTable();
          renderHistoryTable();
          showToast("Demo datasets wiped and restored to factory defaults.", "info");
        }
      });
    }

    // Export JSON Button
    const exportJsonBtn = document.getElementById("exportFullJsonBtn");
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener("click", () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(AppState.historyRecords, null, 2));
        const downloadAnchor = document.createElement("a");
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `VeriDoc_Demonstration_Ledger_${new Date().toISOString().slice(0, 10)}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        showToast("Full audit ledger exported as JSON.", "success");
      });
    }
  }

  // ==========================================================================
  // 16. MODAL: FULL AUDIT INSPECTOR
  // ==========================================================================
  function setupModals() {
    const modal = document.getElementById("auditModal");
    const closeBtn = document.getElementById("closeAuditModalBtn");
    const closeActionBtn = document.getElementById("modalCloseActionBtn");
    const printModalBtn = document.getElementById("modalPrintBtn");

    function closeModal() {
      if (modal) modal.classList.add("hidden");
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (closeActionBtn) closeActionBtn.addEventListener("click", closeModal);
    if (printModalBtn) printModalBtn.addEventListener("click", () => window.print());

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }
  }

  function openAuditModal(doc) {
    const modal = document.getElementById("auditModal");
    const title = document.getElementById("modalDocTitle");
    const body = document.getElementById("modalBodyContent");
    if (!modal || !body) return;

    if (title) title.textContent = `Inspection Audit: ${doc.id} (${doc.applicant})`;

    const riskColor = doc.riskScore > 70 ? "#ef4444" : doc.riskScore > 35 ? "#f59e0b" : "#10b981";

    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--slate-50);border:1px solid var(--slate-200);border-radius:4px;">
          <div>
            <div style="font-size:1.1rem;font-weight:700;color:var(--navy-900);">${escapeHtml(doc.applicant)}</div>
            <div style="font-size:0.75rem;color:var(--slate-500);">${escapeHtml(doc.type)} • ${escapeHtml(doc.nationality)} • Doc #${escapeHtml(doc.docNumber)}</div>
          </div>
          <div>${getStatusBadgeHtml(doc.status)}</div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div style="padding:12px;border:1px solid var(--slate-200);border-radius:4px;">
            <div style="font-size:0.72rem;font-weight:700;color:var(--slate-500);text-transform:uppercase;">Risk Evaluation</div>
            <div style="font-size:1.6rem;font-weight:800;color:${riskColor};margin-top:4px;">${doc.riskScore} <span style="font-size:0.8rem;color:var(--slate-400);">/ 100</span></div>
            <div style="font-size:0.75rem;color:var(--slate-600);margin-top:4px;">${doc.tamperNotes || 'Standard parameters verified.'}</div>
          </div>

          <div style="padding:12px;border:1px solid var(--slate-200);border-radius:4px;">
            <div style="font-size:0.72rem;font-weight:700;color:var(--slate-500);text-transform:uppercase;">Officer Final Adjudication</div>
            <div style="margin-top:6px;">${getDecisionBadgeHtml(doc.officerDecision)}</div>
            <div style="font-size:0.75rem;color:var(--navy-900);margin-top:8px;font-style:italic;">"${escapeHtml(doc.officerRemarks || 'No remarks entered')}"</div>
          </div>
        </div>

        <div>
          <div style="font-size:0.78rem;font-weight:700;color:var(--navy-900);margin-bottom:6px;">Screened Alphanumeric Biodata (OCR)</div>
          <table class="fields-table" style="border:1px solid var(--slate-200);">
            <tr><td class="field-label">DOB / Age</td><td class="field-value">${doc.dob} (${doc.age || 'N/A'})</td></tr>
            <tr><td class="field-label">Issue / Expiry</td><td class="field-value">${doc.issueDate} / ${doc.expiryDate}</td></tr>
            <tr><td class="field-label">MRZ Checksum</td><td class="field-value mono-text">${doc.checks?.fieldConsistency === 'fail' ? '<span style="color:#dc2626;">Check Digit Mismatch</span>' : '<span style="color:#059669;">Verified Valid (ICAO 9303)</span>'}</td></tr>
          </table>
        </div>

        ${doc.mrz ? `
          <div class="mrz-display-box" style="margin-top:4px;">
            <div class="mrz-box-header"><span>EXTRACTED MACHINE READABLE ZONE</span></div>
            <pre class="mrz-code">${escapeHtml(doc.mrz)}</pre>
          </div>
        ` : ''}

        <div style="font-size:0.7rem;color:var(--slate-400);text-align:right;">
          Simulated verification audit stamp: ${doc.timestamp}
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
  }

  // ==========================================================================
  // 17. TOAST NOTIFICATION SYSTEM
  // ==========================================================================
  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : type === 'warning' ? 'toast-warning' : ''}`;

    const iconSvg = type === 'success' 
      ? '<svg viewBox="0 0 24 24" width="16" height="16" stroke="#10b981" stroke-width="2" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg>'
      : type === 'error'
      ? '<svg viewBox="0 0 24 24" width="16" height="16" stroke="#ef4444" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>'
      : '<svg viewBox="0 0 24 24" width="16" height="16" stroke="#3b82f6" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';

    toast.innerHTML = `${iconSvg} <span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3800);
  }

  // ==========================================================================
  // 18. HELPER UTILITIES
  // ==========================================================================
  function escapeHtml(str) {
    if (typeof str !== "string") return str || "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getStatusBadgeHtml(status) {
    if (status === "Verified") {
      return `<span class="badge-pill badge-green"><span class="legend-dot green"></span> Verified</span>`;
    } else if (status === "Flagged") {
      return `<span class="badge-pill badge-red"><span class="legend-dot red"></span> Flagged</span>`;
    } else {
      return `<span class="badge-pill badge-orange"><span class="legend-dot orange"></span> Review</span>`;
    }
  }

  function getDecisionBadgeHtml(decision) {
    if (decision === "Approved") {
      return `<span class="badge-tag tag-pass">Approved</span>`;
    } else if (decision === "Rejected / Confiscated") {
      return `<span class="badge-tag tag-mismatch">Rejected</span>`;
    } else if (decision === "Needs Secondary Review") {
      return `<span class="badge-tag tag-warn">Sec. Review</span>`;
    } else {
      return `<span class="badge-subtle">Pending</span>`;
    }
  }

  // ==========================================================================
  // BOOTSTRAP APPLICATION ON DOM READY
  // ==========================================================================
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }

})();
