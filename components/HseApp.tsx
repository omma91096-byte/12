import React, { useState, useCallback } from 'react';
import { Page, Observation } from '../types';
import ObservationForm from './ObservationForm';
import LogTable from './LogTable';
import HazardAlertForm from './HazardAlertForm';
import ProfessionalObservationIcon from './icons/ProfessionalObservationIcon';
import ProfessionalLogIcon from './icons/ProfessionalLogIcon';
import ProfessionalAlertIcon from './icons/ProfessionalAlertIcon';
import BackIcon from './icons/BackIcon';
import AnimatedBackground from './AnimatedBackground';

interface HseAppProps {
    onBackToDashboard: () => void;
    observations: Observation[];
    onUpdateObservations: (newObservations: Observation[]) => void;
}

const navItems = [
    { page: Page.Observation, label: 'New Observation', description: 'Log a new safety concern.', icon: <ProfessionalObservationIcon className="w-16 h-16" />, color: 'green' },
    { page: Page.Log, label: 'Action tracking record', description: 'Review all recorded observations.', icon: <ProfessionalLogIcon className="w-16 h-16" />, color: 'green' },
    { page: Page.HazardAlert, label: 'HAZARD ALERT', description: 'Generate a formal hazard alert.', icon: <ProfessionalAlertIcon className="w-16 h-16" />, color: 'red' },
];

const NavCard: React.FC<{
  item: typeof navItems[0];
  onClick: () => void;
  style: React.CSSProperties;
}> = ({ item, onClick, style }) => {
    const colorClasses = {
        green: {
            border: 'hover:border-green-400',
        },
        red: {
            border: 'hover:border-red-400',
        }
    };
    const selectedColor = colorClasses[item.color] || colorClasses.green;

    return (
        <div
            style={style}
            onClick={onClick}
            className={`
                group animate-card-fade-in
                relative w-64 h-80 p-6 rounded-2xl cursor-pointer
                bg-white/60 backdrop-blur-sm
                border border-gray-200
                flex flex-col items-center text-center
                transition-all duration-300 ease-in-out
                hover:bg-white/80 ${selectedColor.border} hover:-translate-y-2
            `}
        >
            <div className={`absolute -top-1 -left-1 -right-1 -bottom-1 bg-gradient-to-br from-white/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            <div className={`
                flex-grow flex items-center justify-center
                transition-transform duration-300 group-hover:scale-110
            `}>
                {item.icon}
            </div>
            <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-800">{item.label}</h3>
                <p className="text-gray-600 mt-1">{item.description}</p>
            </div>
        </div>
    );
};

const HseApp: React.FC<HseAppProps> = ({ onBackToDashboard, observations, onUpdateObservations }) => {
  const [activeView, setActiveView] = useState<Page | null>(null);

  const handleAddObservation = useCallback((newObservation: Observation) => {
    onUpdateObservations([...observations, newObservation]);
    setActiveView(Page.Log);
  }, [observations, onUpdateObservations]);

  const handleSelectView = (page: Page) => {
    setActiveView(page);
  };

  const handleGoBackToMenu = () => {
    setActiveView(null);
  };

  const renderContent = () => {
    if (!activeView) return null;
    
    const commonProps = { observations, onBack: handleGoBackToMenu };
    
    return (
        <div className="absolute inset-0 p-4 pt-20">
            <div className="w-full h-full max-w-6xl mx-auto bg-white/70 border border-gray-200 rounded-2xl shadow-2xl backdrop-blur-lg content-scrollbar overflow-y-auto">
              {activeView === Page.Observation && <ObservationForm onAddObservation={handleAddObservation} onBack={handleGoBackToMenu} />}
              {activeView === Page.Log && <LogTable {...commonProps} onNext={() => setActiveView(Page.HazardAlert)} />}
              {activeView === Page.HazardAlert && <HazardAlertForm {...commonProps} />}
            </div>
        </div>
    );
  };
  
  return (
    <div className="relative flex h-screen text-gray-800 overflow-hidden">
        <AnimatedBackground />
        {/* Persistent Header */}
        <header className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex justify-between items-center z-20">
            <button
              onClick={activeView ? handleGoBackToMenu : onBackToDashboard}
              className="flex items-center px-4 py-2 bg-white/80 text-gray-800 font-semibold rounded-lg hover:bg-white transition-colors duration-200 shadow-md border border-gray-200"
            >
              <BackIcon className="w-5 h-5 mr-2" />
              {activeView ? 'Back to Menu' : 'Dashboard'}
            </button>
        </header>

        {/* Main content area for transitions */}
        <main className="relative z-10 flex-1 flex items-center justify-center">
            {/* Navigation Hub */}
            <div 
                className={`
                    w-full h-full flex flex-col items-center justify-center p-4
                    transition-all duration-500 ease-in-out
                    ${activeView ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}
                `}
            >
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-800">HSE Observation Menu</h1>
                    <p className="mt-3 text-lg text-gray-500">Select an action to proceed.</p>
                </div>
                <div className="flex flex-wrap justify-center gap-8">
                    {navItems.map((item, index) => (
                        <NavCard 
                            key={item.page}
                            item={item} 
                            onClick={() => handleSelectView(item.page)}
                            style={{ animationDelay: `${index * 100}ms` }}
                        />
                    ))}
                </div>
            </div>

            {/* Content Panel Area */}
            <div 
                className={`
                    absolute inset-0
                    transition-all duration-500 ease-in-out
                    ${activeView ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'}
                `}
            >
               {renderContent()}
            </div>
        </main>
    </div>
  );
};

export default HseApp;