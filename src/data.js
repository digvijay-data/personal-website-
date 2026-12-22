/* ------------------------------------------------------------------ */
/*  All site content lives here. Edit this file to update the site.     */
/* ------------------------------------------------------------------ */

export const PROFILE = {
  name: "Digvijay Singh Chauhan",
  short: "Digvijay",
  role: "Data Scientist · ML Engineer · GenAI Builder",
  location: "Aligarh, Uttar Pradesh, India",
  phone: "+91 6396121602",
  email: "digvijaychauhan219@gmail.com",
  github: "https://github.com/digvijay-data",
  linkedin: "https://linkedin.com/in/digvijaychauhan219",
  resume: "/resume.pdf",
};

const GH = "https://github.com/digvijay-data/";

/*
 * LIVE DEMOS: when a Streamlit app is deployed, paste its URL into `demo`.
 * Cards and the project modal show a "Live demo" button only when `demo` is set.
 */

export const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "automation", label: "Business Automation" },
  { id: "food", label: "Food Tech" },
  { id: "agents", label: "Agentic AI & LLMOps" },
  { id: "nlp", label: "NLP & LLM" },
  { id: "ml", label: "ML & Risk" },
  { id: "analytics", label: "Analytics" },
];

export const PROJECTS = [
  {
    slug: "voice-ai-receptionist",
    short: "Voice AI Receptionist",
    title: "Voice AI Receptionist for Indian Clinics",
    category: "automation",
    tagline: "Asha answers a clinic’s phone in Hindi, Hinglish and English: finds a free slot, books it, sends an SMS and hands emergencies to staff.",
    problem:
      "A small clinic has one person at the desk, so calls ring out and patients book elsewhere. “Press 1” menus and English-first voice bots lose Indian callers.",
    solution:
      "Real-time voice pipeline over WebSockets for Twilio and Exotel: Silero VAD, a fast ONNX speech-to-text draft with a stronger model when unclear, a dialogue engine that understands “saadhe paanch”, “parso” and “pehla wala”, barge-in handling and Piper voices. Runs on a normal CPU without an API key; Sarvam and Claude are optional.",
    impact: "Ignores “haan haan” nods: 0 of 6 made her stop talking",
    metrics: [
      { value: "18 / 20", label: "Simulated calls booked correctly" },
      { value: "1.0 s", label: "Median reply time, caller side" },
      { value: "0.74 s", label: "To go quiet when interrupted" },
    ],
    stack: ["FastAPI WebSockets", "Silero VAD", "ONNX ASR", "Piper TTS", "Twilio / Exotel"],
    data: "Simulated spoken calls over a noisy 8 kHz line on a 4-core CPU. Twilio and Exotel tested against their protocol, not a live number.",
    repo: GH + "voice-ai-receptionist",
    demo: null,
    images: ["1-call_60", "2-dashboard", "3-call_120", "4-call_175"],
    featured: true,
  },
  {
    slug: "whatsapp-ai-sales-bot",
    short: "WhatsApp Sales Bot",
    title: "WhatsApp AI Sales Bot",
    category: "automation",
    tagline: "A WhatsApp bot that works like a shop’s best salesperson: takes Hinglish orders, answers FAQs, checks out with COD or UPI and scores every lead.",
    problem:
      "For Indian sweet shops, bakeries and clinics, WhatsApp is the storefront. The owner answers the same 20 questions all day, orders get missed at rush hour and nobody follows up on price enquiries.",
    solution:
      "FastAPI webhook for the WhatsApp Cloud API with Hinglish intent detection and order parsing (“aadha kilo kaju katli aur 10 samose”), BM25 FAQ answers from the shop’s own info, checkout with pincode, slot and COD / UPI link, lead scoring into Google Sheets or a CRM, and hand-off to a human for bulk orders and complaints. Streamlit owner dashboard; optional Claude answers.",
    impact: "16 / 16 end-to-end test conversations placed the right order",
    metrics: [
      { value: "87.1%", label: "Intent accuracy, held-out" },
      { value: "100%", label: "Exact cart from Hinglish orders" },
      { value: "~5 ms", label: "p95 reply latency (no LLM)" },
    ],
    stack: ["FastAPI", "WhatsApp Cloud API", "BM25", "Google Sheets", "Streamlit", "Claude API"],
    data: "Demo shop with a simulated month of 300 customers; hand-written English / Hinglish test sets.",
    repo: GH + "whatsapp-ai-sales-bot",
    demo: null,
    images: ["1-01_hinglish_order", "2-05_bulk_hot_lead", "3-07_overview", "4-08_leads"],
    featured: true,
  },
  {
    slug: "automated-business-dashboard",
    short: "BizPulse Dashboard",
    title: "BizPulse: Automated Business Dashboard + Daily Report",
    category: "automation",
    tagline: "Shopify, Amazon.in and Google Ads data pulled into one warehouse every morning, a live dashboard on top, and an 8 AM report on email and WhatsApp.",
    problem:
      "D2C brands run on three dashboards that don’t agree. Someone exports CSVs into Excel every morning, and a broken checkout or a runaway campaign is noticed days late.",
    solution:
      "API extractors with retry and backoff, a PostgreSQL warehouse with SQL marts (GST-exclusive revenue, COD and RTO, ROAS), 9 data-quality checks per run, a seasonality-aware anomaly detector (median / MAD) that knows about Diwali and sales, and a Jinja2 email plus WhatsApp summary on a schedule.",
    impact: "0 false alarms on held-out months vs 21 for the usual ±30% rule",
    metrics: [
      { value: "4 / 4", label: "Injected incidents caught" },
      { value: "1.00", label: "Alert precision, held-out" },
      { value: "1.1 L+", label: "Orders loaded in 24 s" },
    ],
    stack: ["PostgreSQL", "SQLAlchemy", "pandas", "APScheduler", "Streamlit", "Power BI"],
    data: "Synthetic Indian D2C brand, 203 days, with 8 injected real-world incidents.",
    repo: GH + "automated-business-dashboard",
    demo: null,
    images: ["1-01_overview", "2-06_daily_report", "3-05_alerts", "4-03_channels_products"],
    featured: true,
  },
  {
    slug: "ai-lead-gen-agent",
    short: "LeadPilot Agent",
    title: "LeadPilot: AI Lead Generation + Outreach Agent",
    category: "automation",
    tagline: "Give it one line and the agent finds local businesses, verifies emails, scores fit and writes a grounded 4-email sequence, then handles the replies.",
    problem:
      "Freelancers and agencies selling to clinics, salons and gyms spend hours finding leads by hand, and generic AI emails get ignored or marked as spam.",
    solution:
      "Google Maps (Apify) and directory sources, duplicate merging, website and review evidence, email verification and a need score. Emails may only mention facts the agent actually observed, guardrails hold the rest, sending stays inside a safe window via Gmail, and a reply classifier stops follow-ups and flags hot leads.",
    impact: "Tier-A leads booked 1.85× more often than tier C",
    metrics: [
      { value: "0.994", label: "Duplicate-merge precision" },
      { value: "100%", label: "First emails grounded in facts" },
      { value: "85.4%", label: "Reply labels, held-out" },
    ],
    stack: ["Apify", "Gmail API", "Google Sheets", "Claude API", "Streamlit", "pytest"],
    data: "Synthetic world of 583 Indian businesses on reserved .example domains, so nothing reaches a real inbox.",
    repo: GH + "ai-lead-gen-agent",
    demo: null,
    images: ["1-01_agent_run", "2-03_lead_detail", "3-04_email_sequence", "4-07_results"],
    featured: true,
  },
  {
    slug: "invoice-extraction-pipeline",
    short: "InvoiceFlow",
    title: "InvoiceFlow: Invoice & Document Extraction Pipeline",
    category: "automation",
    tagline: "Turns supplier invoices, POs and KYC documents (PDFs, scans, phone photos, emails) into validated, ERP-ready data with Indian GST checks.",
    problem:
      "Accounts teams type hundreds of invoices a month into Tally. The costly mistakes are a GSTIN typo that loses ITC, the wrong tax type, totals that don’t add up and the same invoice paid twice.",
    solution:
      "Text-layer reading for digital PDFs, Tesseract OCR with deskewing for scans and photos, a rules-first extractor with a vision-LLM fallback only for exceptions, GST Rule 46 validation incl. GST 2.0 slabs, PO matching, duplicate detection, and export to Excel, Tally XML or ERP CSV. FastAPI and a Streamlit review queue.",
    impact: "98% of clean invoices approved straight through",
    metrics: [
      { value: "100%", label: "Field accuracy, unseen corpus" },
      { value: "99.4%", label: "Line items fully correct" },
      { value: "36 / 36", label: "Injected defects caught" },
    ],
    stack: ["Tesseract OCR", "pdfplumber", "FastAPI", "Streamlit", "Tally XML", "Claude API"],
    data: "Synthetic corpus of 115 documents in 4 layouts with ground truth for every field.",
    repo: GH + "invoice-extraction-pipeline",
    demo: null,
    images: ["1-01_overview", "2-02_review_line_math", "3-06_po_match", "4-07_export_tally"],
    featured: true,
  },
  {
    slug: "chat-with-company-data",
    short: "Company Data Chat",
    title: "Chat with Your Company Data",
    category: "automation",
    tagline: "One assistant for documents and the database: RAG over policies and text-to-SQL over sales, with login and role-based access down to rows.",
    problem:
      "People get answers by pinging the one colleague who knows, or wait for an analyst to write SQL. Generic chatbots can’t see company data, or see too much of it.",
    solution:
      "FastAPI + Next.js app with hybrid retrieval in Qdrant, text-to-SQL on DuckDB behind a SQL guard that rewrites queries onto policy views, a policy file for document, table, column and row-level access, JWT login and an audit log. Works offline; Claude takes over in live mode with the same access rules.",
    impact: "0 data leaks across 38 red-team questions",
    metrics: [
      { value: "100%", label: "Text-to-SQL, held-out (15)" },
      { value: "37 / 37", label: "SQL attacks blocked" },
      { value: "100%", label: "Right doc in top 3" },
    ],
    stack: ["FastAPI", "Next.js", "Qdrant", "DuckDB", "sqlglot", "Claude API"],
    data: "Fictional company with hand-written dev and held-out question sets; first held-out run reported honestly.",
    repo: GH + "chat-with-company-data",
    demo: null,
    images: ["1-04_text_to_sql_chart", "2-07_rag_citations", "3-06_row_level_security", "4-09_policy_matrix"],
    featured: true,
  },
  {
    slug: "mcp-security-gateway",
    short: "toolgate MCP Gateway",
    title: "toolgate: Security Gateway for AI Agents and MCP Servers",
    category: "agents",
    tagline: "Sits between AI agents and MCP servers: pins approved tools, applies per-call rules, asks a person when it matters and keeps a tamper-evident log.",
    problem:
      "An agent that can read tickets and send mail is one hidden sentence away from mailing the customer list to a stranger. Tool descriptions can change after approval, and nobody can say later what the agent did.",
    solution:
      "Hash-pinned tool definitions checked on every call, YAML least-privilege rules by role, tool and argument, data-flow limits after reading outside text, one-time human approvals, withholding of results that try to instruct the model, secret removal, and a keyed hash-chain audit log with a verify command.",
    impact: "All 11 normal tasks still worked through the gateway",
    metrics: [
      { value: "1 / 12", label: "Attacks succeeded (12 / 12 direct)" },
      { value: "11 / 11", label: "Normal tasks still worked" },
      { value: "Hash-chain", label: "Audit log with tamper check" },
    ],
    stack: ["Python", "MCP", "YAML policies", "HMAC audit log", "pytest"],
    data: "Worst-case scripted agent that obeys everything it reads, over real MCP connections. The one attack that still succeeds is out of reach for any gateway.",
    repo: GH + "mcp-security-gateway",
    demo: null,
    images: ["1-01_approvals", "2-02_tools", "3-03_agents", "4-04_audit"],
    featured: true,
  },
  {
    slug: "llm-cost-router",
    short: "LLM Cost Router",
    title: "LLM Cost Router",
    category: "agents",
    tagline: "A gateway that sends every LLM request to the cheapest model that can handle it, with a semantic cache, team budgets and provider failover.",
    problem:
      "Most teams send every request to one strong model because choosing per request is hard, so simple questions are billed at premium prices.",
    solution:
      "OpenAI-compatible gateway (change one base_url) with a trained router on MiniLM embeddings, a semantic cache, team budgets, fallback across providers and a savings dashboard. Settings chosen with nested cross-validation so no question is routed by a model that saw it.",
    impact: "Same quality as the best single model (+0.2 points, 95% CI −0.7 to +1.1)",
    metrics: [
      { value: "73%", label: "Cost saving at matching quality" },
      { value: "3,541", label: "Real benchmark questions" },
      { value: "8", label: "Real models compared" },
    ],
    stack: ["FastAPI", "ONNX Runtime", "MiniLM", "SQLite", "httpx", "Docker"],
    data: "Real answers from 8 models on Stanford HELM benchmarks (MMLU-Pro, Omni-MATH, IFEval, WildBench).",
    repo: GH + "llm-cost-router",
    demo: null,
    images: ["1-overview", "2-benchmark", "3-playground", "4-prices"],
    featured: true,
  },
  {
    slug: "browser-ops-agent",
    short: "Browser Ops Agent",
    title: "Browser Ops Agent: Back-Office Work in Web Portals",
    category: "agents",
    tagline: "Keys bills, files claims and pays vendors in portals with no API. Finds fields by meaning, asks a person before it submits, and blocks any unapproved write.",
    problem:
      "Recorded RPA scripts break when a portal changes, or worse, type the right value into the wrong field and submit it. Few finance teams will let an AI agent press “Pay” unsupervised.",
    solution:
      "Playwright agent that scores every field by label, type and options and solves a one-to-one assignment, turns weak matches into one question and remembers the answer, ties approval to a fingerprint of the form, and a network gate that blocks any write not matching the approved contents. Checks records before retrying, so no duplicates.",
    impact: "0 wrong records submitted in every test, including unseen wording",
    metrics: [
      { value: "120 / 120", label: "Correct on unseen wording" },
      { value: "0", label: "Wrong data submitted" },
      { value: "0 / 120", label: "Same task by label or id scripts" },
    ],
    stack: ["Playwright", "RapidFuzz", "SciPy", "FastAPI", "SQLite", "Claude API"],
    data: "A randomly changed test portal for every run, judged from the portal’s stored data. 120/120 is with a person available to answer questions.",
    repo: GH + "browser-ops-agent",
    demo: null,
    images: ["1-01_approval", "2-03_new_mandatory_field", "3-05_tampered_form_blocked", "4-07_test_results"],
    featured: true,
  },
  {
    slug: "multi-agent-analyst",
    short: "Multi-Agent Analyst",
    title: "Multi-Agent Analyst",
    category: "agents",
    tagline: "Ask a business question in plain English and get a fact-checked, cited report from a team of AI agents.",
    problem:
      "Business teams wait days for answers to “why did X change?”. Generic chatbots answer fast but make numbers up and never show their work, so nobody trusts them with a decision.",
    solution:
      "A LangGraph team of agents: a planner drafts the steps and pauses for human approval, SQL, document and web agents gather evidence in parallel (governed semantic layer on DuckDB, hybrid BM25 + vector search), an analyst ranks drivers and anomalies, a writer drafts a cited report and a fact-checker verifies every number. Includes long-term memory, a SQL guard and an MCP server. Runs without an API key; Claude takes over in live mode.",
    impact: "916 report numbers fact-checked, 100% grounded and cited",
    metrics: [
      { value: "100%", label: "Answer accuracy (30 Qs)" },
      { value: "20/20", label: "Unsafe SQL attacks blocked" },
      { value: "0.21 s", label: "p95 latency per question" },
    ],
    stack: ["LangGraph", "Claude", "DuckDB", "pgvector", "MCP", "Streamlit", "pytest"],
    data: "Synthetic Indian D2C brand (130k orders, 10 cities, 5 channels) with planted business stories.",
    repo: GH + "multi-agent-analyst",
    demo: null,
    images: ["1-02_report", "2-01_plan_approval", "3-05_fact_check", "4-04_agent_trace"],
    featured: true,
  },
  {
    slug: "llm-eval-guardrails",
    short: "evalguard",
    title: "evalguard: LLM Evaluation & Guardrails Platform",
    category: "agents",
    tagline: "Tests a RAG or agent app for hallucination, accuracy, refusals, safety, cost and latency, and blocks the release when quality drops.",
    problem:
      "A “small” prompt change or a cheaper model silently makes an LLM feature worse, and nobody notices until users complain.",
    solution:
      "Runs a golden dataset through the app, grades every answer claim by claim with a calibrated LLM-as-judge, puts guardrails in front of and behind the model (Indian PII with checksums, prompt injection in English, Hinglish and base64) and gates releases with bootstrap confidence intervals and McNemar tests. CLI, FastAPI, Next.js dashboard and OpenTelemetry tracing.",
    impact: "Caught a silent regression (refusal accuracy 100% → 0%, p = 0.0001) before it shipped",
    metrics: [
      { value: "−95%", label: "Cost cut, final release" },
      { value: "0.98", label: "Judge agreement (κ)" },
      { value: "100%", label: "PII recall, held-out" },
    ],
    stack: ["Claude", "FastAPI", "Next.js", "OpenTelemetry", "SQLAlchemy", "pytest"],
    data: "65-case golden set for a fictional Indian payments help bot, 4 releases.",
    repo: GH + "llm-eval-guardrails",
    demo: null,
    images: ["1-overview", "2-gate_fail", "3-guardrails_pii", "4-calibration"],
    featured: true,
  },
  {
    slug: "food-shelf-life-predictor",
    short: "Shelf-Life Predictor",
    title: "Food Quality & Shelf-Life Predictor",
    category: "food",
    tagline: "Predicts how many days a food batch stays safe from its real storage conditions, and ranks the fixes that make it last longer.",
    problem:
      "A printed best-before date assumes ideal storage. Real cold chains break, so good food is wasted and spoiled food gets sold.",
    solution:
      "Gradient boosting combined with predictive-microbiology domain knowledge (Ratkowsky temperature model, hurdle concept) across 12 Indian and global products, from paneer and dahi to raw chicken. Gives a Fresh / Consume Soon / Spoiled call and quantified advice such as “store at 4 °C: +5.3 days”.",
    impact: "82.6% less error than a fixed label date",
    metrics: [
      { value: "0.963", label: "R² on 2,400 held-out batches" },
      { value: "1.0 day", label: "Mean absolute error" },
      { value: "87%", label: "Correct freshness calls" },
    ],
    stack: ["scikit-learn", "Predictive microbiology", "Streamlit", "Plotly", "pytest"],
    data: "Simulated batches built from published microbial growth models.",
    repo: GH + "food-shelf-life-predictor",
    demo: null,
    images: ["1-02_spoiled_chicken", "2-01_fresh_paneer", "3-04_batch_upload", "4-05_model_performance"],
    featured: true,
  },
  {
    slug: "food-adulteration-detection",
    short: "Adulteration Detection",
    title: "Food Adulteration Detection System",
    category: "food",
    tagline: "Computer-vision screening of Indian spices: finds what adulterant is mixed in, estimates how much, and names the 2-minute rapid test to confirm it.",
    problem:
      "Turmeric coloured with metanil yellow, chilli bulked with brick powder, pepper mixed with papaya seeds. Lab tests take days, so most lots are never checked.",
    solution:
      "Hand-crafted colour, texture and particle features with OpenCV and scikit-image, then a classifier and a level regressor. Built as a fast first-line screen that decides which lots need a lab test.",
    impact: "Detection is 98–100% above 15% adulteration",
    metrics: [
      { value: "93.3%", label: "Accuracy over 8 classes" },
      { value: "0.984", label: "ROC-AUC, adulterated vs pure" },
      { value: "±3.1 pp", label: "Adulteration level error" },
    ],
    stack: ["OpenCV", "scikit-image", "scikit-learn", "Streamlit"],
    data: "Synthetic spice images generated for this project.",
    repo: GH + "food-adulteration-detection",
    demo: null,
    images: ["1-01_metanil_yellow_turmeric", "2-02_brick_powder_chilli", "3-03_papaya_seeds_pepper", "4-06_upload_mode"],
    featured: true,
  },
  {
    slug: "food-waste-advisor",
    short: "Food Waste Advisor",
    title: "Food Waste Prediction & Reduction Advisor",
    category: "food",
    tagline: "Tells a commercial kitchen how much of each dish to cook tomorrow, and shows where its food waste comes from.",
    problem:
      "Indian restaurants and canteens throw away about a fifth of what they cook, yet popular dishes still sell out on 1 in 4 days.",
    solution:
      "Next-day demand forecasting with gradient boosting, turned into prep quantities with the newsvendor model and food-safety-aware holding limits. Tested on 4 unseen months across 4 outlets and 23 dishes, including Navratri and Diwali.",
    impact: "≈ ₹7.8 lakh more margin per outlet per year",
    metrics: [
      { value: "−29%", label: "Food wasted (5.7 tonnes)" },
      { value: "−36%", label: "Food cost wasted" },
      { value: "+5.3%", label: "Contribution margin, same sell-out rate" },
    ],
    stack: ["scikit-learn", "Newsvendor optimisation", "pandas", "Streamlit"],
    data: "Synthetic, realistic 2-year sales history for 4 outlets.",
    repo: GH + "food-waste-advisor",
    demo: null,
    images: ["1-prep_plan", "2-policy_simulator", "3-waste_insights", "4-what_if"],
    featured: true,
  },
  {
    slug: "smart-recipe-nutrition-optimizer",
    short: "Recipe & Nutrition Optimizer",
    title: "Smart Recipe & Nutrition Optimizer",
    category: "food",
    tagline: "Plans the cheapest Indian day of eating that meets every ICMR-NIN nutrient target, grades recipes A–E and suggests healthier swaps.",
    problem:
      "Tiffin operators, dietitians and food R&D teams plan menus and reformulations by hand in spreadsheets, one table lookup at a time.",
    solution:
      "Mixed-integer and linear programming (SciPy, HiGHS) on 542 foods from the Indian Food Composition Tables 2017, with ICMR-NIN 2020 targets personalised by sex, activity and goal. Reformulates recipes with the smallest possible change.",
    impact: "A fully adequate day costs ₹37–₹92",
    metrics: [
      { value: "542", label: "Real IFCT 2017 foods" },
      { value: "16 / 16", label: "Plans meet 100% of targets" },
      { value: "< 1 s", label: "To build an optimal day" },
    ],
    stack: ["SciPy MILP / LP", "pandas", "Streamlit", "Plotly"],
    data: "Real data: Indian Food Composition Tables 2017 (NIN). Prices are indicative.",
    repo: GH + "smart-recipe-nutrition-optimizer",
    demo: null,
    images: ["1-01_diet_optimizer", "2-02_recipe_analyzer", "3-03_swaps_reformulation", "4-04_food_explorer"],
    featured: false,
  },
  {
    slug: "support-ticket-intelligence",
    short: "Support Ticket Intelligence",
    title: "Support Ticket Intelligence System",
    category: "nlp",
    tagline: "Turns a messy support inbox into a prioritised, routed, ready-to-answer queue, with an LLM-written agent brief and draft reply.",
    problem:
      "Agents lose hours reading, tagging and routing tickets by hand, while urgent ones (money stuck, hacked accounts, legal threats) wait in the same queue.",
    solution:
      "TF-IDF + calibrated Linear SVM for category, models for priority, sentiment and SLA-breach risk, escalation signals and similar-ticket search. Claude writes the brief and reply, with a rule-based fallback. Served via Streamlit and a FastAPI service.",
    impact: "≈ 0.1 ms per ticket to classify",
    metrics: [
      { value: "95.4%", label: "Category accuracy (8 classes)" },
      { value: "0.948", label: "Macro-F1" },
      { value: "94%", label: "Priority within one level" },
    ],
    stack: ["scikit-learn", "NLP", "Claude API", "FastAPI", "Streamlit"],
    data: "Synthetic tickets with deliberate label noise.",
    repo: GH + "support-ticket-intelligence",
    demo: null,
    images: ["1-03_security_escalation", "2-02_triage_result", "3-05_support_insights", "4-07_api_docs"],
    featured: true,
  },
  {
    slug: "dpdp-compliance-scanner",
    short: "DPDP Scanner",
    title: "DPDP Compliance Scanner",
    category: "ml",
    tagline: "Finds Indian personal data in databases, files and scans, maps where it lives and reports gaps against the DPDP Act 2023 and Rules 2025, with a fix for each.",
    problem:
      "Main DPDP duties start on 13 May 2027, with penalties up to ₹250 crore, yet most companies can’t say what personal data they hold and where: exported CSVs, payroll sheets, debug logs, tickets and scanned forms.",
    solution:
      "Reads PostgreSQL, MySQL, files, PDFs, Word, email and OCR’d images, detects 26 data types (Aadhaar with check digit and context, PAN holder type, UPI, ABHA, names, Indic digits), builds a data map, runs 26 gap rules and generates masked views, redacted copies, a draft privacy notice and per-person erasure plans. Runs fully on your own machine.",
    impact: "F1 0.911 vs 0.640 for plain regex on the six common types",
    metrics: [
      { value: "0.888", label: "F1 on a fresh set, first run" },
      { value: "26", label: "Personal data types detected" },
      { value: "26", label: "DPDP gap rules" },
    ],
    stack: ["Python", "SQLAlchemy", "Tesseract OCR", "pdfplumber", "FastAPI", "Streamlit"],
    data: "Measured on synthetic data, so expect lower numbers on real documents. Fresh test set written after the detector was finished.",
    repo: GH + "dpdp-compliance-scanner",
    demo: null,
    images: ["1-01_gaps", "2-03_data_map", "3-04_find_person", "4-05_redact"],
    featured: true,
  },
  {
    slug: "gst-invoice-fraud-detector",
    short: "GST Fraud Detector",
    title: "GST Invoice Anomaly & Fraud Detector",
    category: "ml",
    tagline: "Catches fake invoices, circular trading and ITC fraud in Indian GST B2B data, and explains every alert with reason codes.",
    problem:
      "Fake invoices and bogus Input Tax Credit are a major source of GST leakage. Simple rule lists miss organised fraud and drown reviewers in false alarms.",
    solution:
      "11 GST compliance rules (GSTIN checksum, date-aware HSN rates incl. GST 2.0, e-way bill, GSTR-2B reconciliation), supplier and trade-network features, Isolation Forest and XGBoost blended into one 0–100 risk score.",
    impact: "Tested on 6 unseen months after the GST 2.0 rate change",
    metrics: [
      { value: "97.4%", label: "Fraudulent invoices caught" },
      { value: "2.6%", label: "Legit invoices flagged" },
      { value: "0.963", label: "XGBoost PR-AUC" },
    ],
    stack: ["XGBoost", "Isolation Forest", "Rules engine", "Streamlit"],
    data: "Synthetic GSTR-1 style invoices with planted fraud schemes.",
    repo: GH + "gst-invoice-fraud-detector",
    demo: null,
    images: ["1-check_invoice", "2-dashboard", "3-investigate", "4-model_performance"],
    featured: true,
  },
  {
    slug: "voc-action-engine",
    short: "VOC Action Engine",
    title: "Voice of Customer (VOC) Action Engine",
    category: "nlp",
    tagline: "Turns thousands of reviews, tickets and survey comments into a ranked action plan: what’s broken, where, who owns it, and what to do this week.",
    problem:
      "Sentiment dashboards stop at “32% negative”. Severe problems like food-safety complaints get buried in volume, and nobody is told what to fix.",
    solution:
      "Aspect-level sentiment (VADER extended with Hinglish and food vocabulary), a 0–100 priority score with food-safety always P1, emerging-issue alerts, hotspot lift, NMF theme discovery and optional Claude action briefs.",
    impact: "Found all planted issues, incl. an emerging packaging leak",
    metrics: [
      { value: "0.97", label: "Aspect tagging F1" },
      { value: "0.99", label: "Aspect sentiment accuracy" },
      { value: "3,000", label: "Reviews → owner-assigned actions" },
    ],
    stack: ["NLP", "VADER", "NMF topics", "Claude API", "Streamlit"],
    data: "Synthetic reviews for a fictional ready-meals brand.",
    repo: GH + "voc-action-engine",
    demo: null,
    images: ["1-overview", "2-action_plan", "3-priorities", "4-trends"],
    featured: false,
  },
  {
    slug: "job-market-skill-demand-analyzer",
    short: "Job Market Analyzer",
    title: "Job Market Skill Demand Analyzer",
    category: "analytics",
    tagline: "What Indian tech employers actually ask for, which skills are rising, and which ones pay more, with a personal “what to learn next” advisor.",
    problem:
      "Students, colleges and recruiters make upskilling and pay decisions on gut feel, while the real signal is buried in free-text job postings.",
    solution:
      "NLP extracts 65 skills and maps 48 messy titles to 10 role families. Two years of demand trends, a hedonic wage regression that prices each skill, and a salary model behind a skill-gap advisor.",
    impact: "LLM skills carry a +13.8% salary premium",
    metrics: [
      { value: "12,000", label: "Job postings analysed" },
      { value: "0.88", label: "Salary model R²" },
      { value: "₹1.79 L", label: "Salary MAE (vs ₹3.94 L baseline)" },
    ],
    stack: ["pandas", "regex NLP", "scikit-learn", "Plotly", "Streamlit"],
    data: "Calibrated synthetic postings.",
    repo: GH + "Job-market-skill-demand-analyzer",
    demo: null,
    images: ["1-dashboard_demand", "2-dashboard_trends", "3-dashboard_salary", "4-dashboard_advisor"],
    featured: false,
  },
  {
    slug: "contract-risk-analyzer",
    short: "Contract Risk Analyzer",
    title: "Contract & Agreement Risk Analyzer",
    category: "nlp",
    tagline: "Upload a contract and get a clause-by-clause risk report in seconds, with why each clause is risky and wording to send back.",
    problem:
      "Freelancers and small businesses sign contracts written by the other side, and a lawyer’s review often costs more than the project.",
    solution:
      "Reads PDF / DOCX, splits it into clauses, classifies 17 clause types, runs 28 explainable rules that also look for protective wording, scores the contract 0–100 and suggests replacement wording. Optional Claude review.",
    impact: "Balanced contracts score 0, one-sided ones score 99",
    metrics: [
      { value: "28", label: "Explainable risk rules" },
      { value: "95%", label: "Clause-type accuracy (benchmark)" },
      { value: "~6 ms", label: "Per 350-word contract" },
    ],
    stack: ["NLP", "pypdf", "python-docx", "Claude API", "Streamlit"],
    data: "Synthetic sample contracts plus a hand-labelled clause benchmark.",
    repo: GH + "contract-risk-analyzer",
    demo: null,
    images: ["1-overview", "2-clause_explorer", "3-negotiation", "4-risk_breakdown"],
    featured: false,
  },
  {
    slug: "creator-analytics-idea-generator",
    short: "Creator Analytics",
    title: "Creator Analytics + Content Idea Generator",
    category: "analytics",
    tagline: "Finds what actually works on a creator’s channel, then turns it into ranked content ideas and a draft-post scorer.",
    problem:
      "Creators and agencies guess what to post next. Raw view counts hide what works because audiences grow and one viral post skews every average.",
    solution:
      "Normalises each post against the creator’s own rolling baseline, measures the lift from format, topic, timing and packaging, and trains a gradient-boosting model that scores new ideas. Claude can write the ideas.",
    impact: "Evening posts +27%, face thumbnails +23%",
    metrics: [
      { value: "3,073", label: "Posts from 8 creators" },
      { value: "0.49", label: "Spearman rank correlation" },
      { value: "+23%", label: "Lift from a face thumbnail" },
    ],
    stack: ["pandas", "scikit-learn", "Plotly", "Claude API", "Streamlit"],
    data: "Synthetic posts from 8 creators.",
    repo: GH + "creator-analytics-idea-generator",
    demo: null,
    images: ["1-dashboard_overview", "2-dashboard_ideas", "3-dashboard_timing", "4-draft_scorer"],
    featured: false,
  },
  {
    slug: "customer-churn-prediction",
    short: "Churn Prediction",
    title: "Customer Churn Prediction",
    category: "ml",
    tagline: "Scores a telecom customer’s churn risk, explains why with SHAP, puts a rupee value on it and ranks a whole list into a call list.",
    problem:
      "The operator loses about 1 in 4 customers, but retention budgets are limited: the team needs to know who will leave, why, and what to offer.",
    solution:
      "8 classifiers tuned with 5-fold CV (CatBoost selected), a decision threshold tuned to 0.34 on out-of-fold predictions, SHAP explanations, revenue at risk and batch scoring, served from a Flask app and JSON API.",
    impact: "Churners caught went from 51% to 72%",
    metrics: [
      { value: "71.9%", label: "Churners caught (recall)" },
      { value: "0.846", label: "Test ROC-AUC" },
      { value: "7,043", label: "Customers (IBM Telco)" },
    ],
    stack: ["CatBoost", "SHAP", "scikit-learn", "Flask"],
    data: "Real data: IBM Telco Customer Churn dataset.",
    repo: GH + "customer-churn-prediction",
    demo: null,
    images: ["1-high_risk", "2-what_if_contract", "3-batch_scoring", "4-model_comparison"],
    featured: false,
  },
  {
    slug: "customer-churn-llm",
    short: "Churn RAG Assistant",
    title: "Churn AI Assistant (RAG)",
    category: "nlp",
    tagline: "A retrieval-augmented chatbot that answers questions about the churn project from its own docs, shows its sources and says “I don’t know” instead of guessing.",
    problem:
      "A general chatbot answers project questions confidently and wrongly, because it has never seen the project.",
    solution:
      "Hybrid BM25 + FAISS vector retrieval with section-title boost and follow-up handling, grounded generation with Llama 3.3 70B on Groq, and an offline extractive mode. Measured on a labelled set of 54 questions.",
    impact: "Refuses 100% of off-topic questions",
    metrics: [
      { value: "100%", label: "Right section in top 3" },
      { value: "0.963", label: "MRR" },
      { value: "92%", label: "Answers with the right fact" },
    ],
    stack: ["LangChain", "FAISS", "BM25", "Llama 3.3", "Flask"],
    data: "Knowledge base written from the churn project’s real results.",
    repo: GH + "customer-churn-llm",
    demo: null,
    images: ["1-chat_retention", "2-chat_followup", "3-chat_refusal", "4-home"],
    featured: false,
  },
  {
    slug: "aivoa-complaint-system",
    short: "AIVOA Complaints",
    title: "AIVOA Complaint Management System",
    category: "nlp",
    tagline: "AI-assisted intake and risk triage for pharmaceutical complaints: paste an email or upload a PDF, get fields, severity and an adverse-event flag.",
    problem:
      "Quality teams log complaints by hand, and the costly mistake is missing a patient-safety signal hidden inside a long email.",
    solution:
      "React front end, FastAPI back end and a 3-step LangGraph workflow (extract → assess risk → validate) with Groq-hosted Llama, a rule-based safety net, duplicate / same-batch checks and a searchable register.",
    impact: "Every adverse event caught, zero false alarms",
    metrics: [
      { value: "100%", label: "Adverse-event recall" },
      { value: "98%", label: "Fields extracted (held-out)" },
      { value: "45", label: "Hand-labelled complaints" },
    ],
    stack: ["LangGraph", "Groq", "FastAPI", "React", "PostgreSQL"],
    data: "Fictional complaints, hand-labelled; dev and held-out split.",
    repo: GH + "aivoa-complaint-system",
    demo: null,
    images: ["1-adverse_event", "2-overview", "3-register", "4-pdf_upload"],
    featured: false,
  },
  {
    slug: "amazon-nestle-web-scraping",
    short: "Amazon Scraping",
    title: "Amazon Nestlé Scraping & Analytics",
    category: "analytics",
    tagline: "Scrapes Nestlé listings from Amazon India, cleans and categorises them, and compares fair prices per 100 g in an interactive dashboard.",
    problem:
      "Brand and pricing teams want to see how products appear on a marketplace, but there is no download and the raw listings are messy.",
    solution:
      "Polite requests + BeautifulSoup scraper, cleaning and brand / category mapping, pack-size parsing for ₹ per 100 g, and a Streamlit dashboard with filters, value picks and CSV download. 57 tests.",
    impact: "Fair unit-price comparison across pack sizes",
    metrics: [
      { value: "189", label: "Unique listings" },
      { value: "29", label: "Brands mapped" },
      { value: "4.38★", label: "Average rating" },
    ],
    stack: ["BeautifulSoup", "requests", "pandas", "Altair", "Streamlit"],
    data: "Real data: July 2026 snapshot of Amazon India search results.",
    repo: GH + "amazon-nestle-web-scraping",
    demo: "https://amazon-nestle-web-scraping-nzstvig3b3ejvisbfjmx38.streamlit.app/",
    images: ["1-dashboard_categories", "2-dashboard_unit_price", "3-dashboard_value_picks", "4-dashboard_search_kitkat"],
    featured: false,
  },
];

export const SERVICES = [
  {
    title: "Business automation & AI workflows",
    blurb:
      "Voice receptionists that answer the phone in Hindi and Hinglish, WhatsApp sales bots, invoice and document extraction into Tally or your ERP, lead generation agents, morning business reports and a chat assistant over your own documents and database.",
    proof: ["voice-ai-receptionist", "whatsapp-ai-sales-bot", "invoice-extraction-pipeline", "ai-lead-gen-agent", "automated-business-dashboard", "chat-with-company-data"],
    icon: "bolt",
  },
  {
    title: "Safe, affordable AI in production",
    blurb:
      "Security gateways for AI agents and MCP tools, routers that cut LLM bills without losing quality, browser agents that do back-office work with a person in control, and DPDP personal-data scanning.",
    proof: ["mcp-security-gateway", "llm-cost-router", "browser-ops-agent", "dpdp-compliance-scanner"],
    icon: "shield",
  },
  {
    title: "Food-industry analytics",
    blurb:
      "Shelf-life and quality prediction, adulteration screening, waste reduction and nutrition optimisation, built by someone with a Food Technology degree who speaks QA and R&D.",
    proof: ["food-shelf-life-predictor", "food-adulteration-detection", "food-waste-advisor", "smart-recipe-nutrition-optimizer"],
    icon: "leaf",
  },
  {
    title: "LLM apps, AI agents & evals",
    blurb:
      "Ticket triage, contract review, review mining, RAG chatbots and multi-agent analysts that cite sources and fact-check numbers, plus evaluation suites and guardrails so an LLM feature never silently gets worse.",
    proof: ["multi-agent-analyst", "llm-eval-guardrails", "support-ticket-intelligence", "contract-risk-analyzer", "voc-action-engine"],
    icon: "sparkles",
  },
  {
    title: "Predictive models & risk scoring",
    blurb:
      "Churn, fraud and demand models evaluated on honest held-out data, explained with reason codes or SHAP, and turned into rupee impact.",
    proof: ["gst-invoice-fraud-detector", "customer-churn-prediction", "food-waste-advisor"],
    icon: "brain",
  },
  {
    title: "Dashboards, scraping & insight reports",
    blurb:
      "From raw web or CSV data to a clean dataset, an interactive Streamlit dashboard and a short report a manager can act on.",
    proof: ["job-market-skill-demand-analyzer", "creator-analytics-idea-generator", "amazon-nestle-web-scraping"],
    icon: "chart",
  },
];

export const PROCESS = [
  { step: "01", title: "Understand the decision", text: "Who will use the output, what they decide with it, and what a wrong answer costs." },
  { step: "02", title: "Data & a baseline", text: "Clean the data, then beat a simple baseline (the chef’s rule, the label date) before anything fancy." },
  { step: "03", title: "Build & test honestly", text: "Time-based or held-out evaluation, known limits written down, tests and CI on every repo." },
  { step: "04", title: "Ship something usable", text: "A web app, API or report with a README, screenshots and clear run steps." },
];

export const TIMELINE = [
  {
    type: "education",
    title: "B.Tech, Food Technology",
    org: "Zakir Husain College of Engineering & Technology, AMU",
    duration: "Sep 2022 – Jun 2026",
    points: [
      "CGPA 7.26/10",
      "Coursework: Machine Learning, Statistics, Data Analysis (via IBM certification)",
      "Built 16 end-to-end ML, GenAI, agent and analytics projects, 4 of them in the food domain",
    ],
  },
  {
    type: "experience",
    title: "Tata GenAI-Powered Data Analytics Job Simulation",
    org: "Tata iQ (Forage)",
    duration: "2026",
    points: [
      "Performed EDA using GenAI tools to assess data quality and identify customer risk indicators for the Financial Services team",
      "Designed a predictive modeling framework for customer delinquency risk",
      "Proposed an AI-driven collections strategy incorporating ethical AI principles and automation",
    ],
  },
  {
    type: "experience",
    title: "BCG X Data Science Job Simulation",
    org: "BCG X (Forage)",
    duration: "2026",
    points: [
      "Built a Random Forest classifier for customer churn prediction at a major utility company",
      "Ran EDA and feature engineering to surface churn drivers",
      "Delivered an executive summary with actionable business recommendations",
    ],
  },
  {
    type: "certification",
    title: "IBM Machine Learning Professional Certificate",
    org: "Coursera",
    duration: "2026",
    points: [],
  },
  {
    type: "certification",
    title: "Python for Data Science, AI & Development",
    org: "IBM · Coursera",
    duration: "2026",
    points: [],
  },
];

export const SKILLS = [
  {
    category: "Languages & Data",
    icon: "database",
    items: ["Python", "SQL", "PostgreSQL", "DuckDB", "SQLite", "MySQL", "SQLAlchemy", "pandas", "NumPy"],
  },
  {
    category: "Machine Learning",
    icon: "brain",
    items: [
      "scikit-learn",
      "XGBoost",
      "CatBoost",
      "LightGBM",
      "Isolation Forest",
      "SHAP",
      "Cross-validation",
      "Threshold tuning",
      "Time-based evaluation",
    ],
  },
  {
    category: "NLP, LLMs & GenAI",
    icon: "sparkles",
    items: [
      "TF-IDF + linear models",
      "Aspect sentiment",
      "Topic modelling",
      "RAG",
      "FAISS",
      "BM25",
      "LangChain",
      "LangGraph",
      "Claude API",
      "Llama 3.3 / Groq",
      "Prompt engineering",
      "Multi-agent systems",
      "MCP",
      "LLM evals & guardrails",
      "OpenTelemetry tracing",
    ],
  },
  {
    category: "Automation & Integrations",
    icon: "bolt",
    items: ["WhatsApp Cloud API", "Twilio / Exotel voice", "Playwright", "Tesseract OCR", "Gmail & Sheets APIs", "Shopify / Amazon SP-API", "APScheduler", "Apify", "Tally XML"],
  },
  {
    category: "Optimisation & Vision",
    icon: "target",
    items: ["SciPy MILP / LP", "Newsvendor model", "OpenCV", "scikit-image"],
  },
  {
    category: "Apps, APIs & Visuals",
    icon: "chart",
    items: ["Streamlit", "FastAPI", "Flask", "Next.js", "React", "Plotly", "Altair", "Power BI", "Excel"],
  },
  {
    category: "Engineering habits",
    icon: "wrench",
    items: ["Git & GitHub", "pytest", "ruff", "GitHub Actions CI", "BeautifulSoup scraping", "Jupyter"],
  },
];
