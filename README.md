# PocketAloud website

The [English](https://pocketaloud.com/) and [German](https://pocketaloud.com/de/) product pages introduce [PocketAloud for Android](https://github.com/Werkstattl/pocketaloud). The website plays recorded examples. The Android app generates speech on the device.

## Local development

Use Node.js 24 and npm. No API keys, speech models or Android build tools are needed to build this site.

```sh
npm ci --ignore-scripts
npm run dev
```

Run `npm run verify` for Astro type checking, a static build and the tests against `dist/`. Run `npm run preview` to serve the build. To test the GitHub project path used in pull request checks:

```sh
export SITE_URL=https://werkstattl.github.io/pocketaloud.com/
npm run verify
npm run preview
```

- `src/copy.ts`: English and German page copy, search descriptions and image descriptions.
- `src/components/Layout.astro`: shared navigation, localized sharing cards, canonical and language links, WebSite and page metadata.
- `src/components/Home.astro`: the product page and a link to the [English trailer](https://www.youtube.com/watch?v=qldeh4Vk5ys). Both pages serve their own `public/trailer-{en,de}.jpg` preview from the PocketAloud artwork. The link opens YouTube in a new tab without sending a referrer. No YouTube player, script or image loads on this site.
- `src/components/Player.astro`: the sample player. The native audio control remains available without JavaScript.
- `src/voices.json`: original passages and the voice catalogue. Each 84-character waveform encodes the relative RMS level of equal time slices using the alphabet in `Player.astro`.
- `public/voices/`: short mono MP3 samples. Selecting a different voice stops playback. No text is uploaded or synthesized in the browser.

## Adding a guide

Add `src/guides/en/<id>.md` and `src/guides/de/<id>.md` with `slug`, `title`, `summary` and screenshot `alt` in the frontmatter. Use a short URL-safe slug per language. Start the body with an introductory paragraph and use `##` for sections. Link third-party instructions to the original documentation. Check menu labels and paid features against the released app.

Register the common filename as `id` in `src/guides.ts`, with an SVG path and the screenshot name. The order there controls both indexes and the next-article links. `public/screens/{en,de}-<screen>.webp` contains localized PocketAloud screenshots from the Android store artwork originals, resized to 672 × 1316. Reuse an existing pair if it matches the instructions.

The static routes `/guides/` and `/de/ratgeber/`, language switcher, article metadata and sitemap all use the same pairs. Verify both base paths, then check the new pages on mobile and desktop. No CMS, database or third-party player is needed.

## Language samples and comparisons

`src/languages.ts` pairs the English and German descriptions, example text and FAQ for each speech language in `src/voices.json`. Its code selects the recording, independently of the page locale. Keep `/voices/<slug>/` and `/de/stimmen/<slug>/` paired in the sitemap. The English directories share `dist/voices/` with the original MP3 files. Test the recordings with and without JavaScript, including switching speakers mid-sentence.

FAQ entries in `src/copy.ts` may include guide IDs after the question and answer. These resolve to the localized guide titles and URLs. For comparisons, identify PocketAloud as our app, link to the competing product’s documentation and distinguish a reader from an Android speech engine. Recheck plan restrictions and file formats against the current listings when editing either translation.

## Deployment

GitHub Pages uses GitHub Actions. Pull requests to `main` run the checks without deploying. A push to `main` builds, tests and publishes `dist/`; the workflow can also be started manually on `main`. The deploy job alone receives the Pages write and OIDC permissions.

The build reads `SITE_URL` from GitHub Pages and uses its path for assets, language links, canonical URLs and the sitemap. For a custom domain, [verify ownership](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), configure it in the repository’s Pages settings **before** pointing DNS to GitHub and rerun the workflow on `main` after changing the Pages URL. Check HTTPS on the apex and `www` and enable HTTPS enforcement once the certificate is ready. A workflow deployment does not need a `CNAME` file.

## Sources

The app icon follows the [Android logo](https://github.com/Werkstattl/pocketaloud/blob/944daf99e740c506d85119f019ca38100f9d9662c513049511bbc1f769e0aee1/app/src/main/res/drawable/logo.xml). The train illustration was generated for the original sample passage. The 30 synthetic speech recordings were made locally from the [app's Kotlin speech engine](https://github.com/Werkstattl/pocketaloud/blob/944daf99e740c506d85119f019ca38100f9d9662c513049511bbc1f769e0aee1/docs/SPEECH.md) at 1× using KittenTTS 2 Pico INT4, eSpeak NG 1.52.0 and ONNX Runtime 1.28.0 on a desktop JVM. Levels were adjusted for comparison and the recordings encoded as 24 kHz MP3. They are not recordings of real people or captures from a phone.

The site serves DM Sans and Newsreader locally via Fontsource. See the [DM Sans](public/dm-sans-LICENSE.txt) and [Newsreader](public/newsreader-LICENSE.txt) OFL notices. The `svgo` dependency overrides select patched CSS parser and DOM packages for the build tools; revisit them when updating Astro.
