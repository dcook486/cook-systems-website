const content = window.SITE_CONTENT || { resume: null, projects: [] };

const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
});

const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

function setMenu(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
});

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
    if (!resume) {
        root.appendChild(el('p', 'section-sub', 'Resume content is missing from content.js.'));
        return;
    }

    root.append(
        renderRoleGroup('Current', 'resume-current-heading', resume.currentRoles || [], { past: false }),
        renderRoleGroup('Previous roles', 'resume-previous-heading', resume.previousRoles || [], { past: true }),
        renderEducation(resume.education || []),
        renderSkills(resume.skills || [])
    );
}

function renderRoleGroup(label, headingId, roles, options) {
    const group = el('div', 'resume-group');
    const heading = el('h3', 'resume-label', label);
    heading.id = headingId;
    group.appendChild(heading);
    const grid = el('div', 'role-grid');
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
    if (role.bullets && role.bullets.length) card.appendChild(renderBullets(role.bullets));
    return card;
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
        if (entry.detail) card.appendChild(el('p', 'resume-summary', entry.detail));
        grid.appendChild(card);
    });
    group.appendChild(grid);
    return group;
}

function renderSkills(skills) {
    const group = el('div', 'resume-group');
    const heading = el('h3', 'resume-label', 'Skills');
    heading.id = 'resume-skills-heading';
    group.appendChild(heading);
    const list = el('ul', 'skill-list');
    list.setAttribute('aria-labelledby', 'resume-skills-heading');
    skills.forEach((skill) => {
        const placeholder = isPlaceholder(skill);
        const item = el('li', 'skill-chip' + (placeholder ? ' is-placeholder' : ''));
        if (skill.id) item.id = skill.id;
        if (placeholder) {
            item.dataset.placeholder = 'true';
            item.appendChild(placeholderFlag());
            item.setAttribute('aria-label', 'TODO placeholder, not a real skill: ' + skill.name);
        }
        item.appendChild(el('span', 'skill-name', skill.name));
        list.appendChild(item);
    });
    group.appendChild(list);
    return group;
}

function renderProjects(projects) {
    const grid = document.getElementById('projectGrid');
    if (!projects.length) {
        grid.appendChild(el('p', 'section-sub', 'Add a project to the projects array in content.js.'));
        return;
    }
    projects.forEach((project) => {
        const card = el('article', 'project-card fade-up');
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

renderResume(content.resume);
renderProjects(content.projects);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => entry.target.classList.add('visible'), +delay);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    formStatus.textContent = 'Sending your message.';
    try {
        const res = await fetch(e.target.action, {
            method: 'POST',
            body: new FormData(e.target),
            headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
            btn.textContent = 'Message Sent!';
            btn.style.background = '#059669';
            formStatus.textContent = 'Message sent. David will get back to you.';
            e.target.reset();
        } else {
            btn.textContent = 'Something went wrong';
            btn.style.background = '#dc2626';
            formStatus.textContent = 'Something went wrong. You can email david@cooksystemsconsulting.com instead.';
        }
    } catch {
        btn.textContent = 'Something went wrong';
        btn.style.background = '#dc2626';
        formStatus.textContent = 'Something went wrong. You can email david@cooksystemsconsulting.com instead.';
    }
    btn.disabled = false;
    setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; }, 3000);
});
