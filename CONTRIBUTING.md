# Contributing to Wilapp translations

## Propose a change

1. Fork this repository with all its branches: uncheck “Copy the main branch only”. The texts live in the project branches.
2. Clone your fork and enter its folder.
3. Create your branch from the project branch, for example `git switch -c my-change origin/auth/stag`.
4. Edit the values in `locales/`. If the folder is missing, you are on another branch.
5. Run `node scripts/validate.mjs` until it prints “All translations are valid.”
6. Commit and push your branch: `git add locales/`, `git commit -m "Update translations"` and `git push -u origin my-change`.
7. Open a pull request against the same project branch of this repository, for example `auth/stag`.

Changes reach `<project>/prod` when the maintainers release them.

## Translation guidelines

- Keep all keys exactly as they are, without adding, removing, or renaming any.
- Preserve placeholders such as `{{name}}` exactly, including their names and number of occurrences.
- Use plain text without formatting, tags, or web links.
- Write each text on a single line, never empty and without spaces at the beginning or the end.
- Save the files as UTF-8 and escape double quotes inside a text as `\"`.
- In `emails.json` and `messages.json`, use only Latin letters, digits, spaces, and common punctuation, and leave a space after a period.
- Preserve final punctuation and ellipses.
- Keep Wilapp and other product brand names as written.
- Keep texts short enough for buttons and small screens.

Write in a clear, friendly, and direct style. Address the reader directly, avoid technical jargon, and avoid absolute promises. Use informal second-person singular (tú) in Spanish from Spain and US spelling in English.

The validator does not check the quality of a translation, whether its punctuation matches the English text, or duplicate keys.

## Suggest a new language

1. Open an issue with the project, the language, and the region.
2. Copy the files in `locales/en-US/` to `locales/<locale>/`.
3. Translate the values and link the issue in your pull request.

Use `language-REGION` with a canonical lowercase ISO 639 language code (two letters, or three if no two-letter code exists), a hyphen, and an uppercase two-letter ISO 3166-1 region code. The order matters: `ca-ES` is Catalan from Spain and `es-CA` is Spanish from Canada. Use `GB` for the United Kingdom, as in `en-GB`.

## Report a text error

Open an issue with the language, the current text, and your suggested replacement.

## License of your contributions

By submitting a contribution, you agree to release it under [CC0 1.0 Universal](LICENSE), like the rest of this repository.

## After you submit

The validator runs automatically on every pull request. A maintainer may need to approve the first run from your fork.
