import { v4 as uuidv4 } from 'uuid';
import { userRepository } from '../repositories/index.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateToken } from '../utils/jwt.js';
import { sendSuccess, sendError } from '../utils/response.js';
import {
  normalizeEmail,
  validateRegistrationInput,
  validateLoginInput,
  isCollegeEmail,
} from '../utils/validators.js';
import { USER_ROLES } from '../models/constants.js';

// In-memory token store for development reset tokens (or repository layer)
const resetTokenStore = new Map();

export const register = async (req, res, next) => {
  try {
    const errors = validateRegistrationInput(req.body);
    if (errors.length > 0) {
      return sendError(res, errors[0], 'VALIDATION_ERROR', 400, { errors });
    }

    const { name, email, password, department, collegeId } = req.body;
    const normalized = normalizeEmail(email);

    // Enforce ONE USER = ONE ACCOUNT (Section 12 & 20)
    const existing = await userRepository.findByEmail(normalized);
    if (existing) {
      return sendError(
        res,
        'An account already exists with this college email. Please sign in or reset your password.',
        'EMAIL_EXISTS',
        409
      );
    }

    const hashedPassword = await hashPassword(password);
    const role = normalized.includes('admin') ? USER_ROLES.ADMIN : USER_ROLES.USER;

    const newUser = {
      id: `user_${uuidv4().substring(0, 8)}`,
      name: name.trim(),
      email: normalized,
      password: hashedPassword,
      role,
      roleTitle: role === USER_ROLES.ADMIN ? 'Campus Authority' : 'Student Member',
      department: department?.trim() || 'General Engineering',
      collegeId: collegeId?.trim() || `KSR-${Math.floor(1000 + Math.random() * 9000)}`,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80`,
      trustScore: '⭐ Verified College Student',
      itemsReturned: 0,
      emailVerified: true, // Development mode: auto-verified for smooth hackathon testing
      accountStatus: 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    };

    await userRepository.create(newUser);

    const token = generateToken({
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    const { password: _, ...safeUser } = newUser;

    return sendSuccess(
      res,
      { user: safeUser, token },
      201,
      'College account registered successfully.'
    );
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const errors = validateLoginInput(req.body);
    if (errors.length > 0) {
      return sendError(res, errors[0], 'VALIDATION_ERROR', 400, { errors });
    }

    const { email, password } = req.body;
    const normalized = normalizeEmail(email);

    const user = await userRepository.findByEmail(normalized);
    if (!user) {
      // Do not leak whether the email exists
      return sendError(res, 'Incorrect email or password.', 'INVALID_CREDENTIALS', 401);
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return sendError(res, 'Incorrect email or password.', 'INVALID_CREDENTIALS', 401);
    }

    // Update last login
    await userRepository.update(user.id, { lastLoginAt: new Date().toISOString() });

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    const { password: _, ...safeUser } = user;

    return sendSuccess(res, { user: safeUser, token }, 200, 'Signed in successfully.');
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await userRepository.findByIdSafe(req.user.id);
    if (!user) {
      return sendError(res, 'User not found.', 'NOT_FOUND', 404);
    }
    return sendSuccess(res, { user });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, avatar, department, collegeId } = req.body;
    const updates = {
      ...(name ? { name: name.trim() } : {}),
      ...(avatar ? { avatar } : {}),
      ...(department ? { department: department.trim() } : {}),
      ...(collegeId ? { collegeId: collegeId.trim() } : {}),
      updatedAt: new Date().toISOString(),
    };

    const updated = await userRepository.update(req.user.id, updates);
    const { password: _, ...safeUser } = updated;

    return sendSuccess(res, { user: safeUser }, 200, 'Profile updated successfully.');
  } catch (error) {
    next(error);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const normalized = normalizeEmail(email);

    if (!normalized || !isCollegeEmail(normalized)) {
      return sendSuccess(
        res,
        {},
        200,
        "If an account exists for this college email, you'll receive password reset instructions."
      );
    }

    const user = await userRepository.findByEmail(normalized);
    if (user) {
      const resetToken = `reset_${uuidv4().substring(0, 12)}`;
      const expiresAt = Date.now() + 3600000; // 1 hour
      resetTokenStore.set(resetToken, { userId: user.id, expiresAt });
      console.log(`🔑 Password Reset Token for ${user.email}: ${resetToken}`);
    }

    return sendSuccess(
      res,
      {},
      200,
      "If an account exists for this college email, you'll receive password reset instructions."
    );
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword, confirmPassword } = req.body;

    if (!token) {
      return sendError(res, 'Reset token is required.', 'VALIDATION_ERROR', 400);
    }
    if (!newPassword || newPassword.length < 6) {
      return sendError(res, 'New password must be at least 6 characters.', 'VALIDATION_ERROR', 400);
    }
    if (newPassword !== confirmPassword) {
      return sendError(res, 'Passwords do not match.', 'VALIDATION_ERROR', 400);
    }

    const entry = resetTokenStore.get(token);
    if (!entry || entry.expiresAt < Date.now()) {
      return sendError(res, 'Invalid or expired password reset token.', 'INVALID_TOKEN', 400);
    }

    const hashedPassword = await hashPassword(newPassword);
    await userRepository.update(entry.userId, { password: hashedPassword });
    resetTokenStore.delete(token);

    return sendSuccess(res, {}, 200, 'Password has been successfully reset. Please login.');
  } catch (error) {
    next(error);
  }
};

export const switchPersona = async (req, res, next) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      return sendError(res, 'User ID required for persona switch.', 'VALIDATION_ERROR', 400);
    }

    const user = await userRepository.findById(userId);
    if (!user) {
      return sendError(res, 'Persona not found.', 'NOT_FOUND', 404);
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    const { password: _, ...safeUser } = user;
    return sendSuccess(res, { user: safeUser, token }, 200, `Switched persona to ${user.name}`);
  } catch (error) {
    next(error);
  }
};
