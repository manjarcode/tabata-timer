'use client';

import { useState, useEffect } from 'react';
import TimerDisplay from '@/components/Timer/TimerDisplay';
import TimerControls from '@/components/Timer/TimerControls';
import ConfigPanel from '@/components/Configuration/ConfigPanel';
import { useTimer } from '@/lib/hooks/useTimer';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';
import { DEFAULT_CONFIG, TabataConfig } from '@/lib/types';

export default function Home() {
  const [config, setConfig] = useLocalStorage<TabataConfig>('tabata-config', DEFAULT_CONFIG);
  const [showConfig, setShowConfig] = useState(false);
  const [hasLoadedConfig, setHasLoadedConfig] = useState(false);
  const { state, toggle, reset } = useTimer(config);

  // Verificar si hay configuración guardada al cargar
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedConfig = window.localStorage.getItem('tabata-config');
      setShowConfig(!savedConfig); // Mostrar config si no hay nada guardado
      setHasLoadedConfig(true);
    }
  }, []);

  // Manejar tecla espaciadora para iniciar/pausar
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !showConfig && state.phase !== 'finished') {
        e.preventDefault();
        toggle();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showConfig, state.phase, toggle]);

  const handleConfigChange = (newConfig: TabataConfig) => {
    setConfig(newConfig);
  };

  const handleSaveConfig = () => {
    setShowConfig(false);
    reset();
  };

  // No renderizar hasta verificar si hay config guardada
  if (!hasLoadedConfig) {
    return null;
  }

  // Mostrar página de configuración
  if (showConfig) {
    return (
      <div className="min-h-screen bg-black py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <ConfigPanel
            config={config}
            onConfigChange={handleConfigChange}
            disabled={false}
          />

          <button
            onClick={handleSaveConfig}
            className="w-full mt-6 px-8 py-4 rounded-lg text-lg font-semibold transition-all
              bg-yellow-500 hover:bg-yellow-400 text-black
              shadow-lg shadow-yellow-500/50 hover:shadow-xl hover:shadow-yellow-400/50 transform hover:scale-105"
          >
            ✓ Guardar y continuar
          </button>
        </div>
      </div>
    );
  }

  // Mostrar página del timer
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 relative">
      <button
        onClick={() => setShowConfig(true)}
        disabled={state.isRunning}
        className="fixed top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center
          bg-gray-900 hover:bg-gray-800 border border-yellow-500/30 hover:border-yellow-500/50
          text-yellow-500 transition-all
          disabled:opacity-50 disabled:cursor-not-allowed
          shadow-lg shadow-yellow-500/20 hover:shadow-xl hover:shadow-yellow-500/30 hover:scale-110"
        title="Configuración"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
        </svg>
      </button>
      
      <div className="w-full max-w-4xl">
        <TimerDisplay state={state} totalRounds={config.rounds} />
        <TimerControls
          state={state}
          onToggle={toggle}
          onReset={reset}
          onStart={toggle}
          onPause={toggle}
        />
      </div>
    </div>
  );
}
