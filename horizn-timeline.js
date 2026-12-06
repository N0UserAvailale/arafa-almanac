/* =====================================================================
   THE ROAD AHEAD — public timeline, curated from the HORIZN export
   ---------------------------------------------------------------------
   Source: HORIZN JSON export, snapshot of 6 December 2026.
   Private notes, checklists, fees, internal IDs and strategy notes were
   NOT copied. Only titles, dates and categories are used.

   Changes made on purpose:
   - SAT date corrected to 2026-11-07 (HORIZN had a wrong range).
   - Türkiye Bursları and the Toronto Lester B. Pearson Scholarship are
     shown as scholarships.
   - The empty placeholder "New event" was left out.
   - Items with date conflicts carry  review: "..."  so they show a flag.

   Fields:
     title     public name
     category  "University" | "Scholarship" | "Exam" | "Milestone" | "Project"
     start     "YYYY-MM-DD"
     end       "YYYY-MM-DD" or "" for a single day
     status    what HORIZN said: "Completed" | "In Progress" | "Upcoming" | "Considering"
     approx    true if the date is approximate
     review    a short note if something needs checking (shown as a flag)
     result    optional public result text

   The site compares dates with today, so an event whose dates have passed
   is never shown as "upcoming". Update "status" when things finish.
   ===================================================================== */

window.HORIZN_SNAPSHOT = "2026-12-06";
window.HORIZN_URL = "https://horizntrack.netlify.app/";

window.HORIZN_EVENTS = [
  { title: "SAT", category: "Exam", start: "2026-11-07", end: "", status: "Completed",
    result: "1120 composite (540 Reading & Writing, 580 Math)" },

  { title: "Kyoto iUP — application", category: "University", start: "2026-11-02", end: "2026-12-03", status: "Completed" },
  { title: "NTU undergraduate admissions", category: "University", start: "2026-10-15", end: "2027-01-20", status: "In Progress" },
  { title: "Beasiswa Garuda", category: "Scholarship", start: "2026-10-11", end: "2027-01-04", status: "In Progress" },
  { title: "National University of Singapore (NUS)", category: "University", start: "2026-12-03", end: "2027-02-23", status: "In Progress" },

  { title: "Tanoto–Deerfield bootcamp: two-week break", category: "Milestone", start: "2026-12-03", end: "2026-12-17", status: "Upcoming",
    review: "HORIZN's dates (3–17 Dec) differ from its imported note (5–19 Dec)." },
  { title: "Tanoto–Deerfield Assessment 2 (final panel & readiness review)", category: "Milestone", start: "2026-12-04", end: "2026-12-15", status: "Upcoming" },
  { title: "Ritsumeikan University — ISSE", category: "University", start: "2026-12-05", end: "2027-01-10", status: "Upcoming" },
  { title: "Tanoto–Deerfield: submit updated IELTS & SAT scores", category: "Milestone", start: "2026-12-20", end: "", status: "Upcoming" },
  { title: "Tanoto–Deerfield: announcement of 3–5 recommended students", category: "Milestone", start: "2026-12-21", end: "", status: "Upcoming" },
  { title: "Deerfield Academy — regular application window", category: "University", start: "2026-12-21", end: "2027-01-15", status: "Upcoming" },

  { title: "Romania Government Scholarship (MFA)", category: "Scholarship", start: "2027-01-01", end: "2027-03-15", status: "Upcoming" },
  { title: "Stipendium Hungaricum (Hungary)", category: "Scholarship", start: "2027-01-01", end: "2027-01-31", status: "Upcoming" },
  { title: "Mitsui-Bussan Scholarship — application", category: "Scholarship", start: "2027-01-01", end: "2027-02-28", status: "Upcoming" },
  { title: "Brunei Darussalam Government Scholarship (BDGS)", category: "Scholarship", start: "2027-01-01", end: "2027-02-15", status: "Upcoming",
    review: "HORIZN lists a results date (16 Jan 2027) before the window closes. Check the official dates." },
  { title: "Türkiye Bursları", category: "Scholarship", start: "2027-01-10", end: "2027-02-20", status: "Upcoming",
    review: "HORIZN's interview and result dates (4 and 8 Jan 2027) fall before this window, so they're not shown. Check the official dates." },

  { title: "Kyoto iUP — first results", category: "Milestone", start: "2027-02-05", end: "", status: "Upcoming" },
  { title: "Kyoto iUP — interview & tests", category: "University", start: "2027-03-01", end: "2027-03-16", status: "Upcoming" },
  { title: "NTU — admissions outcomes begin", category: "Milestone", start: "2027-03-01", end: "2027-03-02", status: "Upcoming" },
  { title: "Deerfield Academy — admission decisions", category: "Milestone", start: "2027-03-10", end: "", status: "Upcoming" },
  { title: "SAT retake", category: "Exam", start: "2027-03-13", end: "", status: "Upcoming" },
  { title: "SAT March scores released", category: "Exam", start: "2027-03-26", end: "2027-03-27", status: "Upcoming" },

  { title: "MEXT Gakubu (Undergraduate)", category: "Scholarship", start: "2027-04-01", end: "2027-04-20", status: "Considering" },
  { title: "Kyoto iUP — final results", category: "Milestone", start: "2027-04-05", end: "", status: "Upcoming", approx: true },
  { title: "MEXT Kosen", category: "Scholarship", start: "2027-04-15", end: "2027-05-15", status: "Upcoming" },
  { title: "Mitsui-Bussan Scholarship — selection", category: "Scholarship", start: "2027-04-15", end: "2027-06-30", status: "Upcoming" },
  { title: "Kyoto iUP — my final decision", category: "Milestone", start: "2027-05-05", end: "", status: "Upcoming", approx: true },
  { title: "Kazakhstan Government Scholarship", category: "Scholarship", start: "2027-05-05", end: "2027-05-31", status: "Upcoming" },
  { title: "FRF Scholarship for Studying in Japan", category: "Scholarship", start: "2027-06-01", end: "2027-08-15", status: "Upcoming" },
  { title: "Romania MFA results", category: "Milestone", start: "2027-07-01", end: "", status: "Upcoming" },

  { title: "University of Toronto — Lester B. Pearson Scholarship", category: "Scholarship", start: "2027-10-02", end: "2027-10-16", status: "Upcoming" }
];
