// Run after `npx cap add android`. Adds the Daily Verse icons and the notification icon.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const res = path.join(root, "android", "app", "src", "main", "res");

if (!fs.existsSync(res)) {
  console.error("android/app/src/main/res not found. Run `npx cap add android` first.");
  process.exit(1);
}

// 1) App icons (square, round and adaptive foreground) for every density
const iconsDir = path.join(root, "icons");
for (const dens of fs.readdirSync(iconsDir)) {
  const from = path.join(iconsDir, dens);
  const to = path.join(res, dens);
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from)) fs.copyFileSync(path.join(from, f), path.join(to, f));
}

// 2) Adaptive icon background colour (teal)
fs.writeFileSync(
  path.join(res, "values", "ic_launcher_background.xml"),
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0F766E</color>\n</resources>\n`
);

// 3) White cross for the status bar / notification
fs.mkdirSync(path.join(res, "drawable"), { recursive: true });
fs.writeFileSync(
  path.join(res, "drawable", "ic_stat_verse.xml"),
  `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFFFF"
        android:pathData="M10.5,2h3v6h6v3h-6v11h-3V11h-6V8h6z" />
</vector>
`
);

console.log("Android project patched.");
