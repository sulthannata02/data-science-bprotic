'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface ProgressContextType {
  completedMeetings: number[];
  toggleMeetingCompletion: (id: number) => void;
  isMeetingCompleted: (id: number) => boolean;
  completedCount: number;
  totalMeetings: number;
  completionPercentage: number;
  resetProgress: () => void;
  celebrationTriggered: boolean;
  clearCelebration: () => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completedMeetings, setCompletedMeetings] = useState<number[]>([]);
  const [celebrationTriggered, setCelebrationTriggered] = useState(false);
  const totalMeetings = 9;

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bprotic_ds_progress');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompletedMeetings(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleMeetingCompletion = (id: number) => {
    setCompletedMeetings((prev) => {
      let updated: number[];
      if (prev.includes(id)) {
        updated = prev.filter((mId) => mId !== id);
      } else {
        updated = [...prev, id];
        setCelebrationTriggered(true);
      }
      localStorage.setItem('bprotic_ds_progress', JSON.stringify(updated));
      return updated;
    });
  };

  const isMeetingCompleted = (id: number) => {
    return completedMeetings.includes(id);
  };

  const resetProgress = () => {
    setCompletedMeetings([]);
    localStorage.removeItem('bprotic_ds_progress');
  };

  const clearCelebration = () => {
    setCelebrationTriggered(false);
  };

  const completedCount = completedMeetings.length;
  const completionPercentage = Math.round((completedCount / totalMeetings) * 100);

  return (
    <ProgressContext.Provider
      value={{
        completedMeetings,
        toggleMeetingCompletion,
        isMeetingCompleted,
        completedCount,
        totalMeetings,
        completionPercentage,
        resetProgress,
        celebrationTriggered,
        clearCelebration,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
