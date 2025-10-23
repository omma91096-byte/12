import React from 'react';

interface SettingsPanelProps {
  onThemeChange: (theme: 'light' | 'dark') => void;
  currentTheme: 'light' | 'dark';
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ onThemeChange, currentTheme }) => {
  return (
    <div className="space-y-4">
      <h4 className="text-md font-medium text-gray-700 dark:text-gray-300">Appearance</h4>
      <div className="flex space-x-4">
        <button
          onClick={() => onThemeChange('light')}
          className={`w-full p-4 border rounded-lg text-center transition-colors ${
            currentTheme === 'light'
              ? 'border-green-500 bg-green-50 dark:bg-green-900/50'
              : 'border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <span className="text-gray-800 dark:text-gray-200">Light Mode</span>
        </button>
        <button
          onClick={() => onThemeChange('dark')}
          className={`w-full p-4 border rounded-lg text-center transition-colors ${
            currentTheme === 'dark'
              ? 'border-green-500 bg-green-50 dark:bg-green-900/50'
              : 'border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <span className="text-gray-800 dark:text-gray-200">Night Mode</span>
        </button>
      </div>
    </div>
  );
};

export default SettingsPanel;