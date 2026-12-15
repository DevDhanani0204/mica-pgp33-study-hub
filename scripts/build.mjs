import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE_DIR = path.join(ROOT, 'site');
const DESIGN_DIR = path.join(ROOT, 'design');
const DIST_DIR = path.join(ROOT, 'dist');
const BASE_PATH = (process.env.BASE_PATH || '').replace(/\/$/, '');
const BASE_URL = (process.env.SITE_URL || 'https://mica-pgp33-study-hub.devdhanani0204.workers.dev').replace(/\/$/, '');
const BUILD_V = Date.now().toString(36);

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtPre(str) {
  return esc(str)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function slugify(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function stripNoScript(html) {
  return html.replace(/<noscript>[\s\S]*?<\/noscript>/gi, '');
}

function buildPageHtml(template, { title, description, canonicalPath, jsonLd, bodyHtml, coursesMetaInline, prerenderTag = '', railHtml = '' }) {
  const canonical = `${BASE_URL}${canonicalPath}`;
  let out = template;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  out = out.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(description)}">`);
  out = out.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${esc(canonical)}">`);
  out = out.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`);
  out = out.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(description)}">`);
  out = out.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${esc(canonical)}">`);
  out = out.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${esc(BASE_URL + '/assets/hero.png')}">`);
  out = out.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(title)}">`);
  out = out.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(description)}">`);
  out = out.replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${esc(BASE_URL + '/assets/hero.png')}">`);
  out = out.replace(
    /<script type="application\/ld\+json" id="jsonld-schema">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="jsonld-schema">\n${JSON.stringify(jsonLd, null, 2)}\n  </script>`
  );
  out = out.replace(
    /<div id="app-root">[\s\S]*?<\/div>\s*<footer/,
    `<div id="app-root"${prerenderTag ? ` data-prerender="${prerenderTag}"` : ''}>\n${stripNoScript(bodyHtml)}\n      </div>\n      <footer`
  );
  if (coursesMetaInline) {
    out = out.replace('</body>', `<script id="boot-courses" type="application/json">${coursesMetaInline}</script>\n<script>window.__BASE_PATH__=${JSON.stringify(BASE_PATH)};window.__ASSET_V__=${JSON.stringify(BUILD_V)};</script>\n</body>`);
  }
  if (railHtml) {
    out = out.replace('<!-- Populated dynamically -->', railHtml);
  }
  out = out
    .replace(/(href|src)="(\/design\/tokens\.css|\/styles\.css|\/sci-calc\.css|\/workbook\.css|\/workbook\.js|\/hub-rooms\.js|\/hub-rooms\.css|\/hub-doors\.js|\/hub-doors\.css|\/oscm-blueprint\.js|\/oscm-blueprint\.css|\/diagrams\.js|\/calculators\.js|\/sci-calc\.js|\/app\.js)"/g, `$1="$2?v=${BUILD_V}"`);
  if (BASE_PATH) {
    out = out.replace(/(href|src|srcset)="\/(?!\/)/g, `$1="${BASE_PATH}/`);
  }
  return out;
}

function buildSearchIndex(coursesMeta, subjectsById) {
  const entries = [];
  for (const c of coursesMeta.courses) {
    const sub = subjectsById[c.id];
    (sub.topics || []).forEach(t => {
      entries.push({
        id: `concept-${sub.id}-${t.id}`,
        subjectId: sub.id,
        subjectCode: c.code,
        category: 'concepts',
        view: 'topic',
        topicId: t.id,
        subtab: 'concept',
        title: `${t.code} ${t.title}`,
        breadcrumb: `${c.code} › ${t.title} › Concept`,
        text: `${t.subtitle} ${t.subtabs.concept.feynmanHook} ${(t.subtabs.concept.sections || []).map(s => s.heading + ' ' + (s.body || '')).join(' ')}`,
        targetSel: '#topic-stage'
      });
    });
    (sub.startHere?.masterFormulas || []).forEach((f, idx) => {
      entries.push({
        id: `formula-${sub.id}-${idx}`,
        subjectId: sub.id,
        subjectCode: c.code,
        category: 'formulas',
        view: 'start-here',
        topicId: null,
        subtab: 'concept',
        title: f.name,
        breadcrumb: `${c.code} › Master Formula Sheet › ${f.group}`,
        text: `${f.formula} ${f.symbols} ${f.when}`,
        targetSel: `#formula-row-${idx}`
      });
    });
    (sub.practiceCases || []).forEach(pc => {
      entries.push({
        id: `case-${sub.id}-${pc.id}`,
        subjectId: sub.id,
        subjectCode: c.code,
        category: 'cases',
        view: 'cases',
        topicId: pc.topicId,
        subtab: 'practice',
        title: pc.title,
        breadcrumb: `${c.code} › Practice Cases › ${pc.tag}`,
        text: `${pc.prompt} ${pc.thesis} ${(pc.working || []).join(' ')}`,
        targetSel: `#case-${pc.id}`
      });
    });
    (sub.glossary || []).forEach(g => {
      entries.push({
        id: `glossary-${sub.id}-${g.term}`,
        subjectId: sub.id,
        subjectCode: c.code,
        category: 'glossary',
        view: 'glossary',
        topicId: g.topicId,
        subtab: 'concept',
        title: `${g.term} — ${g.fullForm}`,
        breadcrumb: `${c.code} › Glossary A–Z`,
        text: `${g.definition} ${g.formula || ''}`,
        targetSel: `#glossary-${slugify(g.term)}`
      });
    });
    (sub.supplements?.items || []).forEach(item => {
      entries.push({
        id: `sup-${sub.id}-${item.id}`,
        subjectId: sub.id,
        subjectCode: c.code,
        category: 'supplements',
        view: 'supplements',
        topicId: null,
        subtab: 'concept',
        title: `[Web Supplement] ${item.title}`,
        breadcrumb: `${c.code} › Extended Web Supplements`,
        text: `${item.whyAbsent} ${item.summary} ${(item.formulas || []).join(' ')} ${item.workedExample}`,
        targetSel: `#${item.id}`
      });
    });
    (sub.sessionsOverview?.topics || []).forEach(ov => {
      entries.push({
        id: `ov-${sub.id}-${ov.id}`,
        subjectId: sub.id,
        subjectCode: c.code,
        category: 'concepts',
        view: 'sessions-9-16',
        topicId: null,
        subtab: 'concept',
        title: `${ov.title} (${ov.priority})`,
        breadcrumb: `${c.code} › Concepts of Sessions 9–16`,
        text: `${ov.fullConcept} ${(ov.keyPoints || []).join(' ')} ${ov.examTrap}`,
        targetSel: `#${ov.id}`
      });
    });
  }
  return entries;
}

function fmtPreMath(str) {
  return esc(str)
    .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
    .replace(/([A-Za-zα-ωΑ-ΩΣ])_([A-Za-z0-9−-]+)/g, '$1<sub>$2</sub>')
    .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
    .replace(/\^(\*|[0-9a-zA-Z]+)/g, '<sup>$1</sup>');
}

function renderSubjectPreHtml(c, sub) {
  const sh = sub.startHere || {};
  return `
    <div class="content-container">
      <div class="topic-header">
        <span class="badge">${esc(sub.code)} · Study Guide</span>
        <h1>${esc(sub.title)}</h1>
        <p class="topic-subtitle">${esc(sub.subtitle)}</p>
      </div>
      <section class="section-card">
        <h2>Topics & Modules</h2>
        <ul>
          ${(sub.topics || []).map(t => `<li><a href="/${esc(sub.id)}/${esc(t.id)}/">${esc(t.code)} ${esc(t.title)}</a> — ${esc(t.subtitle)}</li>`).join('')}
        </ul>
      </section>
      <section class="section-card">
        <h2>Master Formula & Framework Sheet</h2>
        <ul>
          ${(sh.masterFormulas || []).map(f => `<li><strong>${esc(f.name)}:</strong> <code>${fmtPreMath(f.formula)}</code> — ${esc((f.terms || []).map(t => `${t.sym}: ${t.desc}`).join('; ') || f.symbols)}</li>`).join('')}
        </ul>
      </section>
      <section class="section-card">
        <h2>Last-Hour Exam Checklist</h2>
        <ul>${(sh.lastHourSheet || []).map(item => `<li>${fmtPre(item)}</li>`).join('')}</ul>
      </section>
    </div>`;
}

function renderTopicPreHtml(c, sub, t) {
  const con = t.subtabs?.concept || {};
  const met = t.subtabs?.method || {};
  const exs = t.subtabs?.examples || [];
  return `
    <div class="content-container">
      <header class="topic-header">
        <span class="badge">${esc(sub.code)} · Topic ${esc(t.code)}</span>
        <h1>${esc(t.title)}</h1>
        <p class="topic-subtitle">${esc(t.subtitle)}</p>
      </header>
      ${t.startFromZero?.analogy ? `<div class="baseline-card"><p><strong>Start From Zero:</strong> ${fmtPre(t.startFromZero.analogy)}</p></div>` : ''}
      ${t.videoSetup?.question ? `<div class="video-context-brief"><p><strong>${esc(t.videoSetup.title || 'Problem Setup')}:</strong> ${fmtPre(t.videoSetup.story || '')} — <em>${fmtPre(t.videoSetup.question)}</em></p></div>` : ''}
      <div class="feynman-callout"><p>${fmtPre(con.feynmanHook)}</p></div>
      ${(con.sections || []).map(s => `
        <section class="section-card">
          <h2>${esc(s.heading)}</h2>
          ${s.body ? `<p>${fmtPre(s.body)}</p>` : ''}
          ${s.bullets ? `<ul>${s.bullets.map(b => `<li>${fmtPre(b)}</li>`).join('')}</ul>` : ''}
        </section>
      `).join('')}
      <section class="section-card">
        <h2>Step-by-Step Method</h2>
        <ol>${(met.steps || []).map(st => `<li>${fmtPre(st)}</li>`).join('')}</ol>
      </section>
      ${exs.map(ex => `
        <section class="section-card">
          <h3>${esc(ex.title)}</h3>
          <p>${fmtPre(ex.problem)}</p>
          <p><strong>Key Insight:</strong> ${fmtPre(ex.insight)}</p>
        </section>
      `).join('')}
      <p><a href="/${esc(sub.id)}/">← Back to ${esc(c.code)} Overview</a></p>
    </div>`;
}

function renderSessionsOverviewPreHtml(c, sub) {
  const ov = sub.sessionsOverview;
  return `
    <div class="content-container">
      <header class="topic-header">
        <span class="badge">${esc(sub.code)} · Sessions 9 to 16</span>
        <h1>${esc(ov.title)}</h1>
        <p class="topic-subtitle">${esc(ov.subtitle)}</p>
      </header>
      ${(ov.topics || []).map(item => `
        <section class="section-card" id="${esc(item.id)}">
          <span class="badge">${esc(item.priority)} · ${esc(item.sessionTag)}</span>
          <h2>${esc(item.title)}</h2>
          <p>${fmtPre(item.fullConcept)}</p>
          <ul>${(item.keyPoints || []).map(k => `<li>${fmtPre(k)}</li>`).join('')}</ul>
        </section>
      `).join('')}
      <p><a href="/${esc(sub.id)}/">← Back to ${esc(c.code)} Overview</a></p>
    </div>`;
}

function renderSupplementsPreHtml(c, sub) {
  const sup = sub.supplements;
  return `
    <div class="content-container">
      <header class="topic-header">
        <span class="badge">${esc(sub.code)} · Separate Reference Page</span>
        <h1>${esc(sup.title)}</h1>
        <p class="topic-subtitle">${esc(sup.subtitle)}</p>
      </header>
      <div class="feynman-callout"><p>${fmtPre(sup.disclaimer)}</p></div>
      ${(sup.items || []).map(item => `
        <section class="section-card" id="${esc(item.id)}">
          <h2>${esc(item.title)}</h2>
          <p>${fmtPre(item.whyAbsent)}</p>
          <p>${fmtPre(item.summary)}</p>
          <pre><code>${esc((item.formulas || []).join('\n'))}</code></pre>
          <p><strong>Worked Check:</strong> ${fmtPre(item.workedExample)}</p>
          <p><a href="/${esc(sub.id)}/${esc(item.linkedTopicId)}/">← Linked Topic: ${esc(item.linkedTopicLabel)}</a></p>
        </section>
      `).join('')}
      <p><a href="/${esc(sub.id)}/">← Back to ${esc(c.code)} Overview</a></p>
    </div>`;
}

function renderMockExamPreHtml(c, sub) {
  const me = sub.mockExam;
  return `
    <div class="content-container">
      <header class="topic-header">
        <span class="badge">${esc(sub.code)} · Mock Exam Paper</span>
        <h1>${esc(me.title)}</h1>
        <p class="topic-subtitle">${esc(me.instructions)}</p>
      </header>
      <section class="section-card">
        <h2>Paper Structure</h2>
        <ul>
          ${(me.questions || []).map(q => `<li><strong>${esc(q.label)}</strong></li>`).join('')}
        </ul>
      </section>
      <p><a href="/${esc(sub.id)}/">← Back to ${esc(c.code)} Overview</a></p>
    </div>`;
}

// Execute Build
fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(DIST_DIR, { recursive: true });

// Copy static files
copyDir(path.join(SITE_DIR, 'assets'), path.join(DIST_DIR, 'assets'));
copyDir(path.join(SITE_DIR, 'content'), path.join(DIST_DIR, 'content'));
copyDir(DESIGN_DIR, path.join(DIST_DIR, 'design'));
for (const f of ['styles.css', 'app.js', 'hub-rooms.js', 'hub-rooms.css', 'hub-doors.js', 'hub-doors.css', 'oscm-blueprint.js', 'oscm-blueprint.css', 'diagrams.js', 'calculators.js', 'sci-calc.css', 'sci-calc.js', 'workbook.css', 'workbook.js']) {
  fs.copyFileSync(path.join(SITE_DIR, f), path.join(DIST_DIR, f));
}

const template = fs.readFileSync(path.join(SITE_DIR, 'index.html'), 'utf-8');
const coursesMeta = JSON.parse(fs.readFileSync(path.join(SITE_DIR, 'content', 'courses.json'), 'utf-8'));
const coursesMetaInline = JSON.stringify(coursesMeta).replace(/<\/script>/gi, '<\\/script>');
const subjectsById = {};
for (const c of coursesMeta.courses) {
  subjectsById[c.id] = JSON.parse(fs.readFileSync(path.join(SITE_DIR, 'content', `${c.id}.json`), 'utf-8'));
}

// Search index
const searchIndex = buildSearchIndex(coursesMeta, subjectsById);
fs.writeFileSync(path.join(DIST_DIR, 'search-index.json'), JSON.stringify(searchIndex), 'utf-8');

const urls = ['/'];
const rootRailHtml = `
      <div class="rail-progress-box">
        <div class="rail-progress-meta"><span>Term II Phase 1</span><span class="mono">${coursesMeta.courses.length} Courses</span></div>
        <div class="progress-track" role="progressbar" aria-label="Term II courses ready" aria-valuenow="20" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width:20%"></div>
        </div>
      </div>
      <div class="rail-section-label">Subjects</div>
      ${coursesMeta.courses.map(c => `<a class="rail-item" href="/${esc(c.id)}/" style="text-decoration:none"><span><span class="rail-code">${esc(c.code)}</span> ${esc(c.shortTitle)}</span></a>`).join('')}
`;

// Root index.html (Hub + OSCM entry)
const rootBody = `
  <div class="content-container">
    <section class="hub-hero">
      <div>
        <span class="hero-kicker">MICA PGP33 · Term II Phase 1</span>
        <h1>First-Principles Exam Field Guides</h1>
        <p>${esc(coursesMeta.tagline)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <button type="button" class="pill-btn pill-btn-primary" id="hub-open-oscm">Open OSCM Guide →</button>
          <button type="button" class="pill-btn pill-btn-secondary" id="hub-open-search">Search All Subjects (/)</button>
        </div>
      </div>
      <div class="hero-media">
        <picture><source srcset="/assets/hero.webp" type="image/webp"><img src="/assets/hero.png" alt="Geometric knowledge graph and supply chain hub illustration" width="600" height="338" fetchpriority="high" loading="eager"></picture>
      </div>
    </section>
    <section aria-label="Courses">
      <div class="course-grid">
        ${coursesMeta.courses.map(c => `
          <article class="course-card">
            <div>
              <div class="course-card-head">
                <picture><source srcset="/${esc(c.icon.replace(/\.png$/i, '.webp'))}" type="image/webp"><img src="/${esc(c.icon)}" alt="${esc(c.code)} subject emblem" class="course-card-icon" width="52" height="52" loading="lazy"></picture>
                <div>
                  <span class="badge ${c.status === 'ready' ? 'badge-ready' : 'badge-preview'}">${esc(c.statusLabel)}</span>
                  <h2 style="margin:6px 0 0;font-size:1.1rem"><a href="/${esc(c.id)}/" style="color:inherit;text-decoration:none">${esc(c.code)} — ${esc(c.title)}</a></h2>
                </div>
              </div>
              <p style="color:var(--ink-secondary);font-size:0.9rem">${esc(c.summary)}</p>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-subtle)">
              <span class="mono" style="font-size:0.75rem;color:var(--ink-muted)">${c.stats.topics} Topics · ${c.stats.cases} Cases</span>
              <button type="button" class="pill-btn pill-btn-primary" data-enter-course="${esc(c.id)}">Enter →</button>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  </div>`;

fs.writeFileSync(
  path.join(DIST_DIR, 'index.html'),
  buildPageHtml(template, {
    title: 'MICA PGP33 Study Hub — Term II End-Semester Field Guide',
    description: coursesMeta.tagline,
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: coursesMeta.program,
      description: coursesMeta.tagline,
      url: `${BASE_URL}/`,
      hasPart: coursesMeta.courses.map(c => ({
        '@type': 'Course',
        name: `${c.code}: ${c.title}`,
        description: c.summary,
        provider: { '@type': 'EducationalOrganization', name: 'MICA PGP33 Study Hub' },
        url: `${BASE_URL}/${c.id}/`
      }))
    },
    bodyHtml: rootBody,
    coursesMetaInline,
    prerenderTag: '',
    railHtml: ''
  }),
  'utf-8'
);

// Per-subject & per-topic static pre-rendered pages
for (const c of coursesMeta.courses) {
  const sub = subjectsById[c.id];
  const subPath = `/${c.id}/`;
  urls.push(subPath);
  const subDir = path.join(DIST_DIR, c.id);
  fs.mkdirSync(subDir, { recursive: true });
  fs.writeFileSync(
    path.join(subDir, 'index.html'),
    buildPageHtml(template, {
      title: `${c.code}: ${c.title} — MICA PGP33 Study Hub`,
      description: c.summary,
      canonicalPath: subPath,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: `${c.code}: ${c.title}`,
        description: c.summary,
        provider: { '@type': 'EducationalOrganization', name: 'MICA PGP33 Study Hub' },
        url: `${BASE_URL}${subPath}`
      },
      bodyHtml: renderSubjectPreHtml(c, sub),
      coursesMetaInline
    }),
    'utf-8'
  );

  for (const t of (sub.topics || [])) {
    const tPath = `/${c.id}/${t.id}/`;
    urls.push(tPath);
    const tDir = path.join(subDir, t.id);
    fs.mkdirSync(tDir, { recursive: true });
    fs.writeFileSync(
      path.join(tDir, 'index.html'),
      buildPageHtml(template, {
        title: `${t.code} ${t.title} (${c.code}) — MICA PGP33 Study Hub`,
        description: t.subtitle,
        canonicalPath: tPath,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: `${c.code} ${t.code}: ${t.title}`,
          description: t.subtitle,
          isPartOf: { '@type': 'Course', name: `${c.code}: ${c.title}`, url: `${BASE_URL}${subPath}` },
          url: `${BASE_URL}${tPath}`
        },
        bodyHtml: renderTopicPreHtml(c, sub, t),
        coursesMetaInline
      }),
      'utf-8'
    );
  }

  if (sub.sessionsOverview?.topics?.length) {
    const oPath = `/${c.id}/sessions-9-16/`;
    urls.push(oPath);
    const oDir = path.join(subDir, 'sessions-9-16');
    fs.mkdirSync(oDir, { recursive: true });
    fs.writeFileSync(
      path.join(oDir, 'index.html'),
      buildPageHtml(template, {
        title: `${sub.sessionsOverview.title} (${c.code}) — MICA PGP33 Study Hub`,
        description: sub.sessionsOverview.subtitle,
        canonicalPath: oPath,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: `${c.code}: ${sub.sessionsOverview.title}`,
          description: sub.sessionsOverview.subtitle,
          isPartOf: { '@type': 'Course', name: `${c.code}: ${c.title}`, url: `${BASE_URL}${subPath}` },
          url: `${BASE_URL}${oPath}`
        },
        bodyHtml: renderSessionsOverviewPreHtml(c, sub),
        coursesMetaInline
      }),
      'utf-8'
    );
  }

  if (sub.supplements?.items?.length) {
    const sPath = `/${c.id}/supplements/`;
    urls.push(sPath);
    const sDir = path.join(subDir, 'supplements');
    fs.mkdirSync(sDir, { recursive: true });
    fs.writeFileSync(
      path.join(sDir, 'index.html'),
      buildPageHtml(template, {
        title: `${sub.supplements.title} (${c.code}) — MICA PGP33 Study Hub`,
        description: sub.supplements.subtitle,
        canonicalPath: sPath,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: `${c.code}: ${sub.supplements.title}`,
          description: sub.supplements.subtitle,
          isPartOf: { '@type': 'Course', name: `${c.code}: ${c.title}`, url: `${BASE_URL}${subPath}` },
          url: `${BASE_URL}${sPath}`
        },
        bodyHtml: renderSupplementsPreHtml(c, sub),
        coursesMetaInline
      }),
      'utf-8'
    );
  }

  if (sub.mockExam) {
    const mPath = `/${c.id}/mock-exam/`;
    urls.push(mPath);
    const mDir = path.join(subDir, 'mock-exam');
    fs.mkdirSync(mDir, { recursive: true });
    fs.writeFileSync(
      path.join(mDir, 'index.html'),
      buildPageHtml(template, {
        title: `${sub.mockExam.title} (${c.code}) — MICA PGP33 Study Hub`,
        description: sub.mockExam.instructions,
        canonicalPath: mPath,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: `${c.code}: ${sub.mockExam.title}`,
          description: sub.mockExam.instructions,
          isPartOf: { '@type': 'Course', name: `${c.code}: ${c.title}`, url: `${BASE_URL}${subPath}` },
          url: `${BASE_URL}${mPath}`
        },
        bodyHtml: renderMockExamPreHtml(c, sub),
        coursesMetaInline
      }),
      'utf-8'
    );
  }
}

// robots.txt & sitemap.xml
fs.writeFileSync(
  path.join(DIST_DIR, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${BASE_URL}/sitemap.xml\n`,
  'utf-8'
);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${BASE_URL}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>\n`;
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemap, 'utf-8');


// Stand-alone subject guides (site/guides/<id>/) replace the generated pages for that subject
const GUIDES_DIR = path.join(SITE_DIR, 'guides');
if (fs.existsSync(GUIDES_DIR)) {
  for (const g of fs.readdirSync(GUIDES_DIR)) {
    const dst = path.join(DIST_DIR, g);
    fs.rmSync(dst, { recursive: true, force: true });
    copyDir(path.join(GUIDES_DIR, g), dst);
    const guideHtml = path.join(dst, 'index.html');
    if (fs.existsSync(guideHtml)) {
      let gh = fs.readFileSync(guideHtml, 'utf-8');
      gh = gh.replace(/(href|src)="(\.\.\/sci-calc\.css|\.\.\/sci-calc\.js|\.\.\/workbook\.css|\.\.\/workbook\.js)"/g, `$1="$2?v=${BUILD_V}"`);
      gh = gh.replace(/(href|src)="((?!https?:|\.\.\/|#)[^"?]+\.(?:js|css))"/g, `$1="$2?v=${BUILD_V}"`);
      fs.writeFileSync(guideHtml, gh, 'utf-8');
    }
  }
}

console.log(`Build complete: ${urls.length} pre-rendered routes, ${searchIndex.length} search entries in dist/`);
