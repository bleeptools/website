// pritoki guide: routing, rails, backlinks and search over window.GUIDE.
// Hash routes (no server needed): #/, #/control/<id>, #/control/<id>/<mode>,
// #/section/<id>, #/mode/<id>, #/sound/<id>, #/kind/<id>, #/concept/<id>,
// #/search/<query>. See pritoki-guide.md.
(() => {
  const G = window.GUIDE;
  const app = document.getElementById('app');
  const search = document.getElementById('guide-search');

  const TYPE_LABEL = {
    section: 'Section', control: 'Control', topic: 'Blend mode', mode: 'Blend mode',
    sound: 'Sound', kind: 'Kind', concept: 'Idea'
  };
  const GROUP_LABEL = {
    control: 'Controls', topic: 'Blend modes', mode: 'Blend modes', section: 'Sections',
    sound: 'Sounds', kind: 'Kinds', concept: 'Ideas'
  };

  // ---------- Index ----------

  const byId = new Map();
  const add = (type, e) => {
    if (byId.has(e.id)) console.warn('guide: duplicate id', e.id);
    byId.set(e.id, Object.assign({ type }, e));
  };

  G.sections.forEach((s) => add('section', s));
  G.modes.forEach((m) => add('mode', m));
  G.controls.forEach((c) => add('control', c));
  G.sounds.forEach((s) => add('sound', s));
  G.kinds.forEach((k) => add('kind', k));
  G.concepts.forEach((c) => add('concept', c));

  const sectionOf = new Map();
  G.sections.forEach((s) => s.controls.forEach((c) => sectionOf.set(c, s.id)));
  const controlOrder = G.sections.flatMap((s) => s.controls);
  const isModal = (id) => G.modal.includes(id);

  Object.entries(G.modeTopics).forEach(([id, body]) => {
    const [control, mode] = id.split('@');
    const c = byId.get(control);
    const m = byId.get(mode);
    add('topic', {
      id, control, mode, body,
      label: `${c.label} in ${m.label}`,
      summary: m.summary
    });
  });

  const LINK = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

  // Backlinks: back[target] = [{ from, rel, value }]. Authors write links once.
  const back = new Map();
  const link = (from, to, rel, value) => {
    if (!byId.has(to)) { console.warn(`guide: ${from} → unknown "${to}"`); return; }
    if (!back.has(to)) back.set(to, []);
    const list = back.get(to);
    if (!list.some((b) => b.from === from && b.rel === rel)) list.push({ from, rel, value });
  };
  const scan = (from, text) => {
    if (!text) return;
    for (const [, to] of text.matchAll(LINK)) {
      if (to === from) continue;
      link(from, to, 'mentions');
      if (to.includes('@')) link(from, to.split('@')[0], 'mentions');
    }
  };

  byId.forEach((e) => {
    scan(e.id, e.body);
    scan(e.id, e.steps);
  });
  G.sounds.forEach((s) => {
    s.settings.forEach(([c, value]) => link(s.id, c, 'uses', value));
    s.kinds.forEach((k) => link(s.id, k, 'in-kind'));
    (s.see || []).forEach((t) => link(s.id, t, 'see'));
    if (s.base) link(s.id, s.base, 'variant');
  });
  G.kinds.forEach((k) => {
    k.controls.forEach(([c, why]) => link(k.id, c, 'key', why));
    (k.concepts || []).forEach((c) => link(k.id, c, 'concept'));
  });

  // Every control in a section exists; every modal control has all four modes.
  controlOrder.forEach((c) => { if (!byId.has(c)) console.warn('guide: section lists unknown control', c); });
  G.modal.forEach((c) => G.modes.forEach((m) => {
    if (!byId.has(`${c}@${m.id}`)) console.warn('guide: missing mode topic', `${c}@${m.id}`);
  }));

  const backOf = (id, rel) => (back.get(id) || []).filter((b) => !rel || b.rel === rel);
  const soundsInKind = (k) => G.sounds.filter((s) => s.kinds.includes(k));

  // ---------- Helpers ----------

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const href = (id) => {
    const e = byId.get(id);
    if (!e) return '#/';
    if (e.type === 'topic') return `#/control/${e.control}/${e.mode}`;
    return `#/${e.type}/${id}`;
  };

  const a = (id, label, cls) => {
    const e = byId.get(id);
    if (!e) return esc(label || id);
    return `<a href="${href(id)}"${cls ? ` class="${cls}"` : ''}>${label || esc(e.label)}</a>`;
  };

  // Authored HTML with [[id|label]] links.
  // Step patterns ("x...x...") in a table cell become a row of step blocks.
  const rich = (html) => (html || '')
    .replace(LINK, (_, id, label) => {
      if (!byId.has(id)) return `<span class="broken">${esc(label || id)}</span>`;
      return a(id, label);
    })
    .replace(/<td>([x.]{4,})<\/td>/g, (_, p) =>
      `<td><span class="pat" role="img" aria-label="${p.length} steps, hits on ${[...p].map((c, i) => c === 'x' ? i + 1 : 0).filter(Boolean).join(', ')}">${[...p].map((c) => `<i${c === 'x' ? ' class="on"' : ''}></i>`).join('')}</span></td>`);

  const plain = (html) => (html || '')
    .replace(LINK, (_, id, label) => label || (byId.get(id) || {}).label || id)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');

  const modeLetter = (m) => `<span class="mletter" aria-hidden="true">${m.letter}</span>`;

  // A list of links, under a small label; empty lists render nothing.
  const block = (title, items, cls = '') => items.length
    ? `<section class="rel ${cls}"><h2 class="label">${title}</h2><ul>${items.join('')}</ul></section>`
    : '';

  const li = (id, extra = '') => {
    const e = byId.get(id);
    return `<li>${a(id)}${extra ? `<span class="rel__note">${extra}</span>` : ''}${e && e.draft ? '<span class="tag">Draft</span>' : ''}</li>`;
  };

  // Mentions grouped by type, minus what the page already shows.
  const mentioned = (id, skip = new Set()) => {
    const seen = new Set(skip);
    seen.add(id);
    const groups = {};
    backOf(id).forEach(({ from }) => {
      const base = byId.get(from);
      if (!base || seen.has(from)) return;
      seen.add(from);
      (groups[base.type] = groups[base.type] || []).push(from);
    });
    return ['control', 'topic', 'sound', 'kind', 'concept', 'section']
      .filter((t) => groups[t])
      .map((t) => block(`${GROUP_LABEL[t]} that link here`, groups[t].map((f) => li(f))))
      .join('');
  };

  const pager = (list, id, label) => {
    const i = list.indexOf(id);
    if (i < 0) return '';
    const prev = list[i - 1];
    const next = list[i + 1];
    const one = (to, dir) => to
      ? `<a class="pager__${dir}" href="${href(to)}"><span class="label">${dir === 'prev' ? '← Previous' : 'Next →'} ${label}</span><span class="pager__title">${esc(byId.get(to).label)}</span></a>`
      : '<span></span>';
    return `<nav class="pager" aria-label="Previous and next">${one(prev, 'prev')}${one(next, 'next')}</nav>`;
  };

  const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${
    [['#/', 'Guide'], ...items].map(([h, t], i, arr) => `<li>${i < arr.length - 1 && h ? `<a href="${h}">${esc(t)}</a>` : esc(t)}</li>`).join('')
  }</ol></nav>`;

  // Rail: a facet's siblings; groups other than the current one collapse to a link.
  const rail = (title, groups) => `<nav class="rail" aria-label="${esc(title)}">
    <h2 class="label">${esc(title)}</h2>
    ${groups.map((g) => `<div class="rail__group${g.open ? ' is-open' : ''}">
      <p class="rail__head">${g.head}</p>
      ${g.open && g.items ? `<ul>${g.items.join('')}</ul>` : ''}
    </div>`).join('')}
  </nav>`;

  const railItem = (id, current, label) => `<li><a href="${href(id)}"${id === current ? ' aria-current="page"' : ''}>${label || esc(byId.get(id).label)}${byId.get(id).draft ? ' <span class="tag">Draft</span>' : ''}</a></li>`;

  const page = ({ crumb, railHtml, main, aside, after = '' }) => `
    ${crumbs(crumb)}
    <div class="gpage grid">
      <article class="gmain">${main}</article>
      <aside class="gaside" aria-label="Related">${aside}</aside>
      ${railHtml}
    </div>
    ${after}`;

  const head = (kicker, title, summary, extra = '') => `
    <p class="kicker">${kicker}</p>
    <h1 tabindex="-1">${title}</h1>
    ${summary ? `<p class="lede">${summary}</p>` : ''}
    ${extra}`;

  // ---------- Rails per facet ----------

  // Controls, scoped to the current section; in a mode, modal controls link to that mode.
  const controlRail = (currentId, mode) => rail('Controls', G.sections.map((s) => ({
    open: s.id === sectionOf.get(currentId.split('@')[0]) || s.id === currentId,
    head: a(s.id, null, s.id === currentId ? 'is-current' : ''),
    items: s.controls.map((c) => {
      const target = mode && isModal(c) ? `${c}@${mode}` : c;
      const cur = currentId === c || currentId === target;
      return `<li><a href="${href(target)}"${cur ? ' aria-current="page"' : ''}>${esc(byId.get(c).label)}${mode && isModal(c) ? ` <span class="rail__mode">${byId.get(mode).letter}</span>` : ''}</a></li>`;
    })
  })));

  const soundRail = (current, openKinds) => rail('Sounds', G.kinds.map((k) => ({
    open: openKinds.includes(k.id),
    head: a(k.id),
    items: soundsInKind(k.id).map((s) => railItem(s.id, current))
  })));

  const flatRail = (title, list, current) => rail(title, [{ open: true, head: '', items: list.map((e) => railItem(e.id, current, e.letter ? `${modeLetter(e)} ${esc(e.label)}` : '')) }]);

  // Mode rail: the same control in the other blend modes.
  const modeRail = (control, current) => `<nav class="moderail" aria-label="${esc(byId.get(control).label)} in each blend mode">
    <a href="${href(control)}"${!current ? ' aria-current="page"' : ''}>All modes</a>
    ${G.modes.map((m) => `<a href="${href(`${control}@${m.id}`)}"${current === m.id ? ' aria-current="page"' : ''}>${modeLetter(m)} ${esc(m.label)}</a>`).join('')}
  </nav>`;

  // ---------- Views ----------

  const usedBy = (id) => {
    const rows = backOf(id, 'uses').map(({ from, value }) =>
      `<li>${a(from)}<span class="rel__note">${esc(value)}</span>${byId.get(from).draft ? '<span class="tag">Draft</span>' : ''}</li>`);
    return block('Sounds that use it', rows, 'rel--values');
  };

  const keyIn = (id) => block('Key control in', backOf(id, 'key').map(({ from, value }) => li(from, esc(value))));

  function viewControl(id, mode) {
    const c = byId.get(id);
    const s = byId.get(sectionOf.get(id));
    const topicId = mode ? `${id}@${mode}` : null;
    const t = topicId && byId.get(topicId);
    if (mode && !t) return notFound();
    const m = mode && byId.get(mode);

    let main;
    if (t) {
      main = modeRail(id, mode) + head(
        `${a(s.id)} · ${a(mode, `${modeLetter(m)} ${esc(m.label)} mode`)}`,
        `${esc(c.label)} <span class="h1__mode">in ${esc(m.label)}</span>`,
        esc(m.summary)) +
        `<div class="prose">${rich(t.body)}</div>
        <p class="more"><a href="${href(id)}">${esc(c.label)}: how it works in general →</a></p>`;
    } else {
      main = (isModal(id) ? modeRail(id) : '') + head(
        `${a(s.id)} · <span>${esc(s.where)}</span>`,
        esc(c.label), esc(c.summary)) +
        `<div class="prose">${rich(c.body)}</div>` +
        (isModal(id) ? `<div class="cards cards--modes">${G.modes.map((mm) => `
          <a class="card" href="${href(`${id}@${mm.id}`)}">
            <span class="card__letter">${mm.letter}</span>
            <span class="card__title">${esc(mm.label)}</span>
            <span class="card__text">${esc(plain(byId.get(`${id}@${mm.id}`).body).trim().split('. ')[0])}.</span>
          </a>`).join('')}</div>` : '');
    }

    const skip = new Set(backOf(id, 'uses').map((b) => b.from).concat(backOf(id, 'key').map((b) => b.from)));
    // On a mode page the panels above already list these.
    if (t) [...G.modal.map((x) => `${x}@${mode}`), mode, 'arc-pairs', 'blend-tips'].forEach((x) => skip.add(x));
    const aside = (t
      ? block('In this mode', G.modal.filter((x) => x !== id).map((x) => li(`${x}@${mode}`))) +
        block('About the mode', [li(mode), li('arc-pairs'), li('blend-tips')])
      : '') +
      usedBy(id) + keyIn(id) + mentioned(topicId || id, skip);

    const order = t ? G.modes.map((mm) => `${id}@${mm.id}`) : controlOrder;
    return page({
      crumb: t ? [['#/section/' + s.id, s.label], [href(id), c.label], ['', m.label]] : [['#/section/' + s.id, s.label], ['', c.label]],
      railHtml: controlRail(topicId || id, mode),
      main,
      aside,
      after: pager(order, topicId || id, t ? 'mode' : 'control')
    });
  }

  function viewSection(id) {
    const s = byId.get(id);
    const main = head(`Section · <span>${esc(s.where)}</span>`, esc(s.label), esc(s.summary)) +
      `<div class="cards">${s.controls.map((c) => {
        const e = byId.get(c);
        return `<a class="card" href="${href(c)}"><span class="card__title">${esc(e.label)}</span><span class="card__text">${esc(e.summary)}</span></a>`;
      }).join('')}</div>`;
    const kinds = new Set();
    s.controls.forEach((c) => backOf(c, 'key').forEach((b) => kinds.add(b.from)));
    const aside = block('Kinds that lean on it', [...kinds].map((k) => li(k))) + mentioned(id);
    return page({
      crumb: [['', s.label]],
      railHtml: controlRail(id),
      main, aside,
      after: pager(G.sections.map((x) => x.id), id, 'section')
    });
  }

  function viewMode(id) {
    const m = byId.get(id);
    const main = head(`Blend mode · <span>${m.letter}</span>`,
      `<span class="h1__letter">${m.letter}</span> ${esc(m.label)}`,
      esc(m.summary),
      `<p class="good"><span class="label">Good for</span> ${esc(m.good)}</p>`) +
      G.modal.map((c) => `
        <section class="mcard">
          <h2>${a(`${c}@${id}`, esc(byId.get(c).label))}</h2>
          <div class="prose">${rich(byId.get(`${c}@${id}`).body)}</div>
        </section>`).join('');
    const aside = block('Settings around it', [li('tone-smooth'), li('pitch-glide')]) +
      block('Ideas', [li('blending'), li('arc-pairs'), li('blend-tips'), li('sounding')]) +
      mentioned(id, new Set(['blending', 'arc-pairs', 'blend-tips', 'sounding', 'tone-smooth', 'pitch-glide']));
    return page({
      crumb: [['#/section/sec-blend', 'Blend'], ['', `${m.label} mode`]],
      railHtml: flatRail('Blend modes', G.modes, id),
      main, aside,
      after: pager(G.modes.map((x) => x.id), id, 'mode')
    });
  }

  function viewSound(id) {
    const s = byId.get(id);
    const base = s.base && byId.get(s.base);
    const rows = s.settings.map(([c, v, note]) => `
      <tr><th scope="row">${a(c)}</th><td>${esc(v)}${note ? `<span class="settings__note">${esc(note)}</span>` : ''}</td></tr>`).join('');
    const kinds = s.kinds.map((k) => a(k)).join(', ');
    const main = head(
      `${s.setup ? 'Setup' : 'Sound'} · ${kinds}${s.draft ? ' <span class="tag">Draft recipe</span>' : ''}`,
      esc(s.label), esc(s.summary)) +
      (base ? `<p class="based">Start from ${a(base.id)}, then change:</p>` : '') +
      `<table class="settings"><caption class="label">${base ? 'Changes' : s.setup ? 'How to set it up' : 'Settings'}</caption><tbody>${rows}</tbody></table>` +
      (s.variants ? `<div class="variants">${s.variants.map(([t, d]) => `<p><b>${esc(t)}</b>: ${esc(d)}</p>`).join('')}</div>` : '') +
      `<div class="prose">${rich(s.body)}</div>`;

    const variantIds = backOf(id, 'variant').map((b) => b.from);
    const variations = variantIds.map((v) => li(v));
    const shown = new Set([s.base, ...(s.see || []), ...variantIds]);
    const siblings = soundsInKind(s.kinds[0]).map((x) => x.id).filter((x) => x !== id && !shown.has(x));
    const aside =
      block('Variations', variations) +
      block('Also try', (s.see || []).filter((x) => !variantIds.includes(x)).map((x) => li(x))) +
      block(`More ${esc(byId.get(s.kinds[0]).label.toLowerCase())}`, siblings.slice(0, 6).map((x) => li(x))) +
      block('Kinds', s.kinds.map((k) => li(k, esc(byId.get(k).summary)))) +
      mentioned(id, new Set([...shown, ...siblings, ...s.kinds]));
    return page({
      crumb: [['#/kind/' + s.kinds[0], byId.get(s.kinds[0]).label], ['', s.label]],
      railHtml: soundRail(id, s.kinds),
      main, aside,
      after: pager(G.sounds.map((x) => x.id), id, 'sound')
    });
  }

  function viewKind(id) {
    const k = byId.get(id);
    const main = head('Kind of sound', esc(k.label), esc(k.summary)) +
      `<div class="prose">${rich(k.body)}</div>
      <h2 class="h2">Try this</h2>
      <div class="prose steps">${rich(k.steps)}</div>
      <h2 class="h2">Key controls</h2>
      <table class="settings"><tbody>${k.controls.map(([c, why]) => `<tr><th scope="row">${a(c)}</th><td>${esc(why)}</td></tr>`).join('')}</tbody></table>
      <h2 class="h2">Sounds</h2>
      <div class="cards">${soundsInKind(id).map((s) => `
        <a class="card" href="${href(s.id)}"><span class="card__title">${esc(s.label)}${s.draft ? ' <span class="tag">Draft</span>' : ''}</span><span class="card__text">${esc(s.summary)}</span></a>`).join('')}</div>`;
    const aside = block('Ideas behind it', (k.concepts || []).map((c) => li(c))) +
      block('Other kinds', G.kinds.filter((x) => x.id !== id).map((x) => li(x.id))) +
      mentioned(id, new Set([...soundsInKind(id).map((s) => s.id), ...(k.concepts || [])]));
    return page({
      crumb: [['', k.label]],
      railHtml: flatRail('Kinds', G.kinds, id),
      main, aside,
      after: pager(G.kinds.map((x) => x.id), id, 'kind')
    });
  }

  function viewConcept(id) {
    const c = byId.get(id);
    const main = head('Idea', esc(c.label), esc(c.summary)) + `<div class="prose">${rich(c.body)}</div>`;
    // Forward links, so a concept always leads on even if nothing links to it.
    const forward = [...new Set([...(c.body || '').matchAll(LINK)].map((x) => x[1]))]
      .filter((x) => byId.has(x) && byId.get(x).type === 'concept' && x !== id);
    const aside = block('Read next', forward.map((x) => li(x))) +
      mentioned(id, new Set(forward));
    return page({
      crumb: [['#/concepts', 'Ideas'], ['', c.label]],
      railHtml: flatRail('Ideas', G.concepts, id),
      main, aside,
      after: pager(G.concepts.map((x) => x.id), id, 'idea')
    });
  }

  // ---------- Home ----------

  const door = (n, title, intro, body, id) => `
    <section class="door grid" aria-labelledby="${id}">
      <span class="door__index" aria-hidden="true">${n}</span>
      <div class="door__head">
        <h2 id="${id}">${title}</h2>
        <p>${intro}</p>
      </div>
      <div class="door__body">${body}</div>
    </section>`;

  function viewHome() {
    const controls = `<div class="cols">${G.sections.map((s) => `
      <div class="col">
        <h3>${a(s.id)}</h3>
        <ul>${s.controls.map((c) => `<li>${a(c)}</li>`).join('')}</ul>
      </div>`).join('')}</div>`;

    const sounds = `<div class="cols">${G.kinds.map((k) => `
      <div class="col">
        <h3>${a(k.id)}</h3>
        <ul>${soundsInKind(k.id).map((s) => li(s.id)).join('')}</ul>
      </div>`).join('')}</div>`;

    const kinds = `<div class="cards">${G.kinds.map((k) => `
      <a class="card" href="${href(k.id)}"><span class="card__title">${esc(k.label)}</span><span class="card__text">${esc(k.summary)}</span></a>`).join('')}</div>`;

    const modes = `<div class="cards cards--modes">${G.modes.map((m) => `
      <a class="card" href="${href(m.id)}"><span class="card__letter">${m.letter}</span><span class="card__title">${esc(m.label)}</span><span class="card__text">${esc(m.summary)}</span></a>`).join('')}</div>`;

    const ideas = `<ul class="ideas">${G.concepts.map((c) => `<li>${a(c.id)}<span>${esc(c.summary)}</span></li>`).join('')}</ul>`;

    return `
      <section class="ghero" aria-labelledby="guide-title">
        <ul class="meta" aria-label="About this guide">
          <li>pritoki</li>
          <li>User guide</li>
          <li>iPhone, iPad &amp; Mac</li>
          <li>Draft 2026</li>
        </ul>
        <h1 class="ghero__title" id="guide-title" tabindex="-1">guide</h1>
        <div class="grid ghero__row">
          <p class="ghero__tagline">Start from a control, a sound or an idea.</p>
          <div class="ghero__side">
            <p>Each page answers one question, then points you on: to the controls a sound uses, the sounds a control shapes, and the ideas behind both.</p>
            <ul class="jump">
              <li><a href="#d-controls">By control</a></li>
              <li><a href="#d-sounds">By sound</a></li>
              <li><a href="#d-kinds">By kind</a></li>
            </ul>
          </div>
        </div>
      </section>
      ${door('01', 'By control', 'What does this do? Every control, in the order of the panel.', controls, 'd-controls')}
      ${door('02', 'By sound', 'How do I make this? Recipes and setups, as starting points.', sounds, 'd-sounds')}
      ${door('03', 'By kind', 'Where do I start for drums, melodies, noise or textures?', kinds, 'd-kinds')}
      ${door('04', 'Blend modes', 'The four ways tracks share the one voice: c x m l.', modes, 'd-modes')}
      ${door('05', 'Ideas', 'The background that makes the rest make sense.', ideas, 'd-ideas')}`;
  }

  function viewConcepts() {
    return page({
      crumb: [['', 'Ideas']],
      railHtml: flatRail('Ideas', G.concepts, ''),
      main: head('Ideas', 'Ideas', 'The background that makes the rest make sense.') +
        `<ul class="ideas">${G.concepts.map((c) => `<li>${a(c.id)}<span>${esc(c.summary)}</span></li>`).join('')}</ul>`,
      aside: block('Start elsewhere', [li('sec-pitch'), li('drums'), li('kick')])
    });
  }

  // ---------- Search ----------

  const corpus = [...byId.values()].map((e) => ({
    id: e.id,
    type: e.type,
    title: e.label.toLowerCase(),
    text: `${e.summary || ''} ${plain(e.body)} ${plain(e.steps)} ${(e.settings || []).map((r) => r.join(' ')).join(' ')}`.toLowerCase()
  }));

  function viewSearch(q) {
    const query = q.trim().toLowerCase();
    const words = query.split(/\s+/).filter(Boolean);
    const hits = words.length ? corpus.map((d) => {
      let score = 0;
      for (const w of words) {
        if (d.title.startsWith(w)) score += 6;
        else if (d.title.includes(w)) score += 4;
        else if (d.text.includes(w)) score += 1;
        else return null;
      }
      return { d, score };
    }).filter(Boolean).sort((x, y) => y.score - x.score) : [];

    const groups = {};
    hits.forEach(({ d }) => (groups[d.type === 'topic' ? 'mode' : d.type] = groups[d.type === 'topic' ? 'mode' : d.type] || []).push(d.id));
    const results = ['control', 'sound', 'kind', 'mode', 'concept', 'section']
      .filter((t) => groups[t])
      .map((t) => `<section class="results"><h2 class="label">${GROUP_LABEL[t]}</h2><ul>${groups[t].map((id) => `<li>${a(id)}<span>${esc(byId.get(id).summary || '')}</span></li>`).join('')}</ul></section>`)
      .join('');

    return `${crumbs([['', 'Search']])}
      <div class="gsearch">
        <h1 tabindex="-1">${hits.length} result${hits.length === 1 ? '' : 's'}${query ? ` for “${esc(q.trim())}”` : ''}</h1>
        ${results || `<p class="lede">Nothing found. Try a control name (Warp, Env), a sound (kick, bass) or an idea (blend, morph).</p>
          <ul class="jump"><li><a href="#d-controls" data-home>All controls</a></li><li><a href="#d-sounds" data-home>All sounds</a></li></ul>`}
      </div>`;
  }

  function notFound() {
    return `${crumbs([['', 'Not found']])}<div class="gsearch"><h1 tabindex="-1">Page not found</h1>
      <p class="lede">This page doesn't exist (any more). Try the search, or start from the <a href="#/">guide home</a>.</p></div>`;
  }

  // ---------- Router ----------

  const VIEWS = {
    control: (id, mode) => byId.get(id)?.type === 'control' ? viewControl(id, mode) : notFound(),
    section: (id) => byId.get(id)?.type === 'section' ? viewSection(id) : notFound(),
    mode: (id) => byId.get(id)?.type === 'mode' ? viewMode(id) : notFound(),
    sound: (id) => byId.get(id)?.type === 'sound' ? viewSound(id) : notFound(),
    kind: (id) => byId.get(id)?.type === 'kind' ? viewKind(id) : notFound(),
    concept: (id) => byId.get(id)?.type === 'concept' ? viewConcept(id) : notFound(),
    concepts: () => viewConcepts(),
    search: (...q) => viewSearch(decodeURIComponent(q.join('/')))
  };

  let lastKey = null;

  function render() {
    const hash = location.hash || '#/';

    // In-page anchors on the home page (#d-controls…): render home, then scroll.
    if (!hash.startsWith('#/')) {
      if (lastKey !== 'home') { app.innerHTML = viewHome(); lastKey = 'home'; document.title = 'Guide · pritoki · bleeptools'; }
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }

    const [type, ...rest] = hash.slice(2).split('/').filter(Boolean);
    const isSearch = type === 'search';
    app.innerHTML = !type ? viewHome() : VIEWS[type] ? VIEWS[type](...rest) : notFound();
    lastKey = type ? hash : 'home';

    const h1 = app.querySelector('h1');
    document.title = `${type ? `${h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : 'Guide'} · ` : ''}pritoki guide · bleeptools`;

    if (isSearch) {
      const q = decodeURIComponent(rest.join('/'));
      if (search && document.activeElement !== search) search.value = q;
      return;
    }
    if (search) search.value = '';
    window.scrollTo(0, 0);
    if (type && h1) h1.focus({ preventScroll: true });
  }

  // Links into the home page's sections from other views.
  app.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-home]');
    if (!link) return;
    event.preventDefault();
    location.hash = '#/';
    requestAnimationFrame(() => document.querySelector(link.getAttribute('href'))?.scrollIntoView());
  });

  if (search) {
    let before = null;
    search.addEventListener('input', () => {
      const q = search.value;
      if (!location.hash.startsWith('#/search')) before = location.hash || '#/';
      if (q.trim()) {
        history.replaceState(null, '', `#/search/${encodeURIComponent(q)}`);
        render();
      } else if (before) {
        location.hash = before;
      }
    });
    search.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      const first = app.querySelector('.results a');
      if (first) first.click();
    });
    // "/" focuses the search, as on many docs sites.
    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) {
        event.preventDefault();
        search.focus();
      }
    });
  }

  window.addEventListener('hashchange', render);
  render();
})();
