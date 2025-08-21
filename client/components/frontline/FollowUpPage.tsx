import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  UserCheck,
  Search,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowUp,
  Phone,
  MapPin,
  Pill,
  User,
  Activity,
  Plus
} from "lucide-react";
import { useState } from "react";

export default function FollowUpPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [selectedPatient, setSelectedPatient] = useState<number | null>(null);
  const [followUpNote, setFollowUpNote] = useState("");

  const followUpCases = [
    {
      id: 1,
      patientName: "Rajesh Kumar",
      age: 45,
      phone: "+91 98765 43210",
      location: "Block A, Sector 5",
      condition: "Hypertension",
      lastVisit: "2024-12-10",
      nextDue: "2024-12-17",
      priority: "High",
      status: "Pending",
      doctorNotes: "Monitor BP daily, follow medication schedule",
      prescription: "Amlodipine 5mg daily, lifestyle changes",
      vitalsLastCheck: { bp: "160/100", weight: "75kg", sugar: "140 mg/dL" },
      compliance: "Partial"
    },
    {
      id: 2,
      patientName: "Sunita Devi",
      age: 32,
      phone: "+91 98765 43211",
      location: "Block B, Sector 3",
      condition: "Post-delivery care",
      lastVisit: "2024-12-12",
      nextDue: "2024-12-19",
      priority: "Medium",
      status: "Pending",
      doctorNotes: "Check iron levels, infant feeding guidance",
      prescription: "Iron tablets, nutritional supplements",
      vitalsLastCheck: { bp: "120/80", weight: "58kg", iron: "9.5 g/dL" },
      compliance: "Good"
    },
    {
      id: 3,
      patientName: "Amit Singh",
      age: 28,
      phone: "+91 98765 43212",
      location: "Block C, Sector 7",
      condition: "Diabetes management",
      lastVisit: "2024-12-08",
      nextDue: "2024-12-15",
      priority: "High",
      status: "Overdue",
      doctorNotes: "Blood sugar monitoring, diet control",
      prescription: "Metformin 500mg twice daily",
      vitalsLastCheck: { bp: "130/85", weight: "68kg", sugar: "180 mg/dL" },
      compliance: "Poor"
    },
    {
      id: 4,
      patientName: "Priya Sharma",
      age: 35,
      phone: "+91 98765 43213",
      location: "Block A, Sector 2",
      condition: "Tuberculosis treatment",
      lastVisit: "2024-12-13",
      nextDue: "2024-12-20",
      priority: "High",
      status: "Pending",
      doctorNotes: "Ensure medication compliance, monitor side effects",
      prescription: "DOTS therapy, nutritional support",
      vitalsLastCheck: { bp: "110/70", weight: "52kg", chest: "Clear" },
      compliance: "Good"
    },
    {
      id: 5,
      patientName: "Ravi Patel",
      age: 52,
      phone: "+91 98765 43214",
      location: "Block D, Sector 4",
      condition: "Chronic kidney disease",
      lastVisit: "2024-12-11",
      nextDue: "2024-12-18",
      priority: "Medium",
      status: "Pending",
      doctorNotes: "Monitor fluid intake, protein restriction",
      prescription: "Calcium carbonate, restricted diet",
      vitalsLastCheck: { bp: "140/90", weight: "65kg", creatinine: "2.1 mg/dL" },
      compliance: "Good"
    }
  ];

  const completedFollowUps = [
    {
      id: 6,
      patientName: "Kavita Singh",
      condition: "Antenatal checkup",
      completedDate: "2024-12-14",
      outcome: "Normal progress, next visit scheduled"
    },
    {
      id: 7,
      patientName: "Deepak Kumar",
      condition: "Post-surgery follow-up",
      completedDate: "2024-12-13",
      outcome: "Healing well, stitches removed"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-500 text-white";
      case "Medium": return "bg-yellow-500 text-white";
      case "Low": return "bg-green-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending": return "bg-blue-100 text-blue-800";
      case "Overdue": return "bg-red-100 text-red-800";
      case "Completed": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getComplianceColor = (compliance: string) => {
    switch (compliance) {
      case "Good": return "text-green-600";
      case "Partial": return "text-yellow-600";
      case "Poor": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const filteredCases = followUpCases.filter(case_ => {
    const matchesSearch = case_.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         case_.condition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === "all" || case_.priority === priorityFilter;
    
    return matchesSearch && matchesPriority;
  });

  const handleMarkCompleted = (caseId: number) => {
    if (!followUpNote.trim()) {
      alert("Please add a follow-up note before marking as completed");
      return;
    }
    
    console.log(`Marking case ${caseId} as completed with note: ${followUpNote}`);
    setSelectedPatient(null);
    setFollowUpNote("");
    // Update case status in real implementation
  };

  const handleEscalateToDoctor = (caseId: number) => {
    console.log(`Escalating case ${caseId} to doctor`);
    // Implement escalation logic
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 space-y-4 md:space-y-0">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-trust-800 mb-2">Follow-up Cases</h2>
          <p className="text-trust-600">Track patient follow-ups and prescription compliance</p>
        </div>
        <Button className="bg-health-500 hover:bg-health-600 w-full md:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Schedule Follow-up
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Total Cases</p>
                <p className="text-xl font-bold text-trust-800">{followUpCases.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Overdue</p>
                <p className="text-xl font-bold text-trust-800">
                  {followUpCases.filter(c => isOverdue(c.nextDue)).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">High Priority</p>
                <p className="text-xl font-bold text-trust-800">
                  {followUpCases.filter(c => c.priority === "High").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">This Week</p>
                <p className="text-xl font-bold text-trust-800">{completedFollowUps.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative col-span-2">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input
                placeholder="Search by patient name or condition..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <select 
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-health-500"
            >
              <option value="all">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Follow-up Cases */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCheck className="w-5 h-5 mr-2 text-health-600" />
                Pending Follow-ups ({filteredCases.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredCases.map((case_) => (
                  <div 
                    key={case_.id} 
                    className={`border rounded-lg p-4 transition-colors cursor-pointer ${
                      selectedPatient === case_.id ? 'border-health-500 bg-health-50' : 'border-gray-200 hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedPatient(case_.id)}
                  >
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-3 md:space-y-0">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold text-trust-800">{case_.patientName}</h4>
                          <Badge className={getPriorityColor(case_.priority)}>
                            {case_.priority}
                          </Badge>
                          <Badge className={getStatusColor(case_.status)}>
                            {case_.status}
                          </Badge>
                          {isOverdue(case_.nextDue) && (
                            <Badge className="bg-red-500 text-white">
                              <Clock className="w-3 h-3 mr-1" />
                              Overdue
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-2 text-sm text-trust-600 mb-2">
                          <p>Age: {case_.age} • {case_.condition}</p>
                          <p className="flex items-center">
                            <Phone className="w-3 h-3 mr-1" />
                            {case_.phone}
                          </p>
                          <p className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {case_.location}
                          </p>
                          <p className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            Due: {case_.nextDue}
                          </p>
                        </div>
                        
                        <div className="text-sm">
                          <p className="text-trust-700 mb-1">
                            <strong>Doctor's Notes:</strong> {case_.doctorNotes}
                          </p>
                          <p className="text-trust-600 mb-1">
                            <strong>Prescription:</strong> {case_.prescription}
                          </p>
                          <p className={`font-medium ${getComplianceColor(case_.compliance)}`}>
                            Compliance: {case_.compliance}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Phone className="w-3 h-3 mr-1" />
                          Call
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEscalateToDoctor(case_.id);
                          }}
                        >
                          <ArrowUp className="w-3 h-3 mr-1" />
                          Escalate
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredCases.length === 0 && (
                <div className="text-center py-8">
                  <UserCheck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No follow-up cases found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Action Panel */}
        <div className="space-y-6">
          {/* Follow-up Action */}
          {selectedPatient && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-health-600" />
                  Follow-up Action
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-trust-800 mb-2">
                    Patient: {filteredCases.find(c => c.id === selectedPatient)?.patientName}
                  </p>
                  <p className="text-sm text-trust-600">
                    Add follow-up notes and mark completion status
                  </p>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-trust-700">Follow-up Notes</label>
                  <Textarea
                    value={followUpNote}
                    onChange={(e) => setFollowUpNote(e.target.value)}
                    placeholder="Record patient status, vitals, compliance, next steps..."
                    rows={4}
                  />
                </div>
                
                <div className="space-y-3">
                  <Button 
                    onClick={() => handleMarkCompleted(selectedPatient)}
                    className="w-full bg-green-500 hover:bg-green-600"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Mark Completed
                  </Button>
                  
                  <Button 
                    onClick={() => handleEscalateToDoctor(selectedPatient)}
                    variant="outline" 
                    className="w-full border-orange-500 text-orange-600 hover:bg-orange-50"
                  >
                    <ArrowUp className="w-4 h-4 mr-2" />
                    Escalate to Doctor
                  </Button>
                  
                  <Button 
                    onClick={() => setSelectedPatient(null)}
                    variant="outline" 
                    className="w-full"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recent Completions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                Recent Completions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {completedFollowUps.map((completion) => (
                <div key={completion.id} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-trust-800 text-sm">{completion.patientName}</h4>
                  <p className="text-xs text-trust-600 mb-1">{completion.condition}</p>
                  <p className="text-xs text-green-700">{completion.outcome}</p>
                  <p className="text-xs text-trust-500 mt-1">Completed: {completion.completedDate}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Due Today</span>
                <span className="text-lg font-bold text-red-600">
                  {followUpCases.filter(c => c.nextDue === "2024-12-15").length}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Completed Today</span>
                <span className="text-lg font-bold text-green-600">2</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Remaining</span>
                <span className="text-lg font-bold text-blue-600">
                  {followUpCases.filter(c => c.status === "Pending").length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
