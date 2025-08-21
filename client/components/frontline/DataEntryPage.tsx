import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  FileText,
  User,
  Activity,
  Heart,
  AlertTriangle,
  Save,
  Send,
  RefreshCw,
  CheckCircle
} from "lucide-react";
import { useState } from "react";

export default function DataEntryPage() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [formData, setFormData] = useState({
    // Patient Details
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    
    // Vitals
    weight: "",
    bloodPressure: "",
    heartRate: "",
    oxygen: "",
    sugar: "",
    iron: "",
    
    // Symptoms
    selectedSymptoms: [] as string[],
    symptomSeverity: "",
    otherSymptoms: "",
    
    // Medical History
    bloodGroup: "",
    allergies: "",
    disabilities: "",
    familyHistory: "",
    pastIllness: "",
    currentMedications: ""
  });

  const [pendingRecords] = useState([
    {
      id: 1,
      name: "Rajesh Kumar",
      age: 45,
      savedAt: "2 hours ago",
      status: "pending"
    },
    {
      id: 2,
      name: "Sunita Devi",
      age: 32,
      savedAt: "4 hours ago", 
      status: "pending"
    },
    {
      id: 3,
      name: "Amit Singh",
      age: 28,
      savedAt: "1 day ago",
      status: "pending"
    }
  ]);

  const commonSymptoms = [
    "Fever", "Cough", "Headache", "Body ache", "Nausea", "Vomiting",
    "Diarrhea", "Shortness of breath", "Chest pain", "Abdominal pain",
    "Fatigue", "Dizziness", "Skin rash", "Joint pain"
  ];

  const severityLevels = ["Mild", "Moderate", "Severe"];

  const handleSymptomToggle = (symptom: string) => {
    setFormData(prev => ({
      ...prev,
      selectedSymptoms: prev.selectedSymptoms.includes(symptom)
        ? prev.selectedSymptoms.filter(s => s !== symptom)
        : [...prev.selectedSymptoms, symptom]
    }));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    if (isOnline) {
      // Submit to server
      console.log("Submitting data online:", formData);
      // Show success message
    } else {
      // Save locally
      console.log("Saving data locally:", formData);
      // Show offline save message
    }
    
    // Reset form
    setFormData({
      name: "", age: "", gender: "", phone: "", address: "",
      weight: "", bloodPressure: "", heartRate: "", oxygen: "", sugar: "", iron: "",
      selectedSymptoms: [], symptomSeverity: "", otherSymptoms: "",
      bloodGroup: "", allergies: "", disabilities: "", familyHistory: "", pastIllness: "", currentMedications: ""
    });
  };

  const handleSyncPending = () => {
    // Mock sync functionality
    console.log("Syncing pending records...");
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 space-y-4 md:space-y-0">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-trust-800 mb-2">Patient Data Entry</h2>
          <p className="text-trust-600">Register new patients and record health information</p>
        </div>
        
        {/* Sync Pending Data Button */}
        {pendingRecords.length > 0 && isOnline && (
          <Button onClick={handleSyncPending} className="bg-orange-500 hover:bg-orange-600 w-full md:w-auto">
            <RefreshCw className="w-4 h-4 mr-2" />
            Sync {pendingRecords.length} Pending Records
          </Button>
        )}
      </div>

      {/* Pending Records Alert */}
      {pendingRecords.length > 0 && (
        <Card className="mb-6 border-orange-200 bg-orange-50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-orange-800">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Offline Records Pending Sync
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {pendingRecords.map((record) => (
                <div key={record.id} className="flex justify-between items-center p-2 bg-white rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-trust-800">{record.name}</p>
                    <p className="text-xs text-trust-500">Age {record.age} • Saved {record.savedAt}</p>
                  </div>
                  <Badge className="bg-orange-500 text-white">Pending</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2 text-health-600" />
                Patient Registration Form
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Patient Details */}
              <div>
                <h3 className="text-lg font-semibold text-trust-800 mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Patient Details
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input 
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Enter patient's name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age *</Label>
                    <Input 
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleInputChange("age", e.target.value)}
                      placeholder="Age in years"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <select 
                      id="gender"
                      value={formData.gender}
                      onChange={(e) => handleInputChange("gender", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-health-500"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="Mobile number"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input 
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      placeholder="Complete address"
                    />
                  </div>
                </div>
              </div>

              {/* Vitals */}
              <div>
                <h3 className="text-lg font-semibold text-trust-800 mb-4 flex items-center">
                  <Activity className="w-5 h-5 mr-2" />
                  Vitals
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input 
                      id="weight"
                      type="number"
                      value={formData.weight}
                      onChange={(e) => handleInputChange("weight", e.target.value)}
                      placeholder="Weight"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bloodPressure">Blood Pressure</Label>
                    <Input 
                      id="bloodPressure"
                      value={formData.bloodPressure}
                      onChange={(e) => handleInputChange("bloodPressure", e.target.value)}
                      placeholder="120/80"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
                    <Input 
                      id="heartRate"
                      type="number"
                      value={formData.heartRate}
                      onChange={(e) => handleInputChange("heartRate", e.target.value)}
                      placeholder="Heart rate"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="oxygen">Oxygen Saturation (%)</Label>
                    <Input 
                      id="oxygen"
                      type="number"
                      value={formData.oxygen}
                      onChange={(e) => handleInputChange("oxygen", e.target.value)}
                      placeholder="SpO2"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sugar">Blood Sugar (mg/dL)</Label>
                    <Input 
                      id="sugar"
                      type="number"
                      value={formData.sugar}
                      onChange={(e) => handleInputChange("sugar", e.target.value)}
                      placeholder="Blood sugar"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="iron">Iron Level</Label>
                    <Input 
                      id="iron"
                      value={formData.iron}
                      onChange={(e) => handleInputChange("iron", e.target.value)}
                      placeholder="Iron level"
                    />
                  </div>
                </div>
              </div>

              {/* Symptoms */}
              <div>
                <h3 className="text-lg font-semibold text-trust-800 mb-4 flex items-center">
                  <Heart className="w-5 h-5 mr-2" />
                  Symptoms
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Common Symptoms (select all that apply)</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                      {commonSymptoms.map((symptom) => (
                        <button
                          key={symptom}
                          type="button"
                          onClick={() => handleSymptomToggle(symptom)}
                          className={`p-2 text-sm border rounded-lg transition-colors ${
                            formData.selectedSymptoms.includes(symptom)
                              ? "bg-health-500 text-white border-health-500"
                              : "bg-white text-trust-700 border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          {symptom}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="severity">Symptom Severity</Label>
                      <select 
                        id="severity"
                        value={formData.symptomSeverity}
                        onChange={(e) => handleInputChange("symptomSeverity", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-health-500"
                      >
                        <option value="">Select Severity</option>
                        {severityLevels.map((level) => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="otherSymptoms">Other Symptoms</Label>
                      <Input 
                        id="otherSymptoms"
                        value={formData.otherSymptoms}
                        onChange={(e) => handleInputChange("otherSymptoms", e.target.value)}
                        placeholder="Describe other symptoms"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Medical History */}
              <div>
                <h3 className="text-lg font-semibold text-trust-800 mb-4">Medical History</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Blood Group</Label>
                    <select 
                      id="bloodGroup"
                      value={formData.bloodGroup}
                      onChange={(e) => handleInputChange("bloodGroup", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-health-500"
                    >
                      <option value="">Select Blood Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="allergies">Allergies</Label>
                    <Input 
                      id="allergies"
                      value={formData.allergies}
                      onChange={(e) => handleInputChange("allergies", e.target.value)}
                      placeholder="Known allergies"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="disabilities">Disabilities</Label>
                    <Input 
                      id="disabilities"
                      value={formData.disabilities}
                      onChange={(e) => handleInputChange("disabilities", e.target.value)}
                      placeholder="Any disabilities"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="familyHistory">Family History</Label>
                    <Input 
                      id="familyHistory"
                      value={formData.familyHistory}
                      onChange={(e) => handleInputChange("familyHistory", e.target.value)}
                      placeholder="Family medical history"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="pastIllness">Past Illness</Label>
                    <Textarea 
                      id="pastIllness"
                      value={formData.pastIllness}
                      onChange={(e) => handleInputChange("pastIllness", e.target.value)}
                      placeholder="Previous medical conditions"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="currentMedications">Current Medications</Label>
                    <Textarea 
                      id="currentMedications"
                      value={formData.currentMedications}
                      onChange={(e) => handleInputChange("currentMedications", e.target.value)}
                      placeholder="Current medications and dosage"
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4 pt-6 border-t">
                {isOnline ? (
                  <Button onClick={handleSubmit} className="bg-health-500 hover:bg-health-600 flex-1">
                    <Send className="w-4 h-4 mr-2" />
                    Submit Data
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} className="bg-blue-500 hover:bg-blue-600 flex-1">
                    <Save className="w-4 h-4 mr-2" />
                    Save Locally (Offline)
                  </Button>
                )}
                <Button variant="outline" className="flex-1">
                  Reset Form
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Info Sidebar */}
        <div className="space-y-6">
          {/* Connection Status */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Connection Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2 mb-4">
                {isOnline ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-green-600 font-medium">Online</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <span className="text-red-600 font-medium">Offline</span>
                  </>
                )}
              </div>
              <p className="text-sm text-trust-600">
                {isOnline 
                  ? "Data will be submitted immediately"
                  : "Data will be saved locally and synced when online"
                }
              </p>
            </CardContent>
          </Card>

          {/* Quick Tips */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm space-y-2">
                <p>• Required fields are marked with *</p>
                <p>• Vitals can be added later if equipment unavailable</p>
                <p>• Select multiple symptoms if applicable</p>
                <p>• Form data is automatically saved as you type</p>
                <p>• Offline mode allows field work without internet</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
