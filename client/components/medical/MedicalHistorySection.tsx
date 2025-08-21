import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FileText } from "lucide-react";

interface MedicalHistoryData {
  allergies: boolean;
  allergiesDetails: string;
  disabilities: boolean;
  disabilitiesDetails: string;
  familyHistory: boolean;
  familyHistoryDetails: string;
  pastIllness: boolean;
  pastIllnessDetails: string;
  currentMedications: boolean;
  currentMedicationsDetails: string;
}

interface MedicalHistorySectionProps {
  data: MedicalHistoryData;
  onChange: (field: keyof MedicalHistoryData, value: string | boolean) => void;
}

export default function MedicalHistorySection({
  data,
  onChange
}: MedicalHistorySectionProps) {
  const sections = [
    {
      id: "allergies",
      question: "Do you have any known allergies?",
      hasData: data.allergies,
      detailsField: "allergiesDetails" as keyof MedicalHistoryData,
      detailsValue: data.allergiesDetails,
      placeholder: "List known allergies (medications, foods, environmental)...",
      inputType: "input"
    },
    {
      id: "disabilities",
      question: "Do you have any disabilities or physical limitations?",
      hasData: data.disabilities,
      detailsField: "disabilitiesDetails" as keyof MedicalHistoryData,
      detailsValue: data.disabilitiesDetails,
      placeholder: "Describe disabilities or physical limitations...",
      inputType: "textarea"
    },
    {
      id: "familyHistory",
      question: "Is there any relevant family medical history?",
      hasData: data.familyHistory,
      detailsField: "familyHistoryDetails" as keyof MedicalHistoryData,
      detailsValue: data.familyHistoryDetails,
      placeholder: "Describe family medical history (heart disease, diabetes, cancer, etc.)...",
      inputType: "textarea"
    },
    {
      id: "pastIllness",
      question: "Have you had any past illnesses or surgeries?",
      hasData: data.pastIllness,
      detailsField: "pastIllnessDetails" as keyof MedicalHistoryData,
      detailsValue: data.pastIllnessDetails,
      placeholder: "Describe past illnesses, surgeries, or hospitalizations...",
      inputType: "textarea"
    },
    {
      id: "currentMedications",
      question: "Are you currently taking any medications?",
      hasData: data.currentMedications,
      detailsField: "currentMedicationsDetails" as keyof MedicalHistoryData,
      detailsValue: data.currentMedicationsDetails,
      placeholder: "List current medications and dosage (e.g., Aspirin 81mg daily)...",
      inputType: "textarea"
    }
  ];

  const handleYesNoChange = (field: keyof MedicalHistoryData, value: boolean) => {
    onChange(field, value);
    // Clear details when switching to "No"
    if (!value) {
      const detailsField = field.replace(/([A-Z])/g, '$1').toLowerCase() + 'Details';
      onChange(detailsField as keyof MedicalHistoryData, '');
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-trust-800 mb-4 flex items-center">
        <FileText className="w-5 h-5 mr-2" />
        Medical History
      </h3>
      
      <div className="space-y-6">
        {sections.map((section) => (
          <div key={section.id} className="space-y-3">
            {/* Question and Yes/No Toggle */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
              <Label className="text-sm font-medium text-trust-700 flex-1">
                {section.question}
              </Label>
              
              {/* Yes/No Radio Buttons */}
              <div className="flex items-center space-x-6 bg-gray-50 p-2 rounded-lg">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name={section.id}
                    checked={!section.hasData}
                    onChange={() => handleYesNoChange(section.id as keyof MedicalHistoryData, false)}
                    className="w-4 h-4 text-health-600 border-gray-300 focus:ring-health-500"
                  />
                  <span className="ml-2 text-sm font-medium text-trust-700">No</span>
                </label>
                
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name={section.id}
                    checked={section.hasData}
                    onChange={() => handleYesNoChange(section.id as keyof MedicalHistoryData, true)}
                    className="w-4 h-4 text-health-600 border-gray-300 focus:ring-health-500"
                  />
                  <span className="ml-2 text-sm font-medium text-trust-700">Yes</span>
                </label>
              </div>
            </div>

            {/* Conditional Input Field */}
            {section.hasData && (
              <div className="ml-0 md:ml-4 transition-all duration-200 ease-in-out">
                {section.inputType === "textarea" ? (
                  <Textarea
                    value={section.detailsValue}
                    onChange={(e) => onChange(section.detailsField, e.target.value)}
                    placeholder={section.placeholder}
                    rows={3}
                    className="w-full resize-none focus:ring-2 focus:ring-health-500 focus:border-health-500"
                  />
                ) : (
                  <Input
                    value={section.detailsValue}
                    onChange={(e) => onChange(section.detailsField, e.target.value)}
                    placeholder={section.placeholder}
                    className="w-full focus:ring-2 focus:ring-health-500 focus:border-health-500"
                  />
                )}
              </div>
            )}
          </div>
        ))}

        {/* Medical History Summary */}
        {Object.entries(data).some(([key, value]) => 
          key.endsWith('Details') && value && typeof value === 'string' && value.trim() !== ''
        ) && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h4 className="text-sm font-semibold text-green-800 mb-2">Medical History Summary:</h4>
            <div className="space-y-1 text-sm text-green-700">
              {data.allergies && data.allergiesDetails && (
                <p><strong>Allergies:</strong> {data.allergiesDetails}</p>
              )}
              {data.disabilities && data.disabilitiesDetails && (
                <p><strong>Disabilities:</strong> {data.disabilitiesDetails}</p>
              )}
              {data.familyHistory && data.familyHistoryDetails && (
                <p><strong>Family History:</strong> {data.familyHistoryDetails}</p>
              )}
              {data.pastIllness && data.pastIllnessDetails && (
                <p><strong>Past Illness:</strong> {data.pastIllnessDetails}</p>
              )}
              {data.currentMedications && data.currentMedicationsDetails && (
                <p><strong>Current Medications:</strong> {data.currentMedicationsDetails}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
