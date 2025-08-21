import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Video,
  Calendar,
  Clock,
  User,
  Phone,
  Eye,
  FileText,
  Plus,
  Upload,
  Mic,
  MicOff,
  VideoOff,
  X,
  MessageSquare
} from "lucide-react";
import { useState } from "react";

interface Consultation {
  id: number;
  patientName: string;
  patientId: string;
  date: string;
  time: string;
  caseType: string;
  status: "Scheduled" | "Ongoing" | "Completed" | "Cancelled";
  duration?: string;
  notes?: string;
  prescription?: string;
  followUpRequired?: boolean;
  consultationType: "Video" | "Audio" | "Chat";
}

export default function ConsultationsPage() {
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");
  const [selectedConsultation, setSelectedConsultation] = useState<Consultation | null>(null);
  const [showVideoInterface, setShowVideoInterface] = useState(false);
  const [consultationNotes, setConsultationNotes] = useState("");
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);

  const upcomingConsultations: Consultation[] = [
    {
      id: 1,
      patientName: "Rajesh Kumar",
      patientId: "ABHA123456789",
      date: "Today",
      time: "2:00 PM",
      caseType: "Cardiology Follow-up",
      status: "Scheduled",
      consultationType: "Video"
    },
    {
      id: 2,
      patientName: "Sunita Devi",
      patientId: "ABHA987654321",
      date: "Today",
      time: "3:30 PM",
      caseType: "General Consultation",
      status: "Scheduled",
      consultationType: "Video"
    },
    {
      id: 3,
      patientName: "Amit Singh",
      patientId: "ABHA456789123",
      date: "Tomorrow",
      time: "10:00 AM",
      caseType: "Respiratory Assessment",
      status: "Scheduled",
      consultationType: "Video"
    },
    {
      id: 4,
      patientName: "Priya Sharma",
      patientId: "ABHA789012345",
      date: "Tomorrow",
      time: "2:30 PM",
      caseType: "Prescription Review",
      status: "Scheduled",
      consultationType: "Audio"
    }
  ];

  const pastConsultations: Consultation[] = [
    {
      id: 5,
      patientName: "Deepak Kumar",
      patientId: "ABHA345678901",
      date: "2024-12-14",
      time: "4:00 PM",
      caseType: "Diabetes Management",
      status: "Completed",
      duration: "25 minutes",
      consultationType: "Video",
      notes: "Patient showing good glucose control. Continue current medication.",
      prescription: "Metformin 500mg twice daily, continue for 3 months",
      followUpRequired: true
    },
    {
      id: 6,
      patientName: "Kavita Singh",
      patientId: "ABHA234567890",
      date: "2024-12-14",
      time: "11:30 AM",
      caseType: "Hypertension Review",
      status: "Completed",
      duration: "20 minutes",
      consultationType: "Video",
      notes: "Blood pressure controlled. Lifestyle modifications discussed.",
      prescription: "Amlodipine 5mg daily, reduce salt intake",
      followUpRequired: true
    },
    {
      id: 7,
      patientName: "Ravi Patel",
      patientId: "ABHA567890123",
      date: "2024-12-13",
      time: "3:15 PM",
      caseType: "Post-surgery Follow-up",
      status: "Completed",
      duration: "30 minutes",
      consultationType: "Video",
      notes: "Healing progressing well. No complications observed.",
      prescription: "Antibiotic course completed, continue wound care",
      followUpRequired: false
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Scheduled": return "bg-blue-100 text-blue-800";
      case "Ongoing": return "bg-green-100 text-green-800";
      case "Completed": return "bg-gray-100 text-gray-800";
      case "Cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getConsultationTypeIcon = (type: string) => {
    switch (type) {
      case "Video": return <Video className="w-4 h-4" />;
      case "Audio": return <Phone className="w-4 h-4" />;
      case "Chat": return <MessageSquare className="w-4 h-4" />;
      default: return <Video className="w-4 h-4" />;
    }
  };

  const handleJoinCall = (consultation: Consultation) => {
    setSelectedConsultation(consultation);
    setShowVideoInterface(true);
  };

  const handleEndCall = () => {
    setShowVideoInterface(false);
    setSelectedConsultation(null);
    setConsultationNotes("");
  };

  const currentConsultations = activeTab === "upcoming" ? upcomingConsultations : pastConsultations;

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 space-y-4 md:space-y-0">
        <div>
          <h2 className="text-3xl font-bold text-trust-800 mb-2">Consultations</h2>
          <p className="text-trust-600">Manage your patient consultations and video calls</p>
        </div>
        <Button className="bg-medical-500 hover:bg-medical-600 w-full md:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Start New Consultation
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Today</p>
                <p className="text-xl font-bold text-trust-800">
                  {upcomingConsultations.filter(c => c.date === "Today").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Video className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Video Calls</p>
                <p className="text-xl font-bold text-trust-800">
                  {upcomingConsultations.filter(c => c.consultationType === "Video").length}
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
                <p className="text-sm text-trust-600">This Week</p>
                <p className="text-xl font-bold text-trust-800">
                  {pastConsultations.filter(c => c.status === "Completed").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Follow-ups</p>
                <p className="text-xl font-bold text-trust-800">
                  {pastConsultations.filter(c => c.followUpRequired).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab("upcoming")}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === "upcoming"
              ? "bg-white text-medical-600 shadow-sm"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Upcoming Consultations</span>
          <Badge variant="secondary" className="text-xs">
            {upcomingConsultations.length}
          </Badge>
        </button>
        <button
          onClick={() => setActiveTab("past")}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === "past"
              ? "bg-white text-medical-600 shadow-sm"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Past Consultations</span>
          <Badge variant="secondary" className="text-xs">
            {pastConsultations.length}
          </Badge>
        </button>
      </div>

      {/* Consultations List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentConsultations.map((consultation) => (
          <Card key={consultation.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{consultation.patientName}</CardTitle>
                  <p className="text-sm text-trust-600">{consultation.patientId}</p>
                </div>
                <Badge className={getStatusColor(consultation.status)}>
                  {consultation.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center text-sm text-trust-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  {consultation.date} at {consultation.time}
                </div>
                <div className="flex items-center text-sm text-trust-600">
                  {getConsultationTypeIcon(consultation.consultationType)}
                  <span className="ml-2">{consultation.caseType}</span>
                </div>
                {consultation.duration && (
                  <div className="flex items-center text-sm text-trust-600">
                    <Clock className="w-4 h-4 mr-2" />
                    Duration: {consultation.duration}
                  </div>
                )}
              </div>

              {consultation.status === "Completed" && consultation.notes && (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs font-medium text-trust-700 mb-1">Notes:</p>
                  <p className="text-sm text-trust-600">{consultation.notes}</p>
                </div>
              )}

              <div className="flex space-x-2">
                {activeTab === "upcoming" ? (
                  <>
                    <Button 
                      onClick={() => handleJoinCall(consultation)}
                      className="bg-medical-500 hover:bg-medical-600 flex-1"
                      disabled={consultation.status === "Cancelled"}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Join Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <Phone className="w-4 h-4" />
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="outline" 
                      onClick={() => setSelectedConsultation(consultation)}
                      className="flex-1"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Summary
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileText className="w-4 h-4" />
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {currentConsultations.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              {activeTab === "upcoming" ? "No upcoming consultations" : "No past consultations"}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Video Call Interface */}
      {showVideoInterface && selectedConsultation && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
          <div className="w-full h-full max-w-6xl max-h-screen p-4">
            <div className="bg-white rounded-lg h-full flex flex-col">
              {/* Header */}
              <div className="p-4 border-b flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Video Consultation</h3>
                  <p className="text-sm text-trust-600">{selectedConsultation.patientName}</p>
                </div>
                <Button variant="ghost" onClick={handleEndCall}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="flex-1 flex">
                {/* Video Area */}
                <div className="flex-1 bg-gray-900 relative rounded-lg m-4">
                  {/* Patient Video */}
                  <div className="w-full h-full bg-gray-800 rounded-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <User className="w-16 h-16 mx-auto mb-4" />
                      <p className="text-lg">{selectedConsultation.patientName}</p>
                      <p className="text-sm opacity-75">Video call in progress...</p>
                    </div>
                  </div>

                  {/* Doctor Video (Picture-in-Picture) */}
                  <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-700 rounded-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <User className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm">Dr. Sarah Johnson</p>
                    </div>
                  </div>

                  {/* Call Controls */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4">
                    <Button
                      variant={isAudioEnabled ? "default" : "destructive"}
                      size="sm"
                      onClick={() => setIsAudioEnabled(!isAudioEnabled)}
                      className="rounded-full w-12 h-12"
                    >
                      {isAudioEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                    </Button>
                    <Button
                      variant={isVideoEnabled ? "default" : "destructive"}
                      size="sm"
                      onClick={() => setIsVideoEnabled(!isVideoEnabled)}
                      className="rounded-full w-12 h-12"
                    >
                      {isVideoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={handleEndCall}
                      className="rounded-full w-12 h-12"
                    >
                      <Phone className="w-5 h-5 rotate-135" />
                    </Button>
                  </div>
                </div>

                {/* Notes Panel */}
                <div className="w-80 border-l p-4 space-y-4">
                  <h4 className="font-semibold">Consultation Notes</h4>
                  <Textarea
                    value={consultationNotes}
                    onChange={(e) => setConsultationNotes(e.target.value)}
                    placeholder="Take notes during the consultation..."
                    rows={10}
                  />
                  
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Report
                    </Button>
                    <Button variant="outline" className="w-full">
                      <FileText className="w-4 h-4 mr-2" />
                      Write Prescription
                    </Button>
                    <Button className="w-full bg-green-500 hover:bg-green-600">
                      Save Notes
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Consultation Summary Popup */}
      {selectedConsultation && !showVideoInterface && activeTab === "past" && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-trust-800">{selectedConsultation.patientName}</h3>
                  <p className="text-trust-600">{selectedConsultation.caseType}</p>
                  <p className="text-sm text-trust-500">{selectedConsultation.date} at {selectedConsultation.time}</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSelectedConsultation(null)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-trust-800 mb-2">Consultation Duration</h4>
                  <p className="text-trust-600">{selectedConsultation.duration}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-trust-800 mb-2">Consultation Notes</h4>
                  <p className="text-trust-600 bg-gray-50 p-3 rounded">{selectedConsultation.notes}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-trust-800 mb-2">Prescription</h4>
                  <p className="text-trust-600 bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                    {selectedConsultation.prescription}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-trust-800 mb-2">Follow-up Required</h4>
                  <Badge className={selectedConsultation.followUpRequired ? "bg-yellow-500 text-white" : "bg-green-500 text-white"}>
                    {selectedConsultation.followUpRequired ? "Yes" : "No"}
                  </Badge>
                </div>
              </div>

              <div className="flex space-x-4 mt-6 pt-4 border-t">
                <Button variant="outline" className="flex-1">
                  <FileText className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button className="bg-medical-500 hover:bg-medical-600 flex-1">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule Follow-up
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
