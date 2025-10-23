import React from 'react';
import { Page } from '../types';
import ObservationIcon from './icons/ObservationIcon';
import LogIcon from './icons/LogIcon';
import AlertIcon from './icons/AlertIcon';
import BackIcon from './icons/BackIcon';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  onBackToDashboard: () => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium transition-colors duration-200 rounded-lg ${
        isActive
          ? 'bg-indigo-600 text-white shadow-lg'
          : 'text-gray-600 hover:bg-gray-200'
      }`}
    >
      {icon}
      <span className="ml-4">{label}</span>
    </button>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, onBackToDashboard }) => {
  const navItems = [
    { page: Page.Observation, label: 'Observation (ملاحظة)', icon: <ObservationIcon className="w-6 h-6" /> },
    { page: Page.Log, label: 'Log (سجل المخالفات)', icon: <LogIcon className="w-6 h-6" /> },
    { page: Page.HazardAlert, label: 'Hazard Alert (تنبيه)', icon: <AlertIcon className="w-6 h-6" /> },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-white shadow-md p-4 flex flex-col">
      <div>
        <div className="flex items-center mb-8">
          <div className="p-2 bg-indigo-600 rounded-full">
              <AlertIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="ml-3 text-xl font-bold text-gray-800">HSE Observation</h1>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavItem
              key={item.page}
              icon={item.icon}
              label={item.label}
              isActive={activePage === item.page}
              onClick={() => setActivePage(item.page)}
            />
          ))}
        </nav>
      </div>
      <div className="mt-auto pt-4 border-t border-gray-200">
        <NavItem
            icon={<BackIcon className="w-6 h-6" />}
            label="Back to Dashboard"
            isActive={false}
            onClick={onBackToDashboard}
        />
      </div>
    </aside>
  );
};

export default Sidebar;