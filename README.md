# Cook Systems Consulting

Static site for cooksystemsconsulting.com. Consulting is the lead. The resume and portfolio sit alongside it so David can keep adding to them.

There is no build step. `wrangler.jsonc` serves this directory as static assets.

`index.html` is a picker for three full design directions. They share `content.js`.

- `option-a.html` — editorial. Warm paper, serif, magazine pacing. No photo.
- `option-b.html` — bold. Color block, large sans-serif, tight grid. No photo.
- `option-c.html` — personal. Sidebar and a resume timeline, with an empty spot for a real photo.

There is no illustrated portrait on the site.

## Add a portfolio project

Edit the `projects` array in `content.js`. Copy an object and set `name`, `summary`, `url`, and `tags`. The site renders one card per object. A longer note is at the top of `content.js`.

```js
{
    name: "Project name",
    summary: "A sentence or two.",
    url: "https://example.com",
    tags: ["A tag", "Another tag"]
}
```

## Fill in the resume

Edit the `resume` object in `content.js`. Entries with `placeholder: true` are blanks, not facts, and they show a TODO treatment on the page. Replace the TODO text, then set `placeholder` to `false`.

Roles and education are already filled in. What is still blank:

- Bullets on each current role and each previous role (`bullets` arrays on `role-legacy`, `role-elevi`, `role-po`, `role-apo`, and `role-intern`)
- Skill names (`skill-1`, `skill-2`, `skill-3`)

The Mutual of Omaha titles are previous roles. Do not describe David as a current Product Owner. Graduation years are unknown, so education dates stay empty. Do not invent accomplishments, schools, years, clients, or results. The same list is at the top of `content.js`.
