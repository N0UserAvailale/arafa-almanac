# How to update The Arafa Almanac

You never need to touch the design to change what the site says. Everything you'll normally edit lives in **three files**:

| File | What's in it |
|---|---|
| `data.js` | Words and numbers: profile, grades, tests, achievements, activities, projects, university pathways, phases, yearly editions, reflection |
| `photos.js` | Every photo: file name, caption, crop, frame, where it appears, the gallery |
| `horizn-timeline.js` | "The Road Ahead" timeline (curated from HORIZN) |

You can leave `index.html`, `styles.css` and `app.js` alone.

### Three golden rules

1. Text goes **inside quote marks**: `"like this"`. If your text has a `"` in it, write `\"` instead.
2. Items in a list are separated by **commas**. Missing or extra commas are the #1 cause of a blank page.
3. After saving, **open `index.html` in your browser and refresh**. If a section goes blank, you probably broke a comma or quote mark in the last thing you edited. Undo it and try again.

### "PENDING" and the red "to be added" stamps

If a field is empty or its text starts with `PENDING`, the site shows a small red **"to be added"** stamp instead of making something up. To remove a stamp, fill in the field (for example `programme: ""` → `programme: "Environmental Engineering"`).

---

## 1. Update IELTS or SAT results

Open `data.js`, find `tests:`. Each test looks like this:

```js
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
  mood: "sweating",            // "sweating" = worried tiger, "proud" = happy tiger
  joke: "The tiger has seen the score. The tiger is booking a retake."
}
```

After a retake: change `score`, the `parts`, `date`, and change `note`. If you're happy with it, set `mood: "proud"` and the tiger stops sweating.

## 2. Add new semester grades

In `data.js`, find `semesters:` and add a line at the end:

```js
{ label: "G12 · S1", long: "Grade 12, Semester 1", score: 94.25 },
```

The chart and the average update automatically. (The big number says "four-semester average" in `index.html`; if you add more semesters, change that wording in `index.html`, search for `Four-semester average`.)

Subject-by-subject scores live in `subjectScores:`. Each semester is one line, with the same label as in `semesters`. To add Grade 12, add a new line:

```js
"G12 · S1": { "Mathematics": 95, "English": 97, "Physics": 94 },
```

The subject chart gets a new "G12 · S1" button automatically, and the "Average" view includes it.

## 3. Add achievements

In `data.js`, find `achievements:` and copy one line:

```js
{ title: "Name of the competition", award: "Gold medal", medal: "gold", category: "Competition", date: "2026-08-15", org: "Organiser name", details: "One or two sentences.", photo: "" },
```

- `medal`: `"gold"`, `"silver"`, `"bronze"` or `""`
- `category`: anything you like. New categories automatically get a filter button.
- `date`: `"YYYY-MM-DD"` (or `"YYYY-MM"`). Visitors can sort newest or oldest first. Undated items go at the end.
- `photo`: a photo name from `photos.js` (optional).
- Leave `org` or `details` as `""` if you don't have them. Empty fields are simply hidden.

## 4. Add photographs

See **Managing My Photographs** below.

## 5. Update university application statuses

In `data.js`, find `pathways:`. Each one has a `status`:

| status | Shown as |
|---|---|
| `"completed"` | Completed |
| `"in-progress"` | In progress |
| `"planned"` | Planned |
| `"considering"` | Considering |
| `"future"` | Future possibility |

Also fill in `programme`, `why` (why you're interested), `milestones` (a list) and `next` (next steps). To add a new country/region, add it to `regions:` with rough `lat`/`lon` coordinates (look them up on Google Maps) and it appears on the map.

> Only write "accepted" or "awarded" in `statusNote` when it's actually true.

## 6. Update HORIZN timeline events

Open `horizn-timeline.js`. Each event:

```js
{ title: "SAT retake", category: "Exam", start: "2027-03-13", end: "", status: "Upcoming" },
```

- `category`: `"University"`, `"Scholarship"`, `"Exam"`, `"Milestone"` or `"Project"`
- `start` / `end`: `"YYYY-MM-DD"`. Leave `end: ""` for one-day events.
- `status`: `"Completed"`, `"In Progress"`, `"Upcoming"` or `"Considering"`
- Optional: `result: "..."`, `approx: true`, `review: "what needs checking"`

The site compares dates with today. If an event's dates have passed and it isn't marked `"Completed"`, it shows **"Date passed · check status"**, so nothing old ever looks upcoming. When something finishes, set `status: "Completed"`.

**Never paste private notes, checklists, fees or strategy into this file.** It's public.

When you export a fresh JSON from HORIZN, don't paste it in directly. Copy over only the title, category, dates and status of each event.

Also update `window.HORIZN_SNAPSHOT = "2026-12-06";` to the new export date.

## 7. Add new milestones

A milestone is just a timeline event with `category: "Milestone"` (step 6). If it belongs to a university/scholarship, also add a line to that pathway's `milestones` list in `data.js`.

## 8. Add a new yearly edition

In `data.js`, find `editions:`. To start 2027–2028, change its block to:

```js
{
  id: "2027-2028", years: "2027–2028", title: "The next chapter", ready: true,
  cover: "tedxHero",                     // any photo name from photos.js
  sections: {
    "Academic results": ["...", "..."],
    "Achievements": ["..."],
    "Photographs": ["..."],
    "Projects": ["..."],
    "University milestones": ["..."],
    "Goals": ["..."],
    "Reflection": ["..."]
  }
},
```

You can add or rename sections freely. To add 2029–2030, copy the last block and change the years. `ready: false` shows the "coming soon" page.

## 9. Change phase-selector content

In `data.js`, find `phases:`. For each phase you can change `title`, `blurb`, `goals`, the `status` (`"current"`, `"in-progress"`, `"awaiting"`, `"planned"`, `"future"`), the date range `from`/`to` (timeline events in that range appear automatically) and `pathwayStatuses` (which pathways are listed). When your real "Present" moves on (e.g. you start university), update the `status` values so the right phase is "current".

## 10. Publish changes through GitHub

**First time (set up GitHub Pages):**

1. Sign in at github.com and click **New repository**. Name it, for example, `arafa-almanac`. Make it **Public** (GitHub Pages on free accounts needs public repos).
2. Click **uploading an existing file**. Drag in *everything inside* the `arafa-almanac` folder (`index.html`, `styles.css`, `app.js`, `data.js`, `photos.js`, `horizn-timeline.js`, `HOW_TO_UPDATE.md` and the `assets` folder). Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**. Click **Save**.
4. Wait 1–2 minutes. Your site will be at `https://YOUR-USERNAME.github.io/arafa-almanac/`.

**Every update after that:**

1. Open the repository on github.com.
2. Click the file you want to change (e.g. `data.js`), then the ✏️ pencil icon.
3. Make the change, click **Commit changes**.
4. For new photos: open the `assets` folder → **Add file → Upload files**.
5. Wait a minute and refresh your site.

Tip: test changes on your own computer first by double-clicking `index.html`.

---

# Managing My Photographs

All photos are controlled from `photos.js`. The design never needs to change.

### 1. Where to put new image files

Put them in the `assets` folder. Use simple names: lowercase, no spaces (`osis-2026.jpg`, not `IMG 4421 (final).JPEG`). JPG is best. Keep files under ~500 KB (resize to about 1600px wide) so the site stays fast.

### 2. Replace an existing image

Upload the new file to `assets`, then in `photos.js` change its `src`:

```js
osis: {
  src: "assets/osis-2026.jpg",   // was ""
  ...
```

A photo with `src: ""` shows the striped "Photo coming soon" placeholder. Filling in `src` replaces it with your photo, at the same size and place.

### 3. Change image positioning (cropping)

If your face is cut off, change `position`:

```js
position: "center top",     // keep the top of the picture
position: "center 30%",     // 30% down from the top
position: "left center",    // keep the left side
```

Change the frame shape with `aspect`: `"4/5"` (portrait), `"1/1"` (square), `"3/2"` or `"16/9"` (landscape).

Other options:

- `frame`: `"polaroid"`, `"tape"` (washi tape corners), `"plain"`, `"stamp"` (postage-stamp edges)
- `rotate`: tilt in degrees, e.g. `-3`, `2`, `0`
- `size`: `"s"`, `"m"`, `"l"`

### 4. Change captions

Edit `caption` (shown under the photo) and `description` (shown in the enlarged view). Update `alt` too: it describes the photo for people using screen readers.

### 5. Move a photo to another section

Scroll to `window.PHOTO_SLOTS` in `photos.js`:

```js
window.PHOTO_SLOTS = {
  heroMain:      "tedxHero",       // big homepage photo
  heroSecondary: "tigerMascot",    // tilted homepage photo
  aboutMain:     "withDad",
  ...
};
```

Change the name on the right. For example, to make the tiger photo the main homepage photo, write `heroMain: "tigerMascot",`.

Photos on achievement cards and project cards are set by the `photo:` field of that card in `data.js`.

### 6. Add new gallery photographs

1. Add the photo to the library at the top of `photos.js` (copy an existing block, give it a new name like `readingCamp:`).
2. Give it a `category`: School Life, Leadership, Projects, Volunteering, Competitions or Personal Moments. A new category automatically gets a filter button.
3. Add its name to `window.GALLERY` at the bottom, in the position you want.

### 7. Disable an image without deleting it

Set `enabled: false`. It disappears from the gallery, and any spot that used it shows a placeholder instead. Set it back to `true` to bring it back.

---

## File map

```
arafa-almanac/
├─ index.html            page structure (rarely edited)
├─ styles.css            design (rarely edited)
├─ app.js                interactions (rarely edited)
├─ data.js               ← your content
├─ photos.js             ← your photos
├─ horizn-timeline.js    ← your public timeline
├─ HOW_TO_UPDATE.md      this guide
└─ assets/               image files
```
