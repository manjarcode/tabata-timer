'use client';

import { TimerState } from '@/lib/types';
import { formatTime } from '@/lib/utils';

interface TimerDisplayProps {
  state: TimerState;
  totalRounds: number;
}

export default function TimerDisplay({ state, totalRounds }: TimerDisplayProps) {
  const getPhaseColor = () => {
    switch (state.phase) {
      case 'prepare':
        return 'text-yellow-500';
      case 'work':
        return 'text-yellow-400';
      case 'rest':
        return 'text-yellow-600';
      case 'finished':
        return 'text-yellow-500';
      default:
        return 'text-gray-500';
    }
  };

  const getPhaseText = () => {
    switch (state.phase) {
      case 'prepare':
        return 'PREPARACIÓN';
      case 'work':
        return 'TRABAJO';
      case 'rest':
        return 'DESCANSO';
      case 'finished':
        return '¡FINALIZADO!';
      default:
        return '';
    }
  };

  
  return (
    <div className={`flex flex-col items-center justify-center rounded-3xl p-8 transition-colors duration-300 ${state.phase === 'rest' ? 'bg-yellow-600' : 'bg-transparent'}`}>
      <div className={`text-4xl font-bold mb-8 ${state.phase === 'rest' ? 'text-black' : getPhaseColor()}`}>
        {getPhaseText()}
      </div>
      
      <div className={`text-[12rem] md:text-[16rem] font-bold ${state.phase === 'rest' ? 'text-black' : getPhaseColor()} font-mono leading-none`}>
        {formatTime(state.timeRemaining)}
      </div>
      
      <div className={`mt-8 text-3xl ${state.phase === 'rest' ? 'text-black/70' : 'text-yellow-500/70'}`}>
        Ronda {state.currentRound} / {totalRounds}
      </div>
    </div>
  );
}
