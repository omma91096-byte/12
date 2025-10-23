import React, { useState, useRef, useEffect } from 'react';
import { User } from '../types';
import AdminIcon from './icons/AdminIcon';
import HseIcon3D from './icons/HseIcon3D';
import SettingsIcon from './icons/SettingsIcon';
import ProfileIcon from './icons/ProfileIcon';
import InfoIcon from './icons/InfoIcon';
import Modal from './Modal';
import SettingsPanel from './SettingsPanel';
import ProfileEditor from './ProfileEditor';
import InstructionsPanel from './InstructionsPanel';


interface DashboardProps {
  user: User;
  onLogout: () => void;
  onShowHseApp: () => void;
  onShowAdminPanel: () => void;
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  onUpdateUser: (user: User) => void;
}

const AppCard: React.FC<{
  title: string; 
  description: string; 
  children: React.ReactNode;
  onClick: () => void;
}> = ({ title, description, children, onClick }) => (
    <div className="app-card-container w-64 h-80">
      <div 
          onClick={onClick}
          className="app-card group w-full h-full bg-white/70 dark:bg-gray-900/50 backdrop-blur-md rounded-2xl border border-gray-200/80 dark:border-gray-700/80 flex flex-col items-center justify-center cursor-pointer p-4"
      >
        <div className="flex-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          {children}
        </div>
        <div className="text-center relative z-10">
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 tracking-wide">{title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
        </div>
      </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onShowHseApp, onShowAdminPanel, theme, onThemeChange, onUpdateUser }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
  const [companyLogo, setCompanyLogo] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const storedLogo = localStorage.getItem('company_logo');
    if (storedLogo) {
      setCompanyLogo(storedLogo);
    }
  }, []);

  const handleLogoUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setCompanyLogo(base64String);
        localStorage.setItem('company_logo', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-transparent text-gray-800 dark:text-gray-200">
      <header className="bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm p-4 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
                {user.profilePicture ? (
                    <img src={user.profilePicture} alt="Profile" className="w-12 h-12 rounded-full object-cover border-2 border-green-500" />
                ) : (
                    <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center border-2 border-gray-400">
                        <ProfileIcon className="w-6 h-6 text-gray-500" />
                    </div>
                )}
                <div>
                    <h1 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                        Welcome, <span className="text-green-600 dark:text-green-400 font-bold tracking-wider">{user.name}</span>!
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {user.department}
                      {user.employeeId && ` | ID: ${user.employeeId}`}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <button title="Edit Profile" onClick={() => setIsProfileOpen(true)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><ProfileIcon className="w-6 h-6 text-gray-600 dark:text-gray-400" /></button>
                <button title="Settings" onClick={() => setIsSettingsOpen(true)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><SettingsIcon className="w-6 h-6 text-gray-600 dark:text-gray-400" /></button>
                <button title="Instructions" onClick={() => setIsInstructionsOpen(true)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><InfoIcon className="w-6 h-6 text-gray-600 dark:text-gray-400" /></button>
                
                <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mx-2"></div>

                <button
                    onClick={onLogout}
                    className="px-4 py-2 bg-white/50 dark:bg-gray-800/50 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 font-semibold rounded-md hover:bg-white/80 dark:hover:bg-gray-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-green-500 transition-all duration-200"
                >
                    Logout
                </button>
            </div>
        </div>
      </header>
      <main className="flex-1 flex flex-col p-8">
        {/* Top section with titles and logo */}
        <div className="flex justify-between items-center mb-12">
            <div className="text-left w-1/3">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 tracking-tight">STATE COMPANY FOR OIL PROJECTS</h2>
                <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">SCOP</p>
            </div>
            
            <div className="relative group flex-shrink-0">
                <div className="w-32 h-32 rounded-full bg-gray-200/50 dark:bg-gray-700/50 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-lg p-1">
                    {companyLogo ? (
                        <img src={companyLogo} alt="Company Logo" className="w-full h-full rounded-full object-cover" />
                    ) : (
                        <span className="text-gray-500 dark:text-gray-400 text-center text-sm p-2">Company Logo</span>
                    )}
                </div>
                {user.username === 'OMAR QASIM' && (
                    <>
                        <button
                            onClick={handleLogoUploadClick}
                            className="absolute top-0 right-0 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full p-2 shadow-md hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Change company logo"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                            </svg>
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </>
                )}
            </div>

            <div className="text-right w-1/3">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">HSE Department</h2>
                <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Safety and Risk Management Division</p>
            </div>
        </div>

        {/* Bottom section */}
        <div className="flex-1 flex flex-col items-center justify-start text-center">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2 tracking-tight">Application Dashboard</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-12">Select an application to launch</p>
            <div className="flex flex-wrap justify-center gap-12">
                <AppCard 
                    title="HSE Observation"
                    description="Observations & Alerts"
                    onClick={onShowHseApp}
                >
                  <HseIcon3D />
                </AppCard>

                {user.username === 'OMAR QASIM' && (
                    <AppCard 
                        title="Admin Panel"
                        description="User Management Log"
                        onClick={onShowAdminPanel}
                    >
                        <div className="p-6 bg-gray-200/60 rounded-full border border-gray-300 group-hover:bg-green-500/20 group-hover:border-green-400 transition-all duration-300">
                          <AdminIcon className="w-16 h-16 text-gray-600 group-hover:text-green-700 transition-all duration-300" />
                        </div>
                    </AppCard>
                )}
            </div>
        </div>
      </main>

        <Modal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} title="Settings">
            <SettingsPanel currentTheme={theme} onThemeChange={onThemeChange} />
        </Modal>
        <Modal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} title="Edit Profile">
            <ProfileEditor user={user} onUpdateUser={onUpdateUser} onClose={() => setIsProfileOpen(false)} />
        </Modal>
        <Modal isOpen={isInstructionsOpen} onClose={() => setIsInstructionsOpen(false)} title="Instructions">
            <InstructionsPanel />
        </Modal>
    </div>
  );
};

export default Dashboard;