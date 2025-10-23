// FIX: Implemented Gemini service for AI-powered analysis and content generation.
import { GoogleGenAI, Type } from "@google/genai";
import { Observation } from "../types";

// FIX: Initialize GoogleGenAI client according to guidelines.
// Always use `new GoogleGenAI({apiKey: process.env.API_KEY});`.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Define the response schema for the HSE analysis.
const hseAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    subject: { type: Type.STRING, description: "A concise subject line for the observation report in Arabic." },
    description: { type: Type.STRING, description: "A detailed description of the observed hazard in Arabic." },
    hazard_type: { type: Type.STRING, description: "The category of the hazard (e.g., 'Work at Height', 'Electrical', 'Fire')." },
    visible_issues: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of specific visible safety issues." },
    possible_causes: { type: Type.STRING, description: "Likely root causes for the observed hazard." },
    immediate_actions: { type: Type.STRING, description: "Immediate actions to mitigate the risk." },
    proposed_corrective_action: { type: Type.STRING, description: "A long-term corrective action plan in Arabic." },
    standards_refs: { type: Type.STRING, description: "Reference to relevant safety standards (e.g., OSHA)." },
    likelihood: { type: Type.INTEGER, description: "An integer from 1 (rare) to 5 (almost certain) for risk likelihood." },
    severity: { type: Type.INTEGER, description: "An integer from 1 (minor) to 5 (catastrophic) for risk severity." },
    responsible_role: { type: Type.STRING, description: "The job role or department responsible for this corrective action (e.g., 'Site Supervisor', 'HSE Department') in Arabic." },
    possible_consequences: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of potential injuries or losses as bullet points in Arabic." },
  },
  required: [
    "subject", "description", "hazard_type", "visible_issues", "possible_causes", 
    "immediate_actions", "proposed_corrective_action", "standards_refs", "likelihood", "severity", "responsible_role", "possible_consequences"
  ]
};

/**
 * Analyzes an image for HSE issues and generates a report.
 * @param imageBase64 The base64 encoded image string.
 * @param imageMimeType The MIME type of the image.
 * @returns A promise that resolves to the analysis result.
 */
export const analyzeImageAndGenerateReport = async (
  imageBase64: string,
  imageMimeType: string
): Promise<any> => { // Returns a dynamic object matching the schema
  const imagePart = {
    inlineData: {
      data: imageBase64,
      mimeType: imageMimeType,
    },
  };

  const textPart = {
    text: `Analyze this image from an industrial/construction site for Health, Safety, and Environment (HSE) violations. Your analysis must be professional, precise, and aligned with international standards such as NEBOSH, IOSH, OSHA, ISO 45001, NFPA, and IEC.

    Provide a detailed analysis in JSON format. The response for 'subject', 'description', 'proposed_corrective_action', 'responsible_role', and 'possible_consequences' must be in formal Arabic, as if written by a certified HSE professional.

    - subject: A professional and concise subject line for the observation report in Arabic, clearly stating the primary hazard. (e.g., 'Unsafe Work at Height without Proper Fall Protection').
    - description: A concise, clear, and professional description of the observed hazard in formal Arabic, adhering to the reporting style of standards like NEBOSH, IOSH, OSHA, ISO 45001, NFPA, and IEC. Clearly state the non-compliance, the immediate risks, and the context, referencing key elements from the image.
    - hazard_type: The category of the hazard (e.g., 'Work at Height', 'Electrical Safety', 'Fire Prevention', 'Chemical Handling', 'Mechanical Hazard').
    - visible_issues: A list of specific, observable safety issues from the image.
    - possible_causes: Likely root causes for the observed hazard, considering human factors, equipment, and management systems.
    - immediate_actions: Critical immediate actions required to mitigate the risk and prevent harm.
    - proposed_corrective_action: A concise, clear, and professional long-term corrective action plan in formal Arabic, adhering to the language of standards like NEBOSH, IOSH, OSHA, ISO 45001, NFPA, and IEC. This plan must be structured, actionable, and based on the hierarchy of controls (Elimination, Substitution, Engineering, Administrative, PPE).
    - possible_consequences: A list of potential injuries, illnesses, or losses as bullet points in Arabic, based on a realistic risk assessment.
    - standards_refs: Reference to relevant international safety standards (e.g., 'ISO 45001: Clause 8.1.2', 'NEBOSH IGC: Element 5', 'OSHA 1926.501').
    - likelihood: An integer from 1 (rare) to 5 (almost certain) for risk likelihood.
    - severity: An integer from 1 (minor) to 5 (catastrophic) for risk severity.
    - responsible_role: The specific job role or department responsible for implementing the corrective action (e.g., 'Site Supervisor', 'HSE Department', 'Maintenance Team') in Arabic.`
  };

  // FIX: Use the correct method to generate content with a model name.
  // DO NOT define the model first. Use `ai.models.generateContent`.
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts: [imagePart, textPart] },
    config: {
        responseMimeType: "application/json",
        responseSchema: hseAnalysisSchema,
    }
  });

  // FIX: Directly access the .text property for the response.
  const resultJson = response.text;
  const result = JSON.parse(resultJson);

  return result;
};


// Define the response schema for the standards-based Hazard Alert.
const standardsBasedAlertSchema = {
    type: Type.OBJECT,
    properties: {
        subject: { type: Type.STRING, description: "A concise and clear subject line (3-10 words) in Arabic." },
        observation_description: { type: Type.STRING, description: "A precise description of the situation (2-4 lines) showing non-compliance and immediate risks, in Arabic." },
        potential_consequences: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of 2-5 bullet points detailing potential outcomes for people, property, or the environment, in Arabic." },
        corrective_preventive_action: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of actions ordered by the hierarchy of controls (Elimination, Substitution, Engineering, Administrative, PPE), in Arabic. Each item should be actionable and specific." },
        references: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of genuine, non-fabricated references in the format 'Standard Name (Section/Topic)' if certain (e.g., 'OSHA 29 CFR 1910 (Electrical - LOTO)')." },
        notes: { type: Type.STRING, description: "A short note if there's uncertainty about a specific clause number, stating 'General reference' without a number, in Arabic." }
    },
    required: ["subject", "observation_description", "potential_consequences", "corrective_preventive_action", "references", "notes"]
};

/**
 * Generates standards-aware content for a Hazard Alert based on an observation.
 * @param observation The observation object containing analysis and image data.
 * @returns A promise that resolves to the standards-compliant alert details.
 */
export const generateStandardsBasedAlert = async (observation: Observation): Promise<any> => {
    if (!observation.analysis || !observation.image_base64 || !observation.image_mime_type) {
        throw new Error("Observation is missing required data for standards-based analysis.");
    }
    const { analysis, location } = observation;

    // FIX: Corrected the prompt to request Arabic values, not keys, to align with the response schema and prevent API errors.
    const prompt = `Based on the following observation data (Location: ${location}, Hazard Type: ${analysis.hazard_type}, Likelihood: ${analysis.likelihood}, Severity: ${analysis.severity}, Risk Level: ${analysis.risk_level}), and the associated image, generate texts that comply with international standards (OSHA, IOSH, NEBOSH, ISO 45001, NFPA) without exaggeration or unverified claims.
    Provide the entire response in JSON format. All textual content and descriptions must be in Arabic.

    - "subject": A concise and clear subject line (3-10 words).
    - "observation_description": A precise description of the situation (2-4 lines) showing non-compliance and immediate risks.
    - "potential_consequences": An array of 2-5 bullet points detailing potential outcomes for people, property, or the environment.
    - "corrective_preventive_action": An array of actions ordered by the hierarchy of controls: Elimination, Substitution, Engineering, Administrative, PPE. Make each item actionable and specific (who, what, how, where).
    - "references": An array of genuine, non-fabricated references in the format 'Standard Name (Section/Topic)' if certain (e.g., "OSHA 29 CFR 1910 (Electrical - LOTO)" or "ISO 45001 (Hazard Identification)").
    - "notes": A short note if there's uncertainty about a specific clause number—write "General reference" without a number.

    Important Constraints:
    - Do not invent clause numbers. If unsure of a specific clause, just mention the standard name or topic ("General reference").
    - Link actions to the risk level: Extreme/High risk requires temporary work stoppage, isolation, permits, and verification before resuming.
    - Use formal and direct language without verbosity.`;

    const imagePart = {
        inlineData: {
            data: observation.image_base64,
            mimeType: observation.image_mime_type,
        },
    };

    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
        config: {
            responseMimeType: "application/json",
            responseSchema: standardsBasedAlertSchema,
        }
    });

    const resultJson = response.text;
    return JSON.parse(resultJson);
};