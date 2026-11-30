/** Every word on the site lives here. Edit this file to update content —
 *  components never hard-code copy. */

export const profile = {
  name: "Forhad Siddique Rajon",
  shortName: "Forhad",
  initials: "FSR",
  role: "Software Engineer",
  focus: ["Backend systems", "Applied machine learning", "Full-stack products"],
  headline: "I build backend systems and ML pipelines that ship.",
  summary:
    "Final-year CSE student at the University of Asia Pacific. I've shipped production APIs as a backend intern at Eutropia, and my thesis fuses four computer-vision models into a real-time classroom attention system.",
  location: "Dhaka, Bangladesh",
  timezone: "GMT+6",
  university: "University of Asia Pacific",
  email: "forhadsiddique.official@gmail.com",
  avatar: "/avatar.webp",
  availability: "Open to full-time roles",
};

export const socials = [
  { label: "GitHub", handle: "FireBallzZz", href: "https://github.com/FireBallzZz" },
  { label: "LinkedIn", handle: "rajon-75f", href: "https://www.linkedin.com/in/rajon-75f/" },
  { label: "Email", handle: "forhadsiddique.official@gmail.com", href: "mailto:forhadsiddique.official@gmail.com" },
];

export const highlights = [
  { value: "4", label: "CV models fused in real time", detail: "Face, head pose, gaze, posture" },
  { value: "1", label: "New research metric", detail: "Attention Generalization Gap (AGG)" },
  { value: "7", label: "Projects built end to end", detail: "Research, full-stack, ML" },
  { value: "4 mo", label: "Production backend experience", detail: "Eutropia, Sep – Dec 2026" },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Eutropia",
    role: "Backend Developer Intern",
    period: "Sep – Dec 2026",
    location: "Dhaka · Hybrid",
    summary: "Joined the backend team and shipped production APIs alongside senior engineers.",
    bullets: [
      "Designed and integrated REST endpoints, database schemas and service-to-service contracts.",
      "Owned parts of the codebase end to end: implementation, code review and deployment.",
      "Worked inside a real team process — reviews, on-call hygiene and shipping on a schedule.",
    ],
    stack: ["Node.js", "REST", "PostgreSQL", "API integration", "Code review"],
  },
  {
    company: "University of Asia Pacific",
    role: "Undergraduate Researcher (CSE 400)",
    period: "2025 – 2026",
    location: "Dhaka",
    summary: "Thesis research on multimodal attention analysis for smart classrooms, supervised by Dr. Nazmun Nahid.",
    bullets: [
      "Built a four-modality computer-vision pipeline with late fusion and state-aware drop detection.",
      "Introduced the Attention Generalization Gap (AGG), a metric for cross-context attention drift.",
      "Shipped a React teacher dashboard and the full LaTeX thesis package; passed pre-defense review.",
    ],
    stack: ["PyTorch", "YOLOv8", "OpenCV", "React", "LLM API"],
  },
];

export type CaseStudy = {
  problem: string;
  approach: string[];
  /** Left-to-right data flow, drawn as an architecture diagram. */
  architecture: { label: string; note: string }[];
  challenges: { title: string; body: string }[];
  outcome: string;
  next: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  kind: "research" | "fullstack" | "ml";
  year: string;
  stack: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
  accent: string;
  study: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "classroom-attention",
    title: "Smart Classroom Attention Framework",
    tagline: "Four CV models + LLM reasoning, fused in real time",
    summary:
      "A hybrid ML/LLM system that estimates student attention from classroom video and turns it into teaching recommendations.",
    kind: "research",
    year: "2025 – 2026",
    stack: ["PyTorch", "YOLOv8", "OpenCV", "React", "LLM API"],
    links: [{ label: "Code", href: "https://github.com/FireBallzZz/Attention-analysis-v2" }],
    featured: true,
    accent: "#38bdf8",
    study: {
      problem:
        "Teachers can't watch thirty faces at once. Single-signal attention models (face only, or gaze only) are brittle in real classrooms: occlusion, lighting and posture all break them, and they don't generalize from one classroom to another.",
      approach: [
        "Run four specialist models in parallel: facial expression (ResNet50 + CBAM), head pose (6DRepNet), gaze (L2CS-Net) and posture (YOLOv8-Pose).",
        "Fuse their outputs with a late-fusion attention scorer, so one failing signal degrades the score instead of breaking it.",
        "Add state-aware drop detection to flag real attention drops rather than single-frame noise.",
        "Pass the fused signal to an LLM reasoning layer that writes pedagogical recommendations for the teacher.",
      ],
      architecture: [
        { label: "Classroom video", note: "per-student crops" },
        { label: "4 CV models", note: "face · pose · gaze · posture" },
        { label: "Late-fusion scorer", note: "weighted attention score" },
        { label: "Drop detector", note: "state-aware, de-noised" },
        { label: "LLM layer", note: "recommendations" },
        { label: "Teacher dashboard", note: "React" },
      ],
      challenges: [
        {
          title: "Models disagree",
          body: "Each modality fails in different conditions. Late fusion keeps the system useful when one signal drops out, instead of tying everything to the weakest model.",
        },
        {
          title: "Noise vs real drops",
          body: "Frame-level scores flicker. The state-aware detector looks at attention over time so the dashboard only flags sustained drops.",
        },
        {
          title: "Generalizing across classrooms",
          body: "A model that works in one room can drift in another. That gap became a research contribution of its own: the AGG metric.",
        },
      ],
      outcome:
        "A working four-modality pipeline, a React teacher dashboard and a new metric (AGG) for cross-context attention drift. Passed pre-defense review; LLM integration and the teacher-intervention experiment are in progress ahead of final defense.",
      next: "Run the quantitative evaluation across classrooms and publish the AGG results.",
    },
  },
  {
    slug: "voice-bridge",
    title: "Voice Bridge",
    tagline: "Real-time voice-driven communication bridge",
    summary:
      "A full-stack communication tool that routes live voice sessions through a Node.js API and PostgreSQL with minimal latency.",
    kind: "fullstack",
    year: "2026",
    stack: ["React", "Node.js", "PostgreSQL", "WebSockets"],
    links: [{ label: "Code", href: "https://github.com/FireBallzZz/Voice-bridge" }],
    accent: "#a78bfa",
    study: {
      problem: "Live voice features feel broken the moment latency creeps in. The goal was a bridge that keeps sessions responsive end to end.",
      approach: [
        "React client for the session UI and controls.",
        "Node.js API layer handling session setup and real-time messaging over WebSockets.",
        "PostgreSQL for users, sessions and history.",
      ],
      architecture: [
        { label: "React client", note: "session UI" },
        { label: "WebSocket gateway", note: "real-time events" },
        { label: "Node.js API", note: "sessions, auth" },
        { label: "PostgreSQL", note: "users, history" },
      ],
      challenges: [
        { title: "Real-time state", body: "Keeping client and server agreeing on session state over a persistent connection, including reconnects." },
        { title: "Data model", body: "Designing tables that serve both live lookups and session history without slowing either down." },
      ],
      outcome: "A working end-to-end real-time app with a clean split between client, API and data layers.",
      next: "Add load testing and measure latency under concurrent sessions.",
    },
  },
  {
    slug: "cognitivedge",
    title: "CognitivEdge",
    tagline: "Explainable ML for predicting exam performance",
    summary:
      "A Streamlit app that predicts exam scores from study habits and explains every prediction with SHAP.",
    kind: "ml",
    year: "2026",
    stack: ["Python", "scikit-learn", "SHAP", "Streamlit"],
    links: [{ label: "Code", href: "https://github.com/FireBallzZz/student-score-predictor-with-ML-and-DL-" }],
    accent: "#34d399",
    study: {
      problem: "A score prediction is useless to a student unless it says why — and what to change.",
      approach: [
        "Train regression models on study-habit and lifestyle features.",
        "Explain predictions with SHAP: global importance, local waterfalls and dependence plots.",
        "Add a study-hour planner built on a fixed-budget optimizer, turning explanations into a plan.",
      ],
      architecture: [
        { label: "Student inputs", note: "habits, lifestyle" },
        { label: "ML model", note: "scikit-learn" },
        { label: "SHAP explainer", note: "global + local" },
        { label: "Planner", note: "fixed-budget optimizer" },
        { label: "Streamlit UI", note: "interactive" },
      ],
      challenges: [
        { title: "Explanations people understand", body: "Raw SHAP values mean little to students, so the UI pairs plots with plain-language takeaways." },
        { title: "From insight to action", body: "The optimizer turns 'study hours matter most' into a concrete weekly plan within a time budget." },
      ],
      outcome: "An explainable prediction tool that tells students both their likely score and how to move it.",
      next: "Compare against gradient-boosted models and add calibration checks.",
    },
  },
  {
    slug: "taskflow",
    title: "TaskFlow",
    tagline: "Task and productivity platform",
    summary: "Tasks, calendar planning, reminders, a Pomodoro timer, notes and daily routines in one responsive app.",
    kind: "fullstack",
    year: "2026",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    links: [
      { label: "Live", href: "https://focusdesk-dusky.vercel.app" },
      { label: "Code", href: "https://github.com/FireBallzZz/focusdesk" },
    ],
    accent: "#f472b6",
    study: {
      problem: "Productivity tools are usually split across five apps. TaskFlow puts planning and focus in one place.",
      approach: [
        "React front end with task, calendar, notes and routine views.",
        "Express API on Node.js with MongoDB for flexible task documents.",
        "Built-in Pomodoro timer and reminders tied to tasks.",
      ],
      architecture: [
        { label: "React SPA", note: "tasks, calendar, timer" },
        { label: "Express API", note: "REST" },
        { label: "MongoDB", note: "tasks, notes, routines" },
      ],
      challenges: [
        { title: "One model, many views", body: "The same task appears in lists, the calendar and routines, so the data model had to serve all three." },
      ],
      outcome: "A deployed, responsive productivity app.",
      next: "Add offline support and sync.",
    },
  },
  {
    slug: "finance-manager",
    title: "Finance Manager",
    tagline: "Personal finance and budgeting platform",
    summary: "Income, expenses, budgets, savings goals and recurring transactions with interactive analytics.",
    kind: "fullstack",
    year: "2026",
    stack: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    links: [
      { label: "Live", href: "https://financeflow-sepia-five.vercel.app" },
      { label: "Code", href: "https://github.com/FireBallzZz/financeflow" },
    ],
    accent: "#fbbf24",
    study: {
      problem: "Budgets fail when tracking is tedious and insights are buried.",
      approach: [
        "Fast entry for income and expenses, with recurring transactions handled automatically.",
        "Budgets and savings goals with progress tracking.",
        "Chart.js analytics for spending patterns over time.",
      ],
      architecture: [
        { label: "React dashboard", note: "entry, budgets, charts" },
        { label: "Express API", note: "REST" },
        { label: "MongoDB", note: "transactions, goals" },
      ],
      challenges: [
        { title: "Recurring transactions", body: "Generating future entries reliably without duplicating them." },
      ],
      outcome: "A deployed finance dashboard covering the full budgeting loop.",
      next: "Bank-statement CSV import and category auto-tagging.",
    },
  },
  {
    slug: "expensetap",
    title: "ExpenseTap",
    tagline: "Expense tracking dashboard",
    summary: "Track income, expenses and savings with a spending-analytics dashboard.",
    kind: "fullstack",
    year: "2026",
    stack: ["React", "Firebase", "Chart.js", "Tailwind CSS"],
    links: [
      { label: "Demo", href: "https://drive.google.com/file/d/1gckdWOZxM6vnVWkBfOj4iW2ar1wcupkO/view?usp=drive_link" },
      { label: "Code", href: "https://github.com/FireBallzZz/expense-tap" },
    ],
    accent: "#2dd4bf",
    study: {
      problem: "Quick expense capture with insights that don't need a spreadsheet.",
      approach: ["React + Tailwind UI.", "Firebase for auth and real-time data.", "Chart.js spending analytics."],
      architecture: [
        { label: "React UI", note: "Tailwind" },
        { label: "Firebase", note: "auth, Firestore" },
        { label: "Charts", note: "Chart.js" },
      ],
      challenges: [{ title: "Real-time sync", body: "Keeping charts in step with Firestore updates." }],
      outcome: "A responsive expense tracker with live analytics.",
      next: "Shared budgets for households.",
    },
  },
  {
    slug: "medicare-reminder",
    title: "MediCare Reminder",
    tagline: "Medicine reminders and prescription manager",
    summary: "Prescription scanning, medication schedules, dose reminders and treatment history in a PWA.",
    kind: "fullstack",
    year: "2026",
    stack: ["React", "Firebase", "OCR", "PWA"],
    links: [],
    accent: "#fb7185",
    study: {
      problem: "Missed doses are common when schedules live on paper prescriptions.",
      approach: ["OCR to read prescriptions into structured schedules.", "Dose reminders and history.", "Installable PWA for phones."],
      architecture: [
        { label: "Prescription photo", note: "camera" },
        { label: "OCR", note: "text extraction" },
        { label: "Schedule", note: "Firebase" },
        { label: "Reminders", note: "PWA" },
      ],
      challenges: [{ title: "Messy prescriptions", body: "Turning OCR output into reliable medicine names and timings." }],
      outcome: "A PWA that turns a prescription photo into a reminder schedule.",
      next: "Pharmacist review flow for OCR corrections.",
    },
  },
];

export const skills = [
  { group: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST API design", "Schema design"] },
  { group: "Machine learning", items: ["Python", "PyTorch", "scikit-learn", "OpenCV", "YOLOv8", "SHAP", "LLM integration"] },
  { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"] },
  { group: "Tooling", items: ["Git & GitHub", "Docker", "Firebase", "Figma", "LaTeX"] },
];

export const now = ["Final thesis evaluation", "Transformers from scratch", "WebGPU", "Rust (Rustlings)"];
