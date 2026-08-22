import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialLostReports, initialFoundReports } from '../data/ksrCampusData';
import { compareReports, findMatchesForReport } from '../services/matchingEngine';

const ItemContext = createContext();

export const ItemProvider = ({ children }) => {
  // Public Lost Reports
  const [lostReports, setLostReports] = useState(() => {
    const saved = localStorage.getItem('ksr_lost_reports');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialLostReports;
      }
    }
    return initialLostReports;
  });

  // Strictly Private Found Reports
  const [foundReports, setFoundReports] = useState(() => {
    const saved = localStorage.getItem('ksr_found_reports');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialFoundReports;
      }
    }
    return initialFoundReports;
  });

  // Conversations & Private Verification Chat Threads
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem('ksr_conversations');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    // Seed default demo conversation between Vignesh (Claimant/Owner) and Srija (Finder) for AirPods Pro
    return [
      {
        id: 'conv-airpods-01',
        lostReportId: 'lost-101',
        foundReportId: 'found-201',
        lostItemName: 'Apple AirPods Pro (2nd Gen)',
        finderId: 'user_srija',
        finderName: 'Srija Sethu',
        claimantId: 'user_vignesh',
        claimantName: 'Vignesh',
        status: 'IN_PROGRESS', // IN_PROGRESS, VERIFIED, DISPUTED, HANDOVER_SCHEDULED, RESOLVED
        verificationRating: 'STRONG', // PENDING, WEAK, STRONG, VERIFIED, DISPUTED
        handoverDetails: {
          locationId: 'sec_office',
          locationName: 'College Security Office (Main Gate)',
          finderConfirmed: false,
          ownerConfirmed: false,
          scheduledTime: 'Today at 01:30 PM',
        },
        messages: [
          {
            id: 'msg-1',
            senderId: 'user_vignesh',
            senderName: 'Vignesh',
            text: 'Hi Srija, I got a notification that you may have found my AirPods Pro near the Canteen this morning. Thank you so much for reporting it!',
            timestamp: '11:15 AM',
            isVerificationPrompt: false,
          },
          {
            id: 'msg-2',
            senderId: 'user_srija',
            senderName: 'Srija Sethu',
            text: 'Hey Vignesh! I did find a pair near table #4. To make sure they are really yours, could you describe any unique markings, stickers, or what name appears when connecting?',
            timestamp: '11:18 AM',
            isVerificationPrompt: true,
          },
          {
            id: 'msg-3',
            senderId: 'user_vignesh',
            senderName: 'Vignesh',
            text: 'Yes! The case has a small blue anime character sticker on the back, and when you open the lid, the Bluetooth popup says "Vignesh\'s AirPods Pro". There is also a tiny scratch on the right stem.',
            timestamp: '11:20 AM',
            isVerificationPrompt: false,
          },
        ],
        createdAt: '2026-08-22T11:15:00Z',
      },
    ];
  });

  // Notifications Queue
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('ksr_notifications');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [
      {
        id: 'notif-1',
        userId: 'user_vignesh',
        title: '🔔 Possible Match Found',
        message: 'Someone may have found your Apple AirPods Pro near College Canteen around 11:00 AM.',
        link: '/messages?conv=conv-airpods-01',
        type: 'MATCH_ALERT',
        read: false,
        timestamp: '11:10 AM',
      },
      {
        id: 'notif-2',
        userId: 'user_srija',
        title: '✨ 93% Strong Match Detected',
        message: 'Your found item matches a lost report for Apple AirPods Pro by Vignesh.',
        link: '/matches?foundId=found-201',
        type: 'FINDER_MATCH',
        read: true,
        timestamp: '11:05 AM',
      },
    ];
  });

  const [savedLostItemIds, setSavedLostItemIds] = useState(['lost-101', 'lost-102']);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('ksr_lost_reports', JSON.stringify(lostReports));
  }, [lostReports]);

  useEffect(() => {
    localStorage.setItem('ksr_found_reports', JSON.stringify(foundReports));
  }, [foundReports]);

  useEffect(() => {
    localStorage.setItem('ksr_conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('ksr_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Helper to send notification
  const addNotification = ({ userId, title, message, link, type = 'GENERAL' }) => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      userId,
      title,
      message,
      link,
      type,
      read: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // 1. ADD PUBLIC LOST REPORT
  const addLostReport = (reportData, user) => {
    const newLostReport = {
      id: `lost-${Date.now()}`,
      userId: user?.id || 'user_vignesh',
      userName: user?.name || 'Vignesh',
      userEmail: user?.email || 'vignesh.student@ksr.edu',
      itemName: reportData.itemName,
      category: reportData.category,
      publicImage:
        reportData.publicImage ||
        'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80',
      publicDescription: reportData.publicDescription,
      locationLabel: reportData.locationLabel,
      landmarkId: reportData.landmarkId || 'canteen',
      latitude: reportData.latitude || 11.3562,
      longitude: reportData.longitude || 77.8284,
      lostDate: reportData.lostDate || new Date().toISOString().split('T')[0],
      lostTime: reportData.lostTime || '10:30 AM',
      timeRange: reportData.timeRange || '10:00 AM – 11:00 AM',
      status: 'Active',
      createdAt: new Date().toISOString(),
    };

    setLostReports((prev) => [newLostReport, ...prev]);

    // Check matches against existing private found reports
    const matches = findMatchesForReport(newLostReport, foundReports, true);
    if (matches.length > 0) {
      const topMatch = matches[0];
      if (topMatch.overallScore >= 75) {
        // Minimal Notification to Lost User (Deliberately reveals minimal details!)
        addNotification({
          userId: newLostReport.userId,
          title: '🔔 Possible Match Found',
          message: `Someone may have found your ${newLostReport.itemName} near ${topMatch.foundReport.locationLabel} around ${topMatch.foundReport.foundTime}.`,
          link: `/matches?lostId=${newLostReport.id}`,
          type: 'MATCH_ALERT',
        });
      }
    }

    return newLostReport;
  };

  // 2. ADD STRICTLY PRIVATE FOUND REPORT
  const addFoundReport = (reportData, user) => {
    const newFoundReport = {
      id: `found-${Date.now()}`,
      finderId: user?.id || 'user_srija',
      finderName: user?.name || 'Srija Sethu',
      finderEmail: user?.email || 'srijasethu@ksr.edu',
      itemName: reportData.itemName,
      category: reportData.category,
      // Strictly Private Details
      privateImage:
        reportData.privateImage ||
        'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80',
      privateDescription: reportData.privateDescription,
      secretIdentifyingMarks: reportData.secretIdentifyingMarks,
      locationLabel: reportData.locationLabel,
      landmarkId: reportData.landmarkId || 'canteen',
      latitude: reportData.latitude || 11.3562,
      longitude: reportData.longitude || 77.8284,
      foundDate: reportData.foundDate || new Date().toISOString().split('T')[0],
      foundTime: reportData.foundTime || '11:00 AM',
      status: 'Matching',
      linkedLostReportId: null,
      createdAt: new Date().toISOString(),
    };

    setFoundReports((prev) => [newFoundReport, ...prev]);

    // Automatic Matching against public lost reports
    const matches = findMatchesForReport(newFoundReport, lostReports, false);
    if (matches.length > 0 && matches[0].overallScore >= 75) {
      const bestMatch = matches[0];
      // Finder notification
      addNotification({
        userId: newFoundReport.finderId,
        title: '✨ Potential Match Found',
        message: `We found a high confidence match (${bestMatch.overallScore}%) for your found item: "${bestMatch.lostReport.itemName}".`,
        link: `/matches?foundId=${newFoundReport.id}`,
        type: 'FINDER_MATCH',
      });
    }

    return newFoundReport;
  };

  // 3. FINDER SELECTS "FOUND THIS ITEM" TO LINK TO A PUBLIC LOST REPORT
  const linkFoundToLostReport = (foundReportId, lostReportId) => {
    const foundReport = foundReports.find((f) => f.id === foundReportId);
    const lostReport = lostReports.find((l) => l.id === lostReportId);

    if (!foundReport || !lostReport) return null;

    // Update statuses
    setFoundReports((prev) =>
      prev.map((f) =>
        f.id === foundReportId
          ? { ...f, status: 'Contacting Owner', linkedLostReportId: lostReportId }
          : f
      )
    );

    setLostReports((prev) =>
      prev.map((l) =>
        l.id === lostReportId ? { ...l, status: 'Possible Match' } : l
      )
    );

    // Create or find conversation thread
    let existingConv = conversations.find(
      (c) => c.lostReportId === lostReportId && c.foundReportId === foundReportId
    );

    if (!existingConv) {
      existingConv = {
        id: `conv-${Date.now()}`,
        lostReportId: lostReport.id,
        foundReportId: foundReport.id,
        lostItemName: lostReport.itemName,
        finderId: foundReport.finderId,
        finderName: foundReport.finderName,
        claimantId: lostReport.userId,
        claimantName: lostReport.userName,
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
            senderId: foundReport.finderId,
            senderName: foundReport.finderName,
            text: `Hi ${lostReport.userName}! I found an item matching your lost report for "${lostReport.itemName}" near ${foundReport.locationLabel}. Please reply so we can verify details!`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isVerificationPrompt: true,
          },
        ],
        createdAt: new Date().toISOString(),
      };
      setConversations((prev) => [existingConv, ...prev]);
    }

    // Minimal notification sent to lost user (strictly no private photo or secret marks exposed!)
    addNotification({
      userId: lostReport.userId,
      title: '🔔 Finder Selected Your Lost Report',
      message: `Someone may have found your "${lostReport.itemName}" near ${foundReport.locationLabel} around ${foundReport.foundTime}. Tap to Ping Finder.`,
      link: `/messages?conv=${existingConv.id}`,
      type: 'MATCH_ALERT',
    });

    return existingConv;
  };

  // 4. PING FINDER / START CONVERSATION FROM LOST USER
  const startConversationWithFinder = (lostReportId, foundReportId, claimantUser) => {
    let existing = conversations.find(
      (c) => c.lostReportId === lostReportId && c.foundReportId === foundReportId
    );

    const lostReport = lostReports.find((l) => l.id === lostReportId);
    const foundReport = foundReports.find((f) => f.id === foundReportId);

    if (existing) return existing;

    const newConv = {
      id: `conv-${Date.now()}`,
      lostReportId: lostReport?.id || lostReportId,
      foundReportId: foundReport?.id || foundReportId,
      lostItemName: lostReport?.itemName || 'Reported Item',
      finderId: foundReport?.finderId || 'user_srija',
      finderName: foundReport?.finderName || 'Srija Sethu',
      claimantId: claimantUser?.id || 'user_vignesh',
      claimantName: claimantUser?.name || 'Vignesh',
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
          senderId: claimantUser?.id || 'user_vignesh',
          senderName: claimantUser?.name || 'Vignesh',
          text: `Hi! I received a match notification regarding my lost "${lostReport?.itemName}". I believe you might have found it.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isVerificationPrompt: false,
        },
      ],
      createdAt: new Date().toISOString(),
    };

    setConversations((prev) => [newConv, ...prev]);

    // Notify Finder
    addNotification({
      userId: newConv.finderId,
      title: '💬 Claimant Pinged You',
      message: `${claimantUser?.name || 'Lost owner'} has initiated communication regarding the item you found.`,
      link: `/messages?conv=${newConv.id}`,
      type: 'MESSAGE',
    });

    return newConv;
  };

  // 5. SEND MESSAGE IN CONVERSATION
  const sendMessage = (conversationId, sender, text, isVerificationPrompt = false) => {
    if (!text.trim()) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId: sender.id,
      senderName: sender.name,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isVerificationPrompt,
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          const recipientId = c.finderId === sender.id ? c.claimantId : c.finderId;
          // Notify recipient
          addNotification({
            userId: recipientId,
            title: `💬 New Message from ${sender.name}`,
            message: text.length > 50 ? `${text.substring(0, 50)}...` : text,
            link: `/messages?conv=${conversationId}`,
            type: 'MESSAGE',
          });
          return {
            ...c,
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );
  };

  // 6. UPDATE VERIFICATION STATUS (Finder marks claimant as Strong, Weak, Verified, or Disputed)
  const updateVerification = (conversationId, rating, notes = '') => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          const isVerified = rating === 'VERIFIED';
          if (isVerified) {
            // Notify claimant
            addNotification({
              userId: c.claimantId,
              title: '✅ Ownership Verified!',
              message: `The finder has verified your ownership for "${c.lostItemName}". Coordinate safe handover now.`,
              link: `/messages?conv=${conversationId}`,
              type: 'VERIFICATION',
            });
          }
          return {
            ...c,
            verificationRating: rating,
            status: isVerified ? 'VERIFIED' : rating === 'DISPUTED' ? 'DISPUTED' : c.status,
            verificationNotes: notes,
          };
        }
        return c;
      })
    );
  };

  // 7. SAFE HANDOVER COORDINATION & DUAL CONFIRMATION
  const updateHandoverLocation = (conversationId, locationId, locationName, scheduledTime) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            status: 'HANDOVER_SCHEDULED',
            handoverDetails: {
              ...c.handoverDetails,
              locationId,
              locationName,
              scheduledTime: scheduledTime || c.handoverDetails.scheduledTime,
            },
          };
        }
        return c;
      })
    );
  };

  const confirmHandover = (conversationId, role) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          const updatedHandover = {
            ...c.handoverDetails,
            finderConfirmed: role === 'FINDER' ? true : c.handoverDetails.finderConfirmed,
            ownerConfirmed: role === 'OWNER' ? true : c.handoverDetails.ownerConfirmed,
          };

          const bothConfirmed = updatedHandover.finderConfirmed && updatedHandover.ownerConfirmed;

          if (bothConfirmed) {
            // MARK REPORTS AS RESOLVED
            setLostReports((lPrev) =>
              lPrev.map((l) => (l.id === c.lostReportId ? { ...l, status: 'Resolved' } : l))
            );
            setFoundReports((fPrev) =>
              fPrev.map((f) => (f.id === c.foundReportId ? { ...f, status: 'Returned' } : f))
            );

            // Notify both parties
            addNotification({
              userId: c.finderId,
              title: '🎉 Item Returned & Resolved!',
              message: `Handover complete for "${c.lostItemName}". Thank you for your contribution to campus trust!`,
              link: `/my-space`,
              type: 'RESOLVED',
            });
            addNotification({
              userId: c.claimantId,
              title: '🎉 Item Successfully Recovered!',
              message: `You confirmed receipt of "${c.lostItemName}". Report marked as Resolved.`,
              link: `/my-space`,
              type: 'RESOLVED',
            });
          }

          return {
            ...c,
            status: bothConfirmed ? 'RESOLVED' : c.status,
            handoverDetails: updatedHandover,
          };
        }
        return c;
      })
    );
  };

  // 8. ADMIN ACTIONS
  const adminResolveDispute = (conversationId, resolution) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            status: resolution === 'APPROVE' ? 'VERIFIED' : 'CLOSED',
            adminResolutionNotes: 'Reviewed and resolved by Campus Security Desk.',
          };
        }
        return c;
      })
    );
  };

  const toggleSaveLostItem = (lostId) => {
    setSavedLostItemIds((prev) =>
      prev.includes(lostId) ? prev.filter((id) => id !== lostId) : [...prev, lostId]
    );
  };

  const markNotificationRead = (notifId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = (userId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.userId === userId ? { ...n, read: true } : n))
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
        addLostReport,
        addFoundReport,
        linkFoundToLostReport,
        startConversationWithFinder,
        sendMessage,
        updateVerification,
        updateHandoverLocation,
        confirmHandover,
        adminResolveDispute,
        toggleSaveLostItem,
        markNotificationRead,
        markAllNotificationsRead,
        addNotification,
      }}
    >
      {children}
    </ItemContext.Provider>
  );
};

export const useItems = () => useContext(ItemContext);
