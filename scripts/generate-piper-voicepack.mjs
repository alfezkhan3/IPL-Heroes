#!/usr/bin/env node
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const sourceFile = path.join(root, "CricPlay.jsx");
const modelDir = path.join(root, "voice-models", "piper-hi-pratham");
const outDir = path.join(root, "public", "voicepacks", "piper-hi-pratham");
const modelName = "hi_IN-pratham-medium";
const modelUrl = `https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/${modelName}.onnx`;
const configUrl = `https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/${modelName}.onnx.json`;
const modelPath = path.join(modelDir, `${modelName}.onnx`);
const configPath = path.join(modelDir, `${modelName}.onnx.json`);
let piperBin = process.env.PIPER_BIN || "";

async function resolvePiperBin() {
  if (piperBin) return piperBin;
  const home = process.env.HOME;
  if (home) {
    const pythonRoot = path.join(home, "Library", "Python");
    try {
      const versions = await readdir(pythonRoot);
      for (const version of versions.sort().reverse()) {
        const candidate = path.join(pythonRoot, version, "bin", "piper");
        if (existsSync(candidate)) return candidate;
      }
    } catch (e) {}
  }
  return "piper";
}

function extractConstObject(source, constName) {
  const start = source.indexOf(`const ${constName} =`);
  if (start < 0) throw new Error(`Could not find const ${constName}`);
  const open = source.indexOf("{", start);
  let depth = 0;
  let quote = null;
  let escape = false;
  for (let i = open; i < source.length; i += 1) {
    const ch = source[i];
    if (quote) {
      if (escape) escape = false;
      else if (ch === "\\") escape = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === "{") depth += 1;
    if (ch === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(open, i + 1);
    }
  }
  throw new Error(`Could not parse const ${constName}`);
}

async function download(url, file) {
  if (existsSync(file)) return;
  console.log(`Downloading ${path.basename(file)}...`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed: ${res.status} ${res.statusText} ${url}`);
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
}

function runPiper(text, outFile) {
  return new Promise((resolve, reject) => {
    const child = spawn(piperBin, ["--model", modelPath, "--config", configPath, "--output_file", outFile], {
      stdio: ["pipe", "inherit", "inherit"],
    });
    child.on("error", (err) => {
      if (err.code === "ENOENT") {
        reject(new Error(`Piper executable not found. Install it with: python3 -m pip install piper-tts\nOr set PIPER_BIN=/path/to/piper`));
      } else {
        reject(err);
      }
    });
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Piper exited with code ${code}`));
    });
    child.stdin.end(text);
  });
}

async function main() {
  piperBin = await resolvePiperBin();
  await mkdir(modelDir, { recursive: true });
  await mkdir(outDir, { recursive: true });
  await download(modelUrl, modelPath);
  await download(configUrl, configPath);

  const source = await readFile(sourceFile, "utf8");
  const COM = vm.runInNewContext(`(${extractConstObject(source, "COM")})`);
  const groups = [
    ["hi", COM.hi],
    ["broadcast", COM.broadcast],
  ];
  const clips = {};
  const texts = {};
  let generated = 0;
  let skipped = 0;

  for (const [prefix, linesByKey] of groups) {
    for (const [key, lines] of Object.entries(linesByKey)) {
      for (const [idx, text] of lines.entries()) {
        const id = `${prefix}_${key}_${idx}`;
        const file = `${id}.wav`;
        const outFile = path.join(outDir, file);
        clips[id] = file;
        texts[id] = text;
        if (existsSync(outFile) && !process.argv.includes("--force")) {
          skipped += 1;
          continue;
        }
        console.log(`Generating ${file}: ${text}`);
        await runPiper(text, outFile);
        generated += 1;
      }
    }
  }

  await writeFile(path.join(outDir, "manifest.json"), `${JSON.stringify({
    id: "piper-hi-pratham",
    name: "Piper Hindi Pratham",
    model: modelName,
    license: "MIT",
    source: "https://huggingface.co/rhasspy/piper-voices/tree/main/hi/hi_IN/pratham/medium",
    generatedAt: new Date().toISOString(),
    clips,
    texts,
  }, null, 2)}\n`);
  console.log(`Voice pack ready: ${generated} generated, ${skipped} skipped, ${Object.keys(clips).length} clips in manifest.`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
