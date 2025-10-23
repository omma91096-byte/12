

import React, { useState } from 'react';
import { Observation } from '../types';
import ObservationStep1 from './ObservationStep1';
import ObservationStep2 from './ObservationStep2';
import BackIcon from './icons/BackIcon';

interface ObservationFormProps {
  onAddObservation: (observation: Observation) => void;
  onBack: () => void;
}

const ObservationForm: React.FC<ObservationFormProps> = ({ onAddObservation, onBack }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<Observation>>({
    date: new Date().toISOString().slice(0, 16), // Default to now
    status: 'Open',
  });

  const handleNext = (data: Partial<Observation>) => {
    setFormData(prev => ({ ...prev, ...data }));
    setStep(2);
  };

  const handleBackFromStep2 = () => {
    setStep(1);
  };
  
  const handleSave = (finalData: Partial<Observation>) => {
    const newObservation: Observation = {
      ...formData,
      ...finalData,
      obs_id: `OBS-${Date.now()}`,
      // FIX: Ensure required fields are properly sourced and typed, preserving AI-generated content.
      // The previous implementation was incorrectly overwriting AI data from `finalData` with empty strings.
      location: formData.location || '',
      date: formData.date || '',
      subject: finalData.subject || '', // Correctly pull from finalData (Step 2)
      description: finalData.description || '', // Correctly pull from finalData (Step 2)
      proposed_corrective_action: finalData.proposed_corrective_action || '', // Correctly pull from finalData (Step 2)
      reported_by: formData.reported_by || '', // Pull from formData (Step 1)
      status: 'Open',
    };
    onAddObservation(newObservation);
  };

  return (
    <div className="max-w-4xl mx-auto p-8 rounded-xl text-gray-800">
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">إدخال بيانات المخالفة</h1>
            <p className="text-gray-500">
                {step === 1 ? 'Step 1: Enter observation details.' : 'Step 2: Upload image and perform risk analysis.'}
            </p>
        </div>
        <button
          onClick={onBack}
          className="flex items-center px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300 transition-all duration-200 border border-gray-300"
        >
          <BackIcon className="w-5 h-5 mr-2" />
          Go Back
        </button>
      </div>
      
      {step === 1 && <ObservationStep1 onNext={handleNext} initialData={formData} />}
      {step === 2 && <ObservationStep2 onSave={handleSave} onBack={handleBackFromStep2} />}
    </div>
  );
};

export default ObservationForm;