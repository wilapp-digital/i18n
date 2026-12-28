# Contributing to Wilapp translations

Thank you for helping. You do not need to know how to program. You can do almost everything on the GitHub website.

## Choose how to help

Sign in to GitHub first. An issue is a public message. A pull request asks the maintainers to accept your changes.

- **You found a mistake or want a new language.** [Open an issue](https://github.com/wilapp-digital/i18n/issues/new/choose) and choose **Report a text error** or **Suggest a new language**. Add a short title, fill in the required fields, and submit the issue.
- **You want to change a text yourself.** Do it [on the GitHub website](#on-the-github-website) or, if you use Git, [on your computer](#on-your-computer).

## Change a text

New changes go to the project branch that ends in `/stag`, for example `auth/stag`.

### On the GitHub website

1. If a maintainer gave you a link to a file, open it and go to step 2. Otherwise, open the project branch, for example [`auth/stag`](https://github.com/wilapp-digital/i18n/tree/auth/stag). Open `locales` and then the folder of your language.
2. Open the file if needed and select the pencil to edit it. If GitHub asks, select **Fork this repository**. This creates your own copy, where you can make changes safely.
3. Change only the text on the right. Keep the name on the left, the quotes around the text, and the parts in double braces, such as `{{name}}`.
4. Select **Preview** to check your changes. Select **Commit changes...**, write what you did in a few words, and select **Propose changes**.
5. In the original repository, under **base**, choose the project branch, for example `auth/stag`. This is where your changes will go.
6. Check that the changes show only the file you edited. If you see other changes, check the base branch again. Add a title and a short description. Select **Create pull request**.

### On your computer

This way is for people who already use Git and a terminal. You also need Node.js 20 or later and Git set up to push to GitHub.

1. Select **Fork**. Choose your account, keep the name `i18n`, uncheck “Copy the main branch only” and select **Create fork** to copy all branches. If you already have a fork, use it.
2. On your fork, select **Code** and copy the HTTPS address. Clone your fork with `git clone <url of your fork>` and enter its folder with `cd i18n`. If your fork has a different name, use it in place of `i18n`.
3. Get the latest project branch from the original repository, for example `git fetch https://github.com/wilapp-digital/i18n.git auth/stag`. Create your branch with `git switch -c my-change FETCH_HEAD`.
4. Edit the texts in `locales/`. For a new language, copy the English files first.
5. Run `node scripts/validate.mjs`. If everything is right, it prints “All translations are valid.” Fix any errors and run it again. If it says that `locales/` does not exist, you are on another branch. Go back to step 3 and choose a new branch name. Use that name instead of `my-change` in steps 6 and 7.
6. Commit and push your branch: `git add locales/`, `git commit -m "Update translations"` and `git push -u origin my-change`.
7. In the original repository, select **Compare & pull request**. If you do not see it, open **Pull requests** and select **New pull request**. Select **compare across forks** if needed. Under **base branch**, choose the same project branch in the original repository, for example `auth/stag`. Under **head fork**, choose your fork. Under **compare branch**, choose `my-change`. Add a title and a short description and select **Create Pull Request**.

## Titles and messages

Say what you did in plain words. No special format is needed. Here are some examples.

- Add the Catalan translation
- Fix a typo in the Spanish texts
- Make the English recovery texts clearer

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

## Add a new language

1. [Suggest it](https://github.com/wilapp-digital/i18n/issues/new/choose) first with the form **Suggest a new language** and select **I can translate it**. Wait for an answer, so that nobody else starts the same work.
2. Get the files:
   - **If you do not use Git,** say so in the issue. A maintainer will add the files with the English texts to the project branch and give you a link to each one.
   - **If you use Git,** create your branch as described in [On your computer](#on-your-computer) and copy the files in `locales/en-US/` to `locales/<locale>/`. Replace `<locale>` with the language code, for example `ca-ES`.
3. Translate the texts. With the links, follow the steps in [On the GitHub website](#on-the-github-website) for each file. One pull request per file is fine.
4. Mention the issue in the description of your pull request, for example "See #12".

Use `language-REGION` with a canonical lowercase ISO 639 language code (two letters, or three if no two-letter code exists), a hyphen, and an uppercase two-letter ISO 3166-1 region code. The order matters: `ca-ES` is Catalan from Spain and `es-CA` is Spanish from Canada. Use `GB` for the United Kingdom, as in `en-GB`.

## What happens next

1. An automatic check looks for mistakes in every pull request. A maintainer may need to approve the first run from your fork.
2. A maintainer reviews the texts and may suggest changes.
3. Accepted changes stay in `<project>/stag` until the maintainers release them to `<project>/prod`.

GitHub adds labels from the forms. The maintainers add other labels as needed. Labels show the project (`project:auth`), the language (`lang:es-ES`), the type of change, and its status.

## License of your contributions

By submitting a contribution, you agree to release it under [CC0 1.0 Universal](LICENSE), like the rest of this repository.
