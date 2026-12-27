# React Mood Tracker AI: Journal Sentiment and Heatmap Sketch

Mood journal sketch for Next.js: write about your day, get an inferred sentiment score, one emotion tag, and a supportive reflection, then see a year of days as a heatmap calendar.

Full write-up: https://muhammadrauf.com/react-mood-tracker-ai-journal-sentiment-heatmap/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, and the model were not run. There are no tests. This is not therapy, diagnosis, or medical advice.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, environment example, or tests, the component barrel file is empty, and the analysis route and reflection component contain escaped template literals. Treat this as interface sketch material to copy into a real application.

In mock mode every entry returns score 4, emotion Hopeful, and the same productive day reply, with no sample label, and that invented result is saved into the heatmap as a real bright day. Never trust an unlabelled fixed reply as a personal record.

Only date and score persist in browser local storage. The journal text, emotion tag, and reflection are discarded on refresh. There is no history, search, edit, delete, export, import, or backup, a second entry on the same day silently replaces the first score, entries older than 365 days fall out of view, and corrupted stored data is ignored until the next save overwrites it. Stored entries are not validated on load.

A missing day and the most negative scored day both render as level 0 in the palest colour, so absence and distress look identical. The calendar count value is the score itself, not an entry count. Colour alone carries meaning, with no text alternative or entry view behind a square.

Sentiment is not mood. One score and one emotion word cannot hold mixed feelings, sarcasm, context, or confidence, there is no self report beside the inference, and no correction control when the tag is wrong. Scale language drifts: 1 to 10 in the README, 1 to 5 in the requirements document, 0 to 4 in the prompt. The route rounds and clamps a numeric score, which is good, but emotion tag and reply types are unvalidated and extra model fields pass through.

There is no crisis detection, self harm response, localised support resources, or not therapy disclaimer in the product. Entry text is sent to a server route and a model provider, yet the interface calls the journal private and says data is saved locally, with no privacy notice or local only mode. Plain local storage is readable on a shared browser profile. The route is open with no authentication, rate limit, input cap, or type validation beyond truthiness, and provider errors return raw messages.

The journal text clears before analysis succeeds, so a failure loses the entry. Eleven spaces enable a submit button that silently does nothing. The textarea has no associated label, loading is not announced, errors use browser alerts, and the page renders nothing until mounted.

## What exists

- Journal input with minimum length guidance and loading state
- Analysis route shape with fixed mock and model modes
- Reflection card with emotion tag coloured by score band
- 365 day mood heatmap with Negative to Positive legend
- Date and score persistence in browser local storage

## Installation

```bash
git clone https://github.com/muhammadrauf786/React-Mood-Tracker-AI.git
cd React-Mood-Tracker-AI
npm install
npm run dev
```

The documented start will fail as committed. Copy the components into a real Next.js application first, supply the shell and configuration, and build the safety, privacy, and data ownership layers before inviting real entries.

## Build order

1. Assemble the app: layout, styles, configuration, lockfile, environment example, runnable start, tests with synthetic entries only.
2. Label mock data everywhere and never save a mock score into the record.
3. Save the entry itself with self report, inference, tags, and reply, plus edit, delete, export, import, and backup.
4. Separate no entry from low mood, use a labelled diverging scale, open the entry from each square, add a text alternative.
5. Show inferred sentiment as a second opinion with confidence and mixed emotions, beside the person self report.
6. Add correction controls and keep both values when a tag or score is overridden.
7. Write the safety boundary into the product: not therapy notice, localised crisis resources, careful distress path, qualified review.
8. State privacy plainly, offer a local only mode, encrypt stored entries where the platform allows.
9. Protect the route with quotas, rate limits, input caps, type and schema validation, safe errors.
10. Keep text until analysis succeeds, confirm same day replacement, allow backfill and date correction, handle time zones.
11. Validate stored data, quarantine corruption instead of overwriting, warn before destructive clears.
12. Test mock labelling, replacement, corruption, out of range scores, distress wording, accessibility, and export round trips.

## Testing

Needed coverage: mock labelling and non saving, same day replacement, corrupted storage recovery, out of range and malformed scores, missing and worst day encoding, text loss on failure, space only input, distress wording with synthetic text, keyboard use, screen reader year summary, and export round trips.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- Fixed unlabelled Hopeful mock saved as a real bright day
- Journal text, tag, and reply discarded, only date and score persist
- Missing day and worst day look identical on the heatmap
- No history, edit, delete, export, backup, or correction
- No crisis path, resources, or not therapy boundary in product
- Privacy copy hides provider sending, no local only mode
- Open route, no auth, rate limit, input cap, or schema validation
- Entry text lost on analysis failure, alerts instead of inline errors

## Contributing

See CONTRIBUTING.md. Synthetic journal entries only in issues and tests, never real personal entries.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
