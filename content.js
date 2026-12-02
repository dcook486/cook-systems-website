// Editable site content. No build step — edit this file and refresh.
// index.html reads this file.
//
// ADD A PORTFOLIO PROJECT
// Copy an object in `projects` and set name, summary, url, and tags.
// The site renders one card per object, in this order.
//
//   {
//     name: "Project name",
//     summary: "A sentence or two.",
//     url: "https://example.com",
//     tags: ["A tag", "Another tag"]
//   }
//
// FILL IN THE RESUME
// Current roles, previous roles, and education below are real.
// Previous titles at Mutual of Omaha are past roles. Do not describe
// David as a current Product Owner.
// Graduation years are unknown. Leave education dates empty. Do not invent them.
//
// Anything with placeholder: true is a blank, not a fact. It renders with a
// visible TODO treatment. Replace the TODO text, then set placeholder to false.
// Do not invent accomplishments, clients, or results.
//
// Placeholders David still needs to fill:
// - currentRoles[0] (role-legacy) bullets
// - currentRoles[1] (role-elevi) bullets
// - previousRoles[0] (role-po) bullets
// - previousRoles[1] (role-apo) bullets
// - previousRoles[2] (role-intern) bullets
// - skills[0] (skill-1) name
// - skills[1] (skill-2) name
// - skills[2] (skill-3) name
//
// To add a bullet, replace the placeholder object:
//   { placeholder: false, text: "What you actually did" }
// Copy a skill object to add another skill, then set placeholder to false
// once the name is real.

window.SITE_CONTENT = {
    about: "I'm David Cook. I manage business operations for an independent medical clinic with previous enterprise experience. I'm passionate about building systems and optimizing efficiency for teams.",
    resume: {
        currentRoles: [
            {
                id: "role-legacy",
                placeholder: false,
                title: "Director of Operations",
                organization: "Family Medicine at Legacy",
                location: "Omaha, NE",
                dates: "Jun 2026 to Present",
                bullets: [
                    { placeholder: true, text: "TODO: add bullets for this role" }
                ]
            },
            {
                id: "role-elevi",
                placeholder: false,
                title: "Director of Operations",
                organization: "ELE'VI Skin and Medical Aesthetics",
                location: "Omaha, NE",
                dates: "Jun 2026 to Present",
                bullets: [
                    { placeholder: true, text: "TODO: add bullets for this role" }
                ]
            }
        ],
        previousRoles: [
            {
                id: "role-po",
                placeholder: false,
                title: "Product Owner",
                organization: "Mutual of Omaha",
                location: "Omaha, NE",
                dates: "May 2025 to May 2026",
                bullets: [
                    { placeholder: true, text: "TODO: add bullets for this role" }
                ]
            },
            {
                id: "role-apo",
                placeholder: false,
                title: "Associate Product Owner",
                organization: "Mutual of Omaha",
                location: "Omaha, NE",
                dates: "Aug 2023 to May 2025",
                bullets: [
                    { placeholder: true, text: "TODO: add bullets for this role" }
                ]
            },
            {
                id: "role-intern",
                placeholder: false,
                title: "Product Owner Intern",
                organization: "Mutual of Omaha",
                location: "Omaha, NE",
                dates: "May 2023 to Aug 2023",
                bullets: [
                    { placeholder: true, text: "TODO: add bullets for this role" }
                ]
            }
        ],
        education: [
            {
                id: "education-mba",
                placeholder: false,
                credential: "MBA, Information Technology",
                school: "University of Nebraska at Omaha",
                dates: ""
            },
            {
                id: "education-bba",
                placeholder: false,
                credential: "BBA, Business Administration and Management",
                school: "University of Nebraska-Lincoln",
                dates: ""
            }
        ],
        skills: [
            { id: "skill-1", placeholder: true, name: "TODO: skill" },
            { id: "skill-2", placeholder: true, name: "TODO: skill" },
            { id: "skill-3", placeholder: true, name: "TODO: skill" }
        ]
    },
    projects: [
        {
            name: "KnowBall",
            summary: "An NBA player guessing game with daily challenges. You get progressive clues — career stats, teams, accolades — and try to figure out who the player is. Leaderboards, friends, streaks. Built because I'm an NBA nerd and I wanted a game I'd actually play every day.",
            url: "https://knowball-two.vercel.app",
            tags: ["NBA", "Daily game"]
        },
        {
            name: "Cook Systems Consulting",
            summary: "This website. I help small businesses with the way the operation runs — the people, the process, and the systems around them — and I wanted a place that sounds like me.",
            url: "https://cooksystemsconsulting.com",
            tags: ["Consulting", "This site"]
        }
    ]
};
