import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  ClipboardList,
  Search,
  Filter,
  Download,
  Calendar,
  User,
  Activity,
  MapPin,
  Clock,
  FileText,
  Eye,
  Edit
} from "lucide-react";
import { useState } from "react";

export default function ReportsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const patientRecords = [
    {
      id: 1,
      name: "Rajesh Kumar",
      age: 45,
      gender: "Male",
      registrationDate: "2024-12-15",
      symptoms: ["Fever", "Cough"],
      severity: "Moderate",
      status: "Synced",
      location: "Block A, Sector 5",
      vitals: { bp: "140/90", temp: "101°F", spo2: "96%" },
      followUpRequired: true
    },
    {
      id: 2,
      name: "Sunita Devi",
      age: 32,
      gender: "Female",
      registrationDate: "2024-12-15",
      symptoms: ["Headache", "Body ache"],
      severity: "Mild",
      status: "Pending",
      location: "Block B, Sector 3",
      vitals: { bp: "120/80", temp: "99°F", spo2: "98%" },
      followUpRequired: false
    },
    {
      id: 3,
      name: "Amit Singh",
      age: 28,
      gender: "Male",
      registrationDate: "2024-12-14",
      symptoms: ["Chest pain", "Shortness of breath"],
      severity: "Severe",
      status: "Synced",
      location: "Block C, Sector 7",
      vitals: { bp: "160/100", temp: "Normal", spo2: "94%" },
      followUpRequired: true
    },
    {
      id: 4,
      name: "Priya Sharma",
      age: 35,
      gender: "Female",
      registrationDate: "2024-12-14",
      symptoms: ["Nausea", "Vomiting"],
      severity: "Moderate",
      status: "Synced",
      location: "Block A, Sector 2",
      vitals: { bp: "110/70", temp: "100°F", spo2: "97%" },
      followUpRequired: false
    },
    {
      id: 5,
      name: "Ravi Patel",
      age: 52,
      gender: "Male",
      registrationDate: "2024-12-13",
      symptoms: ["Fatigue", "Dizziness"],
      severity: "Mild",
      status: "Synced",
      location: "Block D, Sector 4",
      vitals: { bp: "130/85", temp: "Normal", spo2: "96%" },
      followUpRequired: true
    }
  ];

  const healthReports = [
    {
      id: 1,
      title: "Weekly Community Health Survey",
      type: "Health Survey",
      dateSubmitted: "2024-12-15",
      area: "Sector 5-7",
      status: "Submitted",
      findings: "Increased respiratory symptoms in Block A"
    },
    {
      id: 2,
      title: "Vaccination Coverage Report",
      type: "Vaccination",
      dateSubmitted: "2024-12-14",
      area: "Sector 1-4",
      status: "Pending",
      findings: "70% coverage achieved, targeting remaining 30%"
    },
    {
      id: 3,
      title: "Water Quality Assessment",
      type: "Environmental",
      dateSubmitted: "2024-12-13",
      area: "Sector 3",
      status: "Submitted",
      findings: "Water sources need immediate attention"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Severe": return "bg-red-500 text-white";
      case "Moderate": return "bg-yellow-500 text-white";
      case "Mild": return "bg-green-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Synced": return "bg-green-100 text-green-800";
      case "Pending": return "bg-orange-100 text-orange-800";
      case "Submitted": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredPatients = patientRecords.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || patient.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const exportToCSV = () => {
    const csvContent = [
      ["Name", "Age", "Gender", "Date", "Symptoms", "Severity", "Status", "Location"],
      ...filteredPatients.map(p => [
        p.name, p.age, p.gender, p.registrationDate, 
        p.symptoms.join("; "), p.severity, p.status, p.location
      ])
    ].map(row => row.join(",")).join("\n");
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'patient_reports.csv';
    a.click();
  };

  const exportToPDF = () => {
    // Mock PDF export
    console.log("Exporting to PDF...");
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 space-y-4 md:space-y-0">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-trust-800 mb-2">Reports & Data</h2>
          <p className="text-trust-600">View patient registrations and health reports</p>
        </div>
        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-3">
          <Button onClick={exportToCSV} variant="outline" className="w-full md:w-auto">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button onClick={exportToPDF} className="bg-health-500 hover:bg-health-600 w-full md:w-auto">
            <FileText className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Total Patients</p>
                <p className="text-xl font-bold text-trust-800">{patientRecords.length}</p>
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
                <p className="text-sm text-trust-600">Synced Today</p>
                <p className="text-xl font-bold text-trust-800">
                  {patientRecords.filter(p => p.status === "Synced" && p.registrationDate === "2024-12-15").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Pending Sync</p>
                <p className="text-xl font-bold text-trust-800">
                  {patientRecords.filter(p => p.status === "Pending").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <ClipboardList className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Follow-ups</p>
                <p className="text-xl font-bold text-trust-800">
                  {patientRecords.filter(p => p.followUpRequired).length}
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
                placeholder="Search patients by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-health-500"
            >
              <option value="all">All Status</option>
              <option value="Synced">Synced</option>
              <option value="Pending">Pending</option>
            </select>
            
            <Button variant="outline" className="w-full">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Patient Records */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="w-5 h-5 mr-2 text-blue-600" />
                Patient Records ({filteredPatients.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredPatients.map((patient) => (
                  <div key={patient.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-3 md:space-y-0">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold text-trust-800">{patient.name}</h4>
                          <Badge className={getSeverityColor(patient.severity)}>
                            {patient.severity}
                          </Badge>
                          <Badge className={getStatusColor(patient.status)}>
                            {patient.status}
                          </Badge>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-2 text-sm text-trust-600">
                          <p>Age: {patient.age} • {patient.gender}</p>
                          <p>Date: {patient.registrationDate}</p>
                          <p className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {patient.location}
                          </p>
                          <p>Symptoms: {patient.symptoms.join(", ")}</p>
                        </div>
                        
                        <div className="mt-2 text-xs text-trust-500">
                          Vitals: BP {patient.vitals.bp} | Temp {patient.vitals.temp} | SpO2 {patient.vitals.spo2}
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredPatients.length === 0 && (
                <div className="text-center py-8">
                  <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No patient records found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Health Reports */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <ClipboardList className="w-5 h-5 mr-2 text-health-600" />
                Health Reports
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {healthReports.map((report) => (
                <div key={report.id} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-trust-800 text-sm">{report.title}</h4>
                    <Badge className={getStatusColor(report.status)} size="sm">
                      {report.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-1 text-xs text-trust-600">
                    <p>Type: {report.type}</p>
                    <p>Date: {report.dateSubmitted}</p>
                    <p>Area: {report.area}</p>
                    <p className="text-trust-700 font-medium">{report.findings}</p>
                  </div>
                  
                  <Button size="sm" variant="outline" className="w-full mt-3">
                    <Eye className="w-3 h-3 mr-1" />
                    View Report
                  </Button>
                </div>
              ))}
              
              <Button className="w-full bg-health-500 hover:bg-health-600">
                <FileText className="w-4 h-4 mr-2" />
                Create New Report
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Weekly Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Patients Registered</span>
                <span className="text-lg font-bold text-trust-800">12</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Reports Submitted</span>
                <span className="text-lg font-bold text-health-600">3</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Follow-ups Completed</span>
                <span className="text-lg font-bold text-green-600">8</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Coverage Area</span>
                <Badge variant="outline">Sector 1-7</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
