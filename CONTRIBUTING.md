# Contributing

## Development

Use a Node.js version supported by `package.json`, then run:

```sh
npm ci
npm run dev
```

## Translations

Edit the matching file in `src/i18n/`. The English dictionary defines the
shape of every translation. Add new messages to the same section in each
language, using `global` for shared controls. Components read messages through
`useI18n()`. Keep placeholders, links and the order of guide steps intact.

Register new languages in `src/i18n/_index.i18n.ts` with their native name
and a dynamic import. Run `node --test build/i18n.test.mjs` to check the
dictionaries.
