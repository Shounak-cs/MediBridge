import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Users,
  Search,
  Filter,
  Eye,
  Video,
  Phone,
  Calendar,
  User,
  AlertTriangle,
  Activity,
  Heart,
  MapPin,
  Clock,
  ArrowUp,
  X
} from "lucide-react";
import { useState } from "react";

interface PatientCase {
  id: number;
  patientName: string;
  abhaId: string;
  age: number;
  gender: string;
  symptoms: string[];
  reportedDate: string;
  assignedWorker: string;
  urgencyLevel: "High" | "Medium" | "Low";
  status: string;
  phone: string;
  location: string;
  vitals?: {
    bp: string;
    temp: string;
    heartRate: string;
    oxygen: string;
  };
  medicalHistory?: string;
  currentMedications?: string;
  workerNotes?: string;
}

export default function PatientCasesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [urgencyFilter, setUrgencyFilter] = useState("all");
  const [workerFilter, setWorkerFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [selectedCase, setSelectedCase] = useState<PatientCase | null>(null);

  const patientCases: PatientCase[] = [
    {
      id: 1,
      patientName: "Rajesh Kumar",
      abhaId: "ABHA123456789",
      age: 45,
      gender: "Male",
      symptoms: ["Chest pain", "Shortness of breath", "Fatigue"],
      reportedDate: "2024-12-15",
      assignedWorker: "Priya Sharma (ASHA)",
      urgencyLevel: "High",
      status: "New",
      phone: "+91 98765 43210",
      location: "Block A, Sector 5, Delhi",
      vitals: {
        bp: "160/100",
        temp: "99.2°F",
        heartRate: "88 bpm",
        oxygen: "94%"
      },
      medicalHistory: "Hypertension, family history of heart disease",
      currentMedications: "Amlodipine 5mg daily",
      workerNotes: "Patient reports severe chest pain since morning. Recommended immediate consultation."
    },
    {
      id: 2,
      patientName: "Sunita Devi",
      abhaId: "ABHA987654321",
      age: 32,
      gender: "Female",
      symptoms: ["Fever", "Headache", "Body ache"],
      reportedDate: "2024-12-15",
      assignedWorker: "Kavita Singh (ANM)",
      urgencyLevel: "Medium",
      status: "In Progress",
      phone: "+91 98765 43211",
      location: "Block B, Sector 3, Mumbai",
      vitals: {
        bp: "120/80",
        temp: "101.5°F",
        heartRate: "92 bpm",
        oxygen: "97%"
      },
      medicalHistory: "No significant medical history",
      currentMedications: "Paracetamol 500mg as needed",
      workerNotes: "High fever for 2 days. Patient is responding to medication."
    },
    {
      id: 3,
      patientName: "Amit Singh",
      abhaId: "ABHA456789123",
      age: 28,
      gender: "Male",
      symptoms: ["Persistent cough", "Fever", "Night sweats"],
      reportedDate: "2024-12-14",
      assignedWorker: "Ravi Patel (NGO)",
      urgencyLevel: "High",
      status: "Needs Follow-up",
      phone: "+91 98765 43212",
      location: "Block C, Sector 7, Kolkata",
      vitals: {
        bp: "110/70",
        temp: "100.8°F",
        heartRate: "95 bpm",
        oxygen: "96%"
      },
      medicalHistory: "No known allergies",
      currentMedications: "Cough syrup, Paracetamol",
      workerNotes: "Symptoms persisting for 10 days. Possible TB screening required."
    },
    {
      id: 4,
      patientName: "Priya Sharma",
      abhaId: "ABHA789012345",
      age: 35,
      gender: "Female",
      symptoms: ["Nausea", "Vomiting", "Abdominal pain"],
      reportedDate: "2024-12-14",
      assignedWorker: "Meera Devi (ASHA)",
      urgencyLevel: "Medium",
      status: "Consulted",
      phone: "+91 98765 43213",
      location: "Block A, Sector 2, Chennai",
      vitals: {
        bp: "115/75",
        temp: "98.6°F",
        heartRate: "78 bpm",
        oxygen: "98%"
      },
      medicalHistory: "Gastritis, lactose intolerance",
      currentMedications: "Antacid, Domperidone",
      workerNotes: "Symptoms improved after medication. Follow-up in 3 days."
    },
    {
      id: 5,
      patientName: "Deepak Kumar",
      abhaId: "ABHA345678901",
      age: 52,
      gender: "Male",
      symptoms: ["Joint pain", "Stiffness", "Swelling"],
      reportedDate: "2024-12-13",
      assignedWorker: "Sita Ram (ANM)",
      urgencyLevel: "Low",
      status: "Ongoing",
      phone: "+91 98765 43214",
      location: "Block D, Sector 4, Bangalore",
      vitals: {
        bp: "130/85",
        temp: "98.2°F",
        heartRate: "72 bpm",
        oxygen: "99%"
      },
      medicalHistory: "Arthritis, diabetes",
      currentMedications: "Metformin 500mg, Ibuprofen",
      workerNotes: "Chronic condition management. Regular monitoring required."
    }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "High": return "bg-red-500 text-white";
      case "Medium": return "bg-yellow-500 text-white";
      case "Low": return "bg-green-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New": return "bg-blue-100 text-blue-800";
      case "In Progress": return "bg-yellow-100 text-yellow-800";
      case "Consulted": return "bg-green-100 text-green-800";
      case "Needs Follow-up": return "bg-orange-100 text-orange-800";
      case "Ongoing": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredCases = patientCases.filter(case_ => {
    const matchesSearch = case_.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         case_.abhaId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         case_.symptoms.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesUrgency = urgencyFilter === "all" || case_.urgencyLevel === urgencyFilter;
    const matchesWorker = workerFilter === "all" || case_.assignedWorker.toLowerCase().includes(workerFilter.toLowerCase());
    
    return matchesSearch && matchesUrgency && matchesWorker;
  });

  const handleStartConsultation = (caseId: number) => {
    console.log(`Starting consultation for case ${caseId}`);
    // Navigate to consultation interface
  };

  const handleAssignCase = (caseId: number) => {
    console.log(`Assigning case ${caseId}`);
    // Implement case assignment logic
  };

  const handleEscalateCase = (caseId: number) => {
    console.log(`Escalating case ${caseId}`);
    // Implement case escalation logic
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 space-y-4 md:space-y-0">
        <div>
          <h2 className="text-3xl font-bold text-trust-800 mb-2">Patient Cases</h2>
          <p className="text-trust-600">Review and manage patient cases assigned to you</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Advanced Filters
          </Button>
          <Button className="bg-medical-500 hover:bg-medical-600">
            <Video className="w-4 h-4 mr-2" />
            Start New Consultation
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Total Cases</p>
                <p className="text-xl font-bold text-trust-800">{patientCases.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">High Urgency</p>
                <p className="text-xl font-bold text-trust-800">
                  {patientCases.filter(c => c.urgencyLevel === "High").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">New Cases</p>
                <p className="text-xl font-bold text-trust-800">
                  {patientCases.filter(c => c.status === "New").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Follow-ups</p>
                <p className="text-xl font-bold text-trust-800">
                  {patientCases.filter(c => c.status === "Needs Follow-up").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid md:grid-cols-5 gap-4">
            <div className="relative col-span-2">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input
                placeholder="Search patients, ABHA ID, or symptoms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <select 
              value={urgencyFilter}
              onChange={(e) => setUrgencyFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-medical-500"
            >
              <option value="all">All Urgency</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            
            <select 
              value={workerFilter}
              onChange={(e) => setWorkerFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-medical-500"
            >
              <option value="all">All Workers</option>
              <option value="asha">ASHA Workers</option>
              <option value="anm">ANM</option>
              <option value="ngo">NGO Workers</option>
            </select>
            
            <select 
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-medical-500"
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Cases Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2 text-medical-600" />
            Patient Cases ({filteredCases.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Patient</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">ABHA ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Symptoms</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Assigned Worker</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Urgency</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCases.map((case_, index) => (
                  <tr 
                    key={case_.id} 
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-semibold text-trust-800">{case_.patientName}</p>
                        <p className="text-sm text-trust-600">{case_.age} years, {case_.gender}</p>
                        <p className="text-xs text-trust-500">{case_.reportedDate}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm font-mono text-trust-800">{case_.abhaId}</p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        {case_.symptoms.slice(0, 2).map((symptom, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs mr-1">
                            {symptom}
                          </Badge>
                        ))}
                        {case_.symptoms.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{case_.symptoms.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-trust-800">{case_.assignedWorker}</p>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={getUrgencyColor(case_.urgencyLevel)}>
                        {case_.urgencyLevel}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={getStatusColor(case_.status)}>
                        {case_.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setSelectedCase(case_)}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-medical-500 hover:bg-medical-600"
                          onClick={() => handleStartConsultation(case_.id)}
                        >
                          <Video className="w-3 h-3 mr-1" />
                          Consult
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredCases.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No patient cases found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Case Details Popup */}
      {selectedCase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-trust-800">{selectedCase.patientName}</h3>
                  <p className="text-trust-600">ABHA ID: {selectedCase.abhaId}</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSelectedCase(null)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Patient Info */}
                <div>
                  <h4 className="font-semibold text-trust-800 mb-3 flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Patient Information
                  </h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Age:</strong> {selectedCase.age} years</p>
                    <p><strong>Gender:</strong> {selectedCase.gender}</p>
                    <p><strong>Phone:</strong> {selectedCase.phone}</p>
                    <p className="flex items-start">
                      <strong className="mr-2">Location:</strong>
                      <span className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {selectedCase.location}
                      </span>
                    </p>
                    <p><strong>Reported Date:</strong> {selectedCase.reportedDate}</p>
                    <p><strong>Assigned Worker:</strong> {selectedCase.assignedWorker}</p>
                  </div>
                </div>

                {/* Vitals */}
                <div>
                  <h4 className="font-semibold text-trust-800 mb-3 flex items-center">
                    <Activity className="w-4 h-4 mr-2" />
                    Vital Signs
                  </h4>
                  {selectedCase.vitals && (
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-xs text-trust-500">Blood Pressure</p>
                        <p className="font-semibold">{selectedCase.vitals.bp}</p>
                      </div>
                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-xs text-trust-500">Temperature</p>
                        <p className="font-semibold">{selectedCase.vitals.temp}</p>
                      </div>
                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-xs text-trust-500">Heart Rate</p>
                        <p className="font-semibold">{selectedCase.vitals.heartRate}</p>
                      </div>
                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-xs text-trust-500">Oxygen Saturation</p>
                        <p className="font-semibold">{selectedCase.vitals.oxygen}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Symptoms & History */}
              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="font-semibold text-trust-800 mb-2 flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    Reported Symptoms
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCase.symptoms.map((symptom, idx) => (
                      <Badge key={idx} variant="outline" className="text-sm">
                        {symptom}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-trust-800 mb-2">Medical History</h4>
                  <p className="text-sm text-trust-600 bg-gray-50 p-3 rounded">
                    {selectedCase.medicalHistory || "No medical history available"}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-trust-800 mb-2">Current Medications</h4>
                  <p className="text-sm text-trust-600 bg-gray-50 p-3 rounded">
                    {selectedCase.currentMedications || "No current medications"}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-trust-800 mb-2">Field Worker Notes</h4>
                  <p className="text-sm text-trust-600 bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                    {selectedCase.workerNotes}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4 pt-4 border-t">
                <Button 
                  onClick={() => handleStartConsultation(selectedCase.id)}
                  className="bg-medical-500 hover:bg-medical-600 flex-1"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Start Video Consultation
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleAssignCase(selectedCase.id)}
                  className="flex-1"
                >
                  <User className="w-4 h-4 mr-2" />
                  Assign to Specialist
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleEscalateCase(selectedCase.id)}
                  className="flex-1 border-orange-500 text-orange-600 hover:bg-orange-50"
                >
                  <ArrowUp className="w-4 h-4 mr-2" />
                  Escalate Case
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Patient
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
