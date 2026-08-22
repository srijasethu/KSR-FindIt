import { ENV } from '../config/env.js';

export const normalizeEmail = (email) => {
  if (!email || typeof email !== 'string') return '';
  return email.trim().toLowerCase();
};

export const isValidEmailFormat = (email) => {
  if (!email || typeof email !== 'string') return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
};

export const isCollegeEmail = (email) => {
  if (!isValidEmailFormat(email)) return false;
  const normalized = normalizeEmail(email);
  const domainPart = normalized.split('@')[1];
  if (!domainPart) return false;

  return ENV.COLLEGE_EMAIL_DOMAINS.some(
    (allowedDomain) => domainPart === allowedDomain || domainPart.endsWith(`.${allowedDomain}`)
  );
};

export const validateRegistrationInput = (body) => {
  const errors = [];
  const { name, email, password, confirmPassword } = body;

  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.push('Full name is required.');
  }

  if (!email || typeof email !== 'string' || !email.trim()) {
    errors.push('Please enter your college email.');
  } else if (!isValidEmailFormat(email)) {
    errors.push('Please enter a valid college email address.');
  } else if (!isCollegeEmail(email)) {
    errors.push(`Please use your official college email address (e.g. student@${ENV.COLLEGE_EMAIL_DOMAIN}).`);
  }

  if (!password) {
    errors.push('Please enter your password.');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters long.');
  }

  if (confirmPassword !== undefined && password !== confirmPassword) {
    errors.push('Passwords do not match.');
  }

  return errors;
};

export const validateLoginInput = (body) => {
  const errors = [];
  const { email, password } = body;

  if (!email || typeof email !== 'string' || !email.trim()) {
    errors.push('Please enter your college email.');
  } else if (!isValidEmailFormat(email)) {
    errors.push('Please enter a valid college email address.');
  } else if (!isCollegeEmail(email)) {
    errors.push(`Please use your official college email address (e.g. student@${ENV.COLLEGE_EMAIL_DOMAIN}).`);
  }

  if (!password) {
    errors.push('Please enter your password.');
  }

  return errors;
};

export const validateLostReportInput = (body) => {
  const errors = [];
  if (!body.itemName || typeof body.itemName !== 'string' || !body.itemName.trim()) {
    errors.push('Item name is required.');
  }
  if (!body.category || typeof body.category !== 'string' || !body.category.trim()) {
    errors.push('Category is required.');
  }
  if (!body.description && !body.publicDescription) {
    errors.push('Description is required.');
  }
  if (!body.locationLabel && !body.landmarkId) {
    errors.push('Campus location is required.');
  }
  if (!body.lostDate) {
    errors.push('Lost date is required.');
  }
  return errors;
};

export const validateFoundReportInput = (body) => {
  const errors = [];
  if (!body.itemName || typeof body.itemName !== 'string' || !body.itemName.trim()) {
    errors.push('Item name is required.');
  }
  if (!body.category || typeof body.category !== 'string' || !body.category.trim()) {
    errors.push('Category is required.');
  }
  if (!body.privateDescription && !body.description) {
    errors.push('Private description is required.');
  }
  if (!body.locationLabel && !body.landmarkId) {
    errors.push('Campus location is required.');
  }
  if (!body.foundDate) {
    errors.push('Found date is required.');
  }
  return errors;
};
