# i18n — Wilapp translations

This repository contains the texts people read in Wilapp products, organized by language.

## Branches

Each project has its own branches, named `<project>/<channel>`.

- `<project>/prod` contains the texts for the stable release.
- `<project>/stag` contains texts being checked before release.
- Other branches with the project prefix contain work in progress.

The `main` branch contains the guides and validator, with no translation texts.

## Projects

| Project | Branch prefix | Description |
| --- | --- | --- |
| Auth | `auth/` | Sign-in, sign-up, account recovery, and account protection screens. |

## Translation files

On a project branch, files follow the structure `locales/<locale>/<file>.json`.

Current languages are `en-US` (US English, the reference) and `es-ES` (Spanish from Spain).

Use `language-REGION` folder names with a canonical lowercase ISO 639 language code (two letters, or three if no two-letter code exists) followed by a hyphen and an uppercase two-letter ISO 3166-1 region code. The language comes first, as in `ca-ES` for Catalan from Spain, and the United Kingdom uses `GB`, as in `en-GB`.

Auth has two files per language.

- `translation.json` contains general texts for sign-in, sign-up, recovery, notices, and maintenance.
- `security.json` contains texts for two-step verification and application permissions.

Files use JSON. Keys are fixed, values are translatable, and placeholders in double braces must be preserved exactly. For example, an invented key and value:

```json
{
  "exampleWelcome": "Welcome, {{firstName}}!"
}
```

## Contributing

The validator requires Node.js 20 or later. Run the following command to check your changes.

```sh
node scripts/validate.mjs
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to learn how to propose changes.

## License

Everything in this repository is dedicated to the public domain under [CC0 1.0 Universal](LICENSE). You can copy, change, and use the texts and tools for any purpose without asking for permission.

The Wilapp name and logo are not covered by this dedication.
