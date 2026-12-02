# Cook Systems Consulting

Static site for cooksystemsconsulting.com. Consulting is the lead. There is no build step. `wrangler.jsonc` serves this directory as static assets.

Resume entries and portfolio cards are rendered from `content.js`.

## Add a portfolio project

Edit the `projects` array in `content.js`. Copy an object and set `name`, `summary`, `url`, and `tags`. The site renders one card per object.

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

What is still blank:

- Bullets on each current role and each previous role (`role-legacy`, `role-elevi`, `role-po`, `role-apo`, and `role-intern`)
- Skill names (`skill-1`, `skill-2`, `skill-3`)

The Mutual of Omaha titles are previous roles. Do not describe David as a current Product Owner. Graduation years are unknown, so education dates stay empty. Do not invent accomplishments, schools, years, clients, or results.
