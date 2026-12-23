/**
 * Main application script - Renders the styled resume
 * Dependencies: resume-utils.js, resumeJSON.js
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the resume
    if (typeof resumeJSON !== 'undefined') {
        renderResume();
    } else {
        console.error('resumeJSON not found');
        document.querySelector('.professional-summary').textContent =
            'Error loading resume data. Please enable JavaScript and refresh.';
    }
});

/**
 * Update the plain text link to preserve query parameters
 */
function updatePlainTextLink() {
    const link = document.getElementById('plaintext-link');
    if (!link) return;

    const currentSearch = window.location.search;
    link.href = 'plaintextresume.html' + currentSearch;
}

// Where generate-resumes.js writes its per-profile output.
const GENERATED_DIR = 'files/autoresumes/';
const GENERATED_PREFIX = 'EscobedoJohn';

/**
 * Build a self-describing download filename, e.g.
 * "John Escobedo - QA & UAT Test Lead.pdf". Labels are pipe-separated and
 * contain slashes (508/WCAG), both illegal in filenames, so keep the part before
 * the first pipe and drop anything Windows or macOS would reject.
 * @param {string} extension - File extension without the dot
 * @returns {string} Filename safe for the download attribute
 */
function downloadFileName(extension) {
    const shortLabel = getLabel(resumeJSON).split('|')[0].trim();
    const safe = `${resumeJSON.basics.name} - ${shortLabel}`
        .replace(/[<>:"/\\|?*]/g, '')
        .trim();
    return `${safe}.${extension}`;
}

/**
 * Point the download button at the pre-generated PDF matching this view.
 *
 * generate-resumes.js renders this page through headless Chrome under the same
 * @media print CSS a Ctrl+P would use, so files/autoresumes/ already holds exactly
 * what the print dialog produces. The button just hands one over, which is the
 * whole point: recruiters do not have to find the print dialog.
 *
 * A view built with ?years=, ?additional= or ?format= has no matching generated
 * file, so those cases fall back to the browser's own print dialog rather than
 * offering a download that would not match what is on screen.
 *
 * PDF only. Word output was dropped from the generator because html-to-docx
 * laid the resume out too badly to be worth sending.
 */
function updateDownloadActions() {
    const pdfLink = document.getElementById('download-pdf');
    const printButton = document.getElementById('print-page');
    if (!pdfLink || !printButton) return;

    const params = getQueryParams();
    const profileName = params.profile ?? RESUME_CONFIG.defaultProfile;
    const hasGeneratedFile = Boolean(RESUME_CONFIG.profiles?.[profileName]) &&
        params.years == null && params.additional == null && params.format == null;

    pdfLink.hidden = !hasGeneratedFile;

    if (hasGeneratedFile) {
        pdfLink.href = `${GENERATED_DIR}${GENERATED_PREFIX}_${encodeURIComponent(profileName)}.pdf`;
        pdfLink.setAttribute('download', downloadFileName('pdf'));
    }

    // With no matching file, the print dialog is the only route out, so lead with it.
    printButton.classList.toggle('action-btn-quiet', hasGeneratedFile);
    printButton.classList.toggle('action-btn-primary', !hasGeneratedFile);
    printButton.textContent = hasGeneratedFile ? 'Print' : 'Print / Save as PDF';
    printButton.addEventListener('click', () => window.print());
}

/**
 * Escape a string for safe insertion as HTML text
 */
function escapeHTML(str) {
    if (str == null) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Main render function - applies filters and renders all sections
 */
function renderResume() {
    const { filteredSkills, filteredEducation, recentJobs, earlierJobs, profile, skillsFormat } = applyFilters(resumeJSON);

    const label = getLabel(resumeJSON);
    document.title = `${resumeJSON.basics.name} - ${label}`;

    document.querySelector('.resume-name').textContent = resumeJSON.basics.name;
    document.querySelector('.resume-title').textContent = label;
    document.querySelector('.professional-summary').innerHTML =
        `<strong>Summary: </strong>${escapeHTML(getSummary(resumeJSON))}`;

    // Contact info as real links so screen readers announce them as email/phone,
    // and keyboard/AT users can activate them directly.
    const email = resumeJSON.basics.email;
    const phone = resumeJSON.basics.phone;
    const telHref = phone ? phone.replace(/[^\d+]/g, '') : '';
    const city = resumeJSON.basics.location.city;
    const region = resumeJSON.basics.location.region;
    // LinkedIn shows as a bare address (no https://www.) so it reads cleanly in print.
    const linkedIn = resumeJSON.basics.profiles?.find(p => p.network.toLowerCase() === 'linkedin');
    const linkedInText = linkedIn ? linkedIn.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : '';
    const linkedInHTML = linkedIn
        ? `<br><a href="${escapeHTML(linkedIn.url)}" aria-label="LinkedIn profile">${escapeHTML(linkedInText)}</a>`
        : '';
    const contactHTML = `
        <a href="mailto:${escapeHTML(email)}" aria-label="Email John Escobedo at ${escapeHTML(email)}">${escapeHTML(email)}</a><br>
        <a href="tel:${escapeHTML(telHref)}" aria-label="Call ${escapeHTML(phone)}">${escapeHTML(phone)}</a><br>
        <span aria-label="Location: ${escapeHTML(city)}, ${escapeHTML(region)}">${escapeHTML(city)}, ${escapeHTML(region)}</span>${linkedInHTML}
    `;
    const contactEl = document.querySelector('.contact-info');
    // <address> can only contain a <p> per our template; replace its inner content
    const contactP = contactEl.querySelector('p') || contactEl;
    contactP.innerHTML = contactHTML;

    const skillsEl = document.getElementById('skillSets');
    if (skillsFormat === 'list') {
        skillsEl.innerHTML = renderSkillsList(filteredSkills);
    } else {
        skillsEl.innerHTML = renderSkills(filteredSkills);
    }
    skillsEl.setAttribute('aria-busy', 'false');

    const jobsEl = document.getElementById('jobs');
    jobsEl.innerHTML = renderWorkExperience(recentJobs, profile?.showAllDates);
    jobsEl.setAttribute('aria-busy', 'false');

    const earlierSection = document.getElementById('earlier-experience-section');
    if (earlierSection) {
        if (earlierJobs.length > 0) {
            earlierSection.innerHTML = renderEarlierExperience(earlierJobs, profile?.hideAdditionalDates);
            earlierSection.hidden = false;
        } else {
            earlierSection.innerHTML = '';
            earlierSection.hidden = true;
        }
    }

    document.getElementById('schools').innerHTML = renderEducation(filteredEducation, profile?.showAllDates);

    updatePlainTextLink();
    updateDownloadActions();
}

/**
 * Render skills section (pill/tag format - default)
 * Uses a real <ul> so screen readers announce "list of N items"
 */
function renderSkills(skills) {
    if (!skills || skills.length === 0) return '';

    return skills.map((skill, i) => {
        const limit = skill.keywordLimit !== undefined ? skill.keywordLimit : 6;
        const limitedKeywords = limit > 0 ? skill.keywords.slice(0, limit) : skill.keywords;
        const nameId = `skillset-${i}-name`;
        const tags = limitedKeywords.map(kw =>
            `<li class="skill-tag">${escapeHTML(kw)}</li>`
        ).join('');

        const levelBadge = skill.level
            ? ` <span class="skill-level" aria-label="Proficiency: ${escapeHTML(skill.level)}">${escapeHTML(skill.level)}</span>`
            : '';

        return `
            <div class="skillset">
                <p id="${nameId}"><strong>${escapeHTML(skill.name)}</strong>${levelBadge}</p>
                <ul class="skill-tags" role="list" aria-labelledby="${nameId}">${tags}</ul>
            </div>
        `;
    }).join('');
}

/**
 * Render skills section in ATS-friendly list format
 * Single column, comma-separated keywords, ~4 keywords per category
 * @param {Array} skills - Filtered skills array
 * @returns {string} HTML string
 */
function renderSkillsList(skills) {
    if (!skills || skills.length === 0) return '';

    const items = skills.map(skill => {
        const limit = skill.keywordLimit !== undefined ? skill.keywordLimit : 4;
        const limitedKeywords = limit > 0 ? skill.keywords.slice(0, limit) : skill.keywords;
        const keywordList = limitedKeywords.map(escapeHTML).join(', ');

        return `
            <li class="skillset-list">
                <strong>${escapeHTML(skill.name)}:</strong> ${keywordList}
            </li>
        `;
    }).join('');

    return `<ul class="skillset-list-group" role="list">${items}</ul>`;
}

/**
 * Render earlier experience section (condensed one-liners, expandable on click)
 * @param {Array} jobs - Array of earlier job entries
 * @param {boolean} hideDates - Leave the years off every row
 * @returns {string} HTML string with section header and job list
 */
function renderEarlierExperience(jobs, hideDates = false) {
    if (!jobs || jobs.length === 0) return '';

    const jobLines = jobs.map((job, index) => {
        const startYear = job.startDate && !hideDates ? job.startDate.split('-')[0] : '';
        const endYear = job.endDate ? job.endDate.split('-')[0] : 'Present';
        const dateRange = startYear ? `(${escapeHTML(startYear)}–${escapeHTML(endYear)})` : '';
        const dateSR = startYear ? `${startYear} to ${endYear}` : '';

        const panelId = `earlier-panel-${index}`;
        const buttonId = `earlier-button-${index}`;

        let highlightsHTML = '';
        if (job.highlights && job.highlights.length > 0) {
            const items = job.highlights.map(h => {
                const cleaned = h.charAt(0) === ' ' ? h.substring(1) : h;
                return `<li>${escapeHTML(cleaned)}</li>`;
            }).join('');
            highlightsHTML = `<ul>${items}</ul>`;
        }

        // Staffing contracts name the client too, so two stints at one agency read as different jobs
        const employer = job.client ? `${job.name} for ${job.client}` : job.name;
        const accessibleName = `${job.position}, ${employer}${dateSR ? ', ' + dateSR : ''}`;

        return `
            <li class="earlier-job">
                <button type="button"
                        class="earlier-job-toggle"
                        id="${buttonId}"
                        aria-expanded="false"
                        aria-controls="${panelId}"
                        aria-label="${escapeHTML(accessibleName)}. Show details.">
                    <span class="earlier-job-header" aria-hidden="true">
                        <span class="earlier-position"><span class="earlier-expand-icon">+</span>${escapeHTML(job.position)}</span>
                        <span class="earlier-company">${escapeHTML(employer)}</span>
                        <span class="earlier-dates">${dateRange}</span>
                    </span>
                </button>
                <div class="earlier-job-details"
                     id="${panelId}"
                     role="region"
                     aria-labelledby="${buttonId}">
                    <div class="earlier-job-details-inner">
                        ${job.summary ? `<p class="earlier-summary">${escapeHTML(job.summary)}</p>` : ''}
                        ${highlightsHTML ? `<div class="earlier-highlights">${highlightsHTML}</div>` : ''}
                    </div>
                </div>
            </li>
        `;
    }).join('');

    return `
        <h2 id="earlier-heading">Additional Experience</h2>
        <ul class="earlier-jobs-list" role="list">
            ${jobLines}
        </ul>
    `;
}

/**
 * Toggle expanded state — bound after render; button owns the state.
 */
function toggleEarlierJob(button) {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    const next = !expanded;
    button.setAttribute('aria-expanded', String(next));
    const li = button.closest('.earlier-job');
    if (li) li.classList.toggle('expanded', next);
    const icon = button.querySelector('.earlier-expand-icon');
    if (icon) icon.textContent = next ? '−' : '+';
    // Update the accessible name so screen readers announce the next action.
    const currentLabel = button.getAttribute('aria-label') || '';
    const nextAction = next ? 'Hide details.' : 'Show details.';
    const withoutAction = currentLabel.replace(/(Show|Hide) details\.$/, '').trim();
    button.setAttribute('aria-label', `${withoutAction} ${nextAction}`);
}

// Event delegation - handles both click and keyboard (button gives us Enter/Space free)
document.addEventListener('click', function(e) {
    const btn = e.target.closest('.earlier-job-toggle');
    if (btn) toggleEarlierJob(btn);
});

/**
 * Render work experience section
 * @param {Array} work - Filtered work array
 * @param {boolean} showAllDates - Ignore hideStartDate on jobs
 * @returns {string} HTML string
 */
function renderWorkExperience(work, showAllDates = false) {
    if (!work || work.length === 0) return '';

    return work.map((job, i) => {
        const startDate = formatDate(job.startDate);
        const endDate = job.endDate ? formatDate(job.endDate) : 'Present';
        const startISO = job.startDate || '';
        const endISO = job.endDate || '';

        const highlightGroups = [];
        let currentGroup = [];

        if (job.highlights && job.highlights.length > 0) {
            job.highlights.forEach((highlight, index) => {
                const isNewGroupMarker = highlight.charAt(0) === ' ';
                const cleanedHighlight = isNewGroupMarker ? highlight.substring(1) : highlight;

                if (isNewGroupMarker && currentGroup.length > 0) {
                    highlightGroups.push([...currentGroup]);
                    currentGroup = [];
                }

                currentGroup.push(cleanedHighlight);

                if (index === job.highlights.length - 1 && currentGroup.length > 0) {
                    highlightGroups.push([...currentGroup]);
                }
            });
        }

        const highlightsHTML = highlightGroups.map(group =>
            `<ul>${group.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`
        ).join('');

        const headingId = `job-${i}-heading`;
        const hasWebsite = job.website && job.website.trim() !== '';
        const companyMarkup = hasWebsite
            ? `<a href="${escapeHTML(job.website)}"
                   target="_blank"
                   rel="noopener noreferrer"
                   aria-label="${escapeHTML(job.name)} website, opens in a new tab">${escapeHTML(job.name)}<span class="visually-hidden"> (opens in a new tab)</span></a>`
            : escapeHTML(job.name);

        return `
            <article class="job" aria-labelledby="${headingId}">
                <div class="job-header">
                    <div>
                        <h3 class="job-position" id="${headingId}">${escapeHTML(job.position)}</h3>
                        <p class="job-company">
                            <span class="job-company-name">${companyMarkup}</span>
                            <span class="job-company-sep" aria-hidden="true"> | </span>
                            <span class="job-location">${escapeHTML(job.location)}</span>
                        </p>
                        <p class="job-date">
                            ${job.hideStartDate && !showAllDates ? '' : `<time datetime="${escapeHTML(startISO)}">${escapeHTML(startDate)}</time>
                            <span> to </span>`}
                            ${endISO
                                ? `<time datetime="${escapeHTML(endISO)}">${escapeHTML(endDate)}</time>`
                                : `<span>${escapeHTML(endDate)}</span>`}
                        </p>
                    </div>
                </div>
                <div class="job-content">
                    <p class="job-summary">${escapeHTML(job.summary)}</p>
                    <div class="job-highlights">
                        ${highlightsHTML}
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

/**
 * Render education section
 * @param {Array} education - Education array from resumeJSON
 * @param {boolean} showDates - Print school dates (only the "all" profile does)
 * @returns {string} HTML string
 */
function renderEducation(education, showDates = false) {
    if (!education || education.length === 0) return '';

    return education.map(school => {
        const startDate = school.startDate || '';
        const endDate = school.endDate || '';
        const hasDates = showDates && !!(startDate || endDate);
        const dateSR = hasDates ? `${startDate || 'unknown'} to ${endDate || 'unknown'}` : '';
        const dateRange = hasDates
            ? `<span class="school-dates" aria-label="Attended ${escapeHTML(dateSR)}">${escapeHTML(startDate)} – ${escapeHTML(endDate)}</span>`
            : '';

        return `
            <div class="institution">
                <p class="school-title">${escapeHTML(school.institution)}</p>
                <p class="school-area">${escapeHTML(formatStudy(school))}</p>
                ${dateRange ? `<p>${dateRange}</p>` : ''}
            </div>
        `;
    }).join('');
}
