import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SymptomsSection from "@/components/medical/SymptomsSection";
import MedicalHistorySection from "@/components/medical/MedicalHistorySection";
import { Stethoscope, Save, Eye } from "lucide-react";

export default function MedicalFormDemo() {
  const [symptoms, setSymptoms] = useState<{[key: string]: string}>({});
  const [otherSymptoms, setOtherSymptoms] = useState("");
  
  const [medicalHistory, setMedicalHistory] = useState({
    allergies: false,
    allergiesDetails: "",
    disabilities: false,
    disabilitiesDetails: "",
    familyHistory: false,
    familyHistoryDetails: "",
    pastIllness: false,
    pastIllnessDetails: "",
    currentMedications: false,
    currentMedicationsDetails: ""
  });

  const handleSymptomChange = (symptom: string, severity: string) => {
    setSymptoms(prev => ({
      ...prev,
      [symptom]: severity
    }));
  };

  const handleMedicalHistoryChange = (field: string, value: string | boolean) => {
    setMedicalHistory(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    const formData = {
      symptoms,
      otherSymptoms,
      medicalHistory
    };
    console.log("Form Data:", formData);
    alert("Form data saved! Check console for details.");
  };

  const handlePreview = () => {
    const formData = {
      symptoms,
      otherSymptoms,
      medicalHistory
    };
    
    const symptomsWithSeverity = Object.entries(symptoms)
      .filter(([_, severity]) => severity && severity !== "None")
      .map(([symptom, severity]) => `${symptom}: ${severity}`)
      .join(", ");
    
    const medicalSummary = Object.entries(medicalHistory)
      .filter(([key, value]) => key.endsWith('Details') && value && typeof value === 'string' && value.trim() !== '')
      .map(([key, value]) => {
        const category = key.replace('Details', '');
        return `${category}: ${value}`;
      })
      .join("\n");

    alert(`Form Preview:\n\nSymptoms: ${symptomsWithSeverity || "None reported"}\nOther Symptoms: ${otherSymptoms || "None"}\n\nMedical History:\n${medicalSummary || "No medical history reported"}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-50 via-white to-medical-50">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-health-500 to-medical-500 rounded-xl flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-health-600 to-medical-600 bg-clip-text text-transparent">
                MediBridge Medical Form Components
              </h1>
            </div>
            <div className="flex space-x-3">
              <Button onClick={handlePreview} variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button onClick={handleSave} className="bg-health-500 hover:bg-health-600">
                <Save className="w-4 h-4 mr-2" />
                Save Form
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-trust-800 mb-2">Medical Form Components Demo</h2>
          <p className="text-trust-600">
            Interactive demonstration of the Symptoms and Medical History form sections
          </p>
        </div>

        <div className="space-y-8">
          {/* Symptoms Section */}
          <Card>
            <CardHeader>
              <CardTitle>Symptoms Section Component</CardTitle>
              <p className="text-sm text-trust-600">
                Each symptom has a dropdown selector with severity levels and optional colored badges
              </p>
            </CardHeader>
            <CardContent>
              <SymptomsSection
                symptoms={symptoms}
                otherSymptoms={otherSymptoms}
                onSymptomChange={handleSymptomChange}
                onOtherSymptomsChange={setOtherSymptoms}
              />
            </CardContent>
          </Card>

          {/* Medical History Section */}
          <Card>
            <CardHeader>
              <CardTitle>Medical History Section Component</CardTitle>
              <p className="text-sm text-trust-600">
                Yes/No radio buttons with conditional input fields that appear inline
              </p>
            </CardHeader>
            <CardContent>
              <MedicalHistorySection
                data={medicalHistory}
                onChange={handleMedicalHistoryChange}
              />
            </CardContent>
          </Card>

          {/* Form Actions */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4">
                <Button 
                  onClick={handlePreview}
                  variant="outline"
                  className="flex-1"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview Form Data
                </Button>
                <Button 
                  onClick={handleSave}
                  className="bg-health-500 hover:bg-health-600 flex-1"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Form Data
                </Button>
              </div>
              <p className="text-xs text-trust-500 mt-3 text-center">
                Use Preview to see form data summary or Save to log data to console
              </p>
            </CardContent>
          </Card>

          {/* Component Features */}
          <Card>
            <CardHeader>
              <CardTitle>Component Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-trust-800 mb-3">Symptoms Section Features:</h4>
                  <ul className="space-y-2 text-sm text-trust-600">
                    <li>• Dropdown severity selector (None, Mild, Moderate, Severe)</li>
                    <li>• Color-coded badges when severity is selected</li>
                    <li>• Responsive grid layout for mobile devices</li>
                    <li>• Visual feedback with row highlighting</li>
                    <li>• Other symptoms text input field</li>
                    <li>• Summary display of selected symptoms</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-trust-800 mb-3">Medical History Features:</h4>
                  <ul className="space-y-2 text-sm text-trust-600">
                    <li>• Yes/No radio buttons for each category</li>
                    <li>• Conditional input fields that appear inline</li>
                    <li>• Automatic clearing when switching to "No"</li>
                    <li>• Input and textarea fields based on content type</li>
                    <li>• Summary display of provided information</li>
                    <li>• Clean white background with blue/green highlights</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
