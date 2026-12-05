import { readdir, readFile, writeFile, stat, mkdir, rm } from 'fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '..', 'src');
const publicDir = path.resolve(__dirname, '..', 'public', 'inputs');

const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const CLEAR = args.includes('--clear');
const SESSION = process.env.AOC_SESSION_COOKIE?.trim();

const isValidInput = (text: string) => text.trim() !== '' && !/^\s*</.test(text);

async function* dayDirs() {
  for (const year of await readdir(srcDir)) {
    const yearDir = path.join(srcDir, year);
    if (!(await stat(yearDir)).isDirectory()) continue;

    for (const day of await readdir(yearDir)) {
      const dayDir = path.join(yearDir, day);
      if (!(await stat(dayDir)).isDirectory()) continue;

      yield {
        year,
        day,
        inputPath: path.join(dayDir, 'input.txt'),
        publicInputPath: path.join(publicDir, `${year}-${day}-input.txt`),
      };
    }
  }
}

async function clearInputs() {
  let count = 0;
  for await (const { inputPath } of dayDirs()) {
    try {
      await rm(inputPath);
      count++;
    } catch {
      /* file didn't exist */
    }
  }
  await rm(publicDir, { recursive: true, force: true });
  console.log(`Cleared ${count} input file(s) and ${path.relative(process.cwd(), publicDir)}/`);
}

async function fetchInputs() {
  await mkdir(publicDir, { recursive: true });

  for await (const { year, day, inputPath, publicInputPath } of dayDirs()) {
    let existing = '';
    try {
      existing = await readFile(inputPath, 'utf-8');
    } catch {
      /* no input yet */
    }

    if (!FORCE && isValidInput(existing)) {
      await writeFile(publicInputPath, existing);
      console.log(`Copied input for ${year}/${day} to ${publicInputPath}`);
      continue;
    }

    if (existing && !isValidInput(existing)) {
      console.log(`Existing input for ${year}/${day} is invalid, re-fetching`);
    }
    await fetchAndSaveInput(year, day, inputPath, publicInputPath);
  }
}

async function fetchAndSaveInput(year: string, day: string, inputPath: string, publicInputPath: string) {
  console.log(`Fetching input for ${year}/${day}...`);
  const url = `https://adventofcode.com/${year}/day/${Number(day)}/input`;
  const res = await fetch(url, {
    headers: {
      cookie: `session=${SESSION}`,
      'User-Agent': 'github.com/chrisg07/Advent-of-Code-TS-D3 by chrisg07@vt.edu',
    },
  });
  const text = await res.text();

  if (!res.ok || !isValidInput(text)) {
    console.error(`Failed to fetch ${year}/${day} (HTTP ${res.status}) — nothing written`);
    return;
  }

  await writeFile(inputPath, text);
  console.log(`Saved input for ${year}/${day} to ${inputPath}`);
  await writeFile(publicInputPath, text);
  console.log(`Saved input for ${year}/${day} to ${publicInputPath}`);
}

async function main() {
  if (CLEAR) return clearInputs();

  if (!SESSION) {
    console.warn('AOC_SESSION_COOKIE is not set in .env — skipping input fetch.');
    return;
  }
  await fetchInputs();
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});