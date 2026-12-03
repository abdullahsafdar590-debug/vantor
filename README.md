# Vantor — store-ready app project

Vantor is your personal fitness trainer app, packaged with Capacitor 9 so it builds as a real
**Android app (Google Play)** and **iOS app (App Store)**.

```
vantor/
├─ www/              ← the app itself (HTML, fonts, scripts) — works fully offline
├─ android/          ← Android Studio project (package: com.vantor.coach)
├─ ios/              ← Xcode project (bundle ID: com.vantor.coach)
├─ assets/           ← icon + splash source art (already generated into android/ and ios/)
├─ store/            ← ready-made store graphics + 5 screenshots (1320×2868)
├─ STORE_LISTING.md  ← app name, short + full description, keywords, category
├─ PRIVACY.html      ← privacy policy page — host it online (required by both stores)
└─ capacitor.config.json
```

**What's different from the Claude version:** your data is saved on the phone (no account needed),
fonts are built in so it works offline, and the Coach tab shows built-in coach tips instead of the
AI chat (the AI coach needs a paid server + API key — ask Claude to add it later if you want it).

---

## 0. One-time setup (on a computer)

| You need | For | Notes |
|---|---|---|
| **Node.js 24 or newer** | both | nodejs.org → LTS. Capacitor 9 refuses older versions. |
| **Android Studio** (latest) | Android | Windows, Mac or Linux. |
| **A Mac with Xcode 26+** | iOS | Apple requires Xcode 26 / iOS 26 SDK for uploads. No Mac? Rent one (e.g. MacinCloud) or use a cloud build service like Codemagic or Ionic Appflow. |
| **Google Play Console account** | Android | US$25 one-time, plus ID verification. |
| **Apple Developer Program** | iOS | US$99 per year. |

Unzip the project, open a terminal in the folder, then run:

```bash
npm install
npx cap sync
```

**Before you publish, change the app ID if you want your own** (it can never change after the
first upload): replace `com.vantor.coach` in `capacitor.config.json`, `android/app/build.gradle`
(`applicationId` and `namespace`), and in Xcode → App target → Signing & Capabilities → Bundle Identifier.
Use a domain you own, reversed, e.g. `com.yourname.vantor`.

---

## 1. Android → Google Play

1. `npx cap open android` — Android Studio opens the project. Let Gradle finish syncing (first time takes a while).
2. **Test it:** plug in your Android phone (USB debugging on) or start an emulator, press ▶ Run.
3. **Make the release file:** *Build → Generate Signed App Bundle / APK → Android App Bundle*.
   - Create a new **keystore** when asked. **Back up the .jks file and its passwords somewhere safe** —
     if you lose it you can't update your app easily.
   - Choose *release* → Finish. Your file is `android/app/release/app-release.aab`.
4. **Play Console** (play.google.com/console) → *Create app* → name **Vantor**, app, free.
5. Fill in **App content**: privacy policy URL (step 3 below), ads = none, content rating questionnaire,
   target audience (18+ is simplest), **Data safety** (answer: *no data collected or shared* — everything stays on the device),
   and the **Health apps** declaration if asked (fitness / nutrition tracking).
6. **Store listing:** copy text from `STORE_LISTING.md`; upload `store/play-icon-512.png`,
   `store/play-feature-graphic-1024x500.png` and the phone screenshots from `store/screenshots/`.
7. **Testing → Closed testing:** upload the `.aab`, add testers by email (friends and family).
   ⚠️ New *personal* developer accounts must have **at least 12 testers opted in for 14 days in a row**
   before Google lets you apply for production. Start this early.
8. After 14 days: *Apply for production access* → then create a **Production** release with the same `.aab` → submit for review.

**Updating later:** bump `versionCode` (1 → 2 …) and `versionName` in `android/app/build.gradle`, rebuild the bundle, upload.

---

## 2. iOS → App Store (needs a Mac)

1. `npx cap open ios` — Xcode opens.
2. Click the **App** target → *Signing & Capabilities* → tick *Automatically manage signing* → pick your **Team** (your Apple Developer account).
3. **Test it:** pick an iPhone simulator or your plugged-in iPhone → press ▶.
4. **App Store Connect** (appstoreconnect.apple.com) → *My Apps → +* → New App → name **Vantor**, bundle ID `com.vantor.coach`, SKU `vantor001`.
5. In Xcode: choose *Any iOS Device (arm64)* → *Product → Archive* → *Distribute App → App Store Connect → Upload*.
6. Back in App Store Connect, fill in:
   - Description, keywords, subtitle, support URL → from `STORE_LISTING.md`
   - Screenshots → `store/screenshots/` (already the 6.9" size, 1320×2868)
   - **App Privacy** → *Data not collected*
   - Privacy policy URL → step 3
   - Category: Health & Fitness · Age rating questionnaire
7. Pick the uploaded build → *Add for Review* → *Submit*. Review usually takes 1–3 days.

**Updating later:** raise *Version* and *Build* in Xcode (App target → General), archive and upload again.

---

## 3. Host the privacy policy (required)

Both stores need a public link. Easiest free options:
- Upload `PRIVACY.html` to **GitHub Pages**, Netlify Drop (drag-and-drop) or Google Sites.
- Replace `[YOUR EMAIL]` in it with your real contact email first.

---

## 4. Making changes to the app

All app code is in `www/index.html`. After any change:

```bash
npx cap sync
```

Then rebuild in Android Studio / Xcode. New icon? Put a 1024×1024 PNG at `assets/icon-only.png`
(plus `icon-foreground.png` / `icon-background.png` for Android) and run
`npx @capacitor/assets generate --iconBackgroundColor '#ff9a35' --splashBackgroundColor '#0e0906'`.

## Tips for passing review
- Apple rejects apps that feel like "just a website". Vantor works offline with its own screens,
  storage and tracking, which helps — keep the screenshots showing real features.
- Keep the in-app note *"General fitness guidance, not medical advice"*.
- Don't claim medical results ("cures", "guaranteed weight loss") in the store text.

---

## Automatic APK builds (GitHub Actions)

Every push to `main` builds a ready-to-install **Vantor.apk** on GitHub's servers.
Download it from this repository's **Releases** page (or the Actions run's artifacts), open it on an
Android phone and install. This is a test build — for the Play Store, build the signed `.aab` as described above.

---

## AI features (coach chat, photo calorie scan)

Inside Claude, the AI features use Claude automatically. In the phone apps and the iPhone web app, each
person connects their own free **Google Gemini API key** in the Coach tab (aistudio.google.com/apikey).
The key is stored only on the device. For a public store launch, replace this with your own small server
that holds one key, so users don't need their own — and update the privacy policy and the stores' data-safety forms.
