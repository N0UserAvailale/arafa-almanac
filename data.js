/* =====================================================================
   THE ARAFA ALMANAC — CONTENT FILE
   ---------------------------------------------------------------------
   This file holds the words and numbers on the website.
   You can edit text between the quote marks "like this" safely.
   Keep commas between items. See HOW_TO_UPDATE.md for step-by-step help.

   Anything marked  pending: true  (or text starting with "PENDING")
   is waiting for details from the master brief. The site shows it with
   a small "to fill in" stamp so nothing is invented.
   ===================================================================== */

window.ALMANAC = {

  /* ---------- 1. PERSONAL PROFILE ---------- */
  profile: {
    name: "Arafa",
    fullName: "Arafa Nuhbahtra",
    siteTitle: "The Arafa Almanac",
    tagline: "An ongoing archive of learning, experiences, ideas, and ambitions.",
    hello: "Well, hello there. I'm Arafa.",
    intro: "I'm an Indonesian Grade 12 student at Pribadi Premiere School in Depok. I like problems that refuse to stay in one subject: where the science works on paper, but the people, habits and behaviour around it decide whether it actually works.",
    whatsInside: "This almanac collects my grades, competitions, leadership work, projects, the places I might end up next, and the honest bits in between. It will keep growing, one edition per year.",
    school: "Pribadi Premiere School, Depok",
    grade: "Grade 12",
    country: "Indonesia",
    interests: [
      "Environmental engineering",
      "Sustainability",
      "Research",
      "Leadership",
      "Public speaking",
      "Interdisciplinary problem-solving"
    ],
    approach: "I enjoy looking at problems from different perspectives, and understanding how technical and scientific systems connect with human, social and behavioural factors.",
    // Small facts for the "Field notes" card. Only documented facts here.
    funFacts: [
      { label: "Played Call of Duty Mobile", value: "At a lower semi-professional level. Yes, really." },
      { label: "Has given a TEDx talk", value: "TEDx Pribadi School speaker." },
      { label: "Captained", value: "The basketball team." },
      { label: "Requested at my SLC", value: "\"A lot of food at home.\" Brain fuel is fuel." }
    ],
    // Personality paragraph from the master brief goes here.
    personality: "Curious, energetic, a bit unconventional, usually joking about something, ambitious, and very much still developing. I keep several possibilities open at once, which is either a strategy or a personality trait. Probably both.",
    hobbies: [] // e.g. "Photography", add from master brief
  },

  /* ---------- 2. ACADEMIC RECORDS ---------- */
  academics: {
    source: "Official CKM transcript results",
    curriculum: "Merdeka Curriculum · SMA Pribadi Premiere · academic years 2024–2025 and 2025–2026",
    semesters: [
      { label: "G10 · S1", long: "Grade 10, Semester 1", score: 93.57 },
      { label: "G10 · S2", long: "Grade 10, Semester 2", score: 93.92 },
      { label: "G11 · S1", long: "Grade 11, Semester 1", score: 93.86 },
      { label: "G11 · S2", long: "Grade 11, Semester 2", score: 94.00 }
      // Add Grade 12 here when it is official, e.g.
      // { label: "G12 · S1", long: "Grade 12, Semester 1", score: 00.00 },
    ],
    // The average is calculated automatically from the semesters above.

    // From the Semester 1 (Grade 12) SLC presentation.
    overview: [
      { value: "17", label: "Subjects this semester" },
      { value: "17", label: "Subjects above the class average" },
      { value: "5",  label: "Subjects I'm proudest of" }
    ],
    proudSubjects: ["Math", "English", "Turkish", "Biology", "Art"],

    // Subject-by-subject scores (official CKM). Leave empty until you have
    // the numbers from the master brief; the site will show a placeholder.
    // Example: { subject: "Mathematics", score: 96, note: "Grade 11 S2" },
    // CKM = Conceptual Knowledge and Mastery. Official transcript, per semester.
    // A subject missing from a semester simply wasn't taken that semester.
    subjectScores: {
      "G10 · S1": { "Religious Education": 94, "Civic Education": 93, "Indonesian Language": 91, "Mathematics": 92, "Physics": 93, "Biology": 93, "Chemistry": 96, "Social Studies": 92, "English": 95, "Sundanese": 92, "Art and Culture": 96, "ICT": 96, "Physical Education": 91, "Turkish Language": 96 },
      "G10 · S2": { "Religious Education": 93, "Civic Education": 95, "Indonesian Language": 91, "Mathematics": 92, "Physics": 95, "Biology": 97, "Chemistry": 90, "Social Studies": 95, "English": 97, "Sundanese": 93, "Art and Culture": 93, "ICT": 96, "Physical Education": 92, "Turkish Language": 96 },
      "G11 · S1": { "Religious Education": 94, "Civic Education": 96, "Indonesian Language": 95, "Mathematics": 90, "Physics": 93, "Biology": 92, "Chemistry": 92, "History": 97, "Economics": 90, "English": 99, "Sundanese": 94, "Art and Culture": 95, "ICT": 93, "Physical Education": 93, "Turkish Language": 95 },
      "G11 · S2": { "Religious Education": 93, "Civic Education": 94, "Indonesian Language": 91, "Mathematics": 94, "Physics": 92, "Biology": 95, "Chemistry": 93, "History": 96, "Economics": 93, "English": 96, "Sundanese": 96, "Art and Culture": 94, "ICT": 92, "Physical Education": 93, "Turkish Language": 98 }
    },

    tests: [
      {
        name: "IELTS Academic",
        score: "8.0",
        scoreLabel: "overall band",
        parts: [],
        date: "",
        note: "",
        mood: "proud"
      },
      {
        name: "SAT",
        score: "1120",
        scoreLabel: "composite",
        parts: [
          { name: "Reading & Writing", score: 540 },
          { name: "Math", score: 580 }
        ],
        date: "November 7, 2026",
        note: "Retake planned.",
        mood: "sweating",
        joke: "The tiger has seen the score. The tiger is booking a retake."
      }
    ],

    highlights: [
      "Every semester from Grade 10 to Grade 11 landed between 93.5 and 94.0.",
      "Grade 11 Semester 2 was the highest of the four: 94.00.",
      "Highest single CKM score: English, 99 (Grade 11 Semester 1).",
      "English and Turkish Language stayed at 95 or above in all four semesters.",
      "All 17 subjects above the class average in the Grade 12 Semester 1 SLC overview.",
      "IELTS Academic 8.0 overall."
    ]
  },

  /* ---------- 3. ACHIEVEMENTS ----------
     category: "Competition" | "Research" | "Speaking" | "Leadership" | "Programme"
     award: the label on the card (e.g. "Gold", "Finalist"). Leave "" if none.
     date: "YYYY-MM" or "YYYY" for sorting. Leave "" if unknown.
     photo: an id from photos.js (optional).
  */
  achievements: [
    { title: "Airlangga Youth English Competition", award: "Semifinalist", medal: "", category: "Competition", date: "2024-07-28", org: "", details: "" },
    { title: "STARTS Photo Hunting", award: "Finalist", medal: "", category: "Competition", date: "2024-09-23", org: "Albacadabra 2024, SMA PU Al Bayan Cibadak", details: "" },
    { title: "Nusantara Smart Competition", award: "Gold medal · Grade A", medal: "gold", category: "Competition", date: "2024-10-19", org: "", details: "", photo: "certNusantara" },
    { title: "Young Genius Competition Olympiad", award: "Medal winner · Grade A", medal: "", category: "Competition", date: "2024-10-20", org: "", details: "" },
    { title: "ISPO webinar", award: "Participant", medal: "", category: "Programme", date: "2024-11-02", org: "ISPO", details: "" },
    { title: "OWLYPIA — Academic Game Show", award: "Bronze medal", medal: "bronze", category: "Competition", date: "2025-02-02", org: "", details: "" },
    { title: "ISPO research competition", award: "Finalist · Gold medal", medal: "gold", category: "Research", date: "2025-02-10", org: "ISPO", photo: "certIspo" },
    { title: "Kompetisi Islamic Youth Festival", award: "Silver", medal: "silver", category: "Competition", date: "2025-02-24", org: "", details: "" },
    { title: "TEDx Pribadi School", award: "TEDx speaker", medal: "", category: "Speaking", date: "2025-05-20", org: "TEDx Pribadi School", details: "", photo: "tedxHero" },
    { title: "Satu Hari Bersama Sahabat Pelangi", award: "Volunteer", medal: "", category: "Volunteering", date: "2025-08-02", org: "Rising Hope", details: "A one-day volunteer programme." },
    { title: "Pelatihan Wawasan Kebangsaan", award: "", medal: "", category: "Programme", date: "2025-09-17", org: "", details: "National-insight training." },
    { title: "Program Bina Talenta Indonesia Tahap I 2025", award: "Participant", medal: "", category: "Programme", date: "2025-12-01", org: "Kemendikdasmen", details: "" },
    { title: "Young On Top Leadership Program (YOTLP)", award: "", medal: "", category: "Leadership", date: "2026-01-31", org: "Young On Top", details: "" },
    { title: "MOOC: Climate Change and Adaptation on Ecosystems and Societies", award: "Course completed", medal: "", category: "Programme", date: "2026-05-05", org: "Jean Monnet Centre of Excellence on Just Fossil Fuel Transition", details: "" },
    { title: "The 2nd Indonesia–Japan Environment Week", award: "Participant", medal: "", category: "Programme", date: "2026-05-11", org: "Overseas Environmental Cooperation Center Japan (OECC)", details: "" },
    { title: "Silent Spring Summer Institute: Introduction to Environmental Health", award: "Programme completed", medal: "", category: "Programme", date: "2026-07-06", org: "Silent Spring Summer Institute", details: "" }
  ],

  /* ---------- 4. BEYOND THE CLASSROOM ----------
     status: "documented" | "upcoming"
  */
  beyond: {
    roles: [
      { title: "Ketua OSIS", kind: "Leadership", details: "Student council president at Pribadi Premiere School. Organising school initiatives and events comes with the job." },
      { title: "Young On Top Depok — Green Division Lead", kind: "Leadership", details: "Environmental awareness and initiatives for Young On Top Depok (see the list on the right)." },
      { title: "Ekspresia: Festival Bahasa & Seni", kind: "Leadership", details: "A language and arts festival." },
      { title: "World Cleanup Day coordination", kind: "Volunteering", details: "Environmental awareness and volunteering, with actual rubbish." },
      { title: "Reading Camp coordination", kind: "Volunteering", details: "" },
      { title: "Basketball captain", kind: "Sport", details: "" },
      { title: "Teacher assistant roles", kind: "Teaching", details: "" },
      { title: "Youth in STEM — Physics tutor", kind: "Teaching", details: "" },
      { title: "English teacher at Ajarin.me", kind: "Teaching", details: "" },
      { title: "English Tutor Coordinator", kind: "Teaching", details: "For volunteering: not just school competitions, but also Youth in STEM, where I tutor physics." }
    ],
    yotInitiatives: [
      { title: "Sampahmu, Tanggung Jawabmu", status: "documented", details: "A seminar-style YOT activity. The name means \"Your rubbish, your responsibility.\"" },
      { title: "Green Ramadan Awareness", status: "documented", details: "An Instagram Live for Young On Top." },
      { title: "Recycling Paper community activity", status: "upcoming", details: "A free, hands-on community activity for kids. Work in progress: it has not started yet." }
    ],
    funFact: {
      title: "Lower semi-professional Call of Duty Mobile player",
      details: "Fun fact, not a career plan. Probably."
    }
  },

  /* ---------- 5. PROJECTS & RESEARCH ----------
     state: "In development" | "Completed" | "Interest" | ...
  */
  projects: [
    {
      title: "Math-Sync Alpha Box",
      state: "In development",
      kicker: "Device + research",
      summary: "A physical device built around academic stress and mathematics anxiety, paired with survey research.",
      points: [
        "Physical device development.",
        "Research on academic stress and mathematics anxiety.",
        "Survey of 49 high-school students across six schools."
      ],
      caveat: "EEG participant testing and EEG data collection have not been carried out.",
      photo: "projectMathSync"
    },
    {
      title: "ISPO English Research",
      state: "ISPO research",
      kicker: "Game-based learning",
      summary: "An interactive English-learning game that explores how gamification can support language learning.",
      points: [
        "Development of an interactive English-learning game.",
        "Exploration of gamification in language learning.",
        "Reward-based and interactive learning systems."
      ],
      caveat: "",
      photo: "projectIspo"
    },
    {
      title: "Environmental systems & human behaviour",
      state: "Interest, not a finished study",
      kicker: "Where my curiosity points",
      summary: "I'm interested in environmental systems and the human behaviour around them: how technical solutions connect with social and behavioural factors.",
      points: [
        "Environmental engineering is my main academic direction.",
        "Alongside it: interdisciplinary environmental and human studies.",
        "Related learning so far: a climate change MOOC, the Indonesia–Japan Environment Week and the Silent Spring Summer Institute."
      ],
      caveat: "This is an area of interest. It is not a completed environmental research project.",
      photo: "projectEnv"
    }
  ],

  /* ---------- 6. UNIVERSITY & SCHOLARSHIP PATHWAYS ----------
     status: "completed" | "in-progress" | "planned" | "considering" | "future"
     region must match one of the regions below.
     Nothing here means accepted or awarded.
  */
  regions: [
    { id: "japan", name: "Japan", lat: 35.0, lon: 135.8 },
    { id: "singapore", name: "Singapore", lat: 1.35, lon: 103.8 },
    { id: "usa", name: "United States", lat: 42.5, lon: -72.6 },
    { id: "europe", name: "Europe", lat: 46.5, lon: 22.0 },
    { id: "other", name: "Other pathways", lat: 41.0, lon: 40.0, labelBelow: true }
  ],
  home: { name: "Depok", lat: -6.4, lon: 106.8 },

  pathways: [
    // JAPAN
    { region: "japan", country: "Japan", name: "Kyoto University — Kyoto iUP", kind: "University", programme: "International Undergraduate Program: Faculty of Integrated Human Studies (1st choice), Faculty of Education (2nd choice)", status: "in-progress", statusNote: "Application stage recorded as complete in HORIZN (Dec 2026). Awaiting the next stages.", milestones: ["Application window: 2 Nov – 3 Dec 2026", "Results expected around 5 Feb 2027", "Interview & tests: 1–16 Mar 2027", "Final results: around early April 2027 (approximate)"], next: "Wait for first-round results.", why: "It fits my interest in interdisciplinary environmental and human studies, not only the technical side." },
    { region: "japan", country: "Japan", name: "Kyoto University — Faculty of Integrated Human Studies", kind: "University", programme: "Kyoto iUP, first choice", status: "in-progress", statusNote: "Part of the Kyoto iUP application.", milestones: [], next: "", why: "Interdisciplinary environmental and human studies." },
    { region: "japan", country: "Japan", name: "Kyoto University — Faculty of Education", kind: "University", programme: "Kyoto iUP, second choice", status: "in-progress", statusNote: "Part of the Kyoto iUP application.", milestones: [], next: "", why: "Interdisciplinary human studies, with learning itself as the subject." },
    { region: "japan", country: "Japan", name: "Ritsumeikan University — ISSE", kind: "University", programme: "Information Systems Science and Engineering (ISSE)", status: "planned", statusNote: "", milestones: ["Window in HORIZN: 5 Dec 2026 – 10 Jan 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    { region: "japan", country: "Japan", name: "Mitsui-Bussan Scholarship", kind: "Scholarship", programme: "", status: "planned", statusNote: "", milestones: ["Application: Jan – Feb 2027", "Selection: mid-Apr – Jun 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    { region: "japan", country: "Japan", name: "FRF Scholarship for Studying in Japan", kind: "Scholarship", programme: "", status: "planned", statusNote: "", milestones: ["Window in HORIZN: 1 Jun – 15 Aug 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    { region: "japan", country: "Japan", name: "MEXT Kosen", kind: "Scholarship", programme: "", status: "planned", statusNote: "", milestones: ["Window in HORIZN: 15 Apr – 15 May 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    { region: "japan", country: "Japan", name: "MEXT Gakubu (Undergraduate)", kind: "Scholarship", programme: "", status: "considering", statusNote: "Previously marked as uncertain.", milestones: ["Window in HORIZN: 1–20 Apr 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    // SINGAPORE
    { region: "singapore", country: "Singapore", name: "National University of Singapore (NUS)", kind: "University", programme: "Environmental Engineering", status: "in-progress", statusNote: "", milestones: ["Application window: 3 Dec 2026 – 23 Feb 2027"], next: "", why: "Environmental Engineering is my main direction." },
    { region: "singapore", country: "Singapore", name: "Nanyang Technological University (NTU)", kind: "University", programme: "Environmental Engineering", status: "in-progress", statusNote: "", milestones: ["Application window: 15 Oct 2026 – 20 Jan 2027", "Admissions outcomes begin around 1 Mar 2027"], next: "", why: "Environmental Engineering is my main direction." },
    // UNITED STATES
    { region: "usa", country: "United States", name: "Tanoto–Deerfield Programme", kind: "Scholarship", programme: "", status: "in-progress", statusNote: "", milestones: ["Assessment 2 (final panel & readiness review): Dec 2026", "Updated IELTS & SAT scores: 20 Dec 2026", "Announcement of 3–5 recommended students: 21 Dec 2026"], next: "Final assessment stages in December 2026.", why: "Particularly important to my journey. I researched Deerfield's history and educational philosophy, Harkness learning, its environmental and sustainability opportunities (including Eco-Reps), and its research and interdisciplinary learning." },
    { region: "usa", country: "United States", name: "Deerfield Academy — Post-Graduate year", kind: "School", programme: "One-year Post-Graduate (PG) track", status: "planned", statusNote: "", milestones: ["Regular application window: 21 Dec 2026 – 15 Jan 2027", "Admission decisions: 10 Mar 2027"], next: "Possible route: a PG year at Deerfield, more SAT preparation and a retake, then selective US universities. Conditional, not confirmed.", why: "Harkness learning, Eco-Reps and environmental initiatives, and time to prepare properly for the next step." },
    { region: "usa", country: "United States", name: "US university applications", kind: "University", programme: "Selective US universities (environmental direction)", status: "future", statusNote: "Conditional on the Deerfield route. Not an active application.", milestones: [], next: "Only after a possible Deerfield year and an SAT retake.", why: "A longer route toward environmental engineering and sustainability." },
    // EUROPE
    { region: "europe", country: "Hungary", name: "Stipendium Hungaricum", kind: "Scholarship", programme: "", status: "planned", statusNote: "", milestones: ["Window in HORIZN: Jan 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    { region: "europe", country: "Romania", name: "Romania Government Scholarship (MFA)", kind: "Scholarship", programme: "", status: "planned", statusNote: "", milestones: ["Window in HORIZN: 1 Jan – 15 Mar 2027", "Results: around 1 Jul 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    // OTHER
    { region: "other", country: "Türkiye", name: "Türkiye Bursları", kind: "Scholarship", programme: "", status: "planned", statusNote: "", milestones: ["Window in HORIZN: 10 Jan – 20 Feb 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    { region: "other", country: "Kazakhstan", name: "Kazakhstan Government Scholarship", kind: "Scholarship", programme: "", status: "planned", statusNote: "", milestones: ["Window in HORIZN: May 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    // Also on the HORIZN timeline (not in the master pathway list):
    { region: "other", country: "Indonesia", name: "Beasiswa Garuda", kind: "Scholarship", programme: "", status: "in-progress", statusNote: "From the HORIZN timeline.", milestones: ["Window in HORIZN: Oct 2026 – 4 Jan 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    { region: "other", country: "Brunei", name: "Brunei Darussalam Government Scholarship", kind: "Scholarship", programme: "", status: "considering", statusNote: "From the HORIZN timeline.", milestones: ["Window in HORIZN: 1 Jan – 15 Feb 2027"], next: "", why: "Part of keeping several international pathways open at once." },
    { region: "other", country: "Canada", name: "University of Toronto — Lester B. Pearson Scholarship", kind: "Scholarship", programme: "", status: "future", statusNote: "From the HORIZN timeline.", milestones: ["Window in HORIZN: October 2027"], next: "", why: "Part of keeping several international pathways open at once." }
  ],

  /* ---------- 7. PHASES (My journey through time) ----------
     from / to: date range used to pull matching events from the timeline.
     pathwayStatuses: which pathway statuses to highlight in this phase.
     match (optional): only show timeline events whose title contains these words.
  */
  phases: [
    {
      id: "present", name: "Present", label: "Current", status: "current",
      title: "The Grade 12 chapter",
      blurb: "Finishing Grade 12, presenting at my SLC, and juggling applications with schoolwork.",
      goals: [
        "Improve my understanding and performance in English, including oral participation.",
        "Build a consistent study routine and complete every assignment on time.",
        "Be more confident in class discussions and take part in more school activities."
      ],
      from: "2026-11-01", to: "2026-12-31",
      pathwayStatuses: ["in-progress"]
    },
    {
      id: "applications", name: "Applications", label: "In progress", status: "in-progress",
      title: "Forms, essays, deadlines",
      blurb: "University and scholarship windows across Japan, Singapore, the US, Europe and beyond. Not all of these will become applications.",
      goals: ["Keep multiple international pathways open instead of betting on one.", "Retake the SAT (a March 2027 date is on the HORIZN timeline)."],
      from: "2026-12-01", to: "2027-05-31",
      pathwayStatuses: ["in-progress", "planned"]
    },
    {
      id: "results", name: "Results", label: "Awaiting results", status: "awaiting",
      title: "Waiting for envelopes (well, emails)",
      blurb: "Results windows from early 2027. No decisions have been received for anything on this page.",
      goals: ["Wait for real decisions, and don't treat any plan as confirmed until it is.", "Choose between whatever options actually open up."],
      from: "2026-12-01", to: "2027-07-31",
      match: "result|decision|outcome|announcement",   // only timeline events whose title contains one of these words
      pathwayStatuses: ["in-progress", "planned"]
    },
    {
      id: "next", name: "Next chapter", label: "Planned", status: "planned",
      title: "The university transition",
      blurb: "Wherever it ends up being. This page will be rewritten once it's real.",
      goals: ["Start an environmental engineering path, or an interdisciplinary environmental and human studies one.", "One possible route: a Deerfield PG year, more SAT preparation and a retake, then selective US universities. Conditional, not confirmed."],
      from: "2027-08-01", to: "2028-07-31",
      pathwayStatuses: ["considering", "future"]
    },
    {
      id: "beyond", name: "Beyond", label: "Possible future", status: "future",
      title: "Long-term ambitions",
      blurb: "Somewhere in environmental engineering and sustainability. The details are still being written.",
      goals: ["Build the academic and personal capabilities needed to contribute to environmental sustainability.", "Keep combining the technical side with the human, social and behavioural side."],
      from: "2028-08-01", to: "2035-12-31",
      pathwayStatuses: ["future"]
    }
  ],

  /* ---------- 8. YEARLY EDITIONS ----------
     To add a year: copy one block, change the id/years, set ready: true.
  */
  editions: [
    {
      id: "2026-2027", years: "2026–2027", title: "Grade 12 · The beginning of the Almanac", ready: true,
      cover: "tedxHero",
      sections: {
        "Academic results": ["Four-semester CKM average (Grades 10–11): 93.84", "IELTS Academic 8.0 overall", "SAT 1120 (Nov 7, 2026), retake planned"],
        "Achievements so far": ["ISPO research competition: finalist & gold medal (Feb 2025)", "Nusantara Smart Competition: gold, Grade A (Oct 2024)", "TEDx Pribadi School speaker (May 2025)", "Silent Spring Summer Institute completed (Jul 2026)"],
        "Projects": ["Math-Sync Alpha Box (in development)", "ISPO English-learning game"],
        "University milestones": ["Kyoto iUP application submitted", "NUS and NTU applications in progress", "Tanoto–Deerfield assessments"],
        "Goals": ["Better time management", "Stronger academic writing", "More confidence speaking in class"],
        "Reflection": ["\"I am proud of my progress this semester. I have developed better understanding, improved my study habits, and became more confident in participating in class discussions.\""]
      }
    },
    { id: "2027-2028", years: "2027–2028", title: "The next chapter", ready: false, sections: {} },
    { id: "2028-2029", years: "2028–2029", title: "Future edition", ready: false, sections: {} }
  ],

  /* ---------- 9. REFLECTION (from my Semester 1 SLC) ---------- */
  reflection: {
    proudOf: "I am proud of my progress this semester. I have developed better understanding, improved my study habits, and became more confident in participating in class discussions.",
    strengths: [
      "Strong performance in Mathematics",
      "Good understanding in ICT and Science",
      "Consistent effort in most subjects",
      "Love working with groups on projects",
      "Open to feedback, and always try to improve"
    ],
    challenges: [
      "Time management",
      "Academic writing",
      "Confidence in speaking",
      "Focus during long tasks"
    ],
    goals: [
      { kind: "Academic goal", text: "Improve my understanding and performance in English, including participation and oral grades." },
      { kind: "Learning-habit goal", text: "Develop a consistent study routine and complete all assignments on time." },
      { kind: "Personal development", text: "Be more confident in class discussions and participate more in school activities." }
    ],
    commitments: [
      "Follow my study schedule",
      "Complete assignments on time",
      "Take responsibility for my learning"
    ],
    closing: "I will achieve my goals and dreams. Please be patient in my journey."
  }
};
