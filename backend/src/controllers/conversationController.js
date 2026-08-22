import { v4 as uuidv4 } from 'uuid';
import {
  conversationRepository,
  lostReportRepository,
  foundReportRepository,
  notificationRepository,
} from '../repositories/index.js';
import { notificationService } from '../services/notificationService.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { REPORT_STATUS, VERIFICATION_STATUS, HANDOVER_STATUS, RESOLUTION_TYPES } from '../models/constants.js';

export const getConversations = async (req, res, next) => {
  try {
    const convs = await conversationRepository.findForUser(req.user.id);
    return sendSuccess(res, { conversations: convs });
  } catch (error) {
    next(error);
  }
};

export const getConversationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const conv = await conversationRepository.findById(id);

    if (!conv) {
      return sendError(res, 'Conversation not found.', 'NOT_FOUND', 404);
    }

    const isParticipant =
      String(conv.finderId) === String(req.user.id) ||
      String(conv.claimantId) === String(req.user.id);

    if (!isParticipant && req.user.role !== 'ADMIN') {
      return sendError(res, 'You are not a participant in this conversation.', 'FORBIDDEN', 403);
    }

    return sendSuccess(res, { conversation: conv });
  } catch (error) {
    next(error);
  }
};

export const createConversation = async (req, res, next) => {
  try {
    const { lostReportId, foundReportId } = req.body;

    const lostReport = await lostReportRepository.findById(lostReportId);
    const foundReport = await foundReportRepository.findById(foundReportId);

    if (!lostReport && !foundReport) {
      return sendError(res, 'Lost or found report not found.', 'NOT_FOUND', 404);
    }

    let existing = await conversationRepository.findOne(
      (c) =>
        (lostReportId && String(c.lostReportId) === String(lostReportId)) &&
        (!foundReportId || String(c.foundReportId) === String(foundReportId))
    );

    if (existing) {
      return sendSuccess(res, { conversation: existing });
    }

    const isCurrentUserFinder = foundReport ? String(req.user.id) === String(foundReport.finderId) : true;
    const finderId = foundReport?.finderId || req.user.id;
    const finderName = foundReport?.finderName || req.user.name || 'Vignesh';

    let claimantId = lostReport?.userId || 'claimant_owner';
    let claimantName = lostReport?.userName || 'Item Owner';

    if (claimantName === finderName || String(claimantId) === String(finderId)) {
      claimantName = lostReport?.userName && lostReport.userName !== finderName ? lostReport.userName : 'Match Test Student';
      claimantId = 'claimant_owner_id';
    }

    const itemName = lostReport?.itemName || foundReport?.itemName || 'Item';

    // The message from the finder to the person who lost it
    const initialMessageText = `Hi! I think I found your item ("${itemName}"). Let's connect to verify details and arrange a safe return.`;

    const newConv = {
      id: `conv_${uuidv4().substring(0, 8)}`,
      lostReportId: lostReport?.id || lostReportId,
      foundReportId: foundReport?.id || foundReportId,
      lostItemName: itemName,
      finderId: finderId,
      finderName: finderName,
      claimantId: claimantId,
      claimantName: claimantName,
      status: 'IN_PROGRESS',
      verificationRating: VERIFICATION_STATUS.PENDING,
      handoverDetails: {
        locationId: 'sec_office',
        locationName: 'College Security Office (Main Gate)',
        finderConfirmed: false,
        ownerConfirmed: false,
        scheduledTime: 'Pending arrangement',
      },
      messages: [
        {
          id: `msg_${Date.now()}`,
          senderId: req.user.id,
          senderName: req.user.name,
          text: initialMessageText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isVerificationPrompt: false,
          createdAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
      lastMessageAt: new Date().toISOString(),
    };

    const created = await conversationRepository.create(newConv);

    // Notify the other party
    const notifyRecipientId = isCurrentUserFinder ? claimantId : finderId;
    if (notifyRecipientId && String(notifyRecipientId) !== String(req.user.id)) {
      await notificationService.createNotification({
        userId: notifyRecipientId,
        title: isCurrentUserFinder ? '💬 Finder Pinged You' : '💬 Claimant Pinged You',
        message: `${req.user.name} initiated chat regarding "${itemName}".`,
        link: `/messages?conv=${created.id}`,
        type: 'MESSAGE',
      });
    }

    return sendSuccess(res, { conversation: created }, 201, 'Conversation created.');
  } catch (error) {
    next(error);
  }
};

export const sendMessage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { text, message, isVerificationPrompt } = req.body;
    const messageContent = (text || message || '').trim();

    if (!messageContent) {
      return sendError(res, 'Message text cannot be empty.', 'VALIDATION_ERROR', 400);
    }

    const conv = await conversationRepository.findById(id);
    if (!conv) {
      return sendError(res, 'Conversation not found.', 'NOT_FOUND', 404);
    }

    const isParticipant =
      String(conv.finderId) === String(req.user.id) ||
      String(conv.claimantId) === String(req.user.id);

    if (!isParticipant && req.user.role !== 'ADMIN') {
      return sendError(res, 'You are not a participant in this conversation.', 'FORBIDDEN', 403);
    }

    const newMsg = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      senderId: req.user.id,
      senderName: req.user.name,
      text: messageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isVerificationPrompt: Boolean(isVerificationPrompt),
      createdAt: new Date().toISOString(),
    };

    const updated = await conversationRepository.addMessage(id, newMsg);

    // Send notification to recipient
    const recipientId =
      String(conv.finderId) === String(req.user.id) ? conv.claimantId : conv.finderId;

    await notificationService.createNotification({
      userId: recipientId,
      title: `💬 New Message from ${req.user.name}`,
      message: messageContent.length > 50 ? `${messageContent.substring(0, 50)}...` : messageContent,
      link: `/messages?conv=${id}`,
      type: 'MESSAGE',
    });

    return sendSuccess(res, { message: newMsg, conversation: updated }, 201);
  } catch (error) {
    next(error);
  }
};

export const updateVerificationRating = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rating, notes } = req.body;

    const conv = await conversationRepository.findById(id);
    if (!conv) {
      return sendError(res, 'Conversation not found.', 'NOT_FOUND', 404);
    }

    // Only Finder or Admin can verify
    if (String(conv.finderId) !== String(req.user.id) && req.user.role !== 'ADMIN') {
      return sendError(res, 'Only the finder can verify ownership.', 'FORBIDDEN', 403);
    }

    const isVerified = rating === VERIFICATION_STATUS.VERIFIED;
    const isDisputed = rating === VERIFICATION_STATUS.DISPUTED;

    const updated = await conversationRepository.update(id, {
      verificationRating: rating,
      status: isVerified ? 'VERIFIED' : isDisputed ? 'DISPUTED' : conv.status,
      verificationNotes: notes || '',
    });

    if (isVerified) {
      await notificationService.createNotification({
        userId: conv.claimantId,
        title: '✅ Ownership Verified!',
        message: `The finder has verified your ownership for "${conv.lostItemName}". You can now coordinate a safe campus handover!`,
        link: `/messages?conv=${id}`,
        type: 'VERIFICATION',
      });
    }

    return sendSuccess(res, { conversation: updated }, 200, 'Verification status updated.');
  } catch (error) {
    next(error);
  }
};

export const scheduleHandover = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { locationId, locationName, scheduledTime } = req.body;

    const conv = await conversationRepository.findById(id);
    if (!conv) {
      return sendError(res, 'Conversation not found.', 'NOT_FOUND', 404);
    }

    const updated = await conversationRepository.update(id, {
      status: 'HANDOVER_SCHEDULED',
      handoverDetails: {
        ...conv.handoverDetails,
        locationId: locationId || conv.handoverDetails.locationId,
        locationName: locationName || conv.handoverDetails.locationName,
        scheduledTime: scheduledTime || conv.handoverDetails.scheduledTime,
      },
    });

    return sendSuccess(res, { conversation: updated }, 200, 'Handover details scheduled.');
  } catch (error) {
    next(error);
  }
};

export const confirmHandover = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body; // 'FINDER' or 'OWNER'

    const conv = await conversationRepository.findById(id);
    if (!conv) {
      return sendError(res, 'Conversation not found.', 'NOT_FOUND', 404);
    }

    const isFinder = String(conv.finderId) === String(req.user.id);
    const isOwner = String(conv.claimantId) === String(req.user.id);

    const updatedHandover = {
      ...conv.handoverDetails,
      finderConfirmed: role === 'FINDER' || isFinder ? true : conv.handoverDetails.finderConfirmed,
      ownerConfirmed: role === 'OWNER' || isOwner ? true : conv.handoverDetails.ownerConfirmed,
    };

    const bothConfirmed = updatedHandover.finderConfirmed && updatedHandover.ownerConfirmed;

    const now = new Date().toISOString();
    if (bothConfirmed) {
      // Mark reports as RESOLVED
      if (conv.lostReportId) {
        await lostReportRepository.update(conv.lostReportId, {
          status: REPORT_STATUS.RESOLVED,
          resolutionType: RESOLUTION_TYPES.HANDED_OVER,
          resolved_at: now,
          resolvedReason: 'HANDED_OVER',
        });
      }

      if (conv.foundReportId) {
        await foundReportRepository.update(conv.foundReportId, {
          status: REPORT_STATUS.RESOLVED,
          resolved_at: now,
          resolvedReason: 'RETURNED',
        });
      }

      // Notify both parties
      await notificationService.createNotification({
        userId: conv.finderId,
        title: '🎉 Item Returned & Resolved!',
        message: `Handover complete for "${conv.lostItemName}". Thank you for keeping our campus honest and safe!`,
        link: '/my-space',
        type: 'RESOLVED',
      });

      await notificationService.createNotification({
        userId: conv.claimantId,
        title: '🎉 Item Successfully Recovered!',
        message: `You confirmed receipt of "${conv.lostItemName}". Report marked as Resolved.`,
        link: '/my-space',
        type: 'RESOLVED',
      });
    }

    const updatedConv = await conversationRepository.update(id, {
      status: bothConfirmed ? 'RESOLVED' : conv.status,
      handoverDetails: updatedHandover,
    });

    return sendSuccess(
      res,
      { conversation: updatedConv, resolved: bothConfirmed },
      200,
      bothConfirmed
        ? 'Item handover confirmed by both parties and marked as RESOLVED!'
        : 'Confirmation recorded. Awaiting counterpart confirmation.'
    );
  } catch (error) {
    next(error);
  }
};
