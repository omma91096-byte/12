import React, { useState, useEffect } from 'react';
// FIX: Added RiskLevel to imports to be used in risk calculation.
import { Observation, HseAnalysisResult, RiskLevel } from '../types';
import { analyzeImageAndGenerateReport } from '../services/geminiService';
import RiskMatrix from './RiskMatrix';
import Spinner from './Spinner';

interface ObservationStep2Props {
  onSave: (data: Partial<Observation>) => void;
  onBack: () => void;
}

const InputField: React.FC<{
    label: string;
    id: keyof Observation;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    required?: boolean;
    isTextArea?: boolean;
    disabled?: boolean;
  }> = ({ label, id, value, onChange, required = false, isTextArea = false, disabled = false }) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {isTextArea ? (
        <textarea
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          rows={3}
          className="w-full px-3 py-2 bg-gray-50 text-gray-900 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 disabled:bg-gray-200"
          required={required}
          disabled={disabled}
        />
      ) : (
        <input
          type="text"
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          className="w-full px-3 py-2 bg-gray-50 text-gray-900 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 disabled:bg-gray-200"
          required={required}
          disabled={disabled}
        />
      )}
    </div>
);


const ObservationStep2: React.FC<ObservationStep2Props> = ({ onSave, onBack }) => {
  const [data, setData] = useState<Partial<Observation>>({
    subject: '',
    description: '',
    proposed_corrective_action: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<HseAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const performAnalysis = async () => {
        if (!imageBase64 || !imageFile) return;

        setIsLoading(true);
        setError(null);
        setAnalysisResult(null);
        setData(prev => ({
            ...prev,
            subject: 'جارٍ التحليل...',
            description: 'يقوم الذكاء الاصطناعي بتحليل الصورة الآن...',
            proposed_corrective_action: 'سيتم اقتراح خطة عمل بعد التحليل...'
        }));

        try {
            const result = await analyzeImageAndGenerateReport(imageBase64, imageFile.type);
            const { subject, description, proposed_corrective_action, ...analysisData } = result;
            
            // FIX: Calculate risk level and create a complete analysis object.
            const score = analysisData.likelihood * analysisData.severity;
            const getRiskLevel = (score: number): RiskLevel => {
                if (score >= 16) return RiskLevel.Extreme;
                if (score >= 11) return RiskLevel.High;
                if (score >= 6) return RiskLevel.Medium;
                return RiskLevel.Low;
            };

            const fullAnalysis: HseAnalysisResult = {
                ...analysisData,
                risk_level: getRiskLevel(score),
            };

            setAnalysisResult(fullAnalysis);
            setData(prev => ({
                ...prev,
                subject,
                description,
                proposed_corrective_action
            }));

        } catch (err) {
            setError('فشل التحليل. يرجى وصف المشكلة يدويًا.');
            console.error(err);
            setData(prev => ({
                ...prev,
                subject: '',
                description: '',
                proposed_corrective_action: ''
            }));
        } finally {
            setIsLoading(false);
        }
    };

    performAnalysis();
  }, [imageBase64, imageFile]);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setImageBase64(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    // FIX: Assert the type of the new object to match the state's type.
    setData(prev => ({ ...prev, [name]: value } as Partial<Observation>));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalData: Partial<Observation> = {
      ...data,
      analysis: analysisResult || undefined,
      image_base64: imageBase64 || undefined,
      image_mime_type: imageFile?.type || undefined,
    };
    onSave(finalData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 relative text-gray-800 p-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image *</label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
                {imageBase64 ? (
                    <img src={`data:${imageFile?.type};base64,${imageBase64}`} alt="preview" className="mx-auto h-48 w-auto rounded-md"/>
                ) : (
                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                )}
                <div className="flex text-sm text-gray-500">
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-green-600 hover:text-green-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-green-500">
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" required />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
            </div>
        </div>
      </div>
      
      {error && <p className="text-red-600 text-center font-semibold">{error}</p>}

      <InputField label="الموضوع (Subject)" id="subject" value={data.subject || ''} onChange={handleChange} required disabled={isLoading} />
      <InputField label="وصف المخالفة (Description)" id="description" value={data.description || ''} onChange={handleChange} isTextArea required disabled={isLoading} />
      
      {analysisResult && (
        <div className="p-6 bg-green-50/50 border border-green-200 rounded-lg space-y-4 animate-fade-in">
          <h2 className="text-xl font-bold text-gray-800">AI Analysis Result</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
            <div>
              <p><strong>Hazard Type:</strong> <span className="text-green-700 font-semibold">{analysisResult.hazard_type}</span></p>
              <p><strong>Visible Issues:</strong> {analysisResult.visible_issues.join(', ')}</p>
              <p><strong>Possible Causes:</strong> {analysisResult.possible_causes}</p>
              <p><strong>Immediate Actions:</strong> {analysisResult.immediate_actions}</p>
              <p><strong>Standards:</strong> {analysisResult.standards_refs}</p>
            </div>
            <RiskMatrix likelihood={analysisResult.likelihood} severity={analysisResult.severity} />
          </div>
        </div>
      )}

      <InputField label="إجراءات التصحيح المقترحة (Proposed Corrective Action)" id="proposed_corrective_action" value={data.proposed_corrective_action || ''} onChange={handleChange} isTextArea required disabled={isLoading} />

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300 transition-all duration-200 border border-gray-300"
        >
          ← Back
        </button>
        <button
          type="submit"
          disabled={isLoading || !analysisResult}
          className="px-6 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-green-500 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Save Observation
        </button>
      </div>
    </form>
  );
};

export default ObservationStep2;