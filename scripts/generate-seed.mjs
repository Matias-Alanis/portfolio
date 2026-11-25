import { writeFileSync } from "node:fs";

const { defaultContent: c } = await import("../src/content/defaultContent.ts");

function slugId(prefix, text) {
  return (
    prefix +
    "-" +
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

const lines = [];
const s = c.settings;

lines.push(
  JSON.stringify({
    _id: "siteSettings",
    _type: "siteSettings",
    name: s.name,
    role: s.role,
    brandMark: s.brandMark,
    kicker: s.kicker,
    defaultLens: s.defaultLens,
    isAvailable: s.isAvailable,
    availableLabel: s.availableLabel,
    availability: s.availability,
    unavailableLabel: s.unavailableLabel,
    unavailableDetail: s.unavailableDetail,
    location: s.location,
    pullQuote: s.pullQuote,
    keywordsLabel: s.keywordsLabel,
    keywords: s.keywords,
    footerStatus: s.footerStatus,
    footerNote: s.footerNote,
    metaTitle: s.metaTitle,
    metaDescription: s.metaDescription,
    resumeLabel: "Download — updated 2026",
  }),
);

for (const h of c.heroes) {
  lines.push(
    JSON.stringify({
      _id: "hero-" + h.lens,
      _type: "lensHero",
      lens: h.lens,
      titleLead: h.titleLead,
      ...(h.titleHighlight ? { titleHighlight: h.titleHighlight } : {}),
      ...(h.titleTail ? { titleTail: h.titleTail } : {}),
      lede: h.lede,
      metrics: h.metrics.map((m, i) => ({
        _key: "m" + i,
        _type: "metric",
        ...m,
      })),
      agenda: h.agenda.map((a, i) => ({
        _key: "a" + i,
        _type: "agendaItem",
        ...a,
      })),
    }),
  );
}

for (const sec of c.sections) {
  const doc = {
    _id: "section-" + sec.key,
    _type: "sectionCopy",
    key: sec.key,
  };
  for (const [lens, cfg] of Object.entries(sec.lenses)) {
    doc[lens] = { _type: "lensSectionConfig", ...cfg };
  }
  lines.push(JSON.stringify(doc));
}

for (const cs of c.caseStudies) {
  lines.push(
    JSON.stringify({
      _id: "case-" + cs.slug,
      _type: "caseStudy",
      title: cs.title,
      slug: { _type: "slug", current: cs.slug },
      section: cs.section,
      lede: cs.lede,
      tagHm: cs.tagHm,
      tagEngineer: cs.tagEngineer,
      hmDetails: cs.hmDetails.map((d, i) => ({
        _key: "h" + i,
        _type: "detailRow",
        ...d,
      })),
      engineerDetails: cs.engineerDetails.map((d, i) => ({
        _key: "e" + i,
        _type: "detailRow",
        ...d,
      })),
      chips: cs.chips,
      links: (cs.links || []).map((l, i) => ({
        _key: "l" + i,
        _type: "linkRef",
        ...l,
      })),
      ...(cs.internalLabel ? { internalLabel: cs.internalLabel } : {}),
      featured: cs.featured,
      order: cs.order,
    }),
  );
}

for (const d of c.deltas) {
  lines.push(
    JSON.stringify({
      _id: slugId("delta", d.label),
      _type: "deltaRow",
      label: d.label,
      before: d.before,
      after: d.after,
      order: d.order,
    }),
  );
}

for (const l of c.leadership) {
  lines.push(
    JSON.stringify({
      _id: slugId("lead", l.title),
      _type: "leadershipCard",
      title: l.title,
      body: l.body,
      order: l.order,
    }),
  );
}

for (const t of c.stack) {
  lines.push(
    JSON.stringify({
      _id: "stack-" + t.name,
      _type: "stackTier",
      name: t.name,
      pip: t.pip,
      items: t.items,
      ...(t.strong ? { strong: true } : {}),
      ...(t.quiet ? { quiet: true } : {}),
      ...(t.subName ? { subName: t.subName } : {}),
      ...(t.subItems ? { subItems: t.subItems } : {}),
      order: t.order,
    }),
  );
}

c.history.forEach((h, i) => {
  lines.push(
    JSON.stringify({
      _id: slugId("history", h.role) + "-" + (i + 1),
      _type: "historyItem",
      role: h.role,
      detail: h.detail,
      order: h.order,
    }),
  );
});

for (const cr of c.credentials) {
  lines.push(
    JSON.stringify({
      _id: slugId("cred", cr.title),
      _type: "credential",
      title: cr.title,
      detail: cr.detail,
      order: cr.order,
    }),
  );
}

for (const r of c.repos) {
  lines.push(
    JSON.stringify({
      _id: slugId("repo", r.name),
      _type: "repo",
      name: r.name,
      description: r.description,
      codeUrl: r.codeUrl,
      ...(r.liveUrl ? { liveUrl: r.liveUrl } : {}),
      ...(r.liveLabel ? { liveLabel: r.liveLabel } : {}),
      order: r.order,
    }),
  );
}

for (const sh of c.shipped) {
  lines.push(
    JSON.stringify({
      _id: slugId("shipped", sh.name),
      _type: "shippedItem",
      name: sh.name,
      description: sh.description,
      ...(sh.url ? { url: sh.url } : {}),
      ...(sh.codeUrl ? { codeUrl: sh.codeUrl } : {}),
      ...(sh.badge ? { badge: sh.badge } : {}),
      order: sh.order,
    }),
  );
}

for (const sn of c.snapshot) {
  lines.push(
    JSON.stringify({
      _id: slugId("snap", sn.label),
      _type: "snapshotRow",
      label: sn.label,
      value: sn.value,
      ...(sn.highlight ? { highlight: true } : {}),
      ...(sn.href ? { href: sn.href } : {}),
      ...(sn.isResume ? { isResume: true } : {}),
      order: sn.order,
    }),
  );
}

for (const ep of c.endpoints) {
  lines.push(
    JSON.stringify({
      _id: slugId("endpoint", ep.path.replace(/^\//, "")),
      _type: "endpoint",
      method: ep.method,
      path: ep.path,
      value: ep.value,
      url: ep.url,
      arrow: ep.arrow,
      ...(ep.primary ? { primary: true } : {}),
      order: ep.order,
    }),
  );
}

writeFileSync("sanity-seed.ndjson", lines.join("\n") + "\n");

const generated = {
  settings: {
    name: s.name,
    role: s.role,
    brandMark: s.brandMark,
    kicker: s.kicker,
    defaultLens: s.defaultLens,
    isAvailable: s.isAvailable,
    availableLabel: s.availableLabel,
    availability: s.availability,
    unavailableLabel: s.unavailableLabel,
    unavailableDetail: s.unavailableDetail,
    location: s.location,
    pullQuote: s.pullQuote,
    keywords: s.keywords,
    keywordsLabel: s.keywordsLabel,
    footerStatus: s.footerStatus,
    footerNote: s.footerNote,
    metaTitle: s.metaTitle,
    metaDescription: s.metaDescription,
    resumeLabel: s.resumeLabel,
    resumeUrl: s.resumeUrl,
  },
  heroes: c.heroes,
  sections: c.sections.map((sec) => ({
    key: sec.key,
    lenses: sec.lenses,
  })),
  caseStudies: c.caseStudies,
  deltas: c.deltas,
  leadership: c.leadership,
  stack: c.stack,
  history: c.history,
  credentials: c.credentials,
  repos: c.repos,
  shipped: c.shipped,
  snapshot: c.snapshot,
  endpoints: c.endpoints,
};

writeFileSync(
  "src/content/generated.json",
  JSON.stringify(generated, null, 2) + "\n",
);

console.log("Wrote", lines.length, "seed docs and generated.json");
