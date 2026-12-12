const fs = require("node:fs");
const path = require("node:path");
const chokidar = require("chokidar");

const sourceDirectory = path.join(__dirname, "src/winnetoujs/source-code");
const outputFile = path.join(__dirname, "src/sass/_generated.scss");

function findSassFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return findSassFiles(entryPath);
    return entry.isFile() && entry.name.endsWith(".scss") ? [entryPath] : [];
  });
}

function updateImports() {
  console.log("Updating Sass imports...");
  const imports = findSassFiles(sourceDirectory)
    .sort()
    .map((file, index) => {
      const relativePath = path
        .relative(path.dirname(outputFile), file)
        .split(path.sep)
        .join("/");
      return `@use ${JSON.stringify(relativePath)} as source${index};`;
    });
  const content =
    "// Gerado automaticamente por watch-sass.js.\n" +
    imports.join("\n") +
    "\n";

  if (
    !fs.existsSync(outputFile) ||
    fs.readFileSync(outputFile, "utf8") !== content
  ) {
    fs.writeFileSync(outputFile, content);
    console.log("Imports Sass atualizados.");
  }
}

updateImports();
chokidar
  .watch(sourceDirectory, {
    ignoreInitial: true,
    usePolling: true,
    ignored: (file, stats) => stats?.isFile() && !file.endsWith(".scss"),
  })
  .on("all", (event, file) => {
    if (["add", "change", "unlink"].includes(event) && file.endsWith(".scss")) {
      updateImports();
    }
  });
