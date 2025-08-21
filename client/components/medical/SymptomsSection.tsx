import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Heart } from "lucide-react";

interface SymptomData {
  [key: string]: string;
}

interface SymptomsSectionProps {
  symptoms: SymptomData;
  otherSymptoms: string;
  onSymptomChange: (symptom: string, severity: string) => void;
  onOtherSymptomsChange: (value: string) => void;
}

export default function SymptomsSection({
  symptoms,
  otherSymptoms,
  onSymptomChange,
  onOtherSymptomsChange
}: SymptomsSectionProps) {
  const commonSymptoms = [
    "Fever",
    "Cough", 
    "Headache",
    "Body Ache",
    "Nausea",
    "Vomiting",
    "Diarrhea",
    "Shortness of Breath",
    "Chest Pain",
    "Abdominal Pain",
    "Fatigue",
    "Dizziness",
    "Skin Rash",
    "Joint Pain"
  ];

  const severityLevels = ["None", "Mild", "Moderate", "Severe"];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Mild": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Moderate": return "bg-orange-100 text-orange-800 border-orange-300";
      case "Severe": return "bg-red-100 text-red-800 border-red-300";
      default: return "";
    }
  };

  const getSeverityBadgeColor = (severity: string) => {
    switch (severity) {
      case "Mild": return "bg-yellow-500 text-white";
      case "Moderate": return "bg-orange-500 text-white";
      case "Severe": return "bg-red-500 text-white";
      default: return "";
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-trust-800 mb-4 flex items-center">
        <Heart className="w-5 h-5 mr-2" />
        Symptoms Assessment
      </h3>
      
      <div className="space-y-6">
        {/* Common Symptoms Grid */}
        <div>
          <Label className="text-sm font-medium text-trust-700 mb-3 block">
            Select symptoms and their severity level
          </Label>
          
          <div className="space-y-3">
            {commonSymptoms.map((symptom) => (
              <div 
                key={symptom} 
                className={`flex flex-col md:flex-row md:items-center justify-between p-3 border rounded-lg transition-colors ${
                  symptoms[symptom] && symptoms[symptom] !== "None" 
                    ? getSeverityColor(symptoms[symptom])
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center space-x-3 mb-2 md:mb-0">
                  <span className="font-medium text-trust-800 min-w-0 flex-1">
                    {symptom}
                  </span>
                  {symptoms[symptom] && symptoms[symptom] !== "None" && (
                    <Badge className={getSeverityBadgeColor(symptoms[symptom])}>
                      {symptoms[symptom]}
                    </Badge>
                  )}
                </div>
                
                <div className="min-w-0 md:w-32">
                  <select
                    value={symptoms[symptom] || "None"}
                    onChange={(e) => onSymptomChange(symptom, e.target.value)}
                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-health-500 focus:border-health-500 bg-white"
                  >
                    {severityLevels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Symptoms */}
        <div className="space-y-2">
          <Label htmlFor="otherSymptoms" className="text-sm font-medium text-trust-700">
            Other Symptoms
          </Label>
          <Input
            id="otherSymptoms"
            value={otherSymptoms}
            onChange={(e) => onOtherSymptomsChange(e.target.value)}
            placeholder="Describe other symptoms"
            className="w-full"
          />
          <p className="text-xs text-trust-500">
            Please describe any symptoms not listed above
          </p>
        </div>

        {/* Summary */}
        {Object.values(symptoms).some(severity => severity && severity !== "None") && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-800 mb-2">Symptoms Summary:</h4>
            <div className="flex flex-wrap gap-2">
              {Object.entries(symptoms)
                .filter(([_, severity]) => severity && severity !== "None")
                .map(([symptom, severity]) => (
                  <Badge key={symptom} className={getSeverityBadgeColor(severity)}>
                    {symptom}: {severity}
                  </Badge>
                ))
              }
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
