import {
  matchRepository,
  lostReportRepository,
  foundReportRepository,
  conversationRepository,
  userRepository,
} from '../repositories/index.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { REPORT_STATUS, VERIFICATION_STATUS } from '../models/constants.js';

export const getDisputes = async (req, res, next) => {
  try {
    const allConvs = await conversationRepository.findAll();
    const disputedConvs = allConvs.filter(
      (c) =>
        c.status === 'DISPUTED' ||
        c.verificationRating === VERIFICATION_STATUS.DISPUTED
    );

    return sendSuccess(res, { disputes: disputedConvs });
  } catch (error) {
    next(error);
  }
};

export const resolveDispute = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { resolution, notes } = req.body; // 'APPROVE', 'REJECT', 'CLOSE'

    const conv = await conversationRepository.findById(id);
    if (!conv) {
      return sendError(res, 'Disputed thread not found.', 'NOT_FOUND', 404);
    }

    const updated = await conversationRepository.update(id, {
      status: resolution === 'APPROVE' ? 'VERIFIED' : 'CLOSED',
      verificationRating: resolution === 'APPROVE' ? VERIFICATION_STATUS.VERIFIED : VERIFICATION_STATUS.REJECTED,
      adminResolutionNotes: notes || 'Reviewed and resolved by Campus Security Admin Desk.',
      adminResolvedAt: new Date().toISOString(),
    });

    return sendSuccess(res, { conversation: updated }, 200, 'Dispute resolved by Admin.');
  } catch (error) {
    next(error);
  }
};

export const getPrivateFoundVault = async (req, res, next) => {
  try {
    const reports = await foundReportRepository.findAll();
    return sendSuccess(res, { reports });
  } catch (error) {
    next(error);
  }
};

export const getPlatformMetrics = async (req, res, next) => {
  try {
    const totalLost = await lostReportRepository.count();
    const activeLost = await lostReportRepository.count((l) => l.status === REPORT_STATUS.ACTIVE);
    const resolvedLost = await lostReportRepository.count((l) => l.status === REPORT_STATUS.RESOLVED);
    const totalFound = await foundReportRepository.count();
    const totalUsers = await userRepository.count();

    return sendSuccess(res, {
      metrics: {
        totalLost,
        activeLost,
        resolvedLost,
        totalFound,
        totalUsers,
        recoveryRate: totalLost > 0 ? Math.round((resolvedLost / totalLost) * 100) : 100,
      },
    });
  } catch (error) {
    next(error);
  }
};
