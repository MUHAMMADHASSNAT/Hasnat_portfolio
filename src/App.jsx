import React, { useState, useEffect } from "react";

/* ------------------------------------------------------------------ */
/*  Content (all taken from the CV)                                    */
/* ------------------------------------------------------------------ */

const PROFILE = {
  name: "Muhammad Hasnat",
  role: "Undergraduate Researcher · Software Engineering",
  affiliation: "Kohsar University Murree, Pakistan",
  email: "muhammadhasnat1808@gmail.com",
  phone: "+92 312 8595061",
  whatsapp: "https://wa.me/923128595061",
  linkedin: "https://www.linkedin.com/in/muhammad-hasnat-6053b02a7/",
  github: "https://github.com/MUHAMMADHASSNAT",
  cv: "/Muhammad_Hasnat_CV.pdf",
};

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Leadership" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const HIGHLIGHTS = [
  { value: "3.92", label: "CGPA / 4.00" },
  { value: "4", label: "Published abstracts" },
  { value: "3rd", label: "Position, GSTMC-26" },
  { value: "7th", label: "Semester, BS SE" },
];

const RESEARCH_AREAS = [
  {
    title: "Medical Image Analysis",
    text: "Deep learning for diagnostic imaging: brain MRI tumour classification, transfer learning, and comparing CNNs, Vision Transformers and hybrid models.",
  },
  {
    title: "Computer Vision",
    text: "Object detection and image classification with CNN, YOLO, DeepForest and ViT, including attention-map visualisation.",
  },
  {
    title: "Trustworthy & Secure ML",
    text: "Explainable deep learning for IoT intrusion detection, and machine learning for phishing URL detection from lexical features.",
  },
  {
    title: "Smart Healthcare",
    text: "Machine learning for clinical prediction and healthcare workflows (RCM, diagnostic imaging). I also follow human factors in driving.",
  },
];

const INTEREST_TAGS = [
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Medical Imaging",
  "Natural Language Processing",
  "Transfer Learning",
  "Object Detection",
  "Explainable AI",
  "Large Language Models",
  "RAG",
  "AI Agents",
];

const PUBLICATIONS = [
  {
    title:
      "Transfer Learning with ResNet50 for Multi-Class Brain Tumor Classification from MRI Images",
    venue: "GSTMC-26",
    type: "Abstract Published",
    award: "3rd Position",
    summary:
      "Applied an ImageNet-pretrained (frozen) ResNet50 to classify brain MRI scans into four classes (glioma, meningioma, pituitary tumour, no tumour) on a held-out set of 1,600 images.",
    metrics: ["82.81% test accuracy", "0.8246 macro F1"],
    tags: ["Medical Imaging", "Transfer Learning", "CNN"],
  },
  {
    title:
      "An Explainable Deep Learning Framework for Multi-Class IoT Cyberattack Detection Using Network Traffic Features",
    venue: "GSTMC-26",
    type: "Abstract Published",
    summary:
      "Built a deep neural network (128 → 64 → 32, BatchNorm, Dropout) for 29-class IoT attack detection on a CICIoT2023 subset of 14,164 samples.",
    metrics: ["78.93% test accuracy", "74.57% weighted F1"],
    tags: ["Explainable AI", "Cybersecurity", "Deep Learning"],
  },
  {
    title:
      "Evaluating Machine Learning Models for Phishing URL Detection: An Empirical Study on Lexical URL Features",
    venue: "GSTMC-26",
    type: "Abstract Published",
    summary:
      "Compared Logistic Regression, Random Forest and XGBoost on 14 lexical URL features across 2,488 URLs.",
    metrics: ["LR 82%", "RF 86%", "XGBoost 82.56%"],
    tags: ["Machine Learning", "Cybersecurity"],
  },
  {
    title:
      "Convolutional Neural Networks, Vision Transformers and Hybrid Models in Medical Image Analysis: A Review",
    venue: "GSTMC-26",
    type: "Abstract Published",
    summary:
      "Reviewed 30+ studies (2022–2025) comparing CNNs, Vision Transformers and hybrid CNN–Transformer designs across classification, segmentation and registration. Identified gaps in external validation, benchmarking and class imbalance.",
    metrics: ["30+ studies reviewed"],
    tags: ["Review", "Vision Transformers", "Medical Imaging"],
  },
];

const PROJECT_GROUPS = [
  {
    group: "Computer Vision & Deep Learning",
    items: [
      {
        title: "Tree Detection using YOLO",
        points: [
          "Trained and evaluated a YOLO-based object detector to detect and localise trees in images.",
          "Prepared and annotated the dataset, tuned training parameters, and evaluated with precision, recall and mAP.",
        ],
        tech: ["YOLO", "Python", "Object Detection"],
      },
      {
        title: "Image Classification with Vision Transformer (ViT)",
        points: [
          "Fine-tuned a pretrained ViT-B/16 in PyTorch and compared its accuracy against a baseline CNN.",
          "Visualised attention maps to show which image regions drove the model's predictions.",
        ],
        tech: ["PyTorch", "ViT-B/16", "CNN"],
      },
    ],
  },
  {
    group: "Data Science & Machine Learning",
    items: [
      {
        title: "Heart Disease Analysis and Prediction",
        points: [
          "Analysed risk factors such as cholesterol and blood pressure using logistic regression and random forests.",
          "Used feature importance to identify the strongest predictors of heart disease.",
        ],
        tech: ["Scikit-learn", "Random Forest", "Logistic Regression"],
      },
      {
        title: "Disease Symptom Analysis and Prediction",
        points: [
          "Built Decision Tree and SVM models to predict diseases from symptoms (Kaggle dataset).",
          "Studied symptom–disease relationships to support faster diagnosis.",
        ],
        tech: ["Decision Tree", "SVM", "Python"],
      },
      {
        title: "Student Performance Data Analysis",
        points: [
          "Measured correlations between study habits, parental education and grades.",
          "Found that students with higher parental education tend to score better in exams.",
        ],
        tech: ["Pandas", "Matplotlib"],
      },
      {
        title: "E-commerce Sales Analysis",
        points: [
          "Identified sales trends, peak buying times and top-selling products.",
          "Recommended targeted promotions for high-value customer segments.",
        ],
        tech: ["Pandas", "Seaborn"],
      },
    ],
  },
  {
    group: "Web Development",
    items: [
      {
        title: "Full-Stack E-Commerce Website",
        points: [
          "React frontend with a Node.js (Express) backend and MongoDB.",
          "JWT authentication, product search, cart, Stripe payments, Redux state and Axios API calls.",
        ],
        tech: ["React", "Node.js", "Express", "MongoDB"],
      },
      {
        title: "Metacodsar Web Application",
        points: [
          "Built and deployed a full-stack application with separate client, server and API layers on Vercel.",
        ],
        tech: ["Full Stack", "Vercel"],
      },
    ],
  },
];

const LEADERSHIP = [
  {
    org: "Green Youth Movement (GYM)",
    role: "Vice President",
    points: [
      "Support organisational leadership, team coordination and youth engagement.",
      "Contribute to environmental awareness campaigns and youth-led sustainability initiatives.",
      "Plan and organise activities that promote environmental responsibility among students.",
    ],
  },
  {
    org: "Youth Environment Club (YEC)",
    role: "Documentation Team In-Charge",
    points: [
      "Lead the documentation team: records, reporting and documentation of club activities.",
      "Previously a Documentation Team Member, contributing to event records.",
    ],
  },
  {
    org: "TAYAR Initiative",
    role: "Volunteer, School Training & Awareness",
    points: [
      "Visit schools to deliver training and awareness sessions through interactive learning.",
      "Support practical training sessions that contribute to student development.",
    ],
  },
];

const SKILLS = [
  {
    title: "Programming",
    items: ["Python (Advanced)", "C++", "Java", "R", "JavaScript"],
  },
  {
    title: "ML / DL Frameworks",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Hugging Face Transformers",
      "OpenCV",
      "NumPy",
      "Pandas",
      "Matplotlib",
    ],
  },
  {
    title: "AI Methods",
    items: [
      "CNN",
      "Vision Transformers",
      "YOLO",
      "Transfer Learning",
      "NLP",
      "LLMs",
      "RAG",
      "AI Agents",
      "Generative AI",
    ],
  },
  {
    title: "Web & Deployment",
    items: ["React", "Tailwind CSS", "HTML / CSS", "Flask", "Django", "Cloud Deployment"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Canva", "Microsoft Office"],
  },
];

const CERTIFICATIONS = [
  {
    name: "Supervised Machine Learning: Regression and Classification",
    issuer: "Stanford Online",
  },
  {
    name: "AI & Machine Learning Internship (3 months)",
    issuer: "Eziline Software House Pvt Ltd",
  },
  { name: "Natural Language Processing in Python", issuer: "DataCamp" },
  { name: "Introduction to Python", issuer: "DataCamp" },
  { name: "The Full Stack", issuer: "Meta, Coursera" },
  { name: "Foundations: Data, Data, Everywhere", issuer: "Google, Coursera" },
  {
    name: "Android App Development",
    issuer: "Punjab Information Technology Board (PITB)",
  },
];

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */

const Icon = {
  mail: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  download: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
    </svg>
  ),
  pin: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  phone: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  github: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  award: (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
};

/* ------------------------------------------------------------------ */
/*  Layout helpers                                                     */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, className = "" }) {
  const ref = React.useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Section({ id, eyebrow, title, children, alt = false }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-24 ${alt ? "bg-paper-alt" : ""}`}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal className="mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand mb-2">
            {eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white">{title}</h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-brand to-sky-400" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function Tag({ children }) {
  return (
    <span className="inline-block text-xs font-medium text-slate-300 bg-white/[0.04] border border-white/10 rounded-full px-2.5 py-1 hover:border-sky-400/50 hover:text-sky-300 hover:bg-white/10 transition-colors">
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Navbar                                                             */
/* ------------------------------------------------------------------ */

function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const light = scrolled || open;

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        light
          ? "bg-[#0b1628]/85 backdrop-blur-md border-b border-white/10 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`font-serif text-lg flex items-center gap-2 ${light ? "text-white" : "text-white"}`}
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 text-white text-sm font-sans font-bold flex items-center justify-center shadow">
            MH
          </span>
          Muhammad Hasnat
        </button>
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`relative px-3 py-2 text-sm rounded-md transition-colors ${
                active === l.id
                  ? light ? "text-white font-semibold" : "text-white font-semibold"
                  : light ? "text-slate-300 hover:text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {l.label}
              {active === l.id && (
                <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500" />
              )}
            </button>
          ))}
          <a
            href={PROFILE.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white rounded-md bg-gradient-to-r from-brand to-indigo-600 hover:shadow-lg hover:shadow-indigo-500/30 transition-shadow"
          >
            {Icon.download} CV
          </a>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 ${light ? "text-slate-300" : "text-white"}`}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#0b1628] px-5 py-3 space-y-1">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-md text-sm ${
                active === l.id ? "bg-brand/10 text-brand font-semibold" : "text-slate-300"
              }`}
            >
              {l.label}
            </button>
          ))}
          <a
            href={PROFILE.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="block px-3 py-2.5 rounded-md text-sm font-semibold text-brand"
          >
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

function ProfilePhoto() {
  const [err, setErr] = useState(false);
  if (err)
    return (
      <div className="w-full h-full flex items-center justify-center bg-brand/10 text-brand font-serif text-5xl">
        MH
      </div>
    );
  return (
    <img
      src="/profile.jpg"
      alt="Muhammad Hasnat"
      className="w-full h-full object-cover"
      onError={() => setErr(true)}
    />
  );
}

function Hero() {
  return (
    <header className="hero-bg relative overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-20 text-white">
      <div className="absolute inset-0 dot-grid" />
      <div className="blob w-80 h-80 bg-sky-500/25 -top-10 right-10" />
      <div className="blob w-72 h-72 bg-indigo-500/25 bottom-0 -left-10" style={{ animationDelay: "-6s" }} />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 grid md:grid-cols-[auto,1fr] gap-10 md:gap-14 items-center">
        <div className="rise mx-auto md:mx-0 relative">
          <div className="absolute -inset-6 rounded-full bg-sky-400/20 blur-2xl" />
          <div className="photo-ring w-48 h-48 sm:w-56 sm:h-56">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#0f2340]">
              <ProfilePhoto />
            </div>
          </div>
        </div>

        <div className="text-center md:text-left">
          <div className="rise inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
            <span className="relative ping-dot w-2 h-2 rounded-full bg-emerald-400" />
            Open to graduate research positions
          </div>
          <h1 className="rise mt-4 font-serif text-4xl sm:text-6xl leading-tight" style={{ animationDelay: "80ms" }}>
            Muhammad <span className="text-gradient">Hasnat</span>
          </h1>
          <p className="rise mt-3 text-lg sm:text-xl text-sky-100 font-medium" style={{ animationDelay: "160ms" }}>
            Machine Learning · Computer Vision · Medical Image Analysis
          </p>
          <p className="rise mt-2 text-slate-300" style={{ animationDelay: "200ms" }}>
            <span className="inline-block align-[-2px] mr-1.5">{Icon.pin}</span>
            BS Software Engineering, {PROFILE.affiliation}
          </p>

          <p className="rise mt-5 text-slate-300 leading-relaxed max-w-2xl" style={{ animationDelay: "260ms" }}>
            I am a 7th-semester BS Software Engineering student (CGPA 3.92) working on
            machine learning and deep learning, mainly computer vision for medical images.
            I have four abstracts published at GSTMC-26, one of which won 3rd position.
            I am looking for graduate research positions where I can keep working on
            these problems.
          </p>

          <div className="rise mt-8 flex flex-wrap justify-center md:justify-start gap-3" style={{ animationDelay: "340ms" }}>
            <a
              href={PROFILE.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-sky-400 to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-sky-500/25 hover:shadow-sky-400/40 hover:-translate-y-0.5 transition-all"
            >
              {Icon.download} Download CV
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 bg-white/5 backdrop-blur text-white font-semibold text-sm hover:bg-white/15 hover:-translate-y-0.5 transition-all"
            >
              {Icon.mail} Email me
            </a>
            {[
              { href: PROFILE.linkedin, label: "LinkedIn", icon: Icon.linkedin },
              { href: PROFILE.github, label: "GitHub", icon: Icon.github },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex items-center justify-center w-12 h-12 rounded-lg border border-white/25 bg-white/5 text-white hover:bg-white/15 hover:-translate-y-0.5 transition-all"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 mt-14">
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {HIGHLIGHTS.map((h, i) => (
            <div
              key={h.label}
              className="rise rounded-xl border border-white/10 bg-white/[0.06] backdrop-blur p-5 text-center hover:bg-white/10 transition-colors"
              style={{ animationDelay: `${420 + i * 80}ms` }}
            >
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-serif text-3xl sm:text-4xl text-gradient">{h.value}</dd>
              <dd className="mt-1 text-[11px] uppercase tracking-wider text-slate-300">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function About() {
  return (
    <Section id="about" eyebrow="Profile" title="About">
      <div className="grid md:grid-cols-[1.6fr,1fr] gap-10">
        <div className="space-y-4 text-slate-300 leading-relaxed">
          <p>
            I study Software Engineering at Kohsar University Murree. My main interest is
            artificial intelligence, especially machine learning, deep learning and computer
            vision.
          </p>
          <p>
            I have built and evaluated classical models such as Random Forest and Decision
            Tree, and deep models including CNNs, YOLO, DeepForest and Vision Transformers
            for image classification and object detection. Most of my research so far is on
            medical image analysis and secure, explainable ML, and I report results on
            held-out test sets.
          </p>
          <p>
            I work mainly in Python with PyTorch, TensorFlow and scikit-learn. I am now
            learning about large language models, retrieval-augmented generation and AI
            agents.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6">
          <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-400 mb-4">
            Education
          </h3>
          <p className="font-serif text-lg text-white leading-snug">
            BS Software Engineering
          </p>
          <p className="text-slate-300">Kohsar University Murree (KUM)</p>
          <p className="text-sm text-slate-400 mt-1">Murree, Pakistan · Aug 2023 – Present</p>
          <div className="mt-4 inline-flex items-baseline gap-2 rounded-md bg-brand/10 px-3 py-1.5">
            <span className="text-sm text-slate-300">CGPA</span>
            <span className="font-semibold text-brand">3.92 / 4.00</span>
          </div>
          <div className="mt-6 pt-5 border-t border-white/10 space-y-1 text-sm text-slate-300">
            <p><span className="font-medium text-white">Languages:</span> English, Urdu</p>
            <p><span className="font-medium text-white">Interests:</span> AI & technology, environmental activism, cricket</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

const AREA_STYLE = [
  {
    grad: "from-sky-500 to-blue-600",
    path: "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5",
  },
  {
    grad: "from-violet-500 to-indigo-600",
    path: "M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    grad: "from-emerald-500 to-teal-600",
    path: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
  },
  {
    grad: "from-rose-500 to-pink-600",
    path: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z",
  },
];

function Research() {
  return (
    <Section id="research" eyebrow="What I work on" title="Research Interests" alt>
      <div className="grid sm:grid-cols-2 gap-5">
        {RESEARCH_AREAS.map((r, i) => (
          <Reveal key={r.title} delay={i * 90}>
            <div className="card-lift group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full bg-gradient-to-br ${AREA_STYLE[i].grad} opacity-10 group-hover:opacity-20 transition-opacity`} />
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${AREA_STYLE[i].grad} text-white flex items-center justify-center shadow-lg`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={AREA_STYLE[i].path} />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-white text-lg">{r.title}</h3>
              <p className="mt-2 text-slate-300 text-sm leading-relaxed">{r.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {INTEREST_TAGS.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </Section>
  );
}

function Publications() {
  return (
    <Section id="publications" eyebrow="Peer-reviewed abstracts" title="Publications">
      <ol className="space-y-6">
        {PUBLICATIONS.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 70}>
            <article className="card-lift relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 pl-7">
              <span className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${p.award ? "from-amber-400 to-orange-500" : "from-sky-400 to-indigo-500"}`} />
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-serif text-sm font-semibold text-slate-400">[{i + 1}]</span>
                <span className="text-xs font-semibold text-brand bg-brand/10 rounded px-2 py-0.5">
                  {p.venue}
                </span>
                <span className="text-xs text-slate-400">{p.type}</span>
                {p.award && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 bg-amber-400/15 ring-1 ring-amber-400/30 rounded px-2 py-0.5">
                    {Icon.award} {p.award}
                  </span>
                )}
              </div>
              <h3 className="font-serif text-lg sm:text-xl text-white leading-snug">{p.title}</h3>
              <p className="mt-3 text-slate-300 text-sm leading-relaxed">{p.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {p.metrics.map((m) => (
                  <span key={m} className="text-xs font-semibold text-white bg-white/10 rounded px-2 py-1">
                    {m}
                  </span>
                ))}
                <span className="mx-1 h-4 w-px bg-white/15" />
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects" alt>
      <div className="space-y-12">
        {PROJECT_GROUPS.map((g) => (
          <div key={g.group}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
              {g.group}
            </h3>
            <div className="grid md:grid-cols-2 gap-5">
              {g.items.map((p, i) => (
                <Reveal key={p.title} delay={(i % 2) * 90}>
                <div className="card-lift group relative h-full flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-indigo-500 to-violet-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  <h4 className="font-semibold text-white text-lg group-hover:text-brand transition-colors">{p.title}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300 leading-relaxed flex-1">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 rounded-full bg-brand flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-10 text-sm text-slate-300">
        More code is on{" "}
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-brand font-medium underline underline-offset-2">
          GitHub
        </a>
        .
      </p>
    </Section>
  );
}

function Leadership() {
  return (
    <Section id="experience" eyebrow="Beyond the lab" title="Leadership & Service">
      <div className="relative border-l border-white/10 ml-2 space-y-8">
        {LEADERSHIP.map((l, i) => (
          <Reveal key={l.org} delay={i * 90} className="relative pl-8">
            <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 ring-4 ring-paper" />
            <h3 className="font-semibold text-white text-lg">{l.role}</h3>
            <p className="text-brand text-sm font-medium">{l.org}</p>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-300 leading-relaxed">
              {l.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 rounded-full bg-slate-400 flex-shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills & Certifications" alt>
      <div className="grid lg:grid-cols-[1.3fr,1fr] gap-10">
        <div className="space-y-6">
          {SKILLS.map((s) => (
            <div key={s.title}>
              <h3 className="text-sm font-semibold text-white mb-2">{s.title}</h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <Tag key={i}>{i}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6">
          <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-400 mb-4">
            Certifications & Training
          </h3>
          <ul className="divide-y divide-white/10">
            {CERTIFICATIONS.map((c) => (
              <li key={c.name} className="py-3 first:pt-0 last:pb-0">
                <p className="text-sm font-medium text-white leading-snug">{c.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const rows = [
    { icon: Icon.mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: Icon.phone, label: "Phone / WhatsApp", value: PROFILE.phone, href: PROFILE.whatsapp },
    { icon: Icon.linkedin, label: "LinkedIn", value: "muhammad-hasnat-6053b02a7", href: PROFILE.linkedin },
    { icon: Icon.github, label: "GitHub", value: "MUHAMMADHASSNAT", href: PROFILE.github },
    { icon: Icon.pin, label: "Location", value: "Murree, Rawalpindi, Pakistan" },
  ];

  return (
    <Section id="contact" eyebrow="Get in touch" title="Contact">
      <Reveal className="mb-10">
        <div className="hero-bg relative overflow-hidden rounded-2xl p-8 sm:p-10 text-white">
          <div className="absolute inset-0 dot-grid" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl">
                Interested in working <span className="text-gradient">together?</span>
              </h3>
              <p className="mt-2 text-slate-300 max-w-xl">
                I would be glad to discuss research opportunities in your lab.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-sky-400 to-indigo-500 font-semibold text-sm shadow-lg shadow-sky-500/25 hover:-translate-y-0.5 transition-transform"
              >
                {Icon.mail} Send an email
              </a>
              <a
                href={PROFILE.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 bg-white/5 font-semibold text-sm hover:bg-white/15 transition-colors"
              >
                {Icon.download} View CV
              </a>
            </div>
          </div>
        </div>
      </Reveal>
      <div className="grid md:grid-cols-[1fr,1.2fr] gap-10 items-start">
        <p className="text-slate-300 leading-relaxed">
          I am open to graduate research positions and research collaborations in machine
          learning, computer vision and medical image analysis. Email is the best way to
          reach me, and I usually reply within a day.
        </p>
        <ul className="rounded-xl border border-white/10 bg-white/[0.04] divide-y divide-white/10">
          {rows.map((r) => {
            const inner = (
              <>
                <span className="text-brand">{r.icon}</span>
                <span className="w-36 text-xs uppercase tracking-wider text-slate-400">{r.label}</span>
                <span className="text-sm text-white break-all">{r.value}</span>
              </>
            );
            return (
              <li key={r.label}>
                {r.href ? (
                  <a
                    href={r.href}
                    target={r.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-5 py-4 hover:bg-white/5 transition-colors"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center gap-3 px-5 py-4">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b1628] py-8 text-center text-sm text-slate-400">
      © {new Date().getFullYear()} Muhammad Hasnat · Kohsar University Murree
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 120;
      let current = "";
      NAV_LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && pos >= el.offsetTop) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-paper text-slate-300">
      <Navbar active={active} />
      <Hero />
      <main>
        <About />
        <Research />
        <Publications />
        <Projects />
        <Leadership />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
