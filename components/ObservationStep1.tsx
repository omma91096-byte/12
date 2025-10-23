import React, { useState } from 'react';
import { Observation } from '../types';

interface ObservationStep1Props {
  onNext: (data: Partial<Observation>) => void;
  initialData: Partial<Observation>;
}

const InputField: React.FC<{
  label: string;
  id: keyof Observation | 'floor'; // Allow 'floor' as an id
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  type?: string;
  required?: boolean;
  isTextArea?: boolean;
  options?: string[];
}> = ({ label, id, value, onChange, type = 'text', required = false, isTextArea = false, options }) => (
  <div>
    <label htmlFor={id as string} className="block text-sm font-medium text-gray-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {isTextArea ? (
      <textarea
        id={id as string}
        name={id as string}
        value={value}
        onChange={onChange}
        rows={3}
        className="w-full px-3 py-2 bg-gray-50 text-gray-900 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
        required={required}
      />
    ) : options ? (
      <select
        id={id as string}
        name={id as string}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 bg-gray-50 text-gray-900 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
        required={required}
      >
        <option value="" disabled>Select an option</option>
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    ) : (
      <input
        type={type}
        id={id as string}
        name={id as string}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 bg-gray-50 text-gray-900 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
        required={required}
      />
    )}
  </div>
);


const ObservationStep1: React.FC<ObservationStep1Props> = ({ onNext, initialData }) => {
  const [data, setData] = useState<Partial<Observation & {floor: string}>>(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setData(prev => {
        let updatedValue: string;
        if (name === 'status') {
            updatedValue = value === 'مفتوحة' ? 'Open' : 'Closed';
        } else if (name === 'observation_type') {
            updatedValue = value === 'حالة غير آمنة' ? 'UNSAFE-CONDITION' : 'UNSAFE-ACT';
        } else {
            updatedValue = value;
        }

        // FIX: Assert the type of the new object to match the state's type.
        // This resolves downstream type errors related to computed property names.
        const newData = { ...prev, [name]: updatedValue } as Partial<Observation & {floor: string}>;
        if (name === 'location' && value !== 'مركز الشركة') {
            newData.floor = '';
        }
        return newData;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let finalLocation = data.location || '';
    if (data.location === 'مركز الشركة' && data.floor) {
        finalLocation = `${data.location} - ${data.floor}`;
    }
    
    // Create a new object for the next step, ensuring not to pass the temporary 'floor' property.
    const dataForNextStep: Partial<Observation> = { ...data, location: finalLocation };
    delete (dataForNextStep as Partial<{floor: string}>).floor;

    onNext(dataForNextStep);
  };
  
  const locationOptions = [
    "بناية الوزيرية A", 
    "بناية الوزيرية B", 
    "مركز الشركة",
    "هيئة مشاريع الشمال",
    "هيئة مشاريع الجنوب",
    "هيئة مشاريع الوسط",
    "هيئة مشاريع بغداد"
  ];
  const floorOptions = [
    "الطابق الأول", "الطابق الثاني", "الطابق الثالث", "الطابق الرابع", "الطابق الخامس",
    "الطابق السادس", "الطابق السابع", "الطابق الثامن", "الطابق التاسع"
  ];
  const activityTypes = ["Hot Work", "Confined Space", "Lifting", "Electrical", "Excavation", "Work at Height", "Scaffolding", "Housekeeping", "Cold work", "PPE", "Other activities"];
  const observationTypes = ["حالة غير آمنة", "تصرف غير آمن"]; // UNSAFE-CONDITION, UNSAFE-ACT
  const statusOptions = ["مفتوحة", "مغلقة"];

  const getObservationTypeDisplay = (type?: 'UNSAFE-CONDITION' | 'UNSAFE-ACT') => {
    if (type === 'UNSAFE-ACT') return 'تصرف غير آمن';
    if (type === 'UNSAFE-CONDITION') return 'حالة غير آمنة';
    return '';
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="الموقع (Location)" id="location" value={data.location || ''} onChange={handleChange} options={locationOptions} required />
        {data.location === 'مركز الشركة' && (
          <InputField label="الطابق (Floor)" id="floor" value={data.floor || ''} onChange={handleChange} options={floorOptions} required />
        )}
        <InputField label="التاريخ (Date/Time)" id="date" value={data.date || ''} onChange={handleChange} type="datetime-local" required />
        <InputField label="المبلِّغ (Reported By)" id="reported_by" value={data.reported_by || ''} onChange={handleChange} required />
        <InputField label="نوع النشاط (Activity Type)" id="activity_type" value={data.activity_type || ''} onChange={handleChange} options={activityTypes} />
        <InputField label="القسم/المشروع (Department/Project)" id="department" value={data.department || ''} onChange={handleChange} />
        <InputField 
          label="نوع الملاحظة (Observation Type)" 
          id="observation_type" 
          value={getObservationTypeDisplay(data.observation_type)} 
          onChange={handleChange} 
          options={observationTypes} 
          required 
        />
        <InputField 
          label="الحالة (Status)" 
          id="status" 
          value={data.status === 'Closed' ? 'مغلقة' : 'مفتوحة'} 
          onChange={handleChange} 
          options={statusOptions} 
          required 
        />
      </div>
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="px-6 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200"
        >
          Next →
        </button>
      </div>
    </form>
  );
};

export default ObservationStep1;