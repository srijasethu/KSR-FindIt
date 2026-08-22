import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import { foundReportRepository, conversationRepository } from '../repositories/index.js';
import { matchingService } from '../services/matchingService.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { validateFoundReportInput } from '../utils/validators.js';
import { REPORT_STATUS, CAMPUS_LANDMARKS, USER_ROLES } from '../models/constants.js';
import { UPLOADS_FOUND_DIR } from '../config/paths.js';

export const createFoundReport = async (req, res, next) => {
  try {
    const errors = validateFoundReportInput(req.body);
    if (errors.length > 0) {
      return sendError(res, errors[0], 'VALIDATION_ERROR', 400, { errors });
    }

    const {
      itemName,
      category,
      privateDescription,
      description,
      secretIdentifyingMarks,
      uniqueDetails,
      locationLabel,
      landmarkId,
      latitude,
      longitude,
      foundDate,
      foundTime,
    } = req.body;

    let imageUrl = '/uploads/found/default-found.jpg';
    if (req.file) {
      imageUrl = `/uploads/found/${req.file.filename}`;
    } else if (req.body.imageUrl || req.body.privateImage) {
      imageUrl = req.body.imageUrl || req.body.privateImage;
    }

    let lat = latitude ? Number(latitude) : 11.3562;
    let lng = longitude ? Number(longitude) : 77.8284;
    let finalLocationLabel = locationLabel || 'College Canteen';

    if (landmarkId) {
      const lm = CAMPUS_LANDMARKS.find((l) => l.id === landmarkId);
      if (lm) {
        lat = lm.lat;
        lng = lm.lng;
        finalLocationLabel = lm.name;
      }
    }

    const newReport = {
      id: `found_${uuidv4().substring(0, 8)}`,
      finderId: req.user.id,
      finderName: req.user.name,
      finderEmail: req.user.email,
      itemName: itemName.trim(),
      category: category.trim(),
      privateImage: imageUrl,
      privateDescription: (privateDescription || description || '').trim(),
      secretIdentifyingMarks: (secretIdentifyingMarks || uniqueDetails || '').trim(),
      locationLabel: finalLocationLabel,
      landmarkId: landmarkId || 'canteen',
      latitude: lat,
      longitude: lng,
      foundDate: foundDate || new Date().toISOString().split('T')[0],
      foundTime: foundTime || '11:00 AM',
      status: REPORT_STATUS.ACTIVE,
      isPublic: false, // strictly confidential
      linkedLostReportId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const created = await foundReportRepository.create(newReport);

    // Trigger matching service asynchronously
    matchingService.runMatchingForFoundReport(created).catch((err) => {
      console.error('Error running matching service for found report:', err);
    });

    return sendSuccess(
      res,
      { report: created },
      201,
      'Confidential found item registered successfully.'
    );
  } catch (error) {
    next(error);
  }
};

export const getMyFoundReports = async (req, res, next) => {
  try {
    const reports = await foundReportRepository.findByFinderId(req.user.id);
    return sendSuccess(res, { reports });
  } catch (error) {
    next(error);
  }
};

export const getFoundReportById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await foundReportRepository.findById(id);

    if (!report || report.status === REPORT_STATUS.DELETED) {
      return sendError(res, 'Found report not found.', 'NOT_FOUND', 404);
    }

    // Authorization check (Section 21: Finder or Admin only)
    const isFinder = String(req.user.id) === String(report.finderId);
    const isAdmin = req.user.role === USER_ROLES.ADMIN;

    if (!isFinder && !isAdmin) {
      return sendError(
        res,
        'Found reports are confidential. You do not have permission to view this report.',
        'FORBIDDEN',
        403
      );
    }

    return sendSuccess(res, { report });
  } catch (error) {
    next(error);
  }
};

export const updateFoundReport = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await foundReportRepository.findById(id);

    if (!report || report.status === REPORT_STATUS.DELETED) {
      return sendError(res, 'Found report not found.', 'NOT_FOUND', 404);
    }

    if (String(report.finderId) !== String(req.user.id) && req.user.role !== USER_ROLES.ADMIN) {
      return sendError(res, 'You are not authorized to edit this found report.', 'FORBIDDEN', 403);
    }

    const {
      itemName,
      category,
      privateDescription,
      secretIdentifyingMarks,
      locationLabel,
      landmarkId,
      foundDate,
      foundTime,
    } = req.body;

    let imageUrl = report.privateImage;
    if (req.file) {
      imageUrl = `/uploads/found/${req.file.filename}`;
    } else if (req.body.privateImage) {
      imageUrl = req.body.privateImage;
    }

    let lat = report.latitude;
    let lng = report.longitude;
    let finalLocationLabel = locationLabel || report.locationLabel;

    if (landmarkId) {
      const lm = CAMPUS_LANDMARKS.find((l) => l.id === landmarkId);
      if (lm) {
        lat = lm.lat;
        lng = lm.lng;
        finalLocationLabel = lm.name;
      }
    }

    const updates = {
      ...(itemName ? { itemName: itemName.trim() } : {}),
      ...(category ? { category: category.trim() } : {}),
      ...(privateDescription ? { privateDescription: privateDescription.trim() } : {}),
      ...(secretIdentifyingMarks !== undefined
        ? { secretIdentifyingMarks: secretIdentifyingMarks.trim() }
        : {}),
      ...(imageUrl ? { privateImage: imageUrl } : {}),
      ...(finalLocationLabel ? { locationLabel: finalLocationLabel } : {}),
      ...(landmarkId ? { landmarkId } : {}),
      latitude: lat,
      longitude: lng,
      ...(foundDate ? { foundDate } : {}),
      ...(foundTime ? { foundTime } : {}),
    };

    const updated = await foundReportRepository.update(id, updates);

    // Re-run matching
    matchingService.runMatchingForFoundReport(updated).catch((err) => {
      console.error('Error re-running matching for found report:', err);
    });

    return sendSuccess(res, { report: updated }, 200, 'Found report updated successfully.');
  } catch (error) {
    next(error);
  }
};

export const deleteFoundReport = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await foundReportRepository.findById(id);

    if (!report || report.status === REPORT_STATUS.DELETED) {
      return sendError(res, 'Found report not found.', 'NOT_FOUND', 404);
    }

    if (String(report.finderId) !== String(req.user.id) && req.user.role !== USER_ROLES.ADMIN) {
      return sendError(res, 'You are not authorized to delete this found report.', 'FORBIDDEN', 403);
    }

    await foundReportRepository.softDelete(id);

    return sendSuccess(res, { id }, 200, 'Found report deleted successfully.');
  } catch (error) {
    next(error);
  }
};

/**
 * Protected Private Found Image Serving (Section 53)
 * Verifies that the requester is the finder, an admin, or an authorized participant.
 */
export const getPrivateFoundImage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await foundReportRepository.findById(id);

    if (!report) {
      return sendError(res, 'Report not found.', 'NOT_FOUND', 404);
    }

    const isFinder = String(req.user.id) === String(report.finderId);
    const isAdmin = req.user.role === USER_ROLES.ADMIN;

    // Check if user is in an active verified conversation for this found item
    const userConvs = await conversationRepository.findForUser(req.user.id);
    const isInMatchingConv = userConvs.some((c) => String(c.foundReportId) === String(id));

    if (!isFinder && !isAdmin && !isInMatchingConv) {
      return sendError(
        res,
        'Access to confidential found images is restricted.',
        'FORBIDDEN',
        403
      );
    }

    const filename = path.basename(report.privateImage);
    const imagePath = path.join(UPLOADS_FOUND_DIR, filename);

    if (fs.existsSync(imagePath)) {
      return res.sendFile(imagePath);
    }

    // If default or remote URL, redirect or send 404
    if (report.privateImage.startsWith('http')) {
      return res.redirect(report.privateImage);
    }

    return sendError(res, 'Image file not found on server.', 'NOT_FOUND', 404);
  } catch (error) {
    next(error);
  }
};
