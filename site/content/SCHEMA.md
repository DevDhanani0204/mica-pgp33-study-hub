# Content JSON Schema (`site/content/`)

This directory holds the structured academic datasets rendered both at build time (by `scripts/build.mjs` for SEO static HTML & search index) and at runtime (by `app.js`).

## 1. `courses.json` (Master Index)
```json
{
  "program": "string — Program & term title",
  "tagline": "string — Hub subtitle",
  "updatedAt": "YYYY-MM-DD",
  "courses": [
    {
      "id": "string — URL slug (e.g. 'oscm', 'hbcv')",
      "code": "string — Short course badge (e.g. 'OSCM')",
      "title": "string — Full course title",
      "shortTitle": "string — Compact label for top switcher pills",
      "faculty": "string",
      "status": "'ready' | 'preview'",
      "statusLabel": "string",
      "icon": "string — Path to PNG fallback icon (WebP derived automatically)",
      "accent": "string — Hex accent color",
      "summary": "string — 1-2 sentence course summary",
      "stats": { "topics": 0, "formulas": 0, "cases": 0, "quizzes": 0, "videos": 0 }
    }
  ]
}
```

## 2. `<subject-slug>.json` (Subject Dataset)
Every subject JSON MUST define the following top-level keys:

- `id`, `code`, `title`, `subtitle`, `status` (`"ready"` or `"preview"`), `previewNotice` (optional string when awaiting user slides), `sourcesSummary` (`string[]`).
- `startHere`:
  - `decisionTree`: `[{ id, signal, method, topicId, keyFormula }]`
  - `masterFormulas`: `[{ group, name, formula, symbols, when, calcId }]`
  - `lastHourSheet`: `string[]`
  - `errataTraps`: `[{ trap, why, rule }]`
  - `youtubeSessions` (optional): `[{ id, title, duration, url, embedUrl, topicId, takeaways[] }]`
- `modules`: `[{ id, title, topicIds[] }]`
- `topics`: `[{ id, moduleId, code, title, subtitle, sources[], examWeight, visualId, subtabs }]`
  - `subtabs.concept`: `{ feynmanHook, sections: [{ heading, body?, bullets?, table?: { headers[], rows[][] } }] }`
  - `subtabs.method`: `{ steps[], examLayout }`
  - `subtabs.examples`: `[{ title, problem, steps[], insight }]`
  - `subtabs.practiceCaseIds`: `string[]` (references `practiceCases[].id`)
  - `subtabs.quizIds`: `string[]` (references `quizzes[].id`)
- `glossary`: `[{ term, fullForm, definition, formula, topicId }]`
- `calculators`: `[{ id, title, topicId, description }]`
- `flashcards`: `[{ id, module, front, back }]`
- `practiceCases`: `[{ id, tag, topicId, title, prompt, thesis, working[], interpretation, rubric: { fullCredit[], trap[] } }]`
- `quizzes`: `[{ id, topicId, type: 'mcq'|'numeric', question, options?, answer, tolerance?, unit?, hint, explanation }]`
