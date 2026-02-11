'use client';

import { TimerState } from '@/lib/types';

interface TimerControlsProps {
  state: TimerState;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onToggle: () => void;
}

export default function TimerControls({ state, onToggle, onReset }: TimerControlsProps) {
  return (
    <div className="flex gap-6 justify-center items-center mt-12">
      <button
        onClick={onToggle}
        disabled={state.phase === 'finished'}
        className={`px-10 py-5 rounded-lg text-xl font-semibold transition-all
          ${state.isRunning 
            ? 'bg-yellow-600 hover:bg-yellow-700 text-black shadow-yellow-600/50' 
            : 'bg-yellow-500 hover:bg-yellow-400 text-black shadow-yellow-500/50'
          }
          disabled:opacity-50 disabled:cursor-not-allowed
          shadow-lg hover:shadow-xl transform hover:scale-105
        `}
      >
        {state.isRunning ? '⏸ Pausar' : '▶ Iniciar'}
      </button>
      
      <button
        onClick={onReset}
        className="px-10 py-5 rounded-lg text-xl font-semibold transition-all
          bg-gray-900 hover:bg-gray-800 text-yellow-500 border border-yellow-500/30
          shadow-lg shadow-yellow-500/20 hover:shadow-xl hover:shadow-yellow-500/30 transform hover:scale-105
        "
      >
        Reiniciar
      </button>
    </div>
  );
}
