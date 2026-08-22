import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Check, Sparkles, MessageSquare, ShieldCheck, X, ArrowRight } from 'lucide-react';
import { useItems } from '../../context/ItemContext';
import { useAuth } from '../../context/AuthContext';

const NotificationDropdown = ({ isOpen, onClose }) => {
  const dropdownRef = useRef(null);
  const { notifications, markNotificationRead, markAllNotificationsRead } = useItems();
  const { currentUser } = useAuth();

  // Filter notifications for current user
  const userNotifications = notifications.filter(
    (n) => !n.userId || n.userId === currentUser?.id
  );
  const unreadCount = userNotifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'MATCH_ALERT':
      case 'FINDER_MATCH':
        return <Sparkles className="w-4 h-4 text-[#C9A76B]" />;
      case 'MESSAGE':
        return <MessageSquare className="w-4 h-4 text-[#5F9688]" />;
      case 'VERIFICATION':
      case 'RESOLVED':
        return <ShieldCheck className="w-4 h-4 text-[#315E55]" />;
      default:
        return <Bell className="w-4 h-4 text-[#69736F]" />;
    }
  };

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 mt-3 w-80 sm:w-96 bg-[#FFFCF7] rounded-3xl shadow-premium-lg border border-[#E7E0D5] z-50 overflow-hidden animate-fadeIn text-[#263330]"
    >
      {/* Header */}
      <div className="p-4 bg-[#F3EEE5] border-b border-[#E7E0D5] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#315E55]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#263330]">
            Notifications {unreadCount > 0 && `(${unreadCount})`}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={() => markAllNotificationsRead(currentUser?.id)}
              className="text-[11px] font-semibold text-[#5F9688] hover:text-[#315E55] transition"
            >
              Mark all read
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 text-[#69736F] hover:text-[#263330] rounded-full hover:bg-[#E7E0D5]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-h-[380px] overflow-y-auto divide-y divide-[#E7E0D5]/60">
        {userNotifications.length > 0 ? (
          userNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              className={`p-4 transition-colors hover:bg-[#F8F5EF] flex gap-3 items-start ${
                !notif.read ? 'bg-[#DDEBE5]/25' : ''
              }`}
            >
              <div className="w-8 h-8 rounded-xl bg-[#F3EEE5] border border-[#E7E0D5] flex items-center justify-center flex-shrink-0 mt-0.5">
                {getIcon(notif.type)}
              </div>

              <div className="flex-grow min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-[#263330] line-clamp-1">{notif.title}</h4>
                  <span className="text-[10px] text-[#69736F] whitespace-nowrap">{notif.timestamp}</span>
                </div>
                <p className="text-xs text-[#69736F] mt-1 leading-relaxed">{notif.message}</p>

                {notif.link && (
                  <Link
                    to={notif.link}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#315E55] hover:text-[#5F9688] mt-2 group"
                  >
                    <span>View details</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                )}
              </div>

              {!notif.read && (
                <span className="w-2 h-2 rounded-full bg-[#5F9688] flex-shrink-0 mt-1.5" />
              )}
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-[#69736F]">
            <Bell className="w-8 h-8 mx-auto text-[#AFC7BE] mb-2 opacity-60" />
            <p className="text-xs font-semibold">No notifications right now.</p>
            <p className="text-[11px] text-[#A4B3AF] mt-0.5">We'll alert you when match signals are found.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 bg-[#F8F5EF] border-t border-[#E7E0D5] text-center">
        <span className="text-[11px] text-[#69736F]">
          Signed in as <strong>{currentUser?.name}</strong>
        </span>
      </div>
    </div>
  );
};

export default NotificationDropdown;
