import React, { useState, useMemo } from 'react';
import { Observation, HazardAlert, RiskLevel } from '../types';
import { generateStandardsBasedAlert } from '../services/geminiService';
import Spinner from './Spinner';
import BackIcon from './icons/BackIcon';

interface HazardAlertFormProps {
  observations: Observation[];
  onBack: () => void;
}

// FIX: Replaced the large, error-prone JPEG base64 string with a lightweight, reliable SVG data URI.
// This resolves the image loading error and improves performance.
const logoSvg = `<svg width="200" height="90" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 90">
    <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:rgb(0,100,0);stop-opacity:1" />
            <stop offset="100%" style="stop-color:rgb(0,50,0);stop-opacity:1" />
        </linearGradient>
    </defs>
    <path d="M10 10 L50 45 L10 80" stroke="url(#grad1)" stroke-width="4" fill="none"/>
    <path d="M55 10 L95 45 L55 80" stroke="url(#grad1)" stroke-width="4" fill="none"/>
    <text x="110" y="55" font-family="Arial, sans-serif" font-size="30" fill="#333" font-weight="bold">SCOP</text>
</svg>`;
const logoBase64 = `data:image/svg+xml;base64,${btoa(logoSvg)}`;


// A helper function to format the date
const formatDate = (dateString: string) => new Date(dateString).toLocaleString();

const HazardAlertForm: React.FC<HazardAlertFormProps> = ({ observations, onBack }) => {
  const [selectedObsId, setSelectedObsId] = useState<string>('');
  const [hazardAlert, setHazardAlert] = useState<Partial<HazardAlert> | null>(null);
  const [selectedObservation, setSelectedObservation] = useState<Observation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const eligibleObservations = useMemo(() => 
    observations.filter(obs => obs.analysis), 
    [observations]
  );

  const handleGenerateAlert = async () => {
    if (!selectedObsId) {
      setError("Please select an observation first.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setHazardAlert(null);
    setSelectedObservation(null);

    const obsToProcess = eligibleObservations.find(obs => obs.obs_id === selectedObsId);
    if (!obsToProcess) {
        setError("Selected observation not found.");
        setIsLoading(false);
        return;
    }

    try {
      const result = await generateStandardsBasedAlert(obsToProcess);
      
      const alertData: Partial<HazardAlert> = {
          report_id: `HA-${Date.now()}`,
          datetime: new Date().toISOString(),
          location: obsToProcess.location,
          subject: result.subject,
          risk: {
            likelihood: obsToProcess.analysis!.likelihood,
            severity: obsToProcess.analysis!.severity,
            score: obsToProcess.analysis!.likelihood * obsToProcess.analysis!.severity,
            level: obsToProcess.analysis!.risk_level,
          },
          observation_text: result.observation_description,
          possible_consequences: result.potential_consequences,
          requirements: {
              corrective_preventive_action: result.corrective_preventive_action,
              responsible_role: obsToProcess.analysis!.responsible_role,
              due_date: "TBD", // Placeholder
          },
          references: result.references.concat(result.notes ? [result.notes] : []),
          image_base64: obsToProcess.image_base64,
          image_mime_type: obsToProcess.image_mime_type,
      };

      setHazardAlert(alertData);
      setSelectedObservation(obsToProcess);

    } catch (err) {
      setError("Failed to generate hazard alert. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const createPdf = async () => {
    const { jsPDF } = (window as any).jspdf;
    const html2canvas = (window as any).html2canvas;

    const content = document.getElementById('alert-content');
    if (!content) {
        console.error("Alert content element not found!");
        setError("Could not find content to generate PDF.");
        return null;
    }

    try {
        const canvas = await html2canvas(content, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
        const imgData = canvas.toDataURL('image/png');
        
        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'pt',
            format: 'a4',
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = imgWidth / imgHeight;

        let finalImgHeight = pdfWidth / ratio;
        let finalImgWidth = pdfWidth;
        
        if (finalImgHeight > pdfHeight) {
            finalImgHeight = pdfHeight;
            finalImgWidth = finalImgHeight * ratio;
        }

        const xOffset = (pdfWidth - finalImgWidth) / 2;
        
        pdf.addImage(imgData, 'PNG', xOffset, 0, finalImgWidth, finalImgHeight);
        return pdf;

    } catch (error) {
        console.error("Error generating PDF:", error);
        setError("Failed to generate PDF. Please check the console for details.");
        return null;
    }
  };

  const handleDownloadPdf = async () => {
    if (!hazardAlert || !selectedObsId) return;

    setIsDownloading(true);
    setError(null);
    try {
        const pdf = await createPdf();
        if (pdf) {
            pdf.save(`HAZARD_ALERT_${hazardAlert.report_id}.pdf`);
        }
    } catch (error) {
        console.error("Error downloading PDF:", error);
        setError("Failed to download PDF.");
    } finally {
        setIsDownloading(false);
    }
  };


  return (
    <div className="max-w-4xl mx-auto p-6 text-gray-800">
        <div className="flex justify-between items-center mb-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Hazard Alert Generation</h1>
                <p className="text-gray-500">Select an observation to generate a standards-compliant hazard alert.</p>
            </div>
             <button
                onClick={onBack}
                className="flex items-center px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300 transition-all duration-200 border border-gray-300"
            >
                <BackIcon className="w-5 h-5 mr-2" />
                Go Back
            </button>
        </div>

        <div className="flex items-center space-x-4 mb-6">
            <select
                value={selectedObsId}
                onChange={(e) => setSelectedObsId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 bg-white text-gray-900"
                disabled={isLoading || isDownloading}
            >
                <option value="">-- Select an Observation --</option>
                {eligibleObservations.map(obs => {
                    const originalIndex = observations.findIndex(o => o.obs_id === obs.obs_id);
                    const displayId = `HSE-HAZ-${String(originalIndex + 1).padStart(4, '0')}`;
                    return (
                        <option key={obs.obs_id} value={obs.obs_id}>
                            {displayId} - {obs.subject}
                        </option>
                    );
                })}
            </select>
            <button
                onClick={handleGenerateAlert}
                disabled={!selectedObsId || isLoading || isDownloading}
                className="px-6 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200 disabled:bg-gray-400 flex items-center justify-center"
                style={{ minWidth: '150px' }}
            >
                {isLoading ? <Spinner /> : 'Generate Alert'}
            </button>
        </div>
        
        {error && <p className="text-red-600 text-center font-semibold mb-4">{error}</p>}

        {hazardAlert && (
             <div className="mt-8 animate-fade-in">
                <div className="flex justify-end gap-4 mb-4">
                    <button
                        onClick={handleDownloadPdf}
                        disabled={isDownloading}
                        className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 flex items-center justify-center disabled:bg-gray-400"
                        style={{ minWidth: '180px' }}
                    >
                        {isDownloading ? <Spinner /> : 'Download PDF'}
                    </button>
                </div>
                <div id="alert-content" className="p-4 bg-white text-black">
                    {/* Header from SCOP image */}
                    <div className="border-[3px] border-black mb-4">
                        <div className="flex divide-x-2 divide-black">
                            <div className="w-1/4 p-2 flex items-center justify-center">
                                <img src={logoBase64} alt="SCOP Logo" className="h-24 object-contain" />
                            </div>
                            <div className="w-1/2 p-2 flex flex-col items-center justify-center text-center">
                                <h2 className="text-xl font-bold uppercase text-red-800">Hazard Alert</h2>
                                <p className="font-bold mt-2">Rev: 1</p>
                            </div>
                            <div className="w-1/4 p-2 flex flex-col items-center justify-center text-center">
                                <p className="font-bold text-sm">STATE COMPANY FOR OIL PROJECTS</p>
                                <p className="font-bold text-sm mt-2">HSE DEPARTMENT</p>
                            </div>
                        </div>
                    </div>

                    {/* Body from Evergy template */}
                    <div className="space-y-4">
                        <div className="flex justify-end items-center">
                             <div className="border border-black p-2 text-sm">
                                <span className="font-bold">Distribution Date</span>
                                <p>{new Date(hazardAlert.datetime!).toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="w-1/3 space-y-2">
                                <div className="border border-gray-400 p-2">
                                    <label className="text-xs font-bold">ID</label>
                                    <p className="text-sm">{hazardAlert.report_id}</p>
                                </div>
                                <div className="border border-gray-400 p-2">
                                    <label className="text-xs font-bold">DATE &amp; time</label>
                                    <p className="text-sm">{new Date(hazardAlert.datetime!).toLocaleString()}</p>
                                </div>
                                <div className="border border-gray-400 p-2">
                                    <label className="text-xs font-bold">Area / Department</label>
                                    <p className="text-sm">{selectedObservation?.department || 'N/A'}</p>
                                </div>
                            </div>
                            <div className="w-2/3 border border-gray-400 p-2 min-h-[120px]">
                                <h3 className="font-bold">What happened?¹</h3>
                                <p className="mt-1 text-sm">{hazardAlert.observation_text}</p>
                            </div>
                        </div>
                        
                        {hazardAlert.image_base64 && (
                            <div className="border-4 border-gray-400 p-1 flex justify-center items-center bg-gray-100 h-80">
                                <img 
                                    src={`data:${hazardAlert.image_mime_type};base64,${hazardAlert.image_base64}`} 
                                    alt="Observation"
                                    className="max-w-full max-h-full object-contain"
                                />
                            </div>
                        )}

                        <div className="border border-gray-400 p-2 min-h-[120px]">
                            <h3 className="font-bold">What were the immediate corrective actions?</h3>
                            <ul className="list-disc list-inside mt-1 text-sm space-y-1">
                                {hazardAlert.requirements?.corrective_preventive_action?.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="flex justify-between text-xs pt-2">
                            <p>¹ Completed investigations may be viewed in SURF Admin or SURF Search</p>
                            <p>Internal Use Only</p>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default HazardAlertForm;