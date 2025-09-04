import { Express } from "express";
import fs from "fs";
import path from "path";

export function loadAddons(app: Express) {
  const addonsPath = path.join(__dirname);

  fs.readdirSync(addonsPath, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .forEach((dirent) => {
      const tsPath = path.join(addonsPath, dirent.name, "index.ts");
      const jsPath = path.join(addonsPath, dirent.name, "index.js");

      let addonPath = "";
      if (fs.existsSync(tsPath)) {
        addonPath = tsPath;
      } else if (fs.existsSync(jsPath)) {
        addonPath = jsPath;
      }

      if (addonPath) {
        const addon = require(addonPath).default;
        if (addon) {
          app.use(`/addons/${dirent.name}`, addon);
          console.log(`✅ Loaded addon: ${dirent.name}`);
        }
      } else {
        console.warn(`⚠️ No index.ts/js found for addon: ${dirent.name}`);
      }
    });
}
