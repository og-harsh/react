import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSeedData } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const DB_DIR = path.resolve(__dirname, '../data');
export const DB_PATH = path.join(DB_DIR, 'db.json');

// In-process promise queue to serialize read-modify-write mutations cleanly
let writeQueue = Promise.resolve();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function ensureDir() {
  await fs.mkdir(DB_DIR, { recursive: true });
}

async function renameWithRetry(src, dest, maxRetries = 6) {
  let attempt = 0;
  while (true) {
    try {
      await fs.rename(src, dest);
      return;
    } catch (err) {
      const transient = err && (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'EACCES');
      if (!transient || attempt >= maxRetries) {
        await fs.unlink(src).catch(() => {});
        throw err;
      }
      attempt += 1;
      await sleep(30 * attempt);
    }
  }
}

/**
 * Atomically writes the entire database JSON document to disk via temp file + rename.
 */
export async function writeDB(data) {
  await ensureDir();
  const payload = JSON.stringify(data, null, 2);
  const tmpName = `.db.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2)}.tmp`;
  const tmpPath = path.join(DB_DIR, tmpName);

  const handle = await fs.open(tmpPath, 'w');
  try {
    await handle.writeFile(payload, 'utf8');
    await handle.sync();
  } finally {
    await handle.close();
  }

  await renameWithRetry(tmpPath, DB_PATH);
  return data;
}

/**
 * Initializes db.json with realistic seed data if it does not exist or is empty.
 */
export async function initDB({ forceReseed = false } = {}) {
  await ensureDir();
  if (!forceReseed) {
    try {
      const stat = await fs.stat(DB_PATH);
      if (stat.size > 0) {
        const raw = await fs.readFile(DB_PATH, 'utf8');
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.users)) {
          return parsed;
        }
      }
    } catch (err) {
      if (err.code !== 'ENOENT' && !(err instanceof SyntaxError)) {
        throw err;
      }
    }
  }

  const seeded = await buildSeedData();
  await writeDB(seeded);
  return seeded;
}

/**
 * Reads the persisted JSON database, automatically seeding on first startup.
 */
export async function readDB() {
  try {
    const raw = await fs.readFile(DB_PATH, 'utf8');
    if (!raw.trim()) {
      return await initDB();
    }
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT' || err instanceof SyntaxError) {
      return await initDB();
    }
    throw err;
  }
}

/**
 * Executes an atomic read-modify-write operation under a serialized in-process lock.
 * The updater receives the mutable db object and may return a custom result or mutate in place.
 */
export function updateDB(updater) {
  const operation = writeQueue.then(async () => {
    const db = await readDB();
    const result = await updater(db);
    await writeDB(db);
    return result !== undefined ? result : db;
  });

  // Ensure a single failed operation never permanently stalls the queue
  writeQueue = operation.catch(() => {});
  return operation;
}
