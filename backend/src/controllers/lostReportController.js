import { v4 as uuidv4 } from 'uuid';
import { lostReportRepository } from '../repositories/index.js';
import { matchingService } from '../services/matchingService.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { validateLostReportInput } from '../utils/validators.js';
import { REPORT_STATUS, RESOLUTION_TYPES, CAMPUS_LANDMARKS, USER_ROLES } from '../models/constants.js';

export const createLostReport = async (req, res, next) => {
  try {
    const errors = validateLostReportInput(req.body);
    if (errors.length > 0) {
      return sendError(res, errors[0], 'VALIDATION_ERROR', 400, { errors });
    }

    const {
      itemName,
      category,
      description,
      publicDescription,
      locationLabel,
      landmarkId,
      latitude,
      longitude,
      lostDate,
      lostTime,
      timeRange,
    } = req.body;

    // Handle uploaded file or image URL
    let imageUrl = '/uploads/lost/default-lost.jpg';
    if (req.file) {
      imageUrl = `/uploads/lost/${req.file.filename}`;
    } else if (req.body.imageUrl || req.body.publicImage) {
      imageUrl = req.body.imageUrl || req.body.publicImage;
    }

    // Resolve landmark lat/lng if not explicitly passed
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
      id: `lost_${uuidv4().substring(0, 8)}`,
      userId: req.user.id,
      userName: req.user.name,
      userEmail: req.user.email,
      itemName: itemName.trim(),
      category: category.trim(),
      publicImage: imageUrl,
      publicDescription: (publicDescription || description || '').trim(),
      locationLabel: finalLocationLabel,
      landmarkId: landmarkId || 'canteen',
      latitude: lat,
      longitude: lng,
      lostDate: lostDate || new Date().toISOString().split('T')[0],
      lostTime: lostTime || '10:30 AM',
      timeRange: timeRange || '',
      status: REPORT_STATUS.ACTIVE,
      isPublic: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const created = await lostReportRepository.create(newReport);

    // Trigger matching service asynchronously
    matchingService.runMatchingForLostReport(created).catch((err) => {
      console.error('Error running matching service for lost report:', err);
    });

    return sendSuccess(res, { report: created }, 201, 'Lost report created successfully.');
  } catch (error) {
    next(error);
  }
};

export const getActiveLostReports = async (req, res, next) => {
  try {
    const { page, limit, search, category, location } = req.query;
    const result = await lostReportRepository.findActive({
      page,
      limit,
      search,
      category,
      location,
    });

    return sendSuccess(res, result);
  } catch (error) {
    next(error);
  }
};

export const getLostReportById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await lostReportRepository.findById(id);

    if (!report || report.status === REPORT_STATUS.DELETED) {
      return sendError(res, 'Lost report not found.', 'NOT_FOUND', 404);
    }

    const isOwner = req.user && String(req.user.id) === String(report.userId);

    // Sanitize response
    const sanitized = {
      id: report.id,
      itemName: report.itemName,
      category: report.category,
      publicImage: report.publicImage,
      publicDescription: report.publicDescription,
      locationLabel: report.locationLabel,
      landmarkId: report.landmarkId,
      lostDate: report.lostDate,
      lostTime: report.lostTime,
      timeRange: report.timeRange,
      status: report.status,
      userName: report.userName,
      createdAt: report.createdAt,
      resolved_at: report.resolved_at || report.resolvedAt,
      resolvedReason: report.resolvedReason,
      isOwner,
    };

    return sendSuccess(res, { report: sanitized });
  } catch (error) {
    next(error);
  }
};

export const getMyLostReports = async (req, res, next) => {
  try {
    const { status } = req.query;
    const reports = await lostReportRepository.findByUserId(req.user.id, status);
    return sendSuccess(res, { reports });
  } catch (error) {
    next(error);
  }
};

export const updateLostReport = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await lostReportRepository.findById(id);

    if (!report || report.status === REPORT_STATUS.DELETED) {
      return sendError(res, 'Lost report not found.', 'NOT_FOUND', 404);
    }

    if (String(report.userId) !== String(req.user.id) && req.user.role !== USER_ROLES.ADMIN) {
      return sendError(res, 'You are not authorized to edit this report.', 'FORBIDDEN', 403);
    }

    const {
      itemName,
      category,
      description,
      publicDescription,
      locationLabel,
      landmarkId,
      lostDate,
      lostTime,
      timeRange,
    } = req.body;

    let imageUrl = report.publicImage;
    if (req.file) {
      imageUrl = `/uploads/lost/${req.file.filename}`;
    } else if (req.body.publicImage) {
      imageUrl = req.body.publicImage;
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
      ...(publicDescription || description
        ? { publicDescription: (publicDescription || description).trim() }
        : {}),
      ...(imageUrl ? { publicImage: imageUrl } : {}),
      ...(finalLocationLabel ? { locationLabel: finalLocationLabel } : {}),
      ...(landmarkId ? { landmarkId } : {}),
      latitude: lat,
      longitude: lng,
      ...(lostDate ? { lostDate } : {}),
      ...(lostTime ? { lostTime } : {}),
      ...(timeRange !== undefined ? { timeRange } : {}),
    };

    const updated = await lostReportRepository.update(id, updates);

    // Re-run matching
    matchingService.runMatchingForLostReport(updated).catch((err) => {
      console.error('Error re-running matching service:', err);
    });

    return sendSuccess(res, { report: updated }, 200, 'Lost report updated successfully.');
  } catch (error) {
    next(error);
  }
};

export const markLostAsFoundSelf = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await lostReportRepository.findById(id);

    if (!report || report.status === REPORT_STATUS.DELETED) {
      return sendError(res, 'Lost report not found.', 'NOT_FOUND', 404);
    }

    if (String(report.userId) !== String(req.user.id)) {
      return sendError(res, 'Only the report owner can mark this item as found.', 'FORBIDDEN', 403);
    }

    const updated = await lostReportRepository.update(id, {
      status: REPORT_STATUS.RESOLVED,
      resolutionType: RESOLUTION_TYPES.OWNER_FOUND,
      resolved_at: new Date().toISOString(),
      resolvedReason: 'FOUND_BY_SELF',
    });

    return sendSuccess(
      res,
      { report: updated },
      200,
      'Your item has been marked as found and removed from active listings.'
    );
  } catch (error) {
    next(error);
  }
};

export const deleteLostReport = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await lostReportRepository.findById(id);

    if (!report || report.status === REPORT_STATUS.DELETED) {
      return sendError(res, 'Lost report not found.', 'NOT_FOUND', 404);
    }

    if (String(report.userId) !== String(req.user.id) && req.user.role !== USER_ROLES.ADMIN) {
      return sendError(res, 'You are not authorized to delete this report.', 'FORBIDDEN', 403);
    }

    await lostReportRepository.softDelete(id);

    return sendSuccess(res, { id }, 200, 'Lost report deleted successfully.');
  } catch (error) {
    next(error);
  }
};
