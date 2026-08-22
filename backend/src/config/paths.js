import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Root backend folder
export const ROOT_DIR = path.resolve(__dirname, '../../');
export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const UPLOADS_DIR = path.join(ROOT_DIR, 'uploads');
export const UPLOADS_LOST_DIR = path.join(UPLOADS_DIR, 'lost');
export const UPLOADS_FOUND_DIR = path.join(UPLOADS_DIR, 'found');

// Ensure required runtime directories exist automatically
export const ensureDirectoriesExist = () => {
  const dirs = [DATA_DIR, UPLOADS_DIR, UPLOADS_LOST_DIR, UPLOADS_FOUND_DIR];
  dirs.forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
};
