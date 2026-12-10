/* =========================================================
   Shivam Kumar Choudhary | Cybersecurity project hub
   ---------------------------------------------------------
   HOW TO EDIT THIS SITE
   Almost everything you will want to change is in the DATA
   section at the top of this file:
     LINKS          -> your profile links
     SKILLS         -> the "current ability" meters
     PROJECTS       -> project case studies + evidence links
     COMPETITIONS   -> CTFs / hackathons (empty until you add one)
     WRITEUPS       -> TryHackMe or other write-ups
     CERTS          -> certificates
     ACHIEVEMENTS   -> community / achievements
   Any text that starts with "[" (for example "[Add: ...]") is
   shown as an amber PLACEHOLDER. Replace it with real details.
   An empty url ('') is also shown as a PLACEHOLDER button.
   ========================================================= */

/* ===================== DATA ===================== */

const LINKS = {
  github: 'https://github.com/Codeswithshivam',
  linkedin: 'https://www.linkedin.com/in/shivam-choudhary-260349378/', // built from your profile ID; open it once to confirm it works
  email: 'shivamkumarchy9801@gmail.com',
  tryhackme: '' // PLACEHOLDER: e.g. 'https://tryhackme.com/p/yourusername'
};

/* level: 1 = Beginner, 2 = Working, 3 = Strong  (taken from your profile) */
const SKILLS = [
  { group: 'Security & networking', items: [
    ['Cybersecurity fundamentals', 1], ['Nmap', 1], ['Networking', 2], ['Computer hardware', 2]
  ]},
  { group: 'Programming & web', items: [
    ['HTML', 3], ['Python', 2], ['Java', 2], ['PHP', 2], ['CSS', 2], ['SQL', 2], ['JavaScript', 1], ['C', 1]
  ]},
  { group: 'Tools', items: [
    ['Git & GitHub', 2], ['MySQL', 2], ['XAMPP', 2], ['MS Excel', 2], ['VS Code', 2], ['React / Node.js / Bootstrap (basic)', 1]
  ]}
];

/* ---------- PROJECTS ----------
   method: 'ai' | 'tutorial' | 'independent'   (shown as a badge)
   category: 'security' | 'data' | 'web'
   evidence: add real URLs when you have them. Leave '' for a placeholder.
     shots: ['images/sniffer-1.png', ...]  (put the files in an /images folder)
*/
const PROJECTS = [
  {
    id: 'network-sniffer',
    title: 'Basic Network Sniffer in Python',
    tagline: 'A first hands-on attempt at capturing and inspecting network traffic with Python.',
    category: 'security',
    method: 'ai',
    status: 'Learning in progress',
    honest: "I built this with AI assistance and I can't yet explain every part of it on my own. I'm treating it as a starting point for learning packet analysis, not as proof of expertise.",
    what: 'A basic network sniffer written in Python: a script that listens to network traffic on my machine so the packets can be looked at and understood.',
    why: "I'm aiming for a SOC Analyst role, and SOC work starts with understanding what normal and suspicious network traffic looks like. I wanted a first hands-on project that touched real traffic instead of only reading about it.", // EDIT ME in your own words
    objective: 'Build a working basic sniffer in Python and use it as a learning vehicle for how packets, protocols and headers fit together.',
    tools: ['Python', '[Add: libraries used, e.g. socket / Scapy]'],
    did: [
      'Created a basic network sniffer in Python with AI assistance.',
      '[Add: what you ran it on and which packet details it displays]',
      '[Add: anything you changed, tested or broke and fixed yourself]'
    ],
    skills: [
      'Python scripting (practising)',
      'Networking fundamentals: packets, protocols, headers (learning)',
      'Reading and questioning AI-generated code',
      'Being honest about what I do and do not yet understand'
    ],
    outcome: 'A basic sniffer script, plus a clear next step: study each part of the code until I can explain and extend it independently.',
    relevance: 'Packet capture and traffic analysis sit behind tools like Wireshark and intrusion-detection systems that SOC teams rely on. Understanding it at code level will help me read alerts with more context.',
    evidence: {
      github: '',      // PLACEHOLDER: repository URL
      shots: [],       // PLACEHOLDER: e.g. ['images/sniffer-1.png']
      writeup: '',     // PLACEHOLDER: write-up / blog URL
      demo: '',        // PLACEHOLDER: demo video URL
      docs: ''         // PLACEHOLDER: README / documentation URL
    }
  },
  {
    id: 'store-sales-dashboard',
    title: 'Store Orders Sales Analysis',
    tagline: 'An interactive Excel dashboard built from 31,000+ store orders.',
    category: 'data',
    method: 'tutorial',
    status: 'Completed',
    honest: 'I followed a tutorial for this project. The value for me was learning the techniques on a realistic, large dataset.',
    what: 'An Excel dashboard that analyses more than 31,000 store orders and shows monthly sales, sales by channel, and sales by gender and age group.',
    why: 'To practise turning a large raw dataset into something readable. Working with structured data is useful in any IT role, including security.', // EDIT ME
    objective: 'Summarise the orders into a few clear views and make them interactive so anyone can filter by what they care about.',
    tools: ['Microsoft Excel', 'Pivot Tables', 'Charts', 'Filters', 'Slicers'],
    did: [
      'Followed a guided tutorial to analyse 31,000+ orders.',
      'Built Pivot Tables for monthly sales, sales channel, gender and age group.',
      'Turned them into charts on a single dashboard.',
      'Added filters and slicers so the dashboard is interactive.',
      '[Add: one or two insights the data showed]'
    ],
    skills: ['Pivot Tables', 'Data visualisation', 'Slicers and filters', 'Organising large datasets'],
    outcome: 'A working interactive dashboard with four views of the sales data: by month, channel, gender and age group.',
    relevance: 'Not a security project, but the habit is relevant: SOC analysts work through large volumes of alerts and logs, and slicing data by time and category to spot patterns is the same mindset used in a SIEM.',
    evidence: {
      github: '',
      shots: [],       // PLACEHOLDER: dashboard screenshots
      writeup: '',
      demo: '',
      docs: ''
    }
  },
  {
    id: 'logistics-website',
    title: 'Logistics Website',
    tagline: 'A static logistics webpage built with HTML, CSS and JavaScript.',
    category: 'web',
    method: 'ai',
    status: 'Local build · not deployed',
    honest: 'Built with help from Claude AI. I can explain the basics and make small changes on my own, and I am still growing my independence with it.',
    what: 'A static webpage for a logistics business, built locally with HTML, CSS and JavaScript.',
    why: 'To practise web fundamentals. Understanding how pages, forms and requests work is the base for understanding web security later.', // EDIT ME
    objective: 'Produce a clean, working static site and learn how its HTML structure, CSS styling and JavaScript behaviour fit together.',
    tools: ['HTML', 'CSS', 'JavaScript', 'Claude AI (assistant)'],
    did: [
      'Built the static site with Claude AI assistance.',
      'Learned how the HTML, CSS and JavaScript pieces connect.',
      'Can explain the basics and make small edits independently.',
      'Runs locally only; not deployed yet.'
    ],
    skills: ['HTML structure', 'CSS styling basics', 'JavaScript basics', 'Reading and editing code written with AI help'],
    outcome: 'A working static website that runs locally. Publishing it (for example through GitHub Pages) is a natural next step.',
    relevance: 'Many incidents SOC teams investigate involve web applications somewhere. Knowing how a basic site is put together helps me understand what web-based alerts and vulnerabilities are describing.',
    demoNote: 'Not deployed yet',
    evidence: {
      github: '',
      shots: [],       // PLACEHOLDER: page screenshots
      writeup: '',
      demo: '',
      docs: ''
    }
  }
];

/* ---------- COMPETITIONS ----------
   Leave empty until you have a real entry. Template to copy:
   {
     name: 'Competition name',
     result: 'Placement / result',
     involved: 'What the competition involved',
     areas: 'Challenge areas covered',
     learned: 'What I learned',
     evidenceLabel: 'Certificate / scoreboard / write-up',
     evidenceUrl: ''
   }
*/
const COMPETITIONS = [];

/* ---------- PRACTICAL LEARNING write-ups ----------
   Add real ones as: { title: 'Room name', note: 'What it covered', url: 'https://...' }
   Anything without a url shows as a placeholder.
*/
const WRITEUPS = [
  { title: '[Add: write-up title]', note: 'Room / lab name and what it covered', url: '' },
  { title: '[Add: write-up title]', note: 'Room / lab name and what it covered', url: '' },
  { title: '[Add: write-up title]', note: 'Room / lab name and what it covered', url: '' }
];

/* ---------- CERTIFICATIONS ----------
   "why" and "areas" are drafts based on your profile. Edit them to match
   the exact course titles and what you really covered.
*/
const CERTS = [
  {
    name: 'Cybersecurity', issuer: 'Cisco', status: 'Completed',
    why: 'To get a structured introduction to security concepts as the base for a SOC career.',
    areas: 'Cybersecurity fundamentals [confirm exact course title and topics]',
    url: ''
  },
  {
    name: 'Python', issuer: 'Physics Wallah (PW)', status: 'Completed',
    why: 'Python is the main language for security scripting and automation, so it is my core programming skill.',
    areas: 'Python programming fundamentals [confirm topics]',
    url: ''
  },
  {
    name: 'TCS iON Career Edge', issuer: 'TCS iON', status: 'Completed',
    why: 'To become workplace-ready for my first IT role.',
    areas: 'Career readiness and professional skills [confirm topics]',
    url: ''
  },
  {
    name: 'Young Professional Program', issuer: 'Soft skills', status: 'Completed',
    why: 'To strengthen communication and professional skills, which I am actively improving.',
    areas: 'Soft skills and workplace communication [confirm topics]',
    url: ''
  },
  {
    name: 'MERN Stack', issuer: 'Euphoria GenX', status: 'In progress',
    why: 'To understand how full-stack web applications are built, which helps when learning how they are attacked and defended.',
    areas: 'MongoDB, Express, React, Node.js',
    url: ''
  }
];

/* ---------- ACHIEVEMENTS / COMMUNITY ---------- */
const ACHIEVEMENTS = [
  {
    icon: 'flag',
    title: 'Captain, intra-college cricket team',
    body: 'Led an 8-player team through an intra-college tournament.',
    impact: 'Practice in coordinating a team and making decisions under pressure. Leading when needed is part of how I work.'
  },
  {
    icon: 'spark',
    title: 'College fest & intra-college activities',
    body: 'Took part in the college fest and other intra-college events.',
    impact: 'Regular teamwork and communication practice outside the classroom.'
  },
  {
    icon: 'book',
    title: 'Workshops & seminars attended',
    list: ['Java Full Stack Developer workshop', 'AI for Professional Business seminar'],
    impact: 'Attended to broaden my view of the industry. No certificates were issued.'
  },
  {
    icon: 'people', dashed: true,
    title: 'Volunteering, mentoring & talks',
    body: "Nothing to list here yet, and I'd rather leave it honest than pad it.",
    impact: 'Sharing what I learn through write-ups on this site is where I plan to start.'
  }
];

/* ===================== HELPERS ===================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isPh = (t) => typeof t === 'string' && t.trim().startsWith('[');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ICON = {
  github: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.300-1.700-1.300-1.700-1-.7.1-.7.1-.7 1.200.1 1.800 1.200 1.800 1.200 1 1.800 2.700 1.300 3.400 1 .1-.8.4-1.300.7-1.600-2.600-.3-5.300-1.300-5.300-5.700 0-1.300.5-2.300 1.200-3.100-.1-.3-.5-1.500.1-3.100 0 0 1-.3 3.200 1.200a11 11 0 0 1 5.800 0c2.200-1.500 3.200-1.200 3.200-1.200.6 1.600.2 2.800.1 3.100.8.800 1.200 1.800 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.4.400.8 1.100.8 2.200v3.200c0 .3.2.7.8.6A11.500 11.500 0 0 0 23.500 12 11.500 11.500 0 0 0 12 .5z"/></svg>',
  image: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.8" fill="currentColor"/><path d="M4 18l5-5 4 4 3-3 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  doc: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 9.500l5 2.500-5 2.500z" fill="currentColor"/></svg>',
  book: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  link: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  info: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v6M12 7.500v.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8M10 17h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  flag: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  spark: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM18 16l.8 2.200L21 19l-2.200.8L18 22l-.8-2.200L15 19l2.200-.8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  people: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="9" cy="8" r="3.200" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 20c0-3.300 2.700-6 6-6s6 2.700 6 6M16 5.500a3 3 0 0 1 0 5.500M17.500 14.300c2 .7 3.500 2.700 3.500 5.700" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  shield: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.500 12l2.500 2.500 4.500-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

const METHOD = {
  ai:          { label: 'AI-assisted',      cls: 'tag--warn' },
  tutorial:    { label: 'Tutorial-guided',  cls: 'tag--warn' },
  independent: { label: 'Independent',      cls: 'tag--ok' }
};
const CATEGORY = { security: 'Security', data: 'Data', web: 'Web' };

/* One evidence button: real link if url is set, otherwise a labelled placeholder */
function evidenceItem({ icon, label, url, note, hint }) {
  if (url) {
    return `<a class="ev" href="${esc(url)}" target="_blank" rel="noopener">${ICON[icon]}<span>${esc(label)}</span><em>Open ↗</em></a>`;
  }
  return `<span class="ev ev--ph" title="${esc(hint || 'Placeholder: add the URL in script.js')}">${ICON[icon]}<span>${esc(label)}</span><em>${esc(note || 'Placeholder')}</em></span>`;
}

/* ===================== RENDER ===================== */

function renderLinks() {
  $$('[data-link]').forEach((a) => {
    const k = a.dataset.link;
    if (k === 'email') a.href = 'mailto:' + LINKS.email;
    else if (LINKS[k]) a.href = LINKS[k];
  });
  const th = $('[data-ph="tryhackme"]');
  if (th && LINKS.tryhackme) {
    const a = document.createElement('a');
    a.className = 'ev';
    a.href = LINKS.tryhackme; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = `${ICON.link}<span>TryHackMe profile</span><em>Open ↗</em>`;
    th.replaceWith(a);
  }
}

function renderSkills() {
  const el = $('#skillsGrid');
  el.innerHTML = SKILLS.map((g) => `
    <div class="sgroup">
      <h4>${esc(g.group)}</h4>
      <ul>${g.items.map(([n, l]) => `<li><span>${esc(n)}</span><i class="lv lv--${l}" title="${['', 'Beginner', 'Working', 'Strong'][l]}"></i></li>`).join('')}</ul>
    </div>`).join('');
}

function renderProjects() {
  const grid = $('#projectGrid');
  grid.innerHTML = PROJECTS.map((p, i) => `
    <article class="card reveal" data-cat="${p.category}">
      <div class="card__top">
        <span class="card__idx">${String(i + 1).padStart(2, '0')} / ${esc(CATEGORY[p.category])}</span>
        <span class="tag ${METHOD[p.method].cls}">${METHOD[p.method].label}</span>
      </div>
      <h3>${esc(p.title)}</h3>
      <p class="card__tag">${esc(p.tagline)}</p>
      <div class="chips">${p.tools.filter((t) => !isPh(t)).map((t) => `<span class="chip-tool">${esc(t)}</span>`).join('')}</div>
      <button class="card__open" type="button" data-open="${p.id}" aria-label="Open case study: ${esc(p.title)}">View case study <span aria-hidden="true">→</span></button>
    </article>`).join('');

  // filters
  $$('.filters .chip').forEach((chip) => chip.addEventListener('click', () => {
    $$('.filters .chip').forEach((c) => { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-pressed', c === chip); });
    const f = chip.dataset.filter;
    $$('#projectGrid .card').forEach((c) => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
  }));
}

function list(items) {
  return `<ul>${items.map((t) => `<li class="${isPh(t) ? 'ph' : ''}">${esc(t)}</li>`).join('')}</ul>`;
}

function projectHTML(p) {
  const e = p.evidence || {};
  const shots = (e.shots && e.shots.length)
    ? e.shots.map((s, i) => `<div class="shot"><img src="${esc(s)}" alt="${esc(p.title)} screenshot ${i + 1}" loading="lazy" onerror="this.parentNode.classList.add('shot--ph');this.parentNode.textContent='Image not found: ${esc(s)}'"></div>`).join('')
    : [1, 2].map((n) => `<div class="shot shot--ph">${ICON.image}<span>Screenshot ${n}</span><span>images/${esc(p.id)}-${n}.png</span></div>`).join('');

  return `
  <article class="pj">
    <div class="pj__badges">
      <span class="tag">${esc(CATEGORY[p.category])}</span>
      <span class="tag ${METHOD[p.method].cls}">${METHOD[p.method].label}</span>
      <span class="tag">${esc(p.status)}</span>
    </div>
    <h2 id="modalTitle">${esc(p.title)}</h2>
    <p class="pj__sub">${esc(p.tagline)}</p>
    <div class="honest">${ICON.info}<p><strong>Transparency.</strong> ${esc(p.honest)}</p></div>

    <div class="pj__grid">
      <section class="blk"><h4><b>01</b> What was the project?</h4><p>${esc(p.what)}</p></section>
      <section class="blk"><h4><b>02</b> Why I built it</h4><p>${esc(p.why)}</p></section>
      <section class="blk"><h4><b>03</b> Objective</h4><p>${esc(p.objective)}</p></section>
      <section class="blk"><h4><b>04</b> Tools &amp; technologies</h4>
        <div class="chips">${p.tools.map((t) => isPh(t) ? `<span class="chip-ph">${esc(t)}</span>` : `<span class="chip-tool">${esc(t)}</span>`).join('')}</div>
      </section>
      <section class="blk blk--wide"><h4><b>05</b> What I actually did</h4>${list(p.did)}</section>
      <section class="blk"><h4><b>06</b> Skills I developed</h4>${list(p.skills)}</section>
      <section class="blk"><h4><b>07</b> Outcome</h4><p>${esc(p.outcome)}</p></section>
      <section class="blk blk--wide"><h4><b>08</b> Real-world relevance</h4><p>${esc(p.relevance)}</p></section>
    </div>

    <section class="evid" aria-label="Evidence">
      <h4>09 / Evidence</h4>
      <p>Links turn on automatically once a URL is added in <code>script.js</code>. Amber dashed items are placeholders.</p>
      <div class="evid__links">
        ${evidenceItem({ icon: 'github', label: 'GitHub repository', url: e.github })}
        ${evidenceItem({ icon: 'doc', label: 'Write-up', url: e.writeup })}
        ${evidenceItem({ icon: 'play', label: 'Live demo', url: e.demo, note: p.demoNote || 'Placeholder' })}
        ${evidenceItem({ icon: 'book', label: 'Technical documentation', url: e.docs })}
      </div>
      <div class="shots" aria-label="Screenshots">${shots}</div>
    </section>
  </article>`;
}

function renderCompetitions() {
  const el = $('#compGrid');
  if (COMPETITIONS.length) {
    el.innerHTML = COMPETITIONS.map((c) => `
      <article class="compcard reveal">
        <h3>${esc(c.name)}</h3>
        <p class="res">${esc(c.result)}</p>
        <dl>
          <div><dt>Involved</dt><dd>${esc(c.involved)}</dd></div>
          <div><dt>Areas</dt><dd>${esc(c.areas)}</dd></div>
          <div><dt>Learned</dt><dd>${esc(c.learned)}</dd></div>
          <div><dt>Evidence</dt><dd>${evidenceItem({ icon: 'link', label: c.evidenceLabel || 'Evidence', url: c.evidenceUrl })}</dd></div>
        </dl>
      </article>`).join('');
    return;
  }
  el.innerHTML = `
    <article class="comp__empty reveal">
      <div class="term">
        <div class="term__bar"><i></i><i></i><i></i><span>competitions/</span></div>
        <div class="term__body static" style="min-height:0">
          <p><span class="p">$</span> ls ./competitions</p>
          <p class="o">(empty: no CTF or hackathon entered yet)</p>
        </div>
      </div>
      <h3>No competition results yet</h3>
      <p>I haven't entered a CTF or hackathon so far, and I'd rather show an honest empty slot than pad this section.</p>
      <p>My TryHackMe practice below is my current preparation. Real entries will appear here in the format shown on the right.</p>
    </article>
    <article class="ghost reveal" aria-label="Template for a future competition entry">
      <h3>Competition name <span class="tag tag--warn">Template</span></h3>
      <dl>
        <div><dt>Result</dt><dd>[Placement or outcome]</dd></div>
        <div><dt>Involved</dt><dd>[What the competition was]</dd></div>
        <div><dt>Challenges</dt><dd>[Areas covered, e.g. web, crypto, forensics]</dd></div>
        <div><dt>Learned</dt><dd>[Key takeaways]</dd></div>
        <div><dt>Evidence</dt><dd>[Scoreboard / certificate / write-up link]</dd></div>
      </dl>
    </article>`;
}

function renderWriteups() {
  $('#writeups').innerHTML = WRITEUPS.map((w, i) => {
    const n = String(i + 1).padStart(2, '0');
    const inner = `<span class="wu__n">${n}</span><div><strong>${esc(w.title)}</strong><small>${esc(w.note)}</small></div>`;
    return w.url
      ? `<a class="wu" href="${esc(w.url)}" target="_blank" rel="noopener">${inner}</a>`
      : `<div class="wu" title="Placeholder: add a write-up URL in script.js">${inner}</div>`;
  }).join('');
}

function renderCerts() {
  $('#certGrid').innerHTML = CERTS.map((c) => `
    <article class="cert reveal">
      <div class="cert__top">
        <span class="tag ${c.status === 'Completed' ? 'tag--ok' : 'tag--warn'}">${esc(c.status)}</span>
        ${ICON.shield}
      </div>
      <div><h3>${esc(c.name)}</h3><p class="cert__issuer">${esc(c.issuer)}</p></div>
      <dl>
        <div><dt>Why I did it</dt><dd>${esc(c.why)}</dd></div>
        <div><dt>Areas covered</dt><dd class="${isPh(c.areas) ? 'ph' : ''}">${esc(c.areas)}</dd></div>
      </dl>
      ${c.status === 'Completed'
        ? evidenceItem({ icon: 'link', label: 'Certificate', url: c.url, hint: 'Placeholder: add your certificate link in script.js' })
        : `<span class="ev ev--ph" title="Available once the course is finished">${ICON.link}<span>Certificate</span><em>After completion</em></span>`}
    </article>`).join('');
}

function renderAchievements() {
  $('#achGrid').innerHTML = ACHIEVEMENTS.map((a) => `
    <article class="acard ${a.dashed ? 'acard--dash' : ''} reveal">
      <div class="acard__ic">${ICON[a.icon]}</div>
      <h3>${esc(a.title)}</h3>
      ${a.body ? `<p>${esc(a.body)}</p>` : ''}
      ${a.list ? `<ul>${a.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      <p class="impact"><b>Impact</b>${esc(a.impact)}</p>
    </article>`).join('');
}

/* ===================== MODAL ===================== */

const modal = $('#modal');
const panel = $('.modal__panel', modal);
const content = $('#modalContent');
let current = -1;
let lastFocus = null;

function openProject(id, { push = true } = {}) {
  const i = PROJECTS.findIndex((p) => p.id === id);
  if (i < 0) return;
  if (modal.hidden) lastFocus = document.activeElement;
  current = i;
  content.innerHTML = projectHTML(PROJECTS[i]);
  content.scrollTop = 0;
  $('#modalCount').textContent = `Project ${i + 1} of ${PROJECTS.length}`;
  $('#prevProject').disabled = PROJECTS.length < 2;
  $('#nextProject').disabled = PROJECTS.length < 2;
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  if (push) history.replaceState(null, '', '#project-' + id);
  panel.focus({ preventScroll: true });
}

function closeProject() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (location.hash.startsWith('#project-')) history.replaceState(null, '', '#projects');
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

function stepProject(d) {
  const n = (current + d + PROJECTS.length) % PROJECTS.length;
  openProject(PROJECTS[n].id);
}

document.addEventListener('click', (e) => {
  const open = e.target.closest('[data-open]');
  if (open) { openProject(open.dataset.open); return; }
  if (e.target.closest('[data-close]')) closeProject();
});
$('#prevProject').addEventListener('click', () => stepProject(-1));
$('#nextProject').addEventListener('click', () => stepProject(1));

document.addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  if (e.key === 'Escape') { closeProject(); return; }
  if (e.key === 'ArrowRight' && !e.target.closest('input,textarea')) stepProject(1);
  if (e.key === 'ArrowLeft' && !e.target.closest('input,textarea')) stepProject(-1);
  if (e.key === 'Tab') {                         // keep focus inside the dialog
    const f = $$('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])', panel).filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ===================== PAGE BEHAVIOUR ===================== */

function setupNav() {
  const nav = $('#nav');
  const toggle = $('#navToggle');
  const links = $('#navLinks');
  const bar = $('#progress');

  const onScroll = () => {
    nav.classList.toggle('is-stuck', window.scrollY > 12);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setOpen = (open) => { links.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', open); };
  toggle.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.hidden) setOpen(false); });

  // highlight current section
  const map = new Map($$('.nav__links a[href^="#"]').map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting && map.has(en.target.id)) {
        map.forEach((a) => a.classList.remove('is-active'));
        const a = map.get(en.target.id);
        if (!a.classList.contains('nav__cta')) a.classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

function setupReveal() {
  const els = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
}

function setupCounters() {
  const els = $$('[data-count]');
  const run = (el) => {
    const target = +el.dataset.count;
    if (reduceMotion) { el.textContent = target; return; }
    const t0 = performance.now(), dur = 1100;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
  }, { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}

function setupTerminal() {
  const body = $('#heroTerm');
  if (!body) return;
  let lines;
  try { lines = JSON.parse(body.dataset.lines); } catch { return; }
  body.innerHTML = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor';

  if (reduceMotion) {
    lines.forEach(([cmd, out]) => {
      body.insertAdjacentHTML('beforeend', `<p><span class="p">$</span>${esc(cmd)}</p><p class="o">${esc(out)}</p>`);
    });
    body.insertAdjacentHTML('beforeend', '<p><span class="p">$</span><span class="cursor"></span></p>');
    return;
  }

  let li = 0;
  const nextLine = () => {
    if (li >= lines.length) {
      const p = document.createElement('p');
      p.innerHTML = '<span class="p">$</span>';
      p.appendChild(cursor);
      body.appendChild(p);
      return;
    }
    const [cmd, out] = lines[li++];
    const p = document.createElement('p');
    p.innerHTML = '<span class="p">$</span>';
    const txt = document.createElement('span');
    p.appendChild(txt); p.appendChild(cursor);
    body.appendChild(p);
    let c = 0;
    const type = () => {
      txt.textContent = cmd.slice(0, ++c);
      if (c < cmd.length) setTimeout(type, 38 + Math.random() * 35);
      else setTimeout(() => {
        cursor.remove();
        const o = document.createElement('p');
        o.className = 'o'; o.textContent = out;
        body.appendChild(o);
        setTimeout(nextLine, 380);
      }, 260);
    };
    setTimeout(type, 350);
  };
  setTimeout(nextLine, 700);
}

function setupCopyEmail() {
  const btn = $('#copyEmail');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const done = () => { btn.textContent = 'Copied ✓'; setTimeout(() => (btn.textContent = 'Copy email'), 1800); };
    try { await navigator.clipboard.writeText(LINKS.email); done(); }
    catch {
      const t = document.createElement('textarea');
      t.value = LINKS.email; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch { btn.textContent = LINKS.email; }
      t.remove();
    }
  });
}

/* ===================== INIT ===================== */

renderLinks();
renderSkills();
renderProjects();
renderCompetitions();
renderWriteups();
renderCerts();
renderAchievements();
setupNav();
setupReveal();
setupCounters();
setupTerminal();
setupCopyEmail();
$('#year').textContent = new Date().getFullYear();

// deep link: yoursite.github.io/#project-network-sniffer opens that case study
if (location.hash.startsWith('#project-')) openProject(location.hash.slice(9), { push: false });
