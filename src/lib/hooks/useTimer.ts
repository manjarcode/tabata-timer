import { useState, useEffect, useCallback, useRef } from 'react';
import { TabataConfig, TimerState } from '../types';
import { playBeep, playStartSound, playFinishSound } from '../utils';

export function useTimer(config: TabataConfig) {
  const [state, setState] = useState<TimerState>({
    currentRound: 1,
    currentCycle: 1,
    timeRemaining: config.prepareTime,
    isRunning: false,
    phase: 'prepare',
  });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const reset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setState({
      currentRound: 1,
      currentCycle: 1,
      timeRemaining: config.prepareTime,
      isRunning: false,
      phase: 'prepare',
    });
  }, [config.prepareTime]);

  const start = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: true }));
    playStartSound();
  }, []);

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: false }));
  }, []);

  const toggle = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: !prev.isRunning }));
    if (!state.isRunning) {
      playStartSound();
    }
  }, [state.isRunning]);

  // Lógica del timer
  useEffect(() => {
    if (!state.isRunning) return;

    intervalRef.current = setInterval(() => {
      setState(prev => {
        if (prev.timeRemaining > 1) {
          return { ...prev, timeRemaining: prev.timeRemaining - 1 };
        }

        // Cambio de fase
        if (prev.phase === 'prepare') {
          playBeep(1200, 300);
          return {
            ...prev,
            phase: 'work',
            timeRemaining: config.workTime,
          };
        }

        if (prev.phase === 'work') {
          // Sonido de finalización al terminar trabajo
          playFinishSound();
          return {
            ...prev,
            phase: 'rest',
            timeRemaining: config.restTime,
          };
        }

        if (prev.phase === 'rest') {
          // Siguiente ronda
          if (prev.currentRound < config.rounds) {
            playBeep(1200, 300);
            return {
              ...prev,
              currentRound: prev.currentRound + 1,
              phase: 'work',
              timeRemaining: config.workTime,
            };
          }

          // Siguiente ciclo
          if (prev.currentCycle < config.cycles) {
            playBeep(1200, 300);
            return {
              ...prev,
              currentCycle: prev.currentCycle + 1,
              currentRound: 1,
              phase: 'work',
              timeRemaining: config.workTime,
            };
          }

          // Finalizado
          return {
            ...prev,
            phase: 'finished',
            isRunning: false,
            timeRemaining: 0,
          };
        }

        return prev;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isRunning, config]);

  return {
    state,
    start,
    pause,
    toggle,
    reset,
  };
}
