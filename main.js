const content = window.SITE_CONTENT || { resume: null, projects: [] };

const nav = document.getElementById('nav');
if (nav) {
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 24);
    });
}

const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

function setMenu(open) {
    if (!links || !toggle) return;
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (toggle && links) {
    toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
    links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenu(false);
    });
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null && text !== '') node.textContent = text;
    return node;
}

function isPlaceholder(entry) {
    if (!entry || entry.placeholder) return true;
    return Object.values(entry).some((value) => typeof value === 'string' && value.includes('TODO'));
}

function placeholderFlag() {
    return el('p', 'placeholder-flag', 'TODO placeholder — not a real fact');
}

function renderResume(resume) {
    const root = document.getElementById('resumeRoot');
    if (!root) return;
    if (!resume) {
        root.appendChild(el('p', null, 'Resume content is missing from content.js.'));
        return;
    }
    root.append(
        renderRoleGroup('Current', 'resume-current-heading', resume.currentRoles || [], { past: false }),
        renderRoleGroup('Previous roles', 'resume-previous-heading', resume.previousRoles || [], { past: true }),
        renderEducation(resume.education || [])
    );
    const skills = renderSkills(resume.skills || []);
    if (skills) root.append(skills);
}

function renderRoleGroup(label, headingId, roles, options) {
    const group = el('div', 'resume-group');
    const heading = el('h3', 'resume-label', label);
    heading.id = headingId;
    group.appendChild(heading);
    const grid = el('div', options.past ? 'role-grid role-grid-past' : 'role-grid');
    grid.setAttribute('aria-labelledby', headingId);
    roles.forEach((role) => grid.appendChild(renderRoleCard(role, options)));
    group.appendChild(grid);
    return group;
}

function renderRoleCard(role, options) {
    const placeholder = isPlaceholder(role);
    const card = el('article', 'resume-card' + (placeholder ? ' is-placeholder' : ''));
    if (role.id) card.id = role.id;
    if (placeholder) {
        card.dataset.placeholder = 'true';
        card.appendChild(placeholderFlag());
    } else if (options.past) {
        card.appendChild(el('p', 'past-role-label', 'Past role'));
    }
    card.appendChild(el('h4', 'resume-role-title', role.title));
    const where = [role.organization, role.location].filter(Boolean).join(' · ');
    if (where) card.appendChild(el('p', 'resume-where', where));
    if (role.dates) card.appendChild(el('p', 'resume-dates', role.dates));
    const bullets = visibleBullets(role.bullets);
    if (bullets.length) card.appendChild(renderBullets(bullets));
    return card;
}

function visibleBullets(bullets) {
    return (bullets || []).filter((bullet) => bullet && bullet.text && String(bullet.text).trim() && !isPlaceholder(bullet));
}

function renderBullets(bullets) {
    const list = el('ul', 'resume-bullets');
    bullets.forEach((bullet) => {
        const placeholder = isPlaceholder(bullet);
        const item = el('li', placeholder ? 'is-placeholder' : '');
        if (placeholder) {
            item.dataset.placeholder = 'true';
            item.appendChild(placeholderFlag());
        }
        item.appendChild(el('p', 'bullet-text', bullet.text));
        list.appendChild(item);
    });
    return list;
}

function renderEducation(entries) {
    const group = el('div', 'resume-group');
    const heading = el('h3', 'resume-label', 'Education');
    heading.id = 'resume-education-heading';
    group.appendChild(heading);
    const grid = el('div', 'education-grid');
    grid.setAttribute('aria-labelledby', 'resume-education-heading');
    entries.forEach((entry) => {
        const placeholder = isPlaceholder(entry);
        const card = el('article', 'resume-card' + (placeholder ? ' is-placeholder' : ''));
        if (entry.id) card.id = entry.id;
        if (placeholder) {
            card.dataset.placeholder = 'true';
            card.appendChild(placeholderFlag());
        }
        card.appendChild(el('h4', 'resume-credential', entry.credential));
        if (entry.school) card.appendChild(el('p', 'resume-where', entry.school));
        if (entry.dates) card.appendChild(el('p', 'resume-dates', entry.dates));
        grid.appendChild(card);
    });
    group.appendChild(grid);
    return group;
}

function renderSkills(skills) {
    const real = (skills || []).filter((skill) => skill && skill.name && String(skill.name).trim() && !isPlaceholder(skill));
    if (!real.length) return null;
    const group = el('div', 'resume-group');
    const heading = el('h3', 'resume-label', 'Skills');
    heading.id = 'resume-skills-heading';
    group.appendChild(heading);
    const list = el('ul', 'skill-list');
    list.setAttribute('aria-labelledby', 'resume-skills-heading');
    real.forEach((skill) => {
        const item = el('li', 'skill-chip');
        if (skill.id) item.id = skill.id;
        item.appendChild(el('span', 'skill-name', skill.name));
        list.appendChild(item);
    });
    group.appendChild(list);
    return group;
}

function renderProjects(projects) {
    const grid = document.getElementById('projectGrid');
    if (!grid) return;
    if (!projects.length) {
        grid.appendChild(el('p', null, 'Add a project to the projects array in content.js.'));
        return;
    }
    projects.forEach((project) => {
        const card = el('article', 'project-card');
        card.appendChild(el('h3', 'project-title', project.name));
        card.appendChild(el('p', 'project-summary', project.summary));
        if (project.tags && project.tags.length) {
            const tags = el('ul', 'project-tags');
            project.tags.forEach((tag) => tags.appendChild(el('li', null, tag)));
            card.appendChild(tags);
        }
        if (project.url) {
            const link = el('a', 'project-link', 'Visit site');
            link.href = project.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.appendChild(el('span', 'sr-only', ' ' + project.name + ' (opens in a new tab)'));
            card.appendChild(link);
        }
        grid.appendChild(card);
    });
}

const aboutText = document.getElementById('aboutText');
if (aboutText && content.about) aboutText.textContent = content.about;

renderResume(content.resume);
renderProjects(content.projects || []);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
    document.documentElement.classList.add('animate');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node));
}

const sectionLinks = links ? [...links.querySelectorAll('a[href^="#"]')] : [];
const sections = sectionLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
if (sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
        const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = '#' + visible.target.id;
        sectionLinks.forEach((link) => {
            const active = link.getAttribute('href') === id;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }, { rootMargin: '-18% 0px -55% 0px', threshold: [0.15, 0.4, 0.7] });
    sections.forEach((section) => sectionObserver.observe(section));
}

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        btn.textContent = 'Sending...';
        btn.disabled = true;
        formStatus.className = 'form-status';
        formStatus.textContent = 'Sending your message.';
        try {
            const res = await fetch(e.target.action, {
                method: 'POST',
                body: new FormData(e.target),
                headers: { 'Accept': 'application/json' }
            });
            if (res.ok) {
                btn.textContent = 'Message Sent!';
                formStatus.className = 'form-status is-ok';
                formStatus.textContent = 'Message sent. David will get back to you.';
                e.target.reset();
            } else {
                btn.textContent = 'Something went wrong';
                formStatus.className = 'form-status is-error';
                formStatus.textContent = 'Something went wrong. You can email david@cooksystemsconsulting.com instead.';
            }
        } catch {
            btn.textContent = 'Something went wrong';
            formStatus.className = 'form-status is-error';
            formStatus.textContent = 'Something went wrong. You can email david@cooksystemsconsulting.com instead.';
        }
        btn.disabled = false;
        setTimeout(() => { btn.textContent = 'Send Message'; }, 3000);
    });
}
