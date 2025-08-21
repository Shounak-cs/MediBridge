import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Stethoscope,
  Bell,
  ChevronDown,
  LayoutDashboard,
  Users,
  Video,
  Pill,
  BarChart3,
  Clock,
  AlertTriangle,
  Plus,
  Search,
  Calendar,
  Activity,
  TrendingUp,
  Eye,
  VideoIcon
} from "lucide-react";

// Import page components
import PatientCasesPage from "@/components/doctor/PatientCasesPage";
import ConsultationsPage from "@/components/doctor/ConsultationsPage";
import PrescriptionsPage from "@/components/doctor/PrescriptionsPage";
import AnalyticsPage from "@/components/doctor/AnalyticsPage";

// Dashboard Overview Component
function DashboardOverview() {
  const [showPrescriptionForm, setShowPrescriptionForm] = useState(false);

  const upcomingConsultations = [
    {
      id: 1,
      patientName: "John Doe",
      time: "2:00 PM",
      date: "Today",
      condition: "Follow-up Checkup",
      patientId: "ABHA123456"
    },
    {
      id: 2,
      patientName: "Sarah Wilson",
      time: "3:30 PM", 
      date: "Today",
      condition: "Diabetes Management",
      patientId: "ABHA789012"
    },
    {
      id: 3,
      patientName: "Michael Chen",
      time: "10:00 AM",
      date: "Tomorrow",
      condition: "Hypertension Review",
      patientId: "ABHA345678"
    }
  ];

  const patientCases = [
    {
      id: 1,
      patientName: "Emma Johnson",
      symptoms: "Chest pain, shortness of breath",
      urgency: "high",
      urgencyLabel: "High",
      lastUpdated: "2 hours ago",
      patientId: "ABHA456789"
    },
    {
      id: 2,
      patientName: "Robert Brown",
      symptoms: "Persistent cough, fever",
      urgency: "medium",
      urgencyLabel: "Medium",
      lastUpdated: "4 hours ago",
      patientId: "ABHA567890"
    },
    {
      id: 3,
      patientName: "Lisa Anderson",
      symptoms: "Regular checkup, blood pressure monitoring",
      urgency: "low",
      urgencyLabel: "Low",
      lastUpdated: "1 day ago",
      patientId: "ABHA678901"
    }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high": return "bg-red-500 text-white";
      case "medium": return "bg-yellow-500 text-white";
      case "low": return "bg-green-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-trust-800 mb-2">Welcome back, Dr. Johnson!</h2>
        <p className="text-trust-600">Here's your patient overview and upcoming consultations.</p>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-medical-500 to-medical-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Start New Consultation</h3>
                <p className="text-medical-100">Begin video call with patient</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Video className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="bg-gradient-to-br from-health-500 to-health-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          onClick={() => setShowPrescriptionForm(!showPrescriptionForm)}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Write Prescription</h3>
                <p className="text-health-100">Create digital prescription</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Pill className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">View Analytics</h3>
                <p className="text-purple-100">Track performance metrics</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Consultations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-medical-600" />
                Upcoming Consultations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingConsultations.map((consultation) => (
                <div key={consultation.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-medical-100 to-health-100 rounded-xl flex items-center justify-center">
                      <Activity className="w-6 h-6 text-medical-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-trust-800">{consultation.patientName}</h4>
                      <p className="text-sm text-trust-600">{consultation.condition}</p>
                      <div className="flex items-center text-sm text-trust-500 mt-1">
                        <Clock className="w-3 h-3 mr-1" />
                        {consultation.date} at {consultation.time}
                      </div>
                      <p className="text-xs text-trust-400">ID: {consultation.patientId}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Button className="bg-medical-500 hover:bg-medical-600 mb-2">
                      <VideoIcon className="w-3 h-3 mr-1" />
                      Join Video Call
                    </Button>
                    <div>
                      <Button variant="outline" size="sm">
                        <Eye className="w-3 h-3 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Patient Case List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2 text-health-600" />
                Recent Patient Cases
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {patientCases.map((case_) => (
                  <div key={case_.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-health-100 to-medical-100 rounded-lg flex items-center justify-center">
                        <AlertTriangle className="w-5 h-5 text-health-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-trust-800">{case_.patientName}</h4>
                        <p className="text-sm text-trust-600">{case_.symptoms}</p>
                        <p className="text-xs text-trust-500">Updated {case_.lastUpdated}</p>
                        <p className="text-xs text-trust-400">ID: {case_.patientId}</p>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <Badge className={getUrgencyColor(case_.urgency)}>
                        {case_.urgencyLabel}
                      </Badge>
                      <div>
                        <Button variant="outline" size="sm">
                          Review Case
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Analytics Summary */}
        <div className="space-y-6">
          {/* Today's Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
                Today's Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Consultations</span>
                <div className="flex items-center">
                  <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                  <span className="text-2xl font-bold text-trust-800">8</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Prescriptions</span>
                <span className="text-2xl font-bold text-health-600">12</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Follow-ups</span>
                <span className="text-2xl font-bold text-orange-600">3</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Patient Rating</span>
                <Badge className="bg-green-500">4.8/5</Badge>
              </div>

              <Button variant="outline" className="w-full mt-4">
                View Detailed Analytics
              </Button>
            </CardContent>
          </Card>

          {/* Quick Patient Search */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="w-5 h-5 mr-2 text-blue-600" />
                Quick Patient Lookup
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Input placeholder="Search by ABHA ID or Name..." />
              </div>
              <Button className="w-full bg-blue-500 hover:bg-blue-600">
                <Search className="w-4 h-4 mr-2" />
                Search Records
              </Button>
              
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-trust-600 mb-2">Recent Searches:</p>
                <ul className="text-xs text-trust-500 space-y-1">
                  <li>• John Doe (ABHA123456)</li>
                  <li>• Sarah Wilson (ABHA789012)</li>
                  <li>• Michael Chen (ABHA345678)</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function DoctorDashboard() {
  const [selectedMenuItem, setSelectedMenuItem] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "cases", label: "Patient Cases", icon: Users },
    { id: "consultations", label: "Consultations", icon: Video },
    { id: "prescriptions", label: "Prescriptions", icon: Pill },
    { id: "analytics", label: "Analytics", icon: BarChart3 }
  ];

  const renderPage = () => {
    switch (selectedMenuItem) {
      case "cases":
        return <PatientCasesPage />;
      case "consultations":
        return <ConsultationsPage />;
      case "prescriptions":
        return <PrescriptionsPage />;
      case "analytics":
        return <AnalyticsPage />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-50 via-white to-health-50">
      {/* Top Navigation */}
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-medical-500 to-health-500 rounded-xl flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-medical-600 to-health-600 bg-clip-text text-transparent">
                MediBridge
              </h1>
              <span className="text-trust-500">/ Doctor Portal</span>
            </div>

            {/* Right side - Notifications and Profile */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5 text-trust-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </Button>
              
              <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2">
                <div className="w-10 h-10 bg-gradient-to-br from-medical-500 to-health-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">Dr</span>
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-trust-800">Dr. Sarah Johnson</div>
                  <div className="text-xs text-trust-500">Cardiologist</div>
                </div>
                <ChevronDown className="w-4 h-4 text-trust-500" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-white border-r border-border h-screen sticky top-16 shadow-sm transition-all duration-300`}>
          <nav className="p-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="mb-4 w-full justify-center"
            >
              <BarChart3 className="w-4 h-4" />
            </Button>
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setSelectedMenuItem(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        selectedMenuItem === item.id
                          ? "bg-gradient-to-r from-medical-500 to-health-500 text-white"
                          : "text-trust-700 hover:bg-gray-100"
                      }`}
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {!sidebarCollapsed && (
                        <span className="font-medium">{item.label}</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
