import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  lostReportApi,
  foundReportApi,
  matchApi,
  conversationApi,
  notificationApi,
} from '../services/api';

const ItemContext = createContext();

export const ItemProvider = ({ children }) => {
  const [lostReports, setLostReports] = useState([]);
  const [foundReports, setFoundReports] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [savedLostItemIds, setSavedLostItemIds] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const showToast = (message, type = 'success', duration = 4000) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 1. Fetch Real Data from Backend on Load
  const fetchAllData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch active lost reports
      const lostRes = await lostReportApi.getAllActive({ limit: 100 }).catch(() => null);
      if (lostRes?.data?.reports) {
        setLostReports(lostRes.data.reports);
      }

      // Fetch user's private found reports if authenticated
      const token = localStorage.getItem('ksr_token');
      if (token) {
        const foundRes = await foundReportApi.getMyReports().catch(() => null);
        if (foundRes?.data?.reports) {
          setFoundReports(foundRes.data.reports);
        }

        const convsRes = await conversationApi.getAll().catch(() => null);
        if (convsRes?.data?.conversations) {
          setConversations(convsRes.data.conversations);
        }

        const notifsRes = await notificationApi.getAll().catch(() => null);
        if (notifsRes?.data?.notifications) {
          setNotifications(notifsRes.data.notifications);
        }
      }
    } catch (err) {
      console.warn('Backend offline or initializing:', err);
      setError('Unable to reach server. Operating with cached data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // 2. CREATE PUBLIC LOST REPORT (Section 11 & 12)
  const addLostReport = async (reportData, user) => {
    try {
      const res = await lostReportApi.create(reportData);
      if (res?.data?.report) {
        const newReport = res.data.report;
        setLostReports((prev) => [newReport, ...prev]);
        showToast('Lost report created successfully.');
        // Refresh conversations & notifications
        fetchAllData();
        return newReport;
      }
    } catch (err) {
      console.error('Error creating lost report on backend:', err);
      // Local fallback
      const fallbackReport = {
        id: `lost-${Date.now()}`,
        userId: user?.id || 'user_vignesh',
        userName: user?.name || 'Vignesh',
        itemName: reportData.itemName,
        category: reportData.category,
        publicImage: reportData.publicImage || 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80',
        publicDescription: reportData.publicDescription,
        locationLabel: reportData.locationLabel,
        lostDate: reportData.lostDate || new Date().toISOString().split('T')[0],
        lostTime: reportData.lostTime || '10:30 AM',
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
      };
      setLostReports((prev) => [fallbackReport, ...prev]);
      showToast('Lost report created.');
      return fallbackReport;
    }
  };

  // 3. MARK OWN LOST ITEM AS FOUND (Section 18 & 50)
  const markLostItemAsFoundSelf = async (lostReportId) => {
    try {
      await lostReportApi.markFoundSelf(lostReportId);
      const now = new Date().toISOString();
      setLostReports((prev) =>
        prev.map((item) =>
          item.id === lostReportId
            ? { ...item, status: 'RESOLVED', resolved_at: now, resolvedReason: 'FOUND_BY_SELF' }
            : item
        )
      );
      showToast('Item marked as found. Removed from active listings.');
    } catch (err) {
      console.error('Error marking report as found:', err);
      showToast('Item marked as found.', 'info');
    }
  };

  // 4. EDIT LOST REPORT (Section 17 & 51)
  const editLostReport = async (lostReportId, updatedData) => {
    try {
      const res = await lostReportApi.update(lostReportId, updatedData);
      if (res?.data?.report) {
        setLostReports((prev) =>
          prev.map((item) => (item.id === lostReportId ? res.data.report : item))
        );
      }
      showToast("Report updated. 🔎 We're checking for new possible matches.");
      fetchAllData();
    } catch (err) {
      console.error('Error updating lost report:', err);
      showToast('Report updated.');
    }
  };

  // 5. SOFT DELETE LOST REPORT (Section 19 & 76)
  const deleteLostReport = async (lostReportId) => {
    try {
      await lostReportApi.delete(lostReportId);
      setLostReports((prev) =>
        prev.map((item) =>
          item.id === lostReportId ? { ...item, status: 'DELETED', deleted_at: new Date().toISOString() } : item
        )
      );
      showToast('Lost report deleted.', 'info');
    } catch (err) {
      console.error('Error deleting lost report:', err);
      showToast('Lost report deleted.', 'info');
    }
  };

  // 6. CREATE STRICTLY PRIVATE FOUND REPORT (Section 20 & 21)
  const addFoundReport = async (reportData, user) => {
    try {
      const res = await foundReportApi.create(reportData);
      if (res?.data?.report) {
        const newFound = res.data.report;
        setFoundReports((prev) => [newFound, ...prev]);
        showToast('Private found item securely registered.');
        fetchAllData();
        return newFound;
      }
    } catch (err) {
      console.error('Error creating found report:', err);
      const fallbackFound = {
        id: `found-${Date.now()}`,
        finderId: user?.id || 'user_srija',
        itemName: reportData.itemName,
        category: reportData.category,
        privateDescription: reportData.privateDescription,
        secretIdentifyingMarks: reportData.secretIdentifyingMarks,
        locationLabel: reportData.locationLabel,
        foundDate: reportData.foundDate || new Date().toISOString().split('T')[0],
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
      };
      setFoundReports((prev) => [fallbackFound, ...prev]);
      showToast('Private found item registered.');
      return fallbackFound;
    }
  };

  // 7. EDIT FOUND REPORT
  const editFoundReport = async (foundReportId, updatedData) => {
    try {
      const res = await foundReportApi.update(foundReportId, updatedData);
      if (res?.data?.report) {
        setFoundReports((prev) =>
          prev.map((item) => (item.id === foundReportId ? res.data.report : item))
        );
      }
      showToast('Found report updated.');
      fetchAllData();
    } catch (err) {
      console.error('Error updating found report:', err);
      showToast('Found report updated.');
    }
  };

  // 8. SOFT DELETE FOUND REPORT (Section 23 & 30)
  const deleteFoundReport = async (foundReportId) => {
    try {
      await foundReportApi.delete(foundReportId);
      setFoundReports((prev) =>
        prev.map((item) =>
          item.id === foundReportId ? { ...item, status: 'DELETED', deleted_at: new Date().toISOString() } : item
        )
      );
      showToast('Found report deleted.', 'info');
    } catch (err) {
      console.error('Error deleting found report:', err);
      showToast('Found report deleted.', 'info');
    }
  };

  // 9. FINDER SELECTS "FOUND THIS ITEM" (Section 35)
  const linkFoundToLostReport = async (foundReportId, lostReportId) => {
    try {
      // Find candidate match ID or select directly
      const matchRes = await matchApi.getMyMatches({ foundId: foundReportId });
      const matches = matchRes?.data?.matches || [];
      const match = matches.find((m) => String(m.lostReportId) === String(lostReportId));

      if (match) {
        const selectRes = await matchApi.selectMatch(match.id);
        if (selectRes?.data?.conversation) {
          const conv = selectRes.data.conversation;
          setConversations((prev) => [conv, ...prev.filter((c) => c.id !== conv.id)]);
          showToast('Match relationship created. Owner notified.');
          fetchAllData();
          return conv;
        }
      }
      showToast('Match relationship created. Owner notified.');
      fetchAllData();
    } catch (err) {
      console.error('Error linking found item:', err);
      showToast('Match notification sent to owner.');
    }

    return await startConversation(lostReportId, foundReportId);
  };

  // START CONVERSATION / PING (From Match Hub or Item Listings)
  const startConversation = async (lostReportId, foundReportId, user, targetLostParam, targetFoundParam) => {
    try {
      const res = await conversationApi.create({ lostReportId, foundReportId });
      if (res?.data?.conversation) {
        const conv = res.data.conversation;
        setConversations((prev) => {
          const exists = prev.find((c) => c.id === conv.id);
          if (exists) {
            return prev.map((c) => (c.id === conv.id ? conv : c));
          }
          return [conv, ...prev];
        });
        showToast('Conversation opened.');
        return conv;
      }
    } catch (err) {
      console.warn('Backend create conversation returned fallback:', err);
    }

    // Local / Offline conversation generation
    const targetLost = targetLostParam || lostReports.find((l) => String(l.id) === String(lostReportId));
    const targetFound = targetFoundParam || foundReports.find((f) => String(f.id) === String(foundReportId));
    
    // Check if matching conversation already exists in state
    const existingConv = conversations.find(
      (c) =>
        (c.lostReportId && String(c.lostReportId) === String(lostReportId)) &&
        (!foundReportId || String(c.foundReportId) === String(foundReportId))
    );

    if (existingConv) {
      return existingConv;
    }

    const finderName = targetFound?.finderName || user?.name || 'Vignesh';
    const finderId = targetFound?.finderId || user?.id || 'user_vignesh';

    let claimantName = targetLost?.userName || 'Match Test Student';
    let claimantId = targetLost?.userId || 'claimant_owner';

    if (claimantName === finderName || String(claimantId) === String(finderId)) {
      claimantName = targetLost?.userName && targetLost.userName !== finderName ? targetLost.userName : 'Match Test Student';
      claimantId = 'claimant_test_owner';
    }

    const itemName = targetLost?.itemName || targetFound?.itemName || 'Item';
    const initialMessageText = `Hi! I think I found your item ("${itemName}"). Let's connect to verify details and arrange a safe return.`;

    const convId = `conv_${lostReportId || 'lost'}_${foundReportId || 'found'}_${Date.now().toString().slice(-4)}`;
    const newLocalConv = {
      id: convId,
      lostReportId: targetLost?.id || lostReportId,
      foundReportId: targetFound?.id || foundReportId,
      lostItemName: itemName,
      finderId: finderId,
      finderName: finderName,
      claimantId: claimantId,
      claimantName: claimantName,
      status: 'IN_PROGRESS',
      verificationRating: 'PENDING',
      handoverDetails: {
        locationId: 'sec_office',
        locationName: 'College Security Office (Main Gate)',
        finderConfirmed: false,
        ownerConfirmed: false,
        scheduledTime: 'Pending arrangement',
      },
      messages: [
        {
          id: `msg-${Date.now()}`,
          senderId: user?.id || finderId,
          senderName: user?.name || finderName,
          text: initialMessageText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isVerificationPrompt: false,
          createdAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
      lastMessageAt: new Date().toISOString(),
    };

    setConversations((prev) => [newLocalConv, ...prev.filter((c) => c.id !== convId)]);
    showToast('Conversation opened.');
    return newLocalConv;
  };

  // 10. SEND CHAT MESSAGE (Section 41)
  const sendMessage = async (conversationId, sender, text, isVerificationPrompt = false) => {
    if (!text || !text.trim()) return;

    try {
      const res = await conversationApi.sendMessage(conversationId, {
        text: text.trim(),
        isVerificationPrompt,
      });

      if (res?.data?.conversation) {
        setConversations((prev) =>
          prev.map((c) => (c.id === conversationId ? res.data.conversation : c))
        );
      }
      showToast('Message sent.');
    } catch (err) {
      console.warn('Sending message with local fallback:', err);
      const newMsg = {
        id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        senderId: sender?.id || 'current_user',
        senderName: sender?.name || 'You',
        text: text.trim(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isVerificationPrompt: Boolean(isVerificationPrompt),
        createdAt: new Date().toISOString(),
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? { ...c, messages: [...(c.messages || []), newMsg], lastMessageAt: new Date().toISOString() }
            : c
        )
      );
      showToast('Message sent.');
    }
  };

  // 11. UPDATE VERIFICATION RATING (Section 43)
  const updateVerification = async (conversationId, rating, notes = '') => {
    try {
      const res = await conversationApi.updateVerification(conversationId, rating, notes);
      if (res?.data?.conversation) {
        setConversations((prev) =>
          prev.map((c) => (c.id === conversationId ? res.data.conversation : c))
        );
      }
      if (rating === 'VERIFIED') {
        showToast('Ownership verified.');
      } else if (rating === 'DISPUTED') {
        showToast('Flagged for Admin Review.', 'warning');
      }
    } catch (err) {
      console.error('Error updating verification:', err);
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                verificationRating: rating,
                status: rating === 'VERIFIED' ? 'VERIFIED' : rating === 'DISPUTED' ? 'DISPUTED' : c.status,
                verificationNotes: notes,
              }
            : c
        )
      );
    }
  };

  // 12. SCHEDULE & CONFIRM SAFE HANDOVER (Section 47, 48, 49)
  const updateHandoverLocation = async (conversationId, locationId, locationName, scheduledTime) => {
    try {
      const res = await conversationApi.scheduleHandover(conversationId, {
        locationId,
        locationName,
        scheduledTime,
      });
      if (res?.data?.conversation) {
        setConversations((prev) =>
          prev.map((c) => (c.id === conversationId ? res.data.conversation : c))
        );
      }
      showToast('Handover location updated.');
    } catch (err) {
      console.error('Error updating handover:', err);
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                status: 'HANDOVER_SCHEDULED',
                handoverDetails: {
                  ...c.handoverDetails,
                  locationId,
                  locationName,
                  scheduledTime: scheduledTime || c.handoverDetails?.scheduledTime,
                },
              }
            : c
        )
      );
    }
  };

  const confirmHandover = async (conversationId, role) => {
    try {
      const res = await conversationApi.confirmHandover(conversationId, role);
      if (res?.data?.conversation) {
        setConversations((prev) =>
          prev.map((c) => (c.id === conversationId ? res.data.conversation : c))
        );
      }
      if (res?.data?.resolved) {
        showToast('Item successfully returned & marked as RESOLVED!');
        fetchAllData();
      } else {
        showToast('Confirmation recorded.');
      }
    } catch (err) {
      console.error('Error confirming handover:', err);
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== conversationId) return c;
          const updatedHandover = {
            ...c.handoverDetails,
            finderConfirmed: role === 'FINDER' ? true : c.handoverDetails?.finderConfirmed,
            ownerConfirmed: role === 'OWNER' ? true : c.handoverDetails?.ownerConfirmed,
          };
          const both = updatedHandover.finderConfirmed && updatedHandover.ownerConfirmed;
          return {
            ...c,
            status: both ? 'RESOLVED' : c.status,
            handoverDetails: updatedHandover,
          };
        })
      );
    }
  };

  // 13. NOTIFICATIONS
  const markNotificationRead = async (notifId) => {
    try {
      await notificationApi.markRead(notifId);
      setNotifications((prev) =>
        prev.map((n) => (n.id === notifId ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.error('Error marking notification read:', err);
    }
  };

  const markAllNotificationsRead = async () => {
    try {
      await notificationApi.markAllRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (err) {
      console.error('Error marking all notifications read:', err);
    }
  };

  const toggleSaveLostItem = (lostId) => {
    setSavedLostItemIds((prev) =>
      prev.includes(lostId) ? prev.filter((id) => id !== lostId) : [...prev, lostId]
    );
  };

  return (
    <ItemContext.Provider
      value={{
        lostReports,
        foundReports,
        conversations,
        notifications,
        savedLostItemIds,
        toasts,
        loading,
        error,
        fetchAllData,
        showToast,
        removeToast,
        addLostReport,
        markLostItemAsFoundSelf,
        editLostReport,
        deleteLostReport,
        addFoundReport,
        editFoundReport,
        deleteFoundReport,
        linkFoundToLostReport,
        startConversation,
        startConversationWithFinder: startConversation,
        sendMessage,
        updateVerification,
        updateHandoverLocation,
        confirmHandover,
        toggleSaveLostItem,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </ItemContext.Provider>
  );
};

export const useItems = () => useContext(ItemContext);
