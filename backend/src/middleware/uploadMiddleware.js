import multer from 'multer';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { UPLOADS_LOST_DIR, UPLOADS_FOUND_DIR, ensureDirectoriesExist } from '../config/paths.js';

ensureDirectoriesExist();

// Storage strategy for Lost Item uploads
const lostStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_LOST_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    cb(null, `lost_${uuidv4()}${ext}`);
  },
});

// Storage strategy for Found Item uploads
const foundStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_FOUND_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    cb(null, `found_${uuidv4()}${ext}`);
  },
});

// File filter for security (PNG, JPG, WEBP only, max 5MB)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, and WEBP images are allowed.'), false);
  }
};

export const uploadLostImage = multer({
  storage: lostStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter,
});

export const uploadFoundImage = multer({
  storage: foundStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter,
});
