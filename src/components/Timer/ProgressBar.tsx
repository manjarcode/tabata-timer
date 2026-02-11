'use client';

import { TimerState } from '@/lib/types';

interface ProgressBarProps {
  state: TimerState;
  totalRounds: number;
}

export default function ProgressBar({ state, totalRounds }: ProgressBarProps) {
  const progress = (state.currentRound / totalRounds) * 100;

  return (
    <div className="w-full mt-6">
      <div className="w-full bg-gray-900 border border-yellow-500/30 rounded-full h-3 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 transition-all duration-500 ease-out shadow-lg shadow-yellow-500/50"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
