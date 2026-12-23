var resumeJSON = {
    // Role-specific summary variants for ATS optimization
    summaryVariants: {
        "qa-lead": "Experienced QA and UAT lead who makes software work, and makes it work for everyone. I build quality and user-acceptance programs from the ground up for healthcare, government, and e-commerce systems, bridge technical and business stakeholders, and stay calm and supportive with people under pressure. Conversational in Spanish and ASL, with accessibility expertise shaped by years working alongside the Deaf community. I test not only whether software functions, but whether it genuinely serves the people who depend on it.",
        "qa-ai": "Experienced QA lead who has tested across healthcare, government, e-commerce, and emerging AI systems. I bring traditional QA rigor to AI products through LLM output validation, red-teaming, prompt engineering, and hallucination detection, holding model output to the same release standard as any other feature. Conversational in Spanish and ASL, with accessibility expertise shaped by years working alongside the Deaf community.",
        "business-analyst": "Experienced Business Analyst who ensures what gets built matches what the business needs. I specialize in establishing quality foundations from zero, bringing release discipline and structured validation to teams shipping without process so defects get caught locally instead of chased in production. Career spans healthcare, government, and technology systems. Conversational in Spanish and ASL, and skilled at bridging technical and non-technical stakeholders.",
        "instructor": "Experienced training and enablement professional who develops people and processes across technical environments, from teaching digital media in the classroom to embedding with QA and healthcare IT teams. Skilled at breaking down complex technical concepts for diverse audiences, from adult learners in workshop settings to cross-functional engineering teams. Conversational in Spanish and ASL, I build programs and documentation that outlast any single team member.",
        "cs": "Experienced customer service professional who has supported people across gaming, healthcare, government, and live events. Frontline roles at Blizzard Entertainment and Linden Lab taught me to stay calm with upset users and resolve complex problems through patient listening and clear communication, a mindset I carried into UAT leadership and user research on VA healthcare and Deaf accessibility platforms. Conversational in Spanish and ASL, I build rapport with diverse audiences in person, by phone, and online.",
        "accessibility": "Experienced quality assurance and accessibility analyst who has tested healthcare, government, and e-commerce systems, including six years on VA clinical applications where I led Section 508 compliance initiatives and performed hands-on JAWS and NVDA screen-reader validation. I built the QA function for a video interpreting platform serving Deaf and hard-of-hearing users, learning American Sign Language and Deaf cultural norms to shape testing around real user needs. Conversational in Spanish and ASL, with an ASL certificate from Austin Community College. I test not only whether software functions, but whether it works for everyone who depends on it.",
        "uat-lead": "Experienced UAT lead who makes sure software does what the business and its users actually need before it ships. I organize acceptance testers, turn requirements into tests real users can run, gather and sort their results, and translate between end users, business owners, and engineering until everyone agrees a release is ready. I led user acceptance testing on VA clinical healthcare applications and built quality programs from zero for healthcare, government, and e-commerce teams. Conversational in Spanish and ASL, with accessibility expertise shaped by years working alongside the Deaf community, so acceptance covers every user, not only the typical one.",
        "product-owner": "Product-minded QA and UAT lead experienced in deciding whether software is ready for the people who will use it. At VA healthcare, health tech, and education companies I defined what done meant, organized user acceptance testing, and made release calls alongside product and engineering leadership. On my own live products I own the whole loop: I write the spec, set priorities, review what real users send in, and turn it into the next round of work. Conversational in Spanish and ASL, with accessibility expertise shaped by years working alongside the Deaf community."
    },
    // Role-specific title/label variants for ATS optimization
    labelVariants: {
        "default": "Senior QA & UAT Lead | Accessibility (508/WCAG) & AI Output Validation | User-Centered Quality",
        "qa-lead": "QA & UAT Test Lead | Accessibility (508/WCAG) & User-Centered Testing | Healthcare & Government Systems",
        "qa-ai": "QA Lead | AI Validation & LLM Output QA | Accessibility (508/WCAG) & User-Centered Testing",
        "business-analyst": "Business Analyst | Requirements & Stakeholder Management | Healthcare & Government Systems",
        "instructor": "Training & Enablement Specialist | Knowledge Transfer | Technical Mentoring",
        "cs": "Customer Service Specialist | De-escalation & Account Recovery | English, Spanish & ASL",
        "accessibility": "QA & Accessibility Analyst | Section 508 & WCAG Testing (JAWS, NVDA) | Healthcare & Government Systems | English, Spanish & ASL",
        "uat-lead": "UAT Lead | User Acceptance Testing & Business Validation | Healthcare & Government Systems",
        "product-owner": "Product Owner | UAT, Requirements & User Feedback | Healthcare & Government Systems"
    },
    basics: {
        name: "John Escobedo",
        label: "Senior QA & UAT Lead | Accessibility (508/WCAG) & AI Output Validation | User-Centered Quality",
        picture: "",
        email: "john.esco.work@gmail.com",
        phone: "(512) 299-3269",
        website: "",
        summary:
            "Senior QA and UAT lead with 18+ years making software work, and making it work for everyone. I build quality and user-acceptance programs from the ground up for healthcare, government, and e-commerce systems, bridge technical and business stakeholders, and stay calm and supportive with people under pressure. Conversational in Spanish and ASL, with accessibility expertise shaped by years working alongside the Deaf community. I test not only whether software functions, but whether it genuinely serves the people who depend on it.",
        location: {
            city: "Austin",
            region: "Texas"
        },
        profiles: [
            {
                network: "LinkedIn",
                username: "johnesco",
                url: "https://www.linkedin.com/in/johnesco/"
            }
        ]
    },
    // Every profile shows the same title, summary and bullets for a job. Text taken off the
    // resume goes in that job's `retired` block, which no page renders: it is only kept on file
    // for building a custom resume later.
    work: [
        {
            name: "Pavement Pursuit",
            location: "Austin, TX (Remote)",
            position: "Creator & Product Owner (Personal Project)",
            website: "https://vibecodedgames.itch.io/pavement",
            startDate: "2026-06-12",
            summary:
                "Design, ship, and maintain a browser racing game on itch.io, owning the backlog, release decisions, and player-facing communication.",
            highlights: [
                "Shipped 60+ numbered builds to itch.io, versioning each release by what players will notice and publishing a player-facing devlog with every update.",
                "Keep a prioritized backlog where playtest feedback becomes work items, and hold changes to game feel for a human playtest when automated tests cannot judge them.",
                "Ran a readability audit of every on-screen label across 4 phone and desktop screen sizes, setting a 13px minimum and closing 16 of 17 items, with the one deferral recorded and explained."
            ],
            tags: ["product-owner"]
        },
        {
            name: "Sharpee.net",
            location: "Austin, TX (Remote)",
            position: "Software Tester (Volunteer)",
            website: "https://sharpee.net/",
            startDate: "2026-03-01",
            summary:
                "Stress-tested Sharpee, a new open-source platform for text adventure games built with Claude AI, while its author ported the classic game Dungeon to it, pushing each feature until it broke.",
            highlights: [
                "Caught silent failures that scripted tests missed, such as blank responses and raw template code leaking into game text, using Claude Code to trace them to a single shared helper in the engine.",
                "Audited all 43 standard actions and found 30 player messages across 11 of them with no text behind them, then reported them to the engine's author."
            ],
            retired: {
                summary: [
                    "Performed exploratory testing on a new web application, found silent-failure bugs that scripted tests missed, and contributed fixes and documentation directly to the codebase."
                ],
                highlights: [
                    "Ran end-to-end exploratory testing across browsers and platforms, validating full user workflows.",
                    "Caught silent-failure bugs that scripted tests missed, including cases where the app returned blank responses with no error signal.",
                    "Built a custom failure-report template so any reader, technical or not, could immediately see what broke."
                ]
            },
            tags: ["qa-lead", "qa-ai", "customer-service"]
        },
        {
            name: "Freelance",
            location: "Austin, TX",
            position: "Karaoke Host",
            website: "https://www.karaokedirectory.com/",
            startDate: "2025-07-17",
            summary:
                "Hosted live karaoke events, running sound and software while managing the room and adapting the flow to the crowd.",
            highlights: [
                "Ran event flow and timing, adjusting live to audience requests and room energy.",
                "Juggled the song queue, timing, and room energy to keep the night moving.",
                "Handled sound systems, karaoke software, and on-the-fly troubleshooting so events ran without interruption.",
                "Kept the atmosphere welcoming so first-timers felt comfortable stepping up alongside regulars."
            ],
            tags: ["event-host", "customer-service"]
        },
        {
            name: "Apptronik",
            location: "Austin, TX",
            position: "Robot Tele-Operator (Contract via Insight Global)",
            website: "https://apptronik.com/",
            startDate: "2025-07-01",
            endDate: "2025-09-11",
            summary:
                "Tested and documented humanoid robot behavior for Apptronik, writing procedures and bug reports engineering could act on directly.",
            highlights: [
                "Cut physical test setup time by 75% by standardizing the preparation pattern, giving data collection consistent, repeatable conditions.",
                "Turned observed robot behaviors into clear bug reports engineering could act on immediately.",
                "Wrote startup, shutdown, and emergency shutdown procedures for 2 robot models where none existed, cutting new-tester ramp-up time by roughly 50% and becoming the team standard."
            ],
            tags: ["qa-lead", "qa-ai", "customer-service"]
        },
        {
            name: "Karaoke Directory",
            location: "Austin, TX (Remote)",
            position: "Creator, Product Owner & QA Lead (Personal Project)",
            website: "https://www.karaokedirectory.com/",
            startDate: "2024-11-01",
            summary:
                "Built and run a live karaoke event directory website with Claude Code, managed to professional standards with pull-request workflow, continuous integration, and an automated Playwright end-to-end test suite.",
            highlights: [
                "Wrote a Playwright end-to-end test suite with Claude Code (16 spec files, 100+ tests) covering search and filtering, navigation, map and weekly views, the submission form, and security checks.",
                "Audited the live site for WCAG AA color contrast, finding 474 failures the automated check had passed and tracing them to a handful of shared color choices.",
                "Manage the project with a professional workflow: 140+ merged pull requests, continuous integration that runs the Playwright suite on every pull request, and Netlify deploy previews."
            ],
            retired: {
                highlights: [
                    "Own the product end to end through a 1,800-line functional specification with dated owner decisions, 20+ architecture decision records, and a labeled backlog of 240 issues.",
                    "Turned a messy community submission into form fixes, tracing each of 8 problems to a gap in the form and writing acceptance criteria for the fix.",
                    "Run the automated suite to catch regressions as the site changes."
                ]
            },
            tags: ["qa-lead", "qa-ai", "product-owner"]
        },
        {
            name: "Austin ASL Meetup",
            location: "Austin, TX",
            position: "Organizer & Group Administrator (Volunteer)",
            startDate: "2003",
            hideStartDate: true, // prints as just "Present", except on "all"
            summary:
                "Help run Austin's ASL practice community, having moved it from Meetup.com to Facebook, where I administer the group behind a monthly coffee meeting for practicing ASL.",
            highlights: [
                "Work with Deaf hosts who coordinate and hold the monthly coffee meeting where students and Deaf members practice ASL together.",
                "Wrote membership rules that keep the group focused on ASL students and Deaf members, protecting a fully silent conversation space from disruptive drop-in visitors.",
                "Scouted and found good meeting locations for the group.",
                "Keep members and fellow admins informed about meetings and changes."
            ],
            tags: ["accessibility", "instructor", "customer-service", "event-host"]
        },
        {
            name: "GeekSI",
            location: "Tallahassee, FL",
            position: "Senior QA Test Lead | Quality Assurance Tester | Scrum Master",
            website: "https://www.geeksi.tech/",
            startDate: "2019-03-01",
            endDate: "2025-06-30",
            summary:
                "Led QA, UAT, and requirements analysis across multiple VA healthcare projects, drove Agile process adoption, and served as SME for complex clinical modules.",
            highlights: [
                "Built and executed test strategies for VA clinical healthcare applications across .NET and Java, covering UAT, regression, integration, smoke, sanity, end-to-end, and 508 compliance.",
                "Conducted user acceptance testing during two separate periods, organizing the testers, creating the tests, and gathering the results.",
                "Led 508 compliance initiatives and performed hands-on JAWS and NVDA screen-reader validation on VA clinical interfaces, catching accessibility issues visual inspection misses.",
                "Ran SOAP API testing on VA home loan .NET applications and REST API testing via Postman on Java healthcare modules, validating service queries, data contracts, and data integrity.",
                "Drove the Waterfall-to-Agile transition, introducing code freeze and release-candidate practices that shifted teams from reactive firefighting to predictable delivery.",
                "Partnered with automation engineers to validate Cucumber and Selenium scripts, catching requirement-to-execution gaps before tests went into rotation."
            ],
            retired: {
                highlights: [
                    "Became the go-to SME for the Traumatic Brain Injury module, running knowledge transfer sessions so cross-functional teams could navigate the clinical requirements.",
                    "Managed test cases, defects, requirements documentation, and project dashboards in JIRA and Confluence across 6+ years and multiple VA projects.",
                    "Built requirements traceability documentation mapping every business need to test coverage across web, mainframe, and mobile."
                ]
            },
            tags: ["accessibility", "qa-lead", "qa-ai", "business-analyst", "instructor", "customer-service", "product-owner"]
        },
        {
            name: "Freelance",
            location: "Austin, TX",
            position: "DJ",
            website: "https://wherecanwedance.com/artists/johnescobedo",
            startDate: "2011-01-01",
            endDate: "2012-04-30",
            summary:
                "DJed dance events across Austin, working with venues and matching music to each event's tone and crowd.",
            highlights: [
                "Built setlists for Danceversity, Dance International, and Synergy Dance Studio based on event style and audience preferences.",
                "Adapted to different in-house sound systems and venue quirks on the fly.",
                "Coordinated with event organizers to match music to the tone and timing of each event."
            ],
            tags: ["event-host", "customer-service"]
        },
        {
            name: "EverlyWell",
            location: "Austin, TX",
            position: "Senior QA Test Lead | Quality Assurance Tester",
            website: "https://www.everlywell.com/",
            startDate: "2018-06-05",
            endDate: "2018-10-01",
            summary:
                "Established QA processes and JIRA workflows from the ground up for a health tech startup's secure patient portal, partnering with engineering and product leadership on release validation.",
            highlights: [
                "Defined the initial QA process and release validation criteria for a team shipping without formal quality gates, bringing predictability to a fast-moving startup.",
                "Assessed release risk and delivered go/no-go recommendations to product and engineering leadership, balancing speed to market with quality."
            ],
            retired: {
                highlights: [
                    "As JIRA administrator, designed a unified workflow with custom issue types, permission schemes, notifications, and dashboards, giving engineering and product real-time visibility into release status.",
                    "Validated releases across major browsers and mobile devices, catching requirement gaps before production."
                ]
            },
            tags: ["qa-lead", "qa-ai", "business-analyst", "customer-service", "product-owner"]
        },
        {
            name: "YouScience",
            location: "Austin, TX",
            position: "QA Test Lead | QA Analyst",
            website: "https://www.youscience.com",
            startDate: "2017-07-17",
            endDate: "2018-06-01",
            summary:
                "As sole QA, built quality processes and test infrastructure from zero for the flagship education assessment platform, earning trust with development and product teams.",
            highlights: [
                "Owned end-to-end validation for the flagship web application, gating every release across browsers and mobile platforms.",
                "Standardized user story and acceptance criteria templates, reducing ambiguity between developers and QA and speeding up delivery."
            ],
            retired: {
                highlights: [
                    "Introduced foundational quality practices, including version control discipline, release candidates, and structured validation, to a team shipping without formal QA process, integrating quality as a respected part of the SDLC.",
                    "Created end-to-end test and product documentation covering procedures, requirements traceability, verification standards, and feature release notes."
                ]
            },
            tags: ["qa-lead", "qa-ai", "business-analyst", "instructor", "customer-service", "product-owner"]
        },
        {
            name: "Luna Data Solutions",
            client: "RetailMeNot", // shown on condensed rows: "Luna Data Solutions for RetailMeNot"
            location: "Austin, TX",
            position: "QA Tester | QA Analyst",
            website: "https://www.lunadatasolutions.com/",
            startDate: "2015-05-15",
            endDate: "2017-05-19",
            summary:
                "QA Analyst contracted to RetailMeNot, coordinating cross-team testing for high-visibility e-commerce launches and aligning test priorities with business needs.",
            highlights: [
                "Coordinated QA across multiple teams for the gift card feature launch supporting a $22M acquisition, aligning test priorities with leadership expectations.",
                "Built custom JavaScript tools to validate site-wide analytics implementation and data integrity across the product."
            ],
            retired: {
                highlights: [
                    "Triaged live production issues under pressure, communicating status updates to leadership during outages.",
                    "Partnered with developers to improve internal tooling and CI/CD workflow, contributing changes that increased team efficiency."
                ]
            },
            tags: ["qa-lead", "qa-ai", "customer-service", "product-owner"]
        },
        {
            name: "Communication Services for the Deaf",
            location: "Austin, TX",
            position: "QA Test Lead | QA Analyst",
            website: "https://csd.org/",
            startDate: "2013-05-06",
            endDate: "2015-01-16",
            summary:
                "Built the QA function for a video interpreting platform serving Deaf and hard-of-hearing users, immersing in the community to shape testing around real user needs.",
            highlights: [
                "Learned American Sign Language and Deaf cultural norms to understand user needs firsthand, using that immersion as a user research approach that shaped requirements validation.",
                "Established the company's first-ever QA function, defining test procedures and quality benchmarks that caught non-functional code blocking release.",
                "Owned validation across web and mobile, from test planning through stakeholder reporting.",
                "Expanded test coverage to previously unreachable environments by implementing a VirtualBox-based cross-platform solution."
            ],
            tags: ["accessibility", "qa-lead", "qa-ai", "business-analyst", "customer-service", "product-owner"]
        },
        {
            name: "DocbookMD",
            position: "Lead QA Tester | Quality Assurance Tester",
            location: "Austin, TX",
            website: "https://www.docbookmd.com",
            startDate: "2012-07-16",
            endDate: "2013-04-18",
            summary:
                "Founded the QA function for a HIPAA-compliant healthcare messaging app, establishing regulatory-grade quality processes and validation strategy from zero.",
            highlights: [
                "Analyzed and documented HIPAA compliance requirements, ensuring the app met regulatory standards for secure transmission of patient health information.",
                "Built the initial test strategy and QA documentation from scratch, gating releases against both business and HIPAA compliance requirements.",
                "Ran functional, regression, and HIPAA compliance validation across all supported mobile devices, creatively simulating wifi outages to catch edge cases scripted testing misses."
            ],
            tags: ["qa-lead", "qa-ai", "instructor", "customer-service", "product-owner"]
        },
        {
            name: "Luna Data Solutions",
            client: "Heatwave Interactive", // shown on condensed rows: "Luna Data Solutions for Heatwave Interactive"
            position: "QA Test Lead | QA Tester",
            location: "Austin, TX",
            website: "https://www.lunadatasolutions.com/",
            startDate: "2011-08-01",
            endDate: "2012-04-16",
            summary:
                "Contracted as QA Tester at Heatwave Interactive and promoted to Test Lead, authoring test documentation and leading a team across multiple game titles.",
            highlights: [
                "Authored test plans and documentation for smoke and regression cycles, improving coverage and consistency.",
                "Led and mentored a team of testers, raising the bar on documentation quality and execution consistency.",
                "Ran daily validation of game builds for core functionality, gameplay mechanics, and UI integrity."
            ],
            tags: ["qa-lead", "qa-ai", "instructor"]
        },
        {
            name: "Kick Butt Coffee",
            location: "Austin, TX",
            position: "Event Coordinator and Host",
            website: "https://kickbuttcoffee.com/",
            startDate: "2011-01-01",
            endDate: "2012-04-30",
            summary:
                "Organized and ran weekly dance events, handling vendors, tech setup, and community promotion.",
            highlights: [
                "Ran weekly events, coordinating DJs, venue logistics, and crowd engagement.",
                "Set up audio and event tech to integrate with the venue's house sound system.",
                "Ran event promotion and community outreach through social media."
            ],
            tags: ["event-host", "customer-service"]
        },
        {
            name: "Blizzard Entertainment",
            location: "Austin, TX",
            position: "Game Master | Customer Experience & Trust Specialist",
            website: "https://www.blizzard.com",
            startDate: "2010-07-12",
            endDate: "2011-07-12",
            summary:
                "Delivered high-touch customer support for World of Warcraft, analyzing complex cases and documenting findings for development teams while maintaining user trust in a high-volume environment.",
            highlights: [
                "Analyzed and documented fraud and exploitation cases, delivering detailed root cause reports to development teams.",
                "De-escalated emotionally charged escalations through patient listening, restoring lost items and accounts and turning frustrated users into loyal ones.",
                "Delivered high-volume support via live chat and ticket systems, balancing efficiency with genuine care.",
                "Restored compromised accounts with precision, following strict security and data integrity protocols."
            ],
            tags: ["qa-lead", "qa-ai", "customer-service"]
        },
        {
            name: "Linden Lab",
            location: "San Francisco, CA (Remote)",
            position: "QA Analyst | Support Tools Developer | Community Operations",
            website: "https://www.lindenlab.com",
            startDate: "2007-03-26",
            endDate: "2010-06-09",
            summary:
                "Promoted three times from frontline support to QA Analyst, identifying operational gaps and building tools while establishing customer support processes.",
            highlights: [
                "Built custom diagnostic tools to address operational gaps identified in support workflows.",
                "Established customer support processes and documentation using the Parature ticket system and live chat.",
                "As QA Analyst, tested daily builds and documented complex issues for engineering handoff.",
                "Served as frontline First Responder, handling in-world emergencies, enforcing Terms of Service, and resolving user conflicts."
            ],
            tags: ["qa-lead", "qa-ai", "customer-service"]
        },
        {
            name: "Super Happy Fun Fun",
            location: "Austin, TX",
            position: "QA Tester",
            website: "https://www.facebook.com/SuperHappyFunFun/",
            startDate: "2006-11-01",
            endDate: "2007-02-03",
            summary:
                "Cross-platform compatibility testing for mobile games across 100+ device models, documenting platform-specific issues and building strategies for fragmented environments.",
            highlights: [
                "Ran functional and compatibility testing across 100+ unique device models, building strategies for efficient testing across fragmented hardware and software platforms.",
                "Tracked platform-specific bugs in Mantis with detailed analysis for developers.",
                "Maintained quality oversight from initial builds through production patches."
            ],
            tags: ["qa-lead", "qa-ai"]
        },
        {
            name: "Aspyr Media",
            location: "Austin, TX",
            position: "QA Test Lead, QA Game Tester",
            website: "https://www.aspyr.com",
            startDate: "2006-02-01",
            endDate: "2006-11-01",
            summary:
                "Handled QA for high-profile Mac game ports, authoring test documentation and partnering with development to isolate platform-specific issues.",
            highlights: [
                "Authored test protocols and documentation to guide the testing team and establish organized standards.",
                "Validated major titles including Call of Duty 2 and Civilization IV through functional, compatibility, and regression testing, partnering with developers to isolate Mac-specific issues for stable launches.",
                "Documented, tracked, and verified defects in JIRA and DevTrack with clear, actionable reports.",
                "Caught localization and UI text errors through exhaustive proofreading, improving the polish of shipped titles."
            ],
            tags: ["qa-lead", "qa-ai"]
        },
        {
            name: "LOC Consultants",
            location: "Austin, TX",
            position: "Executive Assistant",
            startDate: "2005-10-01",
            endDate: "2006-01-31",
            summary:
                "Bilingual administrative support for an architectural firm, coordinating executive schedules and serving as primary communication point for a diverse client base.",
            highlights: [
                "Delivered bilingual customer service in English and Spanish, handling high-volume communications and directing inquiries for a diverse client base.",
                "Managed the executive calendar, prioritizing scheduling conflicts."
            ],
            tags: ["administrative", "customer-service"]
        },
        {
            name: "GoDance Studios",
            location: "Austin, TX",
            position: "Receptionist",
            startDate: "2005-04-28",
            endDate: "2005-09-30",
            summary: "Front desk point of contact for a dance studio, handling customer interactions and administrative operations.",
            highlights: [
                "Handled customer check-ins and new student reservations, keeping the front desk running smoothly.",
                "Fielded inquiries from prospective students, explaining program details and booking reservations.",
                "Processed cash and card payments accurately."
            ],
            tags: ["administrative", "customer-service"]
        },
        {
            name: "Diva Productions",
            location: "Austin, TX",
            position: "Animator",
            startDate: "2004-11-15",
            endDate: "2005-04-22",
            summary: "Owned the full animation production pipeline for educational children's content, running projects from script through final delivery.",
            highlights: [
                "Ran end-to-end animation projects: writing scripts, building storyboards and animatics, and delivering final animations.",
                "Designed content to engage young audiences and reinforce learning objectives.",
                "Coordinated audio editing, syncing dialogue and sound to animated sequences.",
                "Maintained the studio's web presence and updates."
            ],
            tags: ["design", "instructor"]
        },
        {
            name: "UT Performing Arts Center",
            location: "Austin, TX",
            position: "Building Monitor",
            startDate: "2004-10-01",
            endDate: "2004-11-15",
            summary: "Provided security and access control for live performances at UT Performing Arts Center.",
            highlights: [
                "Monitored venue access points, balancing performer access with security requirements.",
                "Maintained audience safety during performances.",
                "Ran building safety checks to identify and address issues before they escalated."
            ],
            tags: ["security", "customer-service"]
        },
        {
            name: "El Dia Daily Newspaper (Cuatro Communications)",
            location: "Houston, TX",
            position: "Designer",
            startDate: "2004-05-20",
            endDate: "2004-08-20",
            summary: "Layout designer for a Spanish-language daily newspaper, working under daily deadline pressure to prepare content for publication.",
            highlights: [
                "Designed and laid out newspaper pages in QuarkXPress and Adobe InDesign, supporting a platform migration between the two.",
                "Edited headlines and adjusted layouts under daily deadline pressure.",
                "Worked entirely in Spanish within a bilingual newsroom."
            ],
            tags: ["design"]
        },
        {
            name: "Computer Discovery Center",
            location: "Houston, TX",
            position: "Digital Artist / Webmaster",
            startDate: "2002-07-01",
            endDate: "2004-06-30",
            summary: "Provided professional photo services and client consultation, turning customer requests into polished deliverables.",
            highlights: [
                "Consulted with customers to understand requirements and turn requests into polished final products.",
                "Performed detailed photo editing and restoration in Adobe Photoshop.",
                "Supported artists with Giclée printing workflows, meeting print quality standards."
            ],
            tags: ["design", "customer-service"]
        },
        {
            name: "Weddings Performed",
            location: "Houston, TX",
            position: "Minister / Web Master",
            startDate: "2002-07-01",
            endDate: "2003-07-31",
            summary: "Ordained wedding officiant performing bilingual ceremonies, gathering requirements from couples to craft personalized experiences.",
            highlights: [
                "Consulted with couples to understand their vision and craft customized ceremonies.",
                "Officiated ceremonies for diverse couples, delivering personalized services in English and Spanish.",
                "Tutored the business owner on web design so they could maintain their own website."
            ],
            tags: ["administrative", "customer-service"]
        },
        {
            name: "Adecco Temp Agency",
            location: "Houston, TX",
            position: "Temp Worker",
            startDate: "2002-10-01",
            endDate: "2003-12-31",
            summary: "Handled admin assignments across multiple client offices in document modernization and legal redlining.",
            highlights: [
                "Assisted businesses with document modernization and updates.",
                "Learned document redlining processes for legal review."
            ],
            tags: ["administrative"]
        },
        {
            name: "Wild Brain",
            location: "San Francisco, CA",
            position: "Intern",
            startDate: "2002-01-22",
            endDate: "2002-04-15",
            summary: "Interned at a professional animation studio, gaining production exposure while supporting operations.",
            highlights: [
                "Supported studio operations through office assistance and workspace organization.",
                "Got hands-on experience with digital coloring workflows for animated productions.",
                "Developed traditional animation skills on professional equipment."
            ],
            tags: ["design"]
        },
        {
            name: "Vista College",
            location: "Berkeley, CA",
            position: "Teaching Assistant",
            startDate: "2001-10-01",
            endDate: "2002-05-31",
            summary: "TA in a college design lab, tutoring students on Adobe applications and keeping workstations running for daily classes.",
            highlights: [
                "Tutored students in Adobe Photoshop, Illustrator, and other applications.",
                "Troubleshot lab workstations to keep them functional for class."
            ],
            tags: ["instructor"]
        },
        {
            name: "Management Strategies International",
            location: "Berkeley, CA",
            position: "Graphic Designer",
            startDate: "2001-11-01",
            endDate: "2002-02-28",
            summary: "Created graphics and visual assets for client deliverables, collaborating with the team to meet content and client requirements.",
            highlights: [
                "Designed graphics for client brochures and technical documentation.",
                "Produced print-ready assets meeting project specifications.",
                "Collaborated with the team to align designs with content and client requirements."
            ],
            tags: ["design"]
        },
        {
            name: "Adecco Northwest Division",
            location: "Emeryville, CA",
            position: "Temporary Administrative Assistant",
            startDate: "2001-02-01",
            endDate: "2001-11-30",
            summary: "Placed on multiple assignments across biotech (Chiron) and educational tech (Leap Frog).",
            highlights: [
                "Assisted Chiron with decommissioning and archiving materials for a research project.",
                "Supported Leap Frog product development, working with prototypes and creating educational quiz content."
            ],
            tags: ["administrative"]
        },
        {
            name: "DigitalThink.com",
            location: "San Francisco",
            position: "Contract Graphic Designer",
            startDate: "2000-07-01",
            endDate: "2000-10-31",
            summary: "Created visual assets for an eLearning platform, collaborating with course developers to communicate technical concepts visually.",
            highlights: [
                "Designed instructional graphics to support technical eLearning course content.",
                "Partnered with course developers to visually communicate complex concepts for online learners.",
                "Optimized images for web delivery."
            ],
            tags: ["design"]
        },
        {
            name: "Mediaplex",
            location: "San Francisco, CA",
            position: "Designer / Media Consultant",
            startDate: "1999-09-01",
            endDate: "2000-06-30",
            summary:
                "Rich Media specialist researching emerging technologies and translating technical specifications into useful direction for engineering and product teams.",
            highlights: [
                "Researched emerging web technologies and translated complex specifications into direction engineering and product could act on.",
                "Partnered with engineering and product teams to expand platform capabilities based on research findings.",
                "Evaluated browser ecosystems and compatibility requirements to shape cross-platform strategies."
            ],
            tags: ["design"]
        },
        {
            name: "Media Alliance",
            location: "San Francisco, CA",
            position: "Contract Instructor",
            website: "https://www.media-alliance.org/",
            startDate: "2001-03-01",
            endDate: "2002-02-28",
            summary:
                "Ran adult-ed workshops on Office, Photoshop, and web fundamentals for beginners entering the workforce.",
            highlights: [
                "Designed and taught structured workshops on Microsoft Office Suite, Adobe Photoshop, and web fundamentals.",
                "Provided one-on-one tutoring and technical assistance to keep students moving.",
                "Managed the computer lab, keeping equipment and software ready for daily classes."
            ],
            tags: ["instructor"]
        },
        {
            name: "Tele Atlas (Formerly Etak)",
            location: "Menlo Park, CA",
            position: "Instructor",
            startDate: "2000-11-01",
            endDate: "2001-01-31",
            summary:
                "Developed and delivered training programs on data collection methodologies, evaluating trainee performance against quality standards.",
            highlights: [
                "Developed and delivered training on data collection techniques, observational best practices, and proprietary software.",
                "Evaluated trainee performance through practical exercises and assessments to keep them aligned with quality guidelines.",
                "Provided constructive feedback and one-on-one coaching to improve trainee accuracy and efficiency.",
                "Served as go-to resource for protocol clarification, contributing to data quality improvement."
            ],
            tags: ["instructor"]
        },
        {
            name: "Bay Area Video Coalition",
            location: "San Francisco, CA",
            position: "Contract Instructor",
            website: "https://www.bavc.org/",
            startDate: "1999-10-01",
            endDate: "2000-05-31",
            summary:
                "Taught advanced Adobe After Effects and Dreamweaver at a professional video coalition, mentoring students on portfolio-quality work.",
            highlights: [
                "Developed and taught curricula for Adobe After Effects and Dreamweaver.",
                "Led multi-session workshops combining lecture, demonstration, and hands-on practice.",
                "Mentored students on digital media production best practices, strengthening portfolio quality.",
                "Provided constructive feedback on projects, fostering a collaborative learning environment."
            ],
            tags: ["instructor"]
        },
        {
            name: "Houston Multimedia Center",
            location: "Houston, TX",
            position: "Instructor",
            startDate: "1997-01-01",
            endDate: "1998-04-30",
            summary:
                "Designed and taught web design and motion graphics courses, guiding adult learners from concept through execution on real projects.",
            highlights: [
                "Developed curriculum and taught classes on Adobe PageMill, HTML, Photoshop, and After Effects.",
                "Broke down complex technical concepts into digestible lessons for varied learning styles.",
                "Guided students through hands-on projects from concept to execution, building practical skills.",
                "Provided individualized support and constructive feedback to help students master techniques."
            ],
            tags: ["instructor"]
        }
    ],
    // School dates print only on "all" (showAllDates): elsewhere they just give away age. Entries with tags show
    // only on profiles that share one (and on "all"); entries without tags show everywhere.
    education: [
        {
            institution: "Austin Community College - Austin, TX",
            area: "American Sign Language",
            studyType: "Certificate",
            startDate: "2015",
            endDate: "2017",
            gpa: "4.0",
            courses: ["DB1101 - ASL I", "DB1101 - ASL II", "DB1101 - ASL III", "DB1101 - ASL IV", "CS2011 - VGC"]
        },
        {
            institution: "ASL School - Austin, TX",
            area: "American Sign Language",
            // Classes taken, no certificate earned: prints as coursework, and only on "all"
            studyType: "CE",
            tags: [],
            startDate: "2008",
            endDate: "2012",
            gpa: "n/a",
            courses: []
        },
        {
            institution: "Vista College - Berkeley, CA",
            area: "Video Editing and Life Drawing",
            studyType: "CE",
            tags: ["instructor", "design"],
            startDate: "2001",
            endDate: "2002",
            gpa: "3.143",
            courses: []
        },
        {
            institution: "A.I. of Houston - Houston, TX",
            area: "Fine Art, Typography, Layout, 3D Max",
            studyType: "CE",
            tags: ["instructor", "design"],
            startDate: "1995",
            endDate: "1996",
            gpa: "n/a",
            courses: []
        },
        {
            institution: "San Jacinto College - Pasadena, TX",
            area: "Computer Science, Fine Art",
            studyType: "CE",
            tags: ["instructor", "design"],
            startDate: "1993",
            endDate: "1995",
            gpa: "2.75",
            courses: []
        }
    ],
    // Skills: each keyword lives in exactly one category, and every category shows
    // all of its keywords (keywordLimit: 0). Skills render in a two-column grid, so
    // keep the visible category count EVEN for every profile:
    //   qa-lead 6, qa-ai 8, business-analyst 6, instructor 6, cs 4, product-owner 8
    skills: [
        {
            name: "Product Ownership",
            tags: ["product-owner"],
            keywordLimit: 0,
            keywords: [
                "Backlog Management & Prioritization",
                "Product Decision Records",
                "User Feedback Synthesis",
                "Playtesting",
                "Release Planning & Versioning",
                "Definition of Done"
            ]
        },
        {
            name: "Testing",
            tags: ["qa-lead", "qa-ai", "business-analyst", "product-owner"],
            keywordLimit: 0,
            keywords: [
                "Manual & Exploratory",
                "Functional",
                "Regression",
                "UAT",
                "Integration",
                "Smoke & Sanity",
                "End-to-End",
                "Usability"
            ]
        },
        {
            name: "Test Management",
            tags: ["qa-lead", "qa-ai", "business-analyst", "product-owner"],
            keywordLimit: 0,
            keywords: [
                "Test Strategy & Planning",
                "Test Case Design",
                "Requirements Traceability",
                "Defect Triage & Root Cause Analysis",
                "Release Go/No-Go & Risk Assessment",
                "HIPAA Compliance"
            ]
        },
        {
            name: "API & Platforms",
            tags: ["qa-ai"],
            keywordLimit: 0,
            keywords: [
                "REST & SOAP API Testing (Postman)",
                ".NET & Java Systems",
                "Web Applications",
                "Mobile (iOS/Android)",
                "Desktop (Windows/Mac/Linux)",
                "Cross-Browser & Cross-Platform Compatibility"
            ]
        },
        {
            name: "AI & LLM Validation",
            tags: ["qa-ai"],
            keywordLimit: 0,
            keywords: [
                "LLM Output Validation",
                "Hallucination Detection & Fact-Checking",
                "Red Teaming & Adversarial Testing",
                "Prompt Engineering & Pipeline Design",
                "AI Workflow Automation",
                "AI Pair Programming (Claude Code)",
                "AI Assistants (Claude, ChatGPT, Gemini, Local Models)"
            ]
        },
        {
            name: "Training & Enablement",
            tags: ["instructor"],
            keywordLimit: 0,
            keywords: [
                "Curriculum Development",
                "Classroom & Workshop Facilitation",
                "Software Instruction",
                "Onboarding & Knowledge Transfer",
                "SOP & Documentation Writing",
                "One-on-One Coaching"
            ]
        },
        {
            name: "Business Analysis",
            tags: ["qa-lead", "qa-ai", "business-analyst", "instructor", "product-owner"],
            keywordLimit: 0,
            keywords: [
                "Requirements Elicitation",
                "User Stories & Acceptance Criteria",
                "Gap Analysis",
                "Process Mapping",
                "Functional Specifications",
                "Stakeholder Management",
                "Change Management"
            ]
        },
        {
            name: "Customer Support",
            tags: ["customer-service"],
            keywordLimit: 0,
            keywords: [
                "High-Touch & High-Volume Support",
                "De-escalation & Conflict Resolution",
                "Account Recovery",
                "Live Chat & Ticket Systems",
                "Active Listening & Empathetic Communication",
                "Trust & Safety (Fraud & Exploit Investigation)",
                "Technical Troubleshooting & Incident Response"
            ]
        },
        {
            name: "Accessibility & Inclusion",
            tags: ["accessibility", "qa-lead", "qa-ai", "business-analyst", "instructor", "customer-service", "product-owner"],
            keywordLimit: 0,
            keywords: [
                "Section 508 & WCAG",
                "JAWS & NVDA Screen Readers",
                "Inclusive User Research",
                "End-User Advocacy",
                "Deaf Cultural Competency & ASL (Conversational)"
            ]
        },
        {
            name: "Leadership & Collaboration",
            tags: ["qa-lead", "qa-ai", "business-analyst", "instructor", "product-owner"],
            keywordLimit: 0,
            keywords: [
                "Team Leadership & Mentoring",
                "Scrum Master & Agile Transformation",
                "SDLC",
                "Process Standardization",
                "Cross-Functional Collaboration",
                "Remote & Distributed Teams"
            ]
        },
        {
            name: "Tools & Technologies",
            tags: ["qa-lead", "qa-ai", "business-analyst", "instructor", "product-owner"],
            keywordLimit: 0,
            keywords: [
                "JIRA (Admin) & Confluence",
                "Xray & TestRail",
                "GitHub & CI/CD Workflows",
                "Chrome DevTools",
                "SQL & JQL",
                "JavaScript/HTML/CSS",
                "Command Line"
            ]
        },
        {
            name: "Office & Creative Software",
            tags: ["instructor", "customer-service", "product-owner"],
            keywordLimit: 0,
            keywords: [
                "Microsoft 365 (Teams, Word, Excel, PowerPoint, Outlook)",
                "Google Workspace (Drive, Docs, Sheets)",
                "Adobe Creative Cloud (Photoshop, Illustrator, After Effects)",
                "Canva",
                "GIMP"
            ]
        },
        {
            name: "Live Events & A/V",
            tags: ["event-host", "customer-service"],
            keywordLimit: 0,
            keywords: [
                "Live Sound Engineering & Mixing",
                "A/V Setup & Strike",
                "Music Programming & Live Cueing",
                "Performer & Client Coordination",
                "Hosting & MC",
                "Crowd Engagement"
            ]
        }
    ],
    languages: [
        {
            language: "English",
            fluency: "Native speaker"
        },
        {
            language: "Spanish",
            fluency: "Conversational"
        },
        {
            language: "ASL",
            fluency: "Conversational"
        }
    ]
};