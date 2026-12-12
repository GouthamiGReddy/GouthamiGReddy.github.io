const PROJECTS = [
    {
        id: "lung-sound",
        title: "Physiological Lung Sound Denoising Benchmark",
        category: "Biomedical & Health",
        year: "2026",
        featured: true,
        summary: "Comparative evaluation of classical digital signal processing filters against a PyTorch 1D Denoising Convolutional Autoencoder (1D-DCAE) under 5 dB SNR ambient clinical noise.",
        metric: "Benchmarked SNR Gain, MSE, RMSE, Log-Spectral Distance & latency across 12,084 frames",
        tags: ["Python", "PyTorch", "SciPy", "Librosa", "1D-DCAE"],
        repo: "https://github.com/GouthamiGReddy/lung-sound-denoising-benchmark",
        demo: null,
        question: "Can a lightweight 1D Convolutional Autoencoder outperform classical DSP filters (Butterworth Bandpass, STFT Spectral Subtraction, and Decision-Directed Wiener Filtering) in preserving crackle and wheezing diagnostic signatures under 5 dB clinical noise?",
        approach: "Segmented auscultation audio into 12,084 overlapping frames across Normal, Crackle, and Wheezing classes, injected synthetic ambient hospital noise at 5 dB SNR, and trained a symmetric 1D-DCAE in PyTorch alongside three tuned DSP baselines.",
        validation: "Evaluated every method across 6 quantitative metrics (Output SNR, SNR Gain, MSE, RMSE, Log-Spectral Distance, and per-frame inference runtime), confirming superior spectral fidelity and crackle transient preservation."
    },
    {
        id: "neem-leaf",
        title: "Neem Leaf Disease Classification & Severity Quantification",
        category: "CV & Signal",
        year: "2026",
        featured: true,
        summary: "Automated computer vision pipeline using CIELAB/Otsu segmentation, PCA orientation alignment, and Random Forest classification across 885 medicinal neem leaf images.",
        metric: "99.44% test accuracy across 4 pathology classes + Stages 0–4 severity scoring",
        tags: ["Python", "OpenCV", "Scikit-Learn", "PCA", "Tkinter"],
        repo: "https://github.com/GouthamiGReddy/neem-leaf-disease-cv-classifier",
        demo: null,
        question: "How can medicinal leaf pathology be classified and graded for infection severity without heavy deep-learning compute overhead?",
        approach: "Isolated leaf foregrounds via CIELAB colour-space thresholding and Otsu binarisation, aligned leaf axes with PCA, matched diseased leaves against healthy references using IoU, and engineered 29 colour, Laplacian texture, and lesion-geometry features.",
        validation: "Achieved 99.44% test accuracy across Neem_Healthy, Neem_Spot, Neem_Web_Blight, and Neem_Yellow, paired with a Tkinter/Matplotlib diagnostic viewer outputting Stages 0–4 severity scores."
    },
    {
        id: "vizag-cyclone",
        title: "Visakhapatnam Cyclone & Emergency Healthcare Accessibility",
        category: "Geospatial",
        year: "2026",
        featured: true,
        summary: "Multi-year cyclone flood modelling (2014 Hudhud, 2018 Titli/Phethai, 2021 Gulab) across 1,048 km² and flood-aware emergency hospital routing in Streamlit.",
        metric: "1,048 km² modelled in UTM 44N · Interactive NetworkX dry-road evacuation router",
        tags: ["Python", "QGIS", "Google Earth Engine", "GeoPandas", "NetworkX", "Streamlit"],
        repo: "https://github.com/GouthamiGReddy/vizag-cyclone-healthcare-accessibility",
        demo: null,
        question: "Which coastal healthcare facilities and road corridors in Visakhapatnam become isolated during severe cyclone inundation, and how should ambulances re-route?",
        approach: "Derived elevation, slope, and Sentinel-2 NDWI water masks in Google Earth Engine, projected road and hospital layers to UTM Zone 44N in QGIS/GeoPandas, pruned flooded road edges, and built a NetworkX shortest-path routing engine.",
        validation: "Deployed Vizag SafeRoute in Streamlit + Folium to simulate cyclone flood scenarios and compute dry-road travel distances to nearest accessible hospitals and shelters."
    },
    {
        id: "upi-categorizer",
        title: "Multimodal UPI Expense Auto-Categoriser",
        category: "ML & Algorithms",
        year: "2026",
        featured: true,
        summary: "Desktop GUI and PyTorch multimodal neural network classifying Indian UPI transaction strings across 5 spending categories.",
        metric: "96.57% test accuracy across 875 records with a 55% confidence safeguard",
        tags: ["Python", "PyTorch", "TF-IDF", "Scikit-Learn", "Tkinter"],
        repo: "https://github.com/GouthamiGReddy/upi-expense-autocategorizer",
        demo: null,
        question: "Can noisy, abbreviated Indian UPI merchant strings be accurately categorised by fusing subword text patterns with transaction amount distributions?",
        approach: "Combined 3-to-5 character n-gram TF-IDF vectors with debit/credit flags and log1p-transformed, StandardScaler-normalised amounts inside a PyTorch MultimodalUPIClassifier.",
        validation: "Reached 96.57% test accuracy across Food, Grocery, Shopping & Utilities, Transfers, and Travel, integrated into a Tkinter app supporting batch CSV statement summaries and low-confidence review flags."
    },
    {
        id: "diabetes-bmi",
        title: "Diabetes & BMI Statistical Hypothesis Testing (CDC BRFSS)",
        category: "Biomedical & Health",
        year: "2026",
        featured: true,
        summary: "Parametric and non-parametric statistical inference analysing Body Mass Index distributions across diabetes cohorts in 70,692 CDC BRFSS survey records.",
        metric: "n = 70,692 records · Welch's two-sample t-test & manual SE verification (p < 0.001)",
        tags: ["Python", "SciPy", "Pandas", "Statistical Inference", "Seaborn"],
        repo: "https://github.com/GouthamiGReddy/diabetes-bmi-hypothesis-testing",
        demo: null,
        question: "Is there a statistically significant difference in Body Mass Index (BMI) between non-diabetic and prediabetic/diabetic cohorts across population-scale survey data?",
        approach: "Evaluated distributional skewness and variance heterogeneity using Shapiro-Wilk tests and KDE/Q-Q diagnostics before running Welch's two-sample t-test with unequal variance.",
        validation: "Cross-verified SciPy t-statistics against analytical standard-error formulae, establishing a statistically significant BMI elevation in the diabetic/prediabetic cohort (p < 0.001)."
    },
    {
        id: "michaelis-menten",
        title: "Michaelis–Menten Enzyme Kinetics Curve Analysis",
        category: "Biomedical & Health",
        year: "2026",
        featured: true,
        summary: "Computational biochemistry simulation modelling enzyme reaction velocity, substrate saturation asymptotes, and partial-derivative sensitivity.",
        metric: "Models V0 saturation curves, Km markers & first-to-zero-order rate transitions",
        tags: ["Python", "NumPy", "Matplotlib", "Biostatistics"],
        repo: "https://github.com/GouthamiGReddy/michaelis-menten-enzyme-kinetics",
        demo: null,
        question: "How does catalytic reaction velocity respond across substrate concentration regimes near and beyond the Michaelis constant (Km)?",
        approach: "Implemented parameterised Michaelis-Menten velocity equations and analytical partial derivatives (dV0/d[S]) in NumPy to trace saturation dynamics.",
        validation: "Generated annotated saturation and rate-sensitivity curves highlighting half-maximal velocity thresholds and catalytic efficiency regimes."
    },
    {
        id: "breast-cancer-mlp",
        title: "Breast Cancer Wisconsin Diagnostic Classification (Keras MLP)",
        category: "Biomedical & Health",
        year: "2026",
        featured: false,
        summary: "Binary medical classification neural network built with TensorFlow/Keras Sequential API on 30 standardised cell nuclei features.",
        metric: "95.61% test accuracy (641 trainable parameters) on Breast Cancer Wisconsin dataset",
        tags: ["Python", "TensorFlow", "Keras", "Scikit-Learn"],
        repo: "https://github.com/GouthamiGReddy/breast-cancer-mlp-classifier",
        demo: null,
        question: "How effectively can a compact, regularised multilayer perceptron separate malignant and benign cell nuclei profiles on small clinical tabular datasets?",
        approach: "Applied stratified 80/20 splitting, StandardScaler normalisation, and a 3-layer ReLU/Sigmoid network trained with Adam and binary cross-entropy.",
        validation: "Converged to 99.27% training accuracy and 95.61% unseen test accuracy (test loss 0.1058) with calibrated class probabilities."
    },
    {
        id: "tsp-visualizer",
        title: "TSP Branch & Bound Interactive Studio",
        category: "ML & Algorithms",
        year: "2026",
        featured: false,
        summary: "Zero-dependency browser visualiser demonstrating Branch & Bound cost-matrix reduction and live SVG state-space tree pruning.",
        metric: "Live interactive web app with step-by-step playback & custom graph builder",
        tags: ["HTML5", "CSS3", "Vanilla JS", "SVG", "Algorithms"],
        repo: "https://github.com/GouthamiGReddy/tsp-branch-and-bound-visualizer",
        demo: "https://gouthamigreddy.github.io/tsp-branch-and-bound-visualizer/",
        question: "How can combinatorial state-space pruning in Travelling Salesperson Branch & Bound be made transparent step by step?",
        approach: "Built an interactive matrix editor, clickable weighted graph canvas, and real-time SVG search-tree renderer in vanilla JavaScript.",
        validation: "Deployed live via GitHub Pages with play/pause/step execution showing row-column reduction bounds and pruned branches."
    },
    {
        id: "vgsales-ml",
        title: "Video Game Sales Exploratory & Predictive Analysis",
        category: "ML & Algorithms",
        year: "2026",
        featured: false,
        summary: "End-to-end exploratory data analysis, missing-value imputation, and supervised modelling across global regional gaming markets.",
        metric: "Multi-region comparative analysis & supervised regression/classification pipelines",
        tags: ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "Seaborn"],
        repo: "https://github.com/GouthamiGReddy/video-game-sales-ml-analysis",
        demo: null,
        question: "Which platform, genre, and regional market dynamics drive global video game commercial performance?",
        approach: "Conducted regional market segmentation (NA, EU, JP), handled missing release/publisher metadata, and trained supervised ML models.",
        validation: "Documented feature importances and cross-validated model error metrics alongside a full analytical report."
    }
];

const SKILLS = [
    { category: "Languages", items: "Python, R, SQL (MySQL, SQL Server), Java, C++, HTML5/CSS3/JS" },
    { category: "Biostatistics & ML", items: "Pandas, NumPy, SciPy (Hypothesis Testing), Scikit-Learn, PyTorch, TensorFlow/Keras" },
    { category: "CV & Signal Processing", items: "OpenCV (CIELAB/Otsu, PCA, Morphology), STFT Spectral Subtraction, Wiener Filtering, 1D-DCAE, Librosa" },
    { category: "Geospatial Analytics", items: "QGIS, Google Earth Engine, GeoPandas, NetworkX, Folium, Copernicus DEM / Sentinel-2" },
    { category: "BI, Apps & Dev Tools", items: "Streamlit, Tkinter, Matplotlib, Seaborn, Microsoft Excel, Notion, Git & GitHub" }
];

const EXPERIENCE = [
    {
        type: "Internship",
        role: "Analytics Engineer & Software Development Intern",
        org: "Environ Software Pvt. Ltd. · Bengaluru (Hybrid)",
        period: "Jun 2026 – Aug 2026",
        desc: "Evaluated ASP.NET modules and SQL Server validation workflows for the multi-tenant RentalSoft system; built a retail product revenue and Pareto (80/20) ABC analysis pipeline in Python, Pandas, and Matplotlib."
    },
    {
        type: "Internship",
        role: "Data Analyst Intern",
        org: "Unified Mentor Pvt. Ltd. · Remote",
        period: "May 2026 – Aug 2026",
        desc: "Developed interactive Streamlit business intelligence dashboards and performed exploratory data analysis for Afficionado Coffee Roasters and Atlantic Recording Corporation."
    },
    {
        type: "Leadership",
        role: "Student Council Representative — Data Science",
        org: "CHRIST (Deemed to be) University, Pune – Lavasa",
        period: "Sep 2026 – Present",
        desc: "Representing the B.Sc. Data Science cohort between students and faculty; coordinated campus-wide student operations including the Winter Vacation Bus Service."
    },
    {
        type: "Leadership",
        role: "Team Lead — Connect Wide Wing",
        org: "Centre for Academic and Professional Support (CAPS), CHRIST University",
        period: "Sep 2024 – May 2026",
        desc: "Spearheaded CAPS Week 2025 and alumni-postgraduate mentorship initiatives across academic departments."
    },
    {
        type: "Leadership",
        role: "Department Representative & SWO Hospitality Member",
        org: "Centre for Placement & Career Guidance (CPCG) & Student Welfare Office",
        period: "Aug 2024 – Present",
        desc: "Organised HR VISTA 2025, resume clinics, mock interviews, and university-wide hospitality operations."
    },
    {
        type: "Leadership",
        role: "Co-Founder & Operations Manager",
        org: "Ashayein Community Initiative · Bengaluru",
        period: "Jul 2022 – Jun 2024",
        desc: "Co-founded and managed logistics for student-led education and community health drives across Bengaluru."
    },
    {
        type: "Education",
        role: "B.Sc. in Data Science (Honours)",
        org: "CHRIST (Deemed to be) University, Pune – Lavasa",
        period: "2024 – Present (Semester V)",
        desc: "Coursework in Machine Learning, Hypothesis Testing, Probability, Linear Algebra, DBMS, Geospatial Analytics, and Advanced Python. Awarded Extracurricular Excellence Scholarship (2025 & 2026)."
    },
    {
        type: "Education",
        role: "International Baccalaureate Diploma Programme (IBDP) & ICSE",
        org: "Ebenezer International School Bangalore",
        period: "Graduated Jul 2024",
        desc: "Completed the IB Diploma Programme (Biology, Computer Science, Mathematics AI, Economics, English A, Spanish ab initio) and ICSE."
    }
];

// Live IST Clock
function updateClock() {
    const el = document.getElementById("ist-clock");
    if (!el) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });
    el.textContent = `PUNE / BENGALURU · ${timeStr} IST`;
}
updateClock();
setInterval(updateClock, 30000);

// Theme Toggle
const themeBtn = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
themeLabel.textContent = savedTheme === "light" ? "DARK" : "LIGHT";

themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    themeLabel.textContent = next === "light" ? "DARK" : "LIGHT";
});

// View Switching with URL Hash Support
function switchView(viewName, updateHash = true) {
    const validViews = ["home", "projects", "experience", "resume"];
    const chosen = validViews.includes(viewName) ? viewName : "home";
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    const target = document.getElementById(`view-${chosen}`);
    const btn = document.querySelector(`.nav-btn[data-view="${chosen}"]`);
    if (target) target.classList.add("active");
    if (btn) btn.classList.add("active");
    if (updateHash) history.replaceState(null, "", chosen === "home" ? "#" : `#${chosen}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
});
document.querySelectorAll("[data-jump]").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.jump));
});
window.addEventListener("hashchange", () => {
    const hashView = location.hash.replace("#", "");
    if (hashView) switchView(hashView, false);
});
if (location.hash) {
    switchView(location.hash.replace("#", ""), false);
}

// Render Project Cards
function createProjectCard(p) {
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
    <div>
      <div class="card-top">
        <span class="mono-meta">${p.category.toUpperCase()}</span>
        <span class="mono-meta">${p.year}</span>
      </div>
      <h4 class="card-title">${p.title}</h4>
      <p class="card-desc">${p.summary}</p>
      <div class="card-metric">${p.metric}</div>
      <div class="tag-row">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>
    <div class="card-actions">
      <button class="card-btn" data-case="${p.id}">Read Case Study →</button>
      <div class="card-links">
        ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Live ↗</a>` : ""}
        <a href="${p.repo}" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
    </div>
  `;
    card.querySelector("[data-case]").addEventListener("click", () => openModal(p));
    return card;
}

const featuredGrid = document.getElementById("featured-grid");
PROJECTS.filter(p => p.featured).forEach(p => featuredGrid.appendChild(createProjectCard(p)));

// All Projects Filter + Search
let activeCat = "All";
let searchQuery = "";

function renderAllProjects() {
    const grid = document.getElementById("all-projects-grid");
    grid.innerHTML = "";
    const filtered = PROJECTS.filter(p => {
        const matchesCat = activeCat === "All" || p.category === activeCat;
        const hay = `${p.title} ${p.summary} ${p.tags.join(" ")} ${p.category}`.toLowerCase();
        const matchesSearch = hay.includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });
    filtered.forEach(p => grid.appendChild(createProjectCard(p)));
}
renderAllProjects();

document.querySelectorAll("#filter-pills .filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
        document.querySelectorAll("#filter-pills .filter-pill").forEach(x => x.classList.remove("active"));
        pill.classList.add("active");
        activeCat = pill.dataset.cat;
        renderAllProjects();
    });
});

document.getElementById("project-search").addEventListener("input", e => {
    searchQuery = e.target.value;
    renderAllProjects();
});

// Render Skills
const skillsTable = document.getElementById("skills-table");
SKILLS.forEach(s => {
    const row = document.createElement("div");
    row.className = "skill-row";
    row.innerHTML = `<div class="skill-cat">${s.category}</div><div class="skill-items">${s.items}</div>`;
    skillsTable.appendChild(row);
});

// Render Experience
function renderExperience(filter = "All") {
    const timeline = document.getElementById("experience-timeline");
    timeline.innerHTML = "";
    EXPERIENCE.filter(e => filter === "All" || e.type === filter).forEach(e => {
        const item = document.createElement("div");
        item.className = "exp-card";
        item.innerHTML = `
      <div class="exp-top">
        <div>
          <span class="mono-meta">${e.type.toUpperCase()}</span>
          <div class="exp-role">${e.role}</div>
          <div class="exp-org">${e.org}</div>
        </div>
        <span class="mono-meta">${e.period}</span>
      </div>
      <p class="exp-desc">${e.desc}</p>
    `;
        timeline.appendChild(item);
    });
}
renderExperience();

document.querySelectorAll("#exp-pills .filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
        document.querySelectorAll("#exp-pills .filter-pill").forEach(x => x.classList.remove("active"));
        pill.classList.add("active");
        renderExperience(pill.dataset.exp);
    });
});

// Smart Resume Renderer (avoids 404 iframe when assets/resume.pdf is not uploaded yet)
async function initResumeView() {
    const container = document.getElementById("resume-container");
    const actions = document.getElementById("resume-actions");
    let pdfExists = false;

    try {
        const res = await fetch("assets/resume.pdf", { method: "HEAD" });
        pdfExists = res.ok;
    } catch (_) {
        pdfExists = false;
    }

    if (pdfExists) {
        actions.innerHTML = `<a href="assets/resume.pdf" download class="btn-primary">Download PDF ↓</a>`;
        container.innerHTML = `
      <div class="resume-meta">
        <div>
          <strong>Gouthami Gopala Reddy — Data Science &amp; Analytics Resume</strong>
          <p class="muted">Includes internships (Environ Software, Unified Mentor), research projects, technical stack, and campus leadership.</p>
        </div>
        <a href="assets/resume.pdf" target="_blank" rel="noopener" class="pill-link">Open in New Tab ↗</a>
      </div>
      <div class="pdf-frame-wrap">
        <iframe src="assets/resume.pdf" title="Gouthami Gopala Reddy Resume" class="pdf-frame"></iframe>
      </div>
    `;
    } else {
        container.innerHTML = `
      <div class="resume-meta">
        <div>
          <strong>Gouthami Gopala Reddy — Curriculum Vitae Summary</strong>
          <p class="muted">B.Sc. Data Science (Honours) · CHRIST (Deemed to be) University, Pune – Lavasa</p>
        </div>
        <div class="social-links" style="margin-top:0;">
          <a href="https://www.linkedin.com/in/gouthami-gopala-reddy" target="_blank" rel="noopener" class="pill-link">LinkedIn Profile ↗</a>
          <a href="https://github.com/GouthamiGReddy" target="_blank" rel="noopener" class="pill-link">GitHub Portfolio ↗</a>
        </div>
      </div>
      <div class="skills-table">
        <div class="skill-row">
          <div class="skill-cat">Education</div>
          <div class="skill-items"><strong>B.Sc. in Data Science (Honours)</strong>, CHRIST (Deemed to be) University, Pune – Lavasa (2024 – Present) · IB Diploma Programme, Ebenezer International School Bangalore (2024)</div>
        </div>
        <div class="skill-row">
          <div class="skill-cat">Internships</div>
          <div class="skill-items"><strong>Analytics Engineer &amp; Software Development Intern</strong>, Environ Software Pvt. Ltd. (Jun – Aug 2026) · <strong>Data Analyst Intern</strong>, Unified Mentor Pvt. Ltd. (May – Aug 2026)</div>
        </div>
        <div class="skill-row">
          <div class="skill-cat">Core Domains</div>
          <div class="skill-items">Biostatistics, R&amp;D Data Analytics, Biomedical Signal &amp; Image Processing, Geospatial Analytics, and Quality Assurance Systems</div>
        </div>
        <div class="skill-row">
          <div class="skill-cat">Leadership &amp; Honours</div>
          <div class="skill-items">Student Council Representative (Data Science) · Team Lead, CAPS Connect Wide Wing · Department Representative, CPCG · SWO Hospitality · Extracurricular Excellence Scholarship (2025 &amp; 2026)</div>
        </div>
        <div class="skill-row">
          <div class="skill-cat">Certifications</div>
          <div class="skill-items">AWS Academy Graduate in Cloud Foundations (2026) · Basics of Biology, NPTEL (2026) · Database &amp; SQL, Infosys Springboard (2025) · Data Science Mentorship Programme, Launched Global (2025)</div>
        </div>
      </div>
    `;
    }
}
initResumeView();

// Case Study Modal
const modal = document.getElementById("case-modal");
function openModal(p) {
    document.getElementById("modal-cat").textContent = `${p.category.toUpperCase()} · ${p.year}`;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-body").innerHTML = `
    <div class="modal-section"><h4>THE QUESTION</h4><p>${p.question}</p></div>
    <div class="modal-section"><h4>APPROACH &amp; ARCHITECTURE</h4><p>${p.approach}</p></div>
    <div class="modal-section"><h4>VALIDATION &amp; KEY OUTCOME</h4><p>${p.validation}</p></div>
    <div class="tag-row" style="margin-top:1rem;">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
  `;
    document.getElementById("modal-foot").innerHTML = `
    <a href="${p.repo}" target="_blank" rel="noopener" class="btn-primary">View Source on GitHub ↗</a>
    ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn-secondary">Launch Live Demo ↗</a>` : ""}
  `;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });