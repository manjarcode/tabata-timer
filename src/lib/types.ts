export interface TabataConfig {
  workTime: number;          // segundos
  restTime: number;          // segundos
  rounds: number;
  cycles: number;            // múltiples ciclos
  prepareTime: number;       // tiempo de preparación inicial
}

export interface TimerState {
  currentRound: number;
  currentCycle: number;
  timeRemaining: number;
  isRunning: boolean;
  phase: 'prepare' | 'work' | 'rest' | 'finished';
}

export const DEFAULT_CONFIG: TabataConfig = {
  workTime: 20,
  restTime: 10,
  rounds: 8,
  cycles: 1,  // Siempre 1 ciclo
  prepareTime: 5,
};
