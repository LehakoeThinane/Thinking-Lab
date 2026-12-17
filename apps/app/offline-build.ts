import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";

// Cache a coherent build, including lazy lessons. Skip the separate rig lab, source maps and recorded audio.
export function offlineBuild(): Plugin {
  return {
    name: "thinking-lab-offline",
    apply: "build",
    writeBundle({ dir }) {
      if (!dir) throw new Error("An output directory is required for the offline web app.");
      const source = readFileSync(new URL("./offline.js", import.meta.url), "utf8");
      const rig = readFileSync(join(dir, "lab/rig/index.html"), "utf8");
      const app = readFileSync(join(dir, "index.html"), "utf8");
      const assets = readdirSync(join(dir, "assets")).filter(file =>
        /\.(js|css|woff2)$/.test(file) && !file.startsWith("pholo-player-") && (!rig.includes(file) || app.includes(file)));
      // Visual prompts are part of the lessons. They must work even before a first online visit to that lesson.
      const pictures = ["brand", "courtyard", "learning", "learning/pieces", "companions", "wellbeing"].flatMap(folder =>
        readdirSync(join(dir, folder)).filter(file => /\.(png|webp)$/.test(file) &&
          !(folder === "courtyard" && /^(phone-)?(day|night)\.webp$/.test(file))).map(file => folder + "/" + file));
      const files = ["index.html", "manifest.webmanifest", ...pictures, ...assets.map(f => "assets/" + f)].sort();
      const hash = createHash("sha256").update(source);
      for (const file of files) hash.update(file).update(readFileSync(join(dir, file)));
      const version = hash.digest("hex").slice(0, 20);
      writeFileSync(join(dir, "sw.js"), `const VERSION = "${version}", FILES = ${JSON.stringify(files)};\n${source}`);
    }
  };
}
