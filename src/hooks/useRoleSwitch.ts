import { useState, useEffect } from 'react';
import { User } from '../types';

export function useRoleSwitch() {
  const [user, setUser] = useState<User | null>(null);
  const [isDoctorMode, setIsDoctorMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/me`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        // If user is already a doctor, we might want to default to doctor mode or let them choose
        // For this demo, we'll start in patient mode
        setLoading(false);
      });
  }, []);

  const toggleMode = () => {
    if (!user) return;
    
    if (!user.is_doctor && !isDoctorMode) {
      // This should trigger the onboarding flow instead of just switching
      return 'ONBOARDING';
    }
    
    setIsDoctorMode(!isDoctorMode);
    return 'SUCCESS';
  };

  const refreshUser = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/me`);
    const data = await res.json();
    setUser(data);
  };

  return { user, isDoctorMode, setIsDoctorMode, toggleMode, loading, refreshUser };
}
