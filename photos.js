/* =====================================================================
   THE ARAFA ALMANAC — PHOTO SETTINGS
   ---------------------------------------------------------------------
   Every picture on the site comes from this one file.

   PART A (window.PHOTOS)  = the photo library. One entry per photograph.
   PART B (window.PHOTO_SLOTS) = which photo appears in which place.
   PART C (window.GALLERY) = which photos appear in the gallery, in order.

   Each photo can have:
     src       file in the assets folder, e.g. "assets/tedx.jpg"
               leave "" to show a designed "photo coming soon" placeholder
     alt       description for screen readers (describe what's in it)
     caption   text under the polaroid
     position  which part stays visible when cropped:
               "center center", "center top", "left center", "30% 20%" ...
     aspect    shape of the frame: "4/5" portrait, "3/2" landscape, "1/1" square
     frame     "polaroid" | "tape" | "plain" | "stamp"
     rotate    tilt in degrees, e.g. -3 or 2 (0 = straight)
     size      "s" | "m" | "l"   (only used where the layout allows)
     category  gallery category (School Life, Leadership, Projects,
               Volunteering, Competitions, Personal Moments)
     description  longer text shown in the enlarged view
     enabled   true / false  (false hides the photo without deleting it;
               slots fall back to a placeholder)
     usedIn    a note for you: where this photo currently appears
   ===================================================================== */

window.PHOTOS = {

  /* ---------- REAL PHOTOGRAPHS ---------- */
  tedxHero: {
    src: "assets/tedx.jpg",
    alt: "Arafa kneeling on the TEDx stage in a black blazer and red shirt, giving a thumbs-up",
    caption: "TEDx Pribadi School. Thumbs-up was not in the script.",
    position: "center 30%",
    aspect: "1/1", frame: "polaroid", rotate: -2.5, size: "l",
    category: "School Life",
    description: "Speaking at TEDx Pribadi School.",
    enabled: true,
    usedIn: "Homepage hero (main), 2026–2027 edition cover, gallery, TEDx achievement card"
  },

  tigerMascot: {
    src: "assets/tiger-mascot.jpg",
    alt: "A group of students in red uniforms posing with two tiger mascots at PRESTASI Fest",
    caption: "PRESTASI Fest. Two tigers, zero chill.",
    position: "center 35%",
    aspect: "3/2", frame: "tape", rotate: 3, size: "m",
    category: "School Life",
    description: "Group photo at PRESTASI Fest with the school's tiger mascot.",
    enabled: true,
    usedIn: "Homepage (secondary), About Me, gallery"
  },

  sillyFace: {
    src: "assets/silly.jpg",
    alt: "Arafa pulling a silly face at the camera, close up",
    caption: "Official portrait (do not use for scholarships).",
    position: "center 25%",
    aspect: "4/5", frame: "polaroid", rotate: 4, size: "s",
    category: "Personal Moments",
    description: "The face of someone who has just remembered an essay is due tonight.",
    enabled: true,
    usedIn: "About Me (field notes), gallery"
  },

  jakartaSkyline: {
    src: "assets/jakarta-skyline.jpg",
    alt: "Arafa seen from behind, looking out over the Jakarta skyline on a hazy day",
    caption: "Contemplating the haze. And the future.",
    position: "center center",
    aspect: "16/7", frame: "plain", rotate: 0, size: "l",
    category: "Personal Moments",
    description: "Looking out over the Jakarta skyline.",
    enabled: true,
    usedIn: "'Where could I end up?' banner, gallery"
  },

  withDad: {
    src: "assets/with-dad.jpg",
    alt: "Arafa pointing up at the sky next to Dad outside Sarinah in Jakarta at night",
    caption: "Me and Dad at Sarinah. I'm pointing at the future.",
    position: "center 30%",
    aspect: "4/5", frame: "polaroid", rotate: -3, size: "m",
    category: "Personal Moments",
    description: "Evening at Sarinah, Jakarta, with my dad.",
    enabled: true,
    usedIn: "About Me, gallery"
  },

  prestasiGroup: {
    src: "assets/PRESTASIfestGroupPhoto.jpeg",
    alt: "Students posing together with the school's tiger mascots at PRESTASI Fest",
    caption: "PRESTASI Fest. The tiger department was fully staffed.",
    position: "center center",
    aspect: "3/2", frame: "polaroid", rotate: -2, size: "m",
    category: "School Life",
    description: "A group photograph with students and the school's tiger mascots at PRESTASI Fest.",
    enabled: true,
    usedIn: "Gallery and school life archive"
  },

  /* ---------- PLACEHOLDERS (add a file and fill in src) ---------- */
  certIspo: {
    src: "", alt: "ISPO medal or certificate", caption: "ISPO gold, photo coming soon",
    position: "center center", aspect: "4/3", frame: "tape", rotate: -1.5, size: "s",
    category: "Competitions", description: "", enabled: true,
    usedIn: "ISPO achievement card"
  },
  certNusantara: {
    src: "", alt: "Nusantara Smart Competition medal or certificate", caption: "Gold medal photo coming soon",
    position: "center center", aspect: "4/3", frame: "tape", rotate: 1.5, size: "s",
    category: "Competitions", description: "", enabled: true,
    usedIn: "Nusantara Smart Competition card"
  },
  projectMathSync: {
    src: "", alt: "The Math-Sync Alpha Box device", caption: "Device photo coming soon",
    position: "center center", aspect: "4/3", frame: "plain", rotate: 0, size: "m",
    category: "Projects", description: "", enabled: true,
    usedIn: "Math-Sync Alpha Box project card"
  },
  projectIspo: {
    src: "", alt: "Screenshot of the English-learning game", caption: "Game screenshot coming soon",
    position: "center center", aspect: "4/3", frame: "plain", rotate: 0, size: "m",
    category: "Projects", description: "", enabled: true,
    usedIn: "ISPO English Research project card"
  },
  projectEnv: {
    src: "", alt: "Environmental fieldwork or event", caption: "Field photo coming soon",
    position: "center center", aspect: "4/3", frame: "plain", rotate: 0, size: "m",
    category: "Volunteering", description: "", enabled: true,
    usedIn: "Environmental interests project card"
  },
  osis: {
    src: "", alt: "OSIS student council", caption: "OSIS photo coming soon",
    position: "center center", aspect: "4/3", frame: "polaroid", rotate: -2, size: "m",
    category: "Leadership", description: "", enabled: true,
    usedIn: "Beyond the Classroom, gallery"
  },
  cleanup: {
    src: "", alt: "World Cleanup Day", caption: "World Cleanup Day photo coming soon",
    position: "center center", aspect: "4/3", frame: "polaroid", rotate: 2, size: "m",
    category: "Volunteering", description: "", enabled: true,
    usedIn: "Beyond the Classroom, gallery"
  },
  basketball: {
    src: "", alt: "Basketball team", caption: "Captain's photo coming soon",
    position: "center center", aspect: "4/3", frame: "polaroid", rotate: -1, size: "m",
    category: "School Life", description: "", enabled: true,
    usedIn: "Beyond the Classroom, gallery"
  }
};

/* ---------- PART B: WHERE EACH PHOTO APPEARS ----------
   Change the right-hand name to move a different photo into that spot.
   Example: to put the tiger on the homepage hero, write
     heroMain: "tigerMascot",
*/
window.PHOTO_SLOTS = {
  heroMain:      "tedxHero",       // big homepage photo
  heroSecondary: "tigerMascot",    // tilted homepage photo
  aboutMain:     "withDad",        // About Me, large polaroid
  aboutSecond:   "tigerMascot",    // About Me, taped photo
  aboutSilly:    "sillyFace",      // About Me, field notes card
  futureBanner:  "jakartaSkyline", // banner in "Where could I end up?"
  beyond1:       "osis",           // Beyond the Classroom collage
  beyond2:       "cleanup",
  beyond3:       "basketball"
};

/* ---------- PART C: THE GALLERY ----------
   List photo names in the order you want them. Remove a name to hide it.
   Placeholders (src: "") show as "coming soon" cards.
*/
window.GALLERY = [
   "tedxHero",
  "tigerMascot",
  "prestasiGroup",
  "withDad",
  "jakartaSkyline",
  "sillyFace",
  "osis",
  "cleanup",
  "basketball",
  "projectMathSync"
];
