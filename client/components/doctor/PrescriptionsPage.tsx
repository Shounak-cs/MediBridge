import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Pill,
  Plus,
  Download,
  Edit,
  RefreshCw,
  Search,
  Filter,
  FileText,
  Calendar,
  User,
  Save,
  Send,
  X,
  Eye
} from "lucide-react";
import { useState } from "react";

interface Prescription {
  id: number;
  patientName: string;
  patientId: string;
  date: string;
  diagnosis: string;
  medicines: Array<{
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }>;
  doctorName: string;
  status: "Active" | "Completed" | "Draft";
  advice: string;
  followUpDate?: string;
}

export default function PrescriptionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showPrescriptionForm, setShowPrescriptionForm] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [formData, setFormData] = useState({
    patientName: "",
    patientId: "",
    diagnosis: "",
    medicines: [{ name: "", dosage: "", frequency: "", duration: "" }],
    advice: "",
    followUpDate: ""
  });

  const prescriptions: Prescription[] = [
    {
      id: 1,
      patientName: "Rajesh Kumar",
      patientId: "ABHA123456789",
      date: "2024-12-15",
      diagnosis: "Hypertension",
      medicines: [
        { name: "Amlodipine", dosage: "5mg", frequency: "Once daily", duration: "30 days" },
        { name: "Losartan", dosage: "50mg", frequency: "Once daily", duration: "30 days" }
      ],
      doctorName: "Dr. Sarah Johnson",
      status: "Active",
      advice: "Monitor blood pressure daily. Reduce salt intake and exercise regularly.",
      followUpDate: "2025-01-15"
    },
    {
      id: 2,
      patientName: "Sunita Devi",
      patientId: "ABHA987654321",
      date: "2024-12-15",
      diagnosis: "Viral Fever",
      medicines: [
        { name: "Paracetamol", dosage: "500mg", frequency: "3 times daily", duration: "5 days" },
        { name: "Cetirizine", dosage: "10mg", frequency: "Once daily", duration: "3 days" }
      ],
      doctorName: "Dr. Sarah Johnson",
      status: "Active",
      advice: "Take plenty of rest and maintain hydration. Return if fever persists beyond 5 days.",
      followUpDate: "2024-12-20"
    },
    {
      id: 3,
      patientName: "Amit Singh",
      patientId: "ABHA456789123",
      date: "2024-12-14",
      diagnosis: "Respiratory Infection",
      medicines: [
        { name: "Azithromycin", dosage: "500mg", frequency: "Once daily", duration: "5 days" },
        { name: "Salbutamol", dosage: "100mcg", frequency: "2 puffs when needed", duration: "15 days" }
      ],
      doctorName: "Dr. Sarah Johnson",
      status: "Completed",
      advice: "Complete the antibiotic course. Use inhaler only when experiencing breathing difficulty.",
      followUpDate: "2024-12-21"
    },
    {
      id: 4,
      patientName: "Priya Sharma",
      patientId: "ABHA789012345",
      date: "2024-12-14",
      diagnosis: "Gastritis",
      medicines: [
        { name: "Pantoprazole", dosage: "40mg", frequency: "Before breakfast", duration: "14 days" },
        { name: "Sucralfate", dosage: "1g", frequency: "Before meals", duration: "10 days" }
      ],
      doctorName: "Dr. Sarah Johnson",
      status: "Active",
      advice: "Avoid spicy foods and alcohol. Take medications on empty stomach.",
      followUpDate: "2024-12-28"
    },
    {
      id: 5,
      patientName: "Deepak Kumar",
      patientId: "ABHA345678901",
      date: "2024-12-13",
      diagnosis: "Type 2 Diabetes",
      medicines: [
        { name: "Metformin", dosage: "500mg", frequency: "Twice daily", duration: "90 days" },
        { name: "Glimepiride", dosage: "2mg", frequency: "Before breakfast", duration: "90 days" }
      ],
      doctorName: "Dr. Sarah Johnson",
      status: "Draft",
      advice: "Monitor blood sugar levels daily. Follow diabetic diet plan.",
      followUpDate: "2025-01-13"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-green-100 text-green-800";
      case "Completed": return "bg-gray-100 text-gray-800";
      case "Draft": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.diagnosis.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || prescription.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleAddMedicine = () => {
    setFormData(prev => ({
      ...prev,
      medicines: [...prev.medicines, { name: "", dosage: "", frequency: "", duration: "" }]
    }));
  };

  const handleRemoveMedicine = (index: number) => {
    setFormData(prev => ({
      ...prev,
      medicines: prev.medicines.filter((_, i) => i !== index)
    }));
  };

  const handleMedicineChange = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      medicines: prev.medicines.map((med, i) => 
        i === index ? { ...med, [field]: value } : med
      )
    }));
  };

  const handleFormSubmit = (isDraft: boolean) => {
    console.log("Saving prescription as", isDraft ? "draft" : "final", formData);
    // Reset form and close
    setFormData({
      patientName: "",
      patientId: "",
      diagnosis: "",
      medicines: [{ name: "", dosage: "", frequency: "", duration: "" }],
      advice: "",
      followUpDate: ""
    });
    setShowPrescriptionForm(false);
  };

  const handleDownloadPDF = (prescriptionId: number) => {
    console.log(`Downloading prescription ${prescriptionId} as PDF`);
  };

  const handleEditPrescription = (prescription: Prescription) => {
    setFormData({
      patientName: prescription.patientName,
      patientId: prescription.patientId,
      diagnosis: prescription.diagnosis,
      medicines: prescription.medicines,
      advice: prescription.advice,
      followUpDate: prescription.followUpDate || ""
    });
    setShowPrescriptionForm(true);
  };

  const handleReIssue = (prescription: Prescription) => {
    handleEditPrescription(prescription);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 space-y-4 md:space-y-0">
        <div>
          <h2 className="text-3xl font-bold text-trust-800 mb-2">Prescriptions</h2>
          <p className="text-trust-600">Manage patient prescriptions and medications</p>
        </div>
        <Button 
          onClick={() => setShowPrescriptionForm(true)}
          className="bg-medical-500 hover:bg-medical-600 w-full md:w-auto"
        >
          <Plus className="w-4 h-4 mr-2" />
          Write New Prescription
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Pill className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Total</p>
                <p className="text-xl font-bold text-trust-800">{prescriptions.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Active</p>
                <p className="text-xl font-bold text-trust-800">
                  {prescriptions.filter(p => p.status === "Active").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Edit className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Drafts</p>
                <p className="text-xl font-bold text-trust-800">
                  {prescriptions.filter(p => p.status === "Draft").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">This Week</p>
                <p className="text-xl font-bold text-trust-800">
                  {prescriptions.filter(p => p.date >= "2024-12-10").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative col-span-2">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input
                placeholder="Search by patient name, ABHA ID, or diagnosis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-medical-500"
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Draft">Draft</option>
            </select>
            
            <Button variant="outline" className="w-full">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Prescriptions Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Pill className="w-5 h-5 mr-2 text-medical-600" />
            Issued Prescriptions ({filteredPrescriptions.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Patient</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Diagnosis</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Medicines</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPrescriptions.map((prescription, index) => (
                  <tr 
                    key={prescription.id} 
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-semibold text-trust-800">{prescription.patientName}</p>
                        <p className="text-sm text-trust-600">{prescription.patientId}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-trust-800">{prescription.date}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-trust-800">{prescription.diagnosis}</p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        {prescription.medicines.slice(0, 2).map((medicine, idx) => (
                          <div key={idx} className="text-sm">
                            <span className="font-medium">{medicine.name}</span>
                            <span className="text-trust-600 ml-2">{medicine.dosage}</span>
                          </div>
                        ))}
                        {prescription.medicines.length > 2 && (
                          <p className="text-xs text-trust-500">+{prescription.medicines.length - 2} more</p>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={getStatusColor(prescription.status)}>
                        {prescription.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setSelectedPrescription(prescription)}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleDownloadPDF(prescription.id)}
                        >
                          <Download className="w-3 h-3 mr-1" />
                          PDF
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleEditPrescription(prescription)}
                        >
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleReIssue(prescription)}
                        >
                          <RefreshCw className="w-3 h-3 mr-1" />
                          Re-issue
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredPrescriptions.length === 0 && (
            <div className="text-center py-12">
              <Pill className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No prescriptions found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Prescription Editor Form */}
      {showPrescriptionForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-trust-800">Digital Prescription Editor</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowPrescriptionForm(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-6">
                {/* Patient Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="patientName">Patient Name *</Label>
                    <Input 
                      id="patientName"
                      value={formData.patientName}
                      onChange={(e) => setFormData(prev => ({ ...prev, patientName: e.target.value }))}
                      placeholder="Enter patient's name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="patientId">ABHA ID *</Label>
                    <Input 
                      id="patientId"
                      value={formData.patientId}
                      onChange={(e) => setFormData(prev => ({ ...prev, patientId: e.target.value }))}
                      placeholder="Enter ABHA ID"
                    />
                  </div>
                </div>

                {/* Diagnosis */}
                <div className="space-y-2">
                  <Label htmlFor="diagnosis">Diagnosis *</Label>
                  <Input 
                    id="diagnosis"
                    value={formData.diagnosis}
                    onChange={(e) => setFormData(prev => ({ ...prev, diagnosis: e.target.value }))}
                    placeholder="Enter diagnosis"
                  />
                </div>

                {/* Medicines */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label>Medicines & Dosage</Label>
                    <Button 
                      type="button"
                      onClick={handleAddMedicine}
                      variant="outline"
                      size="sm"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Medicine
                    </Button>
                  </div>
                  
                  {formData.medicines.map((medicine, index) => (
                    <div key={index} className="grid md:grid-cols-5 gap-3 p-4 border border-gray-200 rounded-lg">
                      <div className="space-y-2">
                        <Label>Medicine Name</Label>
                        <Input 
                          value={medicine.name}
                          onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
                          placeholder="Medicine name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Dosage</Label>
                        <Input 
                          value={medicine.dosage}
                          onChange={(e) => handleMedicineChange(index, "dosage", e.target.value)}
                          placeholder="e.g., 500mg"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Frequency</Label>
                        <Input 
                          value={medicine.frequency}
                          onChange={(e) => handleMedicineChange(index, "frequency", e.target.value)}
                          placeholder="e.g., Twice daily"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Duration</Label>
                        <Input 
                          value={medicine.duration}
                          onChange={(e) => handleMedicineChange(index, "duration", e.target.value)}
                          placeholder="e.g., 7 days"
                        />
                      </div>
                      <div className="flex items-end">
                        {formData.medicines.length > 1 && (
                          <Button 
                            type="button"
                            onClick={() => handleRemoveMedicine(index)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 border-red-600 hover:bg-red-50"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Advice */}
                <div className="space-y-2">
                  <Label htmlFor="advice">Doctor's Advice / Notes</Label>
                  <Textarea 
                    id="advice"
                    value={formData.advice}
                    onChange={(e) => setFormData(prev => ({ ...prev, advice: e.target.value }))}
                    placeholder="Additional advice, dietary instructions, precautions..."
                    rows={4}
                  />
                </div>

                {/* Follow-up Date */}
                <div className="space-y-2">
                  <Label htmlFor="followUpDate">Follow-up Date (Optional)</Label>
                  <Input 
                    id="followUpDate"
                    type="date"
                    value={formData.followUpDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, followUpDate: e.target.value }))}
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4 pt-6 border-t">
                  <Button 
                    onClick={() => handleFormSubmit(true)}
                    variant="outline"
                    className="flex-1"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save as Draft
                  </Button>
                  <Button 
                    onClick={() => handleFormSubmit(false)}
                    className="bg-medical-500 hover:bg-medical-600 flex-1"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Finalize & Send to ABHA
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setShowPrescriptionForm(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Prescription Details Popup */}
      {selectedPrescription && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-trust-800">Prescription Details</h3>
                  <p className="text-trust-600">{selectedPrescription.patientName} • {selectedPrescription.date}</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSelectedPrescription(null)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-trust-800 mb-2">Patient Information</h4>
                    <p><strong>Name:</strong> {selectedPrescription.patientName}</p>
                    <p><strong>ABHA ID:</strong> {selectedPrescription.patientId}</p>
                    <p><strong>Date:</strong> {selectedPrescription.date}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-trust-800 mb-2">Prescription Details</h4>
                    <p><strong>Doctor:</strong> {selectedPrescription.doctorName}</p>
                    <p><strong>Status:</strong> 
                      <Badge className={`ml-2 ${getStatusColor(selectedPrescription.status)}`}>
                        {selectedPrescription.status}
                      </Badge>
                    </p>
                    {selectedPrescription.followUpDate && (
                      <p><strong>Follow-up:</strong> {selectedPrescription.followUpDate}</p>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-trust-800 mb-2">Diagnosis</h4>
                  <p className="bg-gray-50 p-3 rounded">{selectedPrescription.diagnosis}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-trust-800 mb-3">Prescribed Medicines</h4>
                  <div className="space-y-3">
                    {selectedPrescription.medicines.map((medicine, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="grid md:grid-cols-4 gap-3">
                          <div>
                            <p className="text-sm text-trust-500">Medicine</p>
                            <p className="font-medium">{medicine.name}</p>
                          </div>
                          <div>
                            <p className="text-sm text-trust-500">Dosage</p>
                            <p className="font-medium">{medicine.dosage}</p>
                          </div>
                          <div>
                            <p className="text-sm text-trust-500">Frequency</p>
                            <p className="font-medium">{medicine.frequency}</p>
                          </div>
                          <div>
                            <p className="text-sm text-trust-500">Duration</p>
                            <p className="font-medium">{medicine.duration}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-trust-800 mb-2">Doctor's Advice</h4>
                  <p className="bg-blue-50 p-3 rounded border-l-4 border-blue-500">{selectedPrescription.advice}</p>
                </div>
              </div>

              <div className="flex space-x-4 mt-6 pt-4 border-t">
                <Button 
                  onClick={() => handleDownloadPDF(selectedPrescription.id)}
                  variant="outline" 
                  className="flex-1"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button 
                  onClick={() => handleEditPrescription(selectedPrescription)}
                  variant="outline" 
                  className="flex-1"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Prescription
                </Button>
                <Button 
                  onClick={() => handleReIssue(selectedPrescription)}
                  className="bg-medical-500 hover:bg-medical-600 flex-1"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Re-issue
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
