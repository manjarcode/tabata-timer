'use client';

import { TabataConfig } from '@/lib/types';

interface ConfigPanelProps {
  config: TabataConfig;
  onConfigChange: (config: TabataConfig) => void;
  disabled?: boolean;
}

export default function ConfigPanel({ config, onConfigChange, disabled = false }: ConfigPanelProps) {
  const handleChange = (field: keyof TabataConfig, value: number) => {
    onConfigChange({
      ...config,
      [field]: Math.max(1, value),
    });
  };

  const inputClasses = `w-full px-4 py-2 border border-yellow-500/30 
    rounded-lg bg-gray-900 text-yellow-500
    focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500
    disabled:opacity-50 disabled:cursor-not-allowed`;

  return (
    <div className="bg-gray-900 border border-yellow-500/30 p-6 rounded-xl shadow-lg shadow-yellow-500/20">
      <h2 className="text-2xl font-bold mb-6 text-yellow-500">
        ⚙️ Configuración
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-yellow-500/90">
            Tiempo de preparación (segundos)
          </label>
          <input
            type="number"
            value={config.prepareTime}
            onChange={(e) => handleChange('prepareTime', parseInt(e.target.value) || 0)}
            disabled={disabled}
            className={inputClasses}
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-yellow-500/90">
            Tiempo de trabajo (segundos)
          </label>
          <input
            type="number"
            value={config.workTime}
            onChange={(e) => handleChange('workTime', parseInt(e.target.value) || 0)}
            disabled={disabled}
            className={inputClasses}
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-yellow-500/90">
            Tiempo de descanso (segundos)
          </label>
          <input
            type="number"
            value={config.restTime}
            onChange={(e) => handleChange('restTime', parseInt(e.target.value) || 0)}
            disabled={disabled}
            className={inputClasses}
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-yellow-500/90">
            Número de rondas
          </label>
          <input
            type="number"
            value={config.rounds}
            onChange={(e) => handleChange('rounds', parseInt(e.target.value) || 0)}
            disabled={disabled}
            className={inputClasses}
            min="1"
          />
        </div>
      </div>

      {disabled && (
        <p className="mt-4 text-sm text-yellow-500">
          ⚠️ Pausa el timer para cambiar la configuración
        </p>
      )}
    </div>
  );
}
