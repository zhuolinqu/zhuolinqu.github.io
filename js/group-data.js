// ============================================================
//  RESEARCH GROUP DATA — Edit this file to update group.html
// ============================================================
//
//  HOW TO ADD A PERSON:
//  1. Copy the template block below into the "members" list
//     (order doesn't matter — the page sorts automatically)
//  2. Fill in the fields, save, and upload to GitHub
//  3. Put headshots in pics/group/ (square crop, ~400 x 400 px)
//
//  WHEN SOMEONE GRADUATES OR LEAVES:
//  Set  end: YYYY  and they move to the Alumni section automatically.
//  Optionally add  currentStatus  (and update degree to the one earned).
//
//  TEMPLATE — copy from here:
// ─────────────────────────────────────────────────
//    {
//      name: "First Last",
//      photo: "pics/group/first-last.jpg",  DELETE for a placeholder with initials
//      role: "Undergraduate Researcher",    e.g. "Graduate Research Assistant", "Postdoc",
//                                           "REU Student", "High School Intern"
//      degree: "B.S. Mathematics, UTSA",    degree working toward (or earned, for alumni);
//                                           for high school interns, the school name
//      start: 2025,                         year they joined the group
//      end: null,                           null = current member; YYYY = alumni
//      project: "One or two sentences about the project.",   <em>italics</em> OK
//      outputs: [                           papers, posters, talks, awards — DELETE if none
//        { text: "Poster, SIAM TX-LA Section Meeting, 2026", link: "..." }   link optional
//      ],
//      links: {                             any of these — DELETE the ones not used
//        linkedin: "https://www.linkedin.com/in/...",
//        website:  "https://...",
//        github:   "https://github.com/...",
//        scholar:  "https://scholar.google.com/..."
//      },
//      currentStatus: "..."                 alumni only — DELETE if unknown
//    },
// ─────────────────────────────────────────────────
//
// ============================================================

var groupData = {

  members: [

    // ── CURRENT MEMBERS ─────────────────────────────────────

    {
      name: "Oscar Olbera",
      photo: "pics/group/olbera-oscar.jpg",
      role: "Graduate Research Assistant",
      degree: "M.S. Mathematics, UTSA",
      start: 2025,
      end: null,
      project: "Models gene-drive strategies for mosquito control, focusing on the <em>Medea</em> gene-drive mechanism for replacing wild mosquito populations.",
      outputs: [
        { text: "Poster: Mathematical modeling of the <em>Medea</em> gene-drive mechanism for mosquito population control (2026)",
          link: "presentations/2026_OO_Gene_Drive.pdf" }
      ],
      links: {
        linkedin: "https://www.linkedin.com/in/oscar-olbera/"
      }
    },

    {
      name: "Stephen Rajendran",
      photo: "pics/group/rajendran-stephen.jpg",
      role: "High School Intern",
      degree: "Health Careers High School",
      start: 2026,
      end: null,
      project: "Models the New World screwworm and its control by the sterile insect technique (SIT)."
    },

    // ── ALUMNI ──────────────────────────────────────────────

    {
      name: "Lauren Estrada",
      role: "Graduate Research Assistant",
      degree: "M.S. Applied-Industrial Mathematics, UTSA (2025)",
      start: 2024,
      end: 2025,
      project: "Modeled the impact of human behavior on the spread of mosquito-borne diseases.",
      outputs: [
        { text: "Poster: Modeling the interplay of human behaviors and mosquito-borne diseases through a behavior-driven socio-biological framework (2025)",
          link: "presentations/2025_LE_Human_Behavior.pdf" }
      ],
      currentStatus: "KBR Government"
    },

    {
      name: "Josh Lopez",
      role: "Graduate Research Assistant",
      degree: "M.S. Mathematics, UTSA (2025)",
      start: 2023,
      end: 2025,
      outputs: [
        { text: "Poster: Assessing the Impact of Seasonality on <em>Wolbachia</em> Controls for Mosquito-Borne Diseases (2025)",
          link: "presentations/2025_JL_Wolbachia.pdf" }
      ],
      links: {
        linkedin: "https://www.linkedin.com/in/joshua-lopez-535422417"
      },
      currentStatus: "Professional Tutor, Northwest Vista College"
    },

    {
      name: "Abhi Ashwath",
      photo: "pics/group/ashwath-abhi.jpg",
      role: "High School Intern",
      degree: "Saint Mary's Hall",
      start: 2026,
      end: 2026,
      project: "Studied the structure of the basic reproduction number <em>R</em><sub>0</sub> across compartmental disease models.",
      outputs: [
        { text: "Poster: <em>R</em><sub>0</sub>: The Mathematics behind Disease Outbreak (2026)",
          link: "presentations/2026_AA_R0.pdf" }
      ],
      links: {
        linkedin: "https://www.linkedin.com/in/abhi-ashwath/"
      },
      currentStatus: "Undergraduate in Applied Mathematics, UC Berkeley"
    }

  ]
};
