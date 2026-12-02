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
// Do not invent accomplishments, clients, or results.
//
// Bullets and skills are intentionally empty and are not shown.
// Add bullets later inside a role's bullets array: { text: "What you actually did" }
// Add skills later in the skills array: { name: "Skill name" }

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
                bullets: []
            },
            {
                id: "role-elevi",
                placeholder: false,
                title: "Director of Operations",
                organization: "ELE'VI Skin and Medical Aesthetics",
                location: "Omaha, NE",
                dates: "Jun 2026 to Present",
                bullets: []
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
                bullets: []
            },
            {
                id: "role-apo",
                placeholder: false,
                title: "Associate Product Owner",
                organization: "Mutual of Omaha",
                location: "Omaha, NE",
                dates: "Aug 2023 to May 2025",
                bullets: []
            },
            {
                id: "role-intern",
                placeholder: false,
                title: "Product Owner Intern",
                organization: "Mutual of Omaha",
                location: "Omaha, NE",
                dates: "May 2023 to Aug 2023",
                bullets: []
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
        skills: []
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
