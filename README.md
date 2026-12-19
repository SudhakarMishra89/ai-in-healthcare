# AI in Healthcare: Winter Workshop Series website

Static website for **AI in Healthcare**, the annual winter workshop-cum-training programme hosted by the
Department of Artificial Intelligence and the Department of Computer Science and Engineering, SVNIT Surat.
The current edition runs **4–8 January 2027** in hybrid format.

The site is plain HTML, CSS and a little JavaScript. There is no build step, framework or backend. It works on
GitHub Pages as it is, and you can open `index.html` straight from your computer to preview it.

---

## 1. What's in the folder

```
index.html                     ← all page content (search for "EDIT:" to find editable blocks)
css/styles.css                 ← design: colours, fonts, layout (colours are at the top, in :root)
js/main.js                     ← mobile menu, active-link highlight, registration countdown, footer year
assets/img/favicon.svg         ← site icon
assets/img/speakers/           ← speaker photographs (square JPGs)
assets/docs/                   ← downloadable programme flyer (PDF)
assets/fonts/                  ← self-hosted web fonts (Inter, Source Serif 4; SIL Open Font License)
.nojekyll                      ← tells GitHub Pages to serve the files as they are
Flyer_STTP-1.pdf               ← original flyer (source material; not linked from the site)
```

The page works without JavaScript. Scripts only add the conveniences listed above.

---

## 2. Preview locally

Double-click `index.html`, or open it in a browser with **File → Open**. To preview through a local web server
instead:

```bash
cd path/to/this/folder
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## 3. Deploy to GitHub Pages (exact steps)

### Option A: from the GitHub website (no command line)

1. Sign in at <https://github.com> and click **+ → New repository**.
2. Name it, for example `ai-in-healthcare`. Set it to **Public**. Do **not** add a README, .gitignore or licence.
   Click **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Drag in **everything inside this folder**: `index.html`, `README.md`, `.nojekyll`, and the `css`, `js` and
   `assets` folders. Keep the folder structure; drag the folders themselves, not only their contents.
   *Tip: `.nojekyll` is hidden on macOS and Linux. Press `Cmd+Shift+.` (macOS) or `Ctrl+H` (Linux) to show it.
   The site still works without it.*
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment → Source**, choose **Deploy from a branch**.
   Under **Branch**, choose `main` and folder `/ (root)`, then click **Save**.
7. Wait one or two minutes and refresh **Settings → Pages**. It shows the live address, for example
   `https://<your-username>.github.io/ai-in-healthcare/`.

### Option B: with git on the command line

```bash
cd /path/to/this/folder
git init
git add .
git commit -m "AI in Healthcare workshop website"
git branch -M main
git remote add origin https://github.com/<your-username>/ai-in-healthcare.git
git push -u origin main
```

Then do step 6 above (**Settings → Pages → Deploy from a branch → `main` / root → Save**).

### Publishing later changes

- **Website:** open the file on GitHub, click the pencil icon, edit, then **Commit changes**. To replace an
  image, open its folder (e.g. `assets/img/speakers`) and choose **Add file → Upload files**, using the same
  file name.
- **Command line:** `git add . && git commit -m "Describe the change" && git push`

The live site updates about a minute after each commit. If you still see the old version, hard-refresh with
`Ctrl+Shift+R` (or `Cmd+Shift+R` on a Mac).

### Optional: custom domain

In **Settings → Pages → Custom domain**, enter the domain (for example `aihealthcare.example.ac.in`) and save.
Then ask whoever manages the domain's DNS to add a `CNAME` record pointing to `<your-username>.github.io`.
Turn on **Enforce HTTPS** once it becomes available.

---

## 4. Common edits

Every block in `index.html` that you are likely to change is marked with an `EDIT:` comment. Use your editor's
search (Ctrl+F) to jump between them.

### 4.1 Replace a speaker photo or add a missing one

1. Prepare a **square** photo, about **400 × 400 px**, as a JPG under ~60 KB. Use only a photo that the speaker
   or their institution has approved.
2. Name it after the speaker in lowercase with hyphens, e.g. `pragathi-balasubramani.jpg`, and put it in
   `assets/img/speakers/`.
3. **Replacing an existing photo:** use the same file name. Nothing else needs to change.
4. **Replacing the placeholder** (currently on Prof. Pragathi P. Balasubramani's card): in `index.html`, find

   ```html
   <div class="speaker-photo is-placeholder" role="img" aria-label="Placeholder: ...">
     <span class="initials" aria-hidden="true">PB</span>
     <span class="placeholder-label" aria-hidden="true">Photo to be added</span>
   </div>
   ```

   and replace the whole block with

   ```html
   <div class="speaker-photo">
     <img src="assets/img/speakers/pragathi-balasubramani.jpg" alt="Portrait of Prof. Pragathi P. Balasubramani"
          width="400" height="400" loading="lazy" decoding="async">
   </div>
   ```

   Also update the HTML comment above the card to record where the photo came from.

### 4.2 Add a speaker

In the **SPEAKERS** section, copy one complete `<li class="speaker-card"> … </li>` block, paste it **above** the
"More speakers to be announced" card, and edit:

```html
<!-- Photo source: (official page the photo came from) -->
<li class="speaker-card">
  <div class="speaker-photo">
    <img src="assets/img/speakers/firstname-lastname.jpg" alt="Portrait of Prof. Firstname Lastname"
         width="400" height="400" loading="lazy" decoding="async">
  </div>
  <div class="speaker-body">
    <h3>Prof. Firstname Lastname</h3>
    <p class="speaker-affil">Department, Institution</p>
    <p class="speaker-bio">Two or three factual sentences taken from the official profile.</p>
    <p class="speaker-links">
      <a href="https://official-profile-url">Institution profile<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h7v7M13 3L4 12"/></svg></a>
    </p>
  </div>
</li>
```

If there is no approved photo yet, use the placeholder block from 4.1 and change the initials and the name in
`aria-label`. When the speaker list is final, delete the "More speakers to be announced" card.

### 4.3 Update dates

Dates appear in several places. Search `index.html` for `2027` and `2026` and update each one:

| Where | What to change |
|---|---|
| `<title>` and the `description` / `og:` meta tags (top of file) | Edition year and dates |
| JSON-LD block (`"startDate"`, `"endDate"`) | ISO dates, e.g. `2028-01-03` |
| HERO: eyebrow (`2027 Edition`) and the date line | Edition label and dates, including the `datetime="…"` attributes |
| HERO: `#reg-status` | `data-deadline="2026-12-25T23:59:59+05:30"`, `data-deadline-label` and the fallback text |
| KEY FACTS strip | "4–8 January 2027" |
| SCHEDULE: intro line and the five day cards | Dates, weekdays and `datetime` attributes |
| REGISTRATION: heading ("Join the 2027 edition") and **Important dates** list | All three rows |
| FOOTER: last line | Edition and dates |

The registration status line works itself out from `data-deadline`. Before the deadline it reads "Registration
open — closes … (N days left)"; after the deadline it reads "Registration closed on …". Keep the `+05:30`
suffix so the deadline is in Indian Standard Time.

### 4.4 Publish the schedule

In the **SCHEDULE** section:

1. Delete the `<div class="schedule-notice"> … </div>` block ("will be announced soon").
2. In each day card, replace `<span class="pending">To be announced</span>` with a one-line summary of the day,
   or delete the whole `<ol class="days"> … </ol>` list if you prefer only the table.
3. Find the comment **PUBLISHED SCHEDULE TEMPLATE**. Remove the `<!--` line above the `<div class="table-scroll">`
   and the `-->` line after it, then add one row per session:

   ```html
   <tr><td>Mon 4 Jan</td><td>10:00–11:30</td><td>Session title</td><td>Speaker name</td></tr>
   ```

4. In the SPEAKERS section intro, you can delete "Session topics and timings will be announced with the schedule."

The schedule notice also says venue and online joining details are still to come. When you publish those,
add them to the schedule section (or the registration section) and remove that sentence.

### 4.5 Fees, registration form and contact details

- **Fees:** REGISTRATION → `fee-table`. Also update the `"price"` values in the JSON-LD block.
- **Form link:** search for `forms.gle` (in the header button, hero, registration card, footer and JSON-LD) and
  replace every occurrence.
- **Payment details** are copied exactly from the flyer and sit inside a collapsible
  `<details class="payment">` block. To remove them, delete that block.
- **Organising committee and contacts:** ORGANISERS section.

### 4.6 Preparing the next edition (checklist)

1. Copy the current site to an archive folder first if you want to keep it online, e.g. `2027/index.html`,
   and adjust its asset paths to `../css/…`, `../assets/…`.
2. Update every date (section 4.3), the edition label and the form link.
3. Review themes, speakers, fees, eligibility and the committee against the new flyer.
4. Put the "To be announced" schedule notice and the "More speakers" card back as needed.
5. Replace `assets/docs/AI-in-Healthcare-STTP-2027-flyer.pdf` with the new flyer and update the links that
   point to it (registration payment block and footer).

---

## 5. Design notes

- **Colours** are CSS variables at the top of `css/styles.css` (`--navy-900`, `--blue-600`, `--lime-400`, …).
  Change them there and the whole site follows.
- **Fonts:** headings use Source Serif 4 and body text uses Inter. Both are self-hosted, so pages make no
  requests to Google.
- **Accessibility:** skip link, semantic landmarks and headings, visible keyboard focus, a menu button with
  `aria-expanded` (Escape closes it), alt text on every photo, a labelled placeholder, and support for
  `prefers-reduced-motion`.
- **Performance:** no frameworks and no external requests apart from the links. The whole site, flyer included,
  is under 1 MB.

---

## 6. Content sources and items to confirm

The flyer (`Flyer_STTP-1.pdf`) is the source for the programme overview, themes, dates, fees, eligibility,
registration, payment details, contacts and the organising committee. Speaker bios are short summaries of the
official pages below; no talk titles or session assignments have been invented.

| Speaker | Profile used | Photo |
|---|---|---|
| Prof. Pragathi P. Balasubramani | <https://iitk.ac.in/pragathi-p-balasubramani>, <https://sites.google.com/site/pragathipriyadharsini/> | **Placeholder.** The IIT Kanpur page shows only a generic image. |
| Prof. Varun Dutt | <https://faculty.iitmandi.ac.in/~varun/> | From the IIT Mandi faculty page (low resolution, 144 px; ask for a larger one) |
| Prof. Supratim Ray | <https://cns.iisc.ac.in/people/supratim-ray/> | From the IISc CNS faculty page |
| Prof. Dipanjan Roy | <https://iitj.ac.in/People/Profile/fe997eee-5f46-4971-926c-5bf3a32f506f> | From the IIT Jodhpur profile page |
| Dr. Manish Kumar Bajpai | <https://erp.nitw.ac.in/ext/profile/cs-mkbajpai> | From the NIT Warangal profile page |

**Please confirm before going live:**

- The photos come from public institutional pages. Ask speakers to approve them, or to send preferred photos.
- Prof. Dipanjan Roy's affiliation (IIT Jodhpur) was not in the brief. It comes from his current IIT Jodhpur
  profile.
- The payment remark on the flyer reads "STTP Code Registration Fee". "STTP Code" may be a placeholder for an
  actual code. The site reproduces it word for word.
- The flyer does not give a department for Dr. Vishesh P. Gaikwad, so the site shows none.
- Still pending, and marked as such on the site: additional speakers, the day-wise schedule and session timings,
  venue and online joining details, and the internship proposal submission format and deadline.
