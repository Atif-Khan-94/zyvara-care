import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, X, CheckCircle, Info, AlertCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

interface Notification {
  id: string;
  type: 'new_booking' | 'doctor_assigned' | 'doctor_arrived';
  title: string;
  message: string;
  data?: any;
}

interface NotificationContextType {
  notifications: Notification[];
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotifications must be used within NotificationProvider');
  return context;
};

// Helper to get or create device ID synchronously
const getDeviceId = () => {
  if (typeof window === 'undefined') return 'guest';
  let id = localStorage.getItem('zyvara_device_id');
  if (!id) {
    id = 'device_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('zyvara_device_id', id);
  }
  return id;
};

export const NotificationProvider: ({ children }: { children: React.ReactNode }) => React.JSX.Element = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<NotificationPermission>(
    typeof window !== 'undefined' ? Notification.permission : 'default'
  );
  const location = useLocation();

  const requestPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setPermissionStatus(permission);
      
      if (permission === 'granted') {
        // Show a test notification immediately to confirm
        showNativeNotification('Notifications Enabled!', 'You will now receive booking updates on this device.');
      }
      return permission;
    }
    return 'denied';
  };

  const showNativeNotification = (title: string, message: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        // Standard way
        const notif = new Notification(title, {
          body: message,
          icon: 'https://cdn-icons-png.flaticon.com/512/2966/2966327.png',
          requireInteraction: true,
          silent: false,
          // @ts-ignore
          vibrate: [200, 100, 200]
        } as any);

        // Mobile specific (if service worker is active)
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.ready.then(registration => {
            registration.showNotification(title, {
              body: message,
              icon: 'https://cdn-icons-png.flaticon.com/512/2966/2966327.png',
              // @ts-ignore
              vibrate: [200, 100, 200]
            } as any);
          });
        }
      } catch (err) {
        console.error("Native notification failed:", err);
      }
    }
  };

  useEffect(() => {
    const deviceId = getDeviceId();
    const newSocket = io();
    setSocket(newSocket);

    // Join Unique Device Room
    newSocket.emit('join_room', deviceId);

    newSocket.on('notification', (notif: Omit<Notification, 'id'>) => {
      const id = Math.random().toString(36).substr(2, 9);
      setNotifications(prev => [...prev, { ...notif, id }]);
      
      window.dispatchEvent(new CustomEvent('app_notification', { detail: notif }));

      // Trigger Browser Native Notification
      showNativeNotification(notif.title, notif.message);

      setTimeout(() => removeNotification(id), 10000);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  // Handle dynamic room joining for Admin
  useEffect(() => {
    if (socket) {
      if (location.pathname.startsWith('/admin')) {
        socket.emit('join_room', 'admin_room');
      }
    }
  }, [location.pathname, socket]);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ notifications, removeNotification }}>
      {children}
      
      {/* Permission Request Banner */}
      {permissionStatus === 'default' && (
        <div className="fixed bottom-24 left-6 right-6 md:left-auto md:right-6 md:w-96 z-[100] bg-[#1B2B4B] text-white p-6 rounded-3xl shadow-2xl border border-white/10 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#00B5AD] rounded-xl flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold">Enable desktop alerts for booking updates?</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={requestPermission}
              className="flex-1 bg-[#00B5AD] py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#009e97] transition-all"
            >
              Enable
            </button>
          </div>
        </div>
      )}

      {permissionStatus === 'granted' && (
        <div className="fixed bottom-24 right-6 z-[100]">
           <button 
            onClick={() => showNativeNotification('Test Notification', 'This is how your booking updates will appear!')}
            className="bg-white/10 backdrop-blur-md text-white/60 p-2 rounded-full hover:bg-white/20 transition-all text-[10px] font-bold uppercase tracking-tighter"
          >
            Test Alert
          </button>
        </div>
      )}
      
      {/* Notification UI */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-4 pointer-events-none">
        <AnimatePresence>
          {notifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="pointer-events-auto w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 p-5 flex gap-4 overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-[#00B5AD]" />
              <div className="w-10 h-10 bg-[#00B5AD]/10 rounded-xl flex items-center justify-center shrink-0">
                {notif.type === 'new_booking' && <Bell className="text-[#00B5AD] w-5 h-5" />}
                {notif.type === 'doctor_assigned' && <CheckCircle className="text-[#00B5AD] w-5 h-5" />}
                {notif.type === 'doctor_arrived' && <Info className="text-[#00B5AD] w-5 h-5" />}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-[#1B2B4B] text-sm mb-1">{notif.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{notif.message}</p>
              </div>
              <button 
                onClick={() => removeNotification(notif.id)}
                className="text-slate-300 hover:text-slate-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
};
