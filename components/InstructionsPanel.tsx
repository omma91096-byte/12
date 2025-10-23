import React from 'react';
import ProfessionalObservationIcon from './icons/ProfessionalObservationIcon';
import ProfessionalLogIcon from './icons/ProfessionalLogIcon';
import ProfessionalAlertIcon from './icons/ProfessionalAlertIcon';
import AdminIcon from './icons/AdminIcon';
import SettingsIcon from './icons/SettingsIcon';
import ProfileIcon from './icons/ProfileIcon';
import BackIcon from './icons/BackIcon';

const instructions = [
  {
    icon: <ProfessionalObservationIcon className="w-10 h-10 text-green-600" />,
    title: 'New Observation',
    description: 'Log a new safety observation, upload an image, and get an initial AI-powered risk analysis.',
  },
  {
    icon: <ProfessionalLogIcon className="w-10 h-10 text-green-600" />,
    title: 'Action Tracking Record',
    description: 'View, track, and manage all submitted observations. You can print or save reports from this log.',
  },
  {
    icon: <ProfessionalAlertIcon className="w-10 h-10 text-red-500" />,
    title: 'Hazard Alert',
    description: 'Generate a formal, standards-compliant Hazard Alert PDF based on a logged observation.',
  },
  {
    icon: <AdminIcon className="w-10 h-10 text-gray-600 dark:text-gray-400" />,
    title: 'Admin Panel',
    description: '(Admin Only) Manage user accounts and view system logs.',
  },
  {
    icon: <ProfileIcon className="w-10 h-10 text-gray-600 dark:text-gray-400" />,
    title: 'Edit Profile',
    description: 'Update your personal information, including your name, department, and profile picture.',
  },
  {
    icon: <SettingsIcon className="w-10 h-10 text-gray-600 dark:text-gray-400" />,
    title: 'Settings',
    description: 'Customize the application\'s appearance by switching between Light and Dark themes.',
  },
  {
    icon: <BackIcon className="w-10 h-10 text-gray-600 dark:text-gray-400" />,
    title: 'Back / Logout',
    description: 'Navigate to the previous screen or log out of the application.',
  },
];

const InstructionsPanel: React.FC = () => {
  return (
    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 content-scrollbar">
      {instructions.map((item, index) => (
        <div key={index} className="flex items-start space-x-4 p-2">
          <div className="flex-shrink-0">{item.icon}</div>
          <div>
            <h4 className="font-semibold text-gray-800 dark:text-gray-200">{item.title}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InstructionsPanel;