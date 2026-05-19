// place files you want to import through the `$lib` alias in this folder.
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './db/schema';

// Create data directory if it doesn't exist
import fs from 'fs';
if (!fs.existsSync('./data')) {
  fs.mkdirSync('./data');
}

const sqlite = new Database('./data/database.db');
export const db = drizzle(sqlite, { schema });