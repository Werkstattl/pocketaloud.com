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
- `src/components/Home.astro`: localized sharing cards, WebSite and WebPage metadata and a link to the [English trailer](https://www.youtube.com/watch?v=qldeh4Vk5ys). Both pages serve their own `public/trailer-{en,de}.jpg` preview from the PocketAloud artwork. The link opens YouTube in a new tab without sending a referrer. No YouTube player, script or image loads on this site.
- `src/components/Player.astro`: the sample player. The native audio control remains available without JavaScript.
- `src/voices.json`: original passages and the voice catalogue. Each 84-character waveform encodes the relative RMS level of equal time slices using the alphabet in `Player.astro`.
- `public/voices/`: short mono MP3 samples. Selecting a different voice stops playback. No text is uploaded or synthesized in the browser.

## Deployment

GitHub Pages uses GitHub Actions. Pull requests to `main` run the checks without deploying. A push to `main` builds, tests and publishes `dist/`; the workflow can also be started manually on `main`. The deploy job alone receives the Pages write and OIDC permissions.

The build reads `SITE_URL` from GitHub Pages and uses its path for assets, language links, canonical URLs and the sitemap. For a custom domain, [verify ownership](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), configure it in the repository’s Pages settings **before** pointing DNS to GitHub and rerun the workflow on `main` after changing the Pages URL. Check HTTPS on the apex and `www` and enable HTTPS enforcement once the certificate is ready. A workflow deployment does not need a `CNAME` file.

## Sources

The app icon follows the [Android logo](https://github.com/Werkstattl/pocketaloud/blob/944daf99e740c506d85119f019ca38100f9d9662c513049511bbc1f769e0aee1/app/src/main/res/drawable/logo.xml). The train illustration was generated for the original sample passage. The 30 synthetic speech recordings were made locally from the [app's Kotlin speech engine](https://github.com/Werkstattl/pocketaloud/blob/944daf99e740c506d85119f019ca38100f9d9662c513049511bbc1f769e0aee1/docs/SPEECH.md) at 1× using KittenTTS 2 Pico INT4, eSpeak NG 1.52.0 and ONNX Runtime 1.28.0 on a desktop JVM. Levels were adjusted for comparison and the recordings encoded as 24 kHz MP3. They are not recordings of real people or captures from a phone.

The site serves DM Sans and Newsreader locally via Fontsource. See the [DM Sans](public/dm-sans-LICENSE.txt) and [Newsreader](public/newsreader-LICENSE.txt) OFL notices. The `svgo` dependency overrides select patched CSS parser and DOM packages for the build tools; revisit them when updating Astro.
