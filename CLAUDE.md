# Claude Code Instructions for Resume Project

This file provides context for Claude Code (or other AI assistants) when editing this resume system.

## Project Overview

This is a JavaScript-powered resume website for John Escobedo. Resume data lives in a single JSON file and is rendered dynamically by multiple HTML pages for different output formats.

## Architecture

### Single Source of Truth
All resume content is stored in `js/resumeJSON.js`. Never hardcode resume content in HTML files.

### Configuration
Default view settings are in `js/resume-config.js`:
- `defaultProfile` - Which profile to use when no `?profile=` param is specified (default: `"qa-lead"`)
- `defaultWorkHistoryYears` - Fallback years of full-detail work history (default: 15, but overridden by profile)
- `maxYearsThreshold` - Years value that means "show all" (default: 50)

Each profile uses the **additive history model**:
- `workHistoryYears` - X years of full-detail Professional Experience
- `additionalHistoryYears` - Y MORE years beyond X as condensed Additional Experience
- Total visible history = X + Y
- Set `additionalHistoryYears` to `null` to disable condensing (all jobs shown full)
- `hideAdditionalDates: true` drops the years from the condensed rows (used by `instructor`)

### Not Looking Overqualified
The job-hunting profiles deliberately avoid signs of age and over-seniority. Keep it that way when editing, but never delete content to do it: `all` shows every job, school and date, and bullets or summaries taken off the resume move to the job's `retired` block
- School dates print only on `all` (`showAllDates`). `education` entries with `tags` show only on matching profiles; untagged ones show everywhere
- Summaries give no number of years ("Experienced", not "18+ years"), and headlines and summaries leave out "Senior" (real job titles keep it)
- QA-type profiles show about 15 years in total
- A job reads the same on every profile, `all` included: same title, summary and bullets. Profiles choose which jobs appear, never which bullets. Text taken off the resume moves to the job's `retired` block (`retired.highlights`, `retired.summary`), which no page renders and exists only so nothing is lost
- `hideStartDate: true` on a job prints its date as just "Present", except on `all`
- `client` on a staffing-agency job adds the client to its condensed row ("Luna Data Solutions for RetailMeNot"), so two contracts through one agency read as different jobs

### Shared Utilities
Common functions live in `js/resume-utils.js`:
- `getQueryParams()` - Parse URL query parameters (`years`, `additional`, `profile`, `format`)
- `getActiveProfile()` - Get active profile config from URL or default
- `getSummary()` - Get profile-specific summary text
- `getLabel()` - Get profile-specific label/title text
- `getProfileTags()` - Get the tags array for a profile from config
- `filterWorkByProfile()` - Filter jobs by tag overlap with profile's tags array
- `filterWorkByYears()` - Filter jobs by date range
- `filterEducationByProfile()` - Filter schools by tag overlap; untagged schools always show
- `filterSkillsByProfile()` - Filter skill categories by tag overlap with profile's tags array
- `partitionJobs()` - Split jobs into recent (full detail) and earlier (condensed)
- `oxfordComma()` - Format arrays as sentences
- `formatDate()` - Format date strings
- `applyFilters()` - Apply all filters to resume data

### Page-Specific Renderers
- `js/main.js` - Renders styled resume for `index.html`
- `js/app-geeksi.js` - Renders Bootstrap version (uses jQuery, standalone)
- Inline scripts in `plaintextresume.html` and `workhistory.html`

## Key Conventions

### Section Headers (ATS-Standard)
The styled resume uses standard section headers for ATS compatibility:
- **Skills** - Skill categories with keyword tags
- **Professional Experience** - Recent work history with full details
- **Additional Experience** - Condensed older jobs, expandable on click (when profile active)
- **Education** - Schools and training

### Additional Experience (Expandable)
Jobs in the "Additional Experience" section are displayed as condensed one-liners but can be clicked to expand and show full details:
- Click a job to expand/collapse its summary and highlights
- Expand icon (`+`/`−`) indicates interactive state
- Print view keeps jobs condensed (no expand functionality)

### Download Buttons
`index.html` shows a **Download PDF / Print** bar under the header, wired by `updateDownloadActions()` in `js/main.js`. Recruiters should never need to find Ctrl+P.
- The download link points at the pre-generated `files/autoresumes/EscobedoJohn_<profile>.pdf` for the profile currently on screen. That file is made by `npm run resumes` from this same page under the same `@media print` CSS, so it is the print view
- **PDF only, no Word.** `html-to-docx` laid the resume out too badly to send anyone, so DOCX generation was removed entirely rather than left to rot. `files/` still holds manual `.docx` exports. Restoring it means bringing back both the generator's DOCX branch and the DOM flattening it needed (see git history for `generate-resumes.js`)
- The `download` attribute renames the file for the recruiter, e.g. `John Escobedo - QA & UAT Test Lead.pdf`, using the label text before the first `|`
- A view built with `?years=`, `?additional=` or `?format=`, or an unknown `?profile=`, has no matching generated file. Those cases hide the download link and promote the Print button to "Print / Save as PDF"
- The bar is hidden by `@media print`, so it never reaches the generated PDF
- **The buttons are only as current as the last `npm run resumes`.** Re-run it after editing `resumeJSON.js` or `resume-config.js`, or the buttons hand out a stale resume

### Dynamic Page Title
The browser tab title (`<title>`) is set dynamically based on the active profile:
- Format: `Name - Label` (e.g., "John Escobedo - QA Lead")
- Plain text page adds "(Plain Text)" suffix
- Label comes from `labelVariants` in resumeJSON based on profile's `labelKey`

### Job Header Order (ATS-Standard)
Each job entry displays in this order for optimal ATS parsing:
1. **Job Title** (most prominent, as `<h3>`)
2. **Company Name | Location**
3. **Date Range**

### Resume Data Format
The `resumeJSON` object follows a modified JSON Resume schema:
- `basics` - Name, contact info, summary
- `work` - Array of job objects (includes `tags` array for filtering)
- `education` - Array of school objects
- `skills` - Array of skill category objects
- `languages` - Array of language objects

### Profile Tags
Each profile in `resume-config.js` has a `tags` array listing which tags it includes. Jobs and skills appear in a profile if any of their tags overlap with the profile's tags array. The `"all"` profile shows everything regardless of tags.

Tag vocabulary: `qa-lead`, `qa-ai`, `business-analyst`, `instructor`, `event-host`, `customer-service`, `design`, `security`, `administrative`, `product-owner` (jobs where the work was deciding what done meant and whether to ship, plus personal products owned end to end), `accessibility` (marks the Section 508 / Deaf-community roles; the `accessibility` profile pairs it with `qa-lead` and uses `skillOrder` to put Accessibility & Inclusion first)

### Job Tags
Each job in `work` array should have a `tags` array for filtering:
```javascript
{
  name: "Company",
  tags: ["qa-lead", "business-analyst"]
}
```

### Highlight Groups
In job highlights, a leading space character starts a new `<ul>` group:
```javascript
highlights: [
  "First bullet",
  "Second bullet",
  " Third bullet starts new group", // Note leading space
  "Fourth bullet in new group"
]
```

### Date Format
Dates use `YYYY-MM-DD` format. Omit `endDate` for current positions.

## Common Tasks

### Adding a New Job
1. Edit `js/resumeJSON.js`
2. Add job object to beginning of `work` array (newest first)
3. Include appropriate `tags` for filtering
4. Test with `?years=1` to see only recent jobs
5. Run `npm run resumes` so the download buttons serve the new content

### Changing Default View Settings
Edit `js/resume-config.js` to change what appears by default (no URL params):
- `defaultWorkHistoryYears: 15` - Years of full-detail work history
- Profile `workHistoryYears` - Override per profile (Professional Experience section)
- Profile `additionalHistoryYears` - Additional condensed years beyond work history (Additional Experience section)

URL parameters:
- `?profile=qa-lead` - Select a predefined profile
- `?years=10` - Override work history years (full-detail window)
- `?additional=5` - Override additional condensed years beyond work history
- Total visible = years + additional

### Adding a New Skill Category
1. Edit `js/resumeJSON.js`
2. Add object to `skills` array with `name`, `tags`, and `keywords` array
3. Set `keywordLimit: 0` so every keyword renders (otherwise list format truncates to 4 and tags format to 6)
4. Keep each keyword in exactly one category, and keep the visible category count even for every profile (skills render in a two-column grid)

### Adding a New Tag
1. Add tag to job's `tags` array in `js/resumeJSON.js`
2. For visual timeline color coding, add CSS class in `workhistory.html`

## File Dependencies

```
index.html
├── js/resumeJSON.js
├── js/resume-config.js
├── js/resume-utils.js
├── js/main.js
└── css/style.css

plaintextresume.html
├── js/resumeJSON.js
├── js/resume-config.js
└── js/resume-utils.js

customize.html
├── js/resumeJSON.js
└── js/resume-config.js

workhistory.html
└── js/resumeJSON.js

about.html
└── css/style.css

geeksiresume.html
├── js/resumeJSON.js
├── js/app-geeksi.js (jQuery-based, standalone)
└── css/resumeboot4.css
```

## Hosting

GitHub Pages serves the root of `master` at https://www.johnescobedo.com. DNS is managed at IONOS.
- `CNAME` sets the custom domain. Deleting or renaming it takes the site off that address
- Pushing to `master` deploys
- The address is also printed in every PDF footer, from the `@media print` block in `css/style.css`. Changing it means re-running `npm run resumes`

## Testing Changes

1. Open `index.html` in browser
2. Test filters with query params: `?years=5`, `?profile=all`
3. Check `plaintextresume.html` renders correctly
4. Verify `customize.html` shows all tags and skills
5. Use Print Preview (Ctrl+P) to verify ATS-friendly PDF output
6. Run `npm run breaks` to see where every generated PDF breaks across pages (`npm run resumes` runs it for you and fails on a bad break)

## Print/PDF Output (ATS-Optimized)

The `@media print` styles in `css/style.css` optimize PDF output for ATS parsing:
- **Single-column layout** - Forces all grids to single column for correct reading order
- **Left-aligned content** - Contact info and dates align left, not right
- **Skills as text** - Converts skill pills to comma-separated inline text
- **Black text** - All colors forced to black for reliable extraction
- **Compact spacing** - Tighter margins for efficient page use
- **Page-break control** - Job headers, summaries, bullets, condensed rows, and schools carry `break-inside: avoid`, a header never ends a page without its summary, and the Education section plus the footer URL move as one block. Do not rely on `orphans`/`widows` alone: Chrome ignores them whenever a box's own bottom padding is what overflows, and splits the paragraph anyway
- **No job separator lines** - A job that opens a page would otherwise start with a stray rule
- **Single-line condensed rows** - Additional Experience rows print as one line each so text extractors read title, employer, and dates together instead of column by column

`npm run breaks` (alias for `node check-page-breaks.js`) reads every PDF in `files/autoresumes/` back through `pdftotext`, prints the lines on either side of every page break, and exits non-zero on a stranded or split job header, a split school entry, a paragraph or bullet split mid-sentence, a stranded section heading, or a last page holding only the footer URL. `npm run resumes` runs it after generating and the pre-commit hook runs it on staged PDFs. Pass profile keys to limit it, `--quiet` to see only the breaks that fail, or `--dir <folder>` for other PDFs. It needs `pdftotext` (poppler); Git for Windows ships it in `mingw64/bin`, and `PDFTOTEXT=<path>` overrides the lookup.

## Generated Resume Files

`npm run resumes` (alias for `node generate-resumes.js`) renders `index.html?profile=<key>` for every profile in `resume-config.js` through headless Chrome and writes `files/autoresumes/EscobedoJohn_<profile>.pdf`. Pass profile keys to limit the run, e.g. `node generate-resumes.js qa-lead`.

- **PDF** - Same `@media print` CSS and `@page` margin as a manual Ctrl+P / Save as PDF (Letter, no header/footer, background graphics off)
- Everything in `files/autoresumes/` is machine-generated and overwritten on each run; files directly in `files/` are manual exports
- These are the files the download buttons on `index.html` serve, so re-run after any resume data or config change
- A full run also writes `files/autoresumes/generated.json`, a sha256 of every file in `INPUT_FILES` (the render path) plus the list of outputs. A filtered run leaves it alone, since only a full run can claim the folder is current
- Every run ends with the page-break check from `check-page-breaks.js`. A bad break fails the command even though the files were written, so the download buttons never quietly serve a split job header

### Pre-commit Hook
`.githooks/pre-commit` blocks commits that change the resume without regenerating the downloads. Enabled per clone with `npm run hooks` (sets `core.hooksPath`), so a fresh clone has to run that once.
- The check is content-based: `.githooks/check-generated-resumes.js` hashes the **staged** content of each input in `generated.json` and compares. Staging a stale `files/autoresumes/` does not get past it
- Both sides normalize CRLF to LF before hashing. Git stores blobs with LF while the Windows working copy holds CRLF, and a line ending never changes the rendered resume. **If you change hashing on one side, change it on the other**
- It stays quiet on commits that touch nothing in the render path, and warns without blocking if `generated.json` is missing entirely
- It then runs `check-page-breaks.js --staged --quiet` on any staged PDF, reading them from the index rather than the working copy, and warns without blocking when `pdftotext` is missing
- `.gitattributes` pins `.githooks/**` to LF; CRLF makes `sh` reject the hook with "bad interpreter" on macOS and Linux
- Adding a file that affects rendered output means adding it to `INPUT_FILES` in `generate-resumes.js`; the hook reads the list from the stamp, so it never drifts
- Bypass with `git commit --no-verify`

## Writing Portfolio (Inform 7)

The `writing/` subfolder contains an interactive fiction writing portfolio built with Inform 7.

**Do not build or edit Inform 7 source files here.** The source of truth for the Buttons story is `C:\code\inform7\projects\buttons\story.ni`. All Inform 7 authoring, compilation, and story.ni changes should go through the central hub at `C:\code\inform7\`. See `C:\code\inform7\CLAUDE.md` for syntax reference, conventions, and build instructions.

Any `.ni` files found in this project are **read-only snapshots for display**, not for compilation or editing.

Files in `writing/`:
- `index.html` — Web-playable interpreter (Quixe)
- `buttons.ulx.js` — Compiled game file (generated from story.ni)
- `lib/` — Quixe/GlkOte runtime libraries
- `proof.html` — Proofing copy of the stories
- `writing.html` — Original writing portfolio page
- `media/` — Portfolio assets (PDFs, etc.)

## Notes

- No build process - edit and refresh
- Plain vanilla JavaScript (no framework) except `geeksiresume.html` which uses jQuery
- CSS uses custom properties (variables) defined in `:root`
- Print styles are ATS-optimized for PDF generation
