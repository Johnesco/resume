/**
 * Resume Configuration - Default view settings
 * Edit these values to change what appears by default (when no URL query params are specified)
 *
 * Additive History Model:
 *   workHistoryYears = X years of full-detail Professional Experience
 *   additionalHistoryYears = Y MORE years beyond X as condensed Additional Experience
 *   Total visible history = X + Y
 *   hideAdditionalDates = true drops the years from the Additional Experience rows
 */

const RESUME_CONFIG = {
    // Years of full-detail work history to show by default
    // This is the "Professional Experience" section
    defaultWorkHistoryYears: 15,

    // Maximum years value before treating as "show all"
    // If a years filter exceeds this, no date filtering is applied
    maxYearsThreshold: 50,

    // Default profile to use when no ?profile= parameter is specified
    // This should be one of the real profiles (not "default")
    defaultProfile: "qa-lead",

    // Role profiles - everything is profile-driven
    // Each profile has a `tags` array listing which tags it includes
    // Jobs/skills appear if any of their tags overlap with the profile's tags array
    // "all" profile shows everything regardless of tags (no tags array needed)
    // The defaultProfile setting above determines which profile is used when no ?profile= is specified
    //
    // Additive model:
    //   workHistoryYears: X years shown with full details (Professional Experience)
    //   additionalHistoryYears: Y MORE years shown condensed (Additional Experience)
    //   Total visible = workHistoryYears + additionalHistoryYears
    //   Set additionalHistoryYears to null to disable condensing (all jobs shown full)
    profiles: {
        "all": {
            // Shows everything - all jobs, all skills, no date limits, no condensing
            // Shows every job, school and date. Job text is the same as on every other profile
            showAllDates: true,
            summaryKey: "default",
            labelKey: "default",
            workHistoryYears: 99,
            additionalHistoryYears: null,
            skillsFormat: "tags"
        },
        "qa-lead": {
            tags: ["qa-lead"],
            summaryKey: "qa-lead",
            labelKey: "qa-lead",
            // 9 years full detail + 6 more years condensed = 15 total
            workHistoryYears: 9,
            additionalHistoryYears: 6,
            // "list" = ATS-friendly comma-separated, "tags" = pill boxes (default)
            skillsFormat: "list"
        },
        "qa-ai": {
            tags: ["qa-ai"],
            summaryKey: "qa-ai",
            labelKey: "qa-ai",
            // 9 years full detail + 6 more years condensed = 15 total
            workHistoryYears: 9,
            additionalHistoryYears: 6,
            skillsFormat: "list"
        },
        "business-analyst": {
            tags: ["business-analyst"],
            summaryKey: "business-analyst",
            labelKey: "business-analyst",
            workHistoryYears: 30,
            additionalHistoryYears: null,
            skillsFormat: "list"
        },
        "instructor": {
            tags: ["instructor"],
            summaryKey: "instructor",
            labelKey: "instructor",
            // 15 years full detail (2011+: GeekSI, EverlyWell, DocbookMD, Luna)
            // + 15 more condensed (2005 and earlier: Diva Productions, teaching jobs)
            workHistoryYears: 15,
            additionalHistoryYears: 15,
            // The teaching jobs matter here but date from 1997-2005, so list them without years
            hideAdditionalDates: true,
            skillsFormat: "list"
        },
        "cs": {
            tags: ["customer-service"],
            summaryKey: "cs",
            labelKey: "cs",
            // 16 years full detail (covers Karaoke, DJ, Kick Butt, Blizzard, Linden Lab)
            // + 4 more condensed (Linden Lab), which leaves out the 2002-2006 jobs
            workHistoryYears: 16,
            additionalHistoryYears: 4,
            skillsFormat: "list"
        },
        "accessibility": {
            // Accessibility lane (2026-09): the full QA history plus the "accessibility"
            // tag that marks the Section 508 / JAWS / NVDA / Deaf-community work (GeekSI, CSD).
            tags: ["accessibility", "qa-lead"],
            summaryKey: "accessibility",
            labelKey: "accessibility",
            // 14 years full detail keeps CSD (2013-2015) in Professional Experience
            // + 1 more condensed = 15 total
            workHistoryYears: 14,
            additionalHistoryYears: 1,
            skillsFormat: "list",
            // Skill categories listed here render first, in this order; the rest follow in file order.
            skillOrder: ["Accessibility & Inclusion", "Testing", "Test Management"]
        },
        "uat-lead": {
            // UAT lane (2026-11): the QA history read through a user-acceptance lens.
            // Same jobs as qa-lead; Business Analysis leads the skills because UAT sits
            // between the business owners and the release.
            tags: ["qa-lead"],
            summaryKey: "uat-lead",
            labelKey: "uat-lead",
            // 9 years full detail + 6 more years condensed = 15 total
            workHistoryYears: 9,
            additionalHistoryYears: 6,
            skillsFormat: "list",
            skillOrder: ["Business Analysis", "Testing", "Test Management"]
        },
        "product-owner": {
            // Product owner lane (2026-11): the jobs where the work was deciding what done
            // meant and whether to ship, plus the personal products owned end to end.
            tags: ["product-owner"],
            summaryKey: "product-owner",
            labelKey: "product-owner",
            // 14 years full detail keeps CSD (2013-2015) in Professional Experience
            // + 1 more condensed = 15 total
            workHistoryYears: 14,
            additionalHistoryYears: 1,
            skillsFormat: "list",
            skillOrder: ["Product Ownership", "Business Analysis", "Leadership & Collaboration"]
        }
    }
};
