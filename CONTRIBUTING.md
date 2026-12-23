# Contributing to Wilapp translations

## Propose a change

1. Fork this repository.
2. Create a branch from `<project>/stag` for the project you want to translate.
3. Edit the translation texts.
4. Run `node scripts/validate.mjs`.
5. Open a pull request targeting `<project>/stag`.

Changes reach `<project>/prod` when the maintainers release them.

## Translation guidelines

- Keep all keys exactly as they are, without adding, removing, or renaming any.
- Preserve placeholders such as `{{name}}` exactly, including their names and number of occurrences.
- Use plain text without formatting, tags, or web links.
- Preserve final punctuation and ellipses.
- Keep Wilapp and other product brand names as written.
- Keep texts short enough for buttons and small screens.

Write in a clear, friendly, and direct style. Address the reader directly, avoid technical jargon, and avoid absolute promises. Use informal second-person singular (tú) in Spanish from Spain and US spelling in English.

## Suggest a new language

Open an issue first. Then create a folder at `locales/<locale>/` with the same files and keys as `en-US`.

Use `language-REGION` with a canonical lowercase ISO 639 language code (two letters, or three if no two-letter code exists), a hyphen, and an uppercase two-letter ISO 3166-1 region code. Put the language first, as in `ca-ES` for Catalan from Spain, and use `GB` for the United Kingdom, as in `en-GB`.

## Report a text error

Open an issue with the language, the current text, and your suggested replacement.

## License of your contributions

By submitting a contribution, you agree to release it under [CC0 1.0 Universal](LICENSE), like the rest of this repository.

## After you submit

The validator runs automatically on every pull request.
