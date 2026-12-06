# Pick & Drop · VEX AIR

Web app for VEX AIR Pick & Drop tournaments (Academia STEM): live results, match scoring, timer, Skills, judging and awards.

- Live app: https://pickdrop-air.web.app
- Firebase project: ver-drone-competition-app
- The app is `public/index.html` (one file). `public/firebase-config.js` holds the public Firebase settings.

## How an update is published
1. Open the `public` folder on GitHub.
2. **Add file → Upload files**, drop the new `index.html` (and `sw.js` if it came with the update).
3. **Commit changes**. GitHub publishes it to Firebase by itself in 1–2 minutes (tab **Actions** shows a green check).
4. Reload the app on every device.

Firestore security rules are **not** published by GitHub. When an update changes them, paste `firestore.rules` in Firebase console → Firestore → Rules → Publish.
