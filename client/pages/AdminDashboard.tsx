import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import AnalyticsPage from "@/components/admin/AnalyticsPage";
import OutbreakPage from "@/components/admin/OutbreakPage";
import SystemLogsPage from "@/components/admin/SystemLogsPage";
import UserManagementPage from "@/components/admin/UserManagementPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp,
  Activity,
  Calendar,
  Video,
  MessageSquare,
  Settings,
  Key,
  Globe,
  UserCheck,
  Server,
  Eye,
  Users,
  MapPin,
  AlertTriangle,
  FileText,
  Clock
} from "lucide-react";

// Dashboard Overview Component
function DashboardOverview() {
  const consultationStats = {
    today: 156,
    thisWeek: 892,
    videoConsultations: 68,
    textConsultations: 32,
    trend: "+12.5%"
  };

  const commonSymptoms = [
    { symptom: "Fever", count: 89, percentage: 28 },
    { symptom: "Cough", count: 76, percentage: 24 },
    { symptom: "Headache", count: 58, percentage: 18 },
    { symptom: "Fatigue", count: 45, percentage: 14 },
    { symptom: "Shortness of breath", count: 32, percentage: 10 },
    { symptom: "Other", count: 18, percentage: 6 }
  ];

  const outbreakData = [
    { region: "North Delhi", level: "high", cases: 45, color: "bg-red-500" },
    { region: "South Mumbai", level: "medium", cases: 23, color: "bg-yellow-500" },
    { region: "East Kolkata", level: "low", cases: 8, color: "bg-green-500" },
    { region: "Central Chennai", level: "medium", cases: 18, color: "bg-yellow-500" },
    { region: "West Bangalore", level: "low", cases: 12, color: "bg-green-500" }
  ];

  const systemLogs = [
    { id: 1, action: "New doctor onboarded", user: "Dr. Amit Sharma", time: "2 minutes ago", type: "user" },
    { id: 2, action: "Outbreak alert raised", location: "North Delhi", time: "15 minutes ago", type: "alert" },
    { id: 3, action: "API access granted", organization: "WHO India", time: "1 hour ago", type: "api" },
    { id: 4, action: "System backup completed", status: "Success", time: "2 hours ago", type: "system" },
    { id: 5, action: "User reported", user: "Patient ID: 12345", time: "3 hours ago", type: "report" }
  ];

  const trendData = [
    { month: "Jan", consultations: 2400, vaccinations: 1800 },
    { month: "Feb", consultations: 2800, vaccinations: 2100 },
    { month: "Mar", consultations: 3200, vaccinations: 2400 },
    { month: "Apr", consultations: 3800, vaccinations: 2800 },
    { month: "May", consultations: 4200, vaccinations: 3200 },
    { month: "Jun", consultations: 4800, vaccinations: 3600 }
  ];

  const getLogIcon = (type: string) => {
    switch (type) {
      case "user": return UserCheck;
      case "alert": return AlertTriangle;
      case "api": return Key;
      case "system": return Server;
      case "report": return Eye;
      default: return Activity;
    }
  };

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-trust-800 mb-2">Public Health Dashboard</h2>
        <p className="text-trust-600">Monitor system health, analyze trends, and manage public health data.</p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Consultations Today</p>
                <p className="text-3xl font-bold">{consultationStats.today}</p>
                <p className="text-blue-100 text-xs">↑ {consultationStats.trend} from yesterday</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">This Week</p>
                <p className="text-3xl font-bold">{consultationStats.thisWeek}</p>
                <p className="text-purple-100 text-xs">Consultations completed</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Video Consultations</p>
                <p className="text-3xl font-bold">{consultationStats.videoConsultations}%</p>
                <p className="text-green-100 text-xs">vs {consultationStats.textConsultations}% text</p>
              </div>
              <Video className="w-8 h-8 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Active Alerts</p>
                <p className="text-3xl font-bold">3</p>
                <p className="text-orange-100 text-xs">Outbreak monitoring</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Takes 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          {/* Health Analytics Dashboard */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-blue-600" />
                  Health Analytics Dashboard
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Common Symptoms Chart */}
              <div className="mb-8">
                <h4 className="font-semibold text-trust-800 mb-4">Most Common Reported Symptoms</h4>
                <div className="space-y-3">
                  {commonSymptoms.map((symptom, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 flex-1">
                        <span className="text-sm font-medium text-trust-700 w-32">{symptom.symptom}</span>
                        <div className="flex-1">
                          <Progress value={symptom.percentage} className="h-2" />
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <span className="text-sm font-semibold text-trust-800">{symptom.count}</span>
                        <span className="text-xs text-trust-500 ml-1">({symptom.percentage}%)</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation Type Ratio */}
              <div>
                <h4 className="font-semibold text-trust-800 mb-4">Consultation Types</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                    <Video className="w-8 h-8 text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm text-trust-600">Video Consultations</p>
                      <p className="text-2xl font-bold text-blue-600">{consultationStats.videoConsultations}%</p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-purple-50 rounded-lg">
                    <MessageSquare className="w-8 h-8 text-purple-600 mr-3" />
                    <div>
                      <p className="text-sm text-trust-600">Text Consultations</p>
                      <p className="text-2xl font-bold text-purple-600">{consultationStats.textConsultations}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Insights & Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                Data Insights & Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trendData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <span className="font-medium text-trust-800 w-12">{data.month}</span>
                      <div className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span className="text-sm text-trust-600">Consultations: {data.consultations}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-trust-600">Vaccinations: {data.vaccinations}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center text-green-600">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      <span className="text-sm">↑ {Math.round((data.consultations / 2000) * 10)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Outbreak Monitoring */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-red-600" />
                Outbreak Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Interactive Map View</p>
                <p className="text-xs text-gray-500">Heatmap visualization</p>
              </div>
              
              <div className="space-y-3">
                {outbreakData.map((outbreak, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 ${outbreak.color} rounded-full`}></div>
                      <div>
                        <p className="text-sm font-medium text-trust-800">{outbreak.region}</p>
                        <p className="text-xs text-trust-600">{outbreak.cases} cases</p>
                      </div>
                    </div>
                    <Badge 
                      variant={outbreak.level === "high" ? "destructive" : outbreak.level === "medium" ? "default" : "secondary"}
                      className={outbreak.level === "medium" ? "bg-yellow-500" : ""}
                    >
                      {outbreak.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Administration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="w-5 h-5 mr-2 text-purple-600" />
                System Administration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <button className="w-full flex items-center justify-start px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Users className="w-4 h-4 mr-2" />
                Manage Users
              </button>
              <button className="w-full flex items-center justify-start px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Key className="w-4 h-4 mr-2" />
                Manage API Access
              </button>
              <button className="w-full flex items-center justify-start px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Globe className="w-4 h-4 mr-2" />
                Manage Telemedicine Rooms
              </button>
              <button className="w-full flex items-center justify-start px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Server className="w-4 h-4 mr-2" />
                System Configuration
              </button>
            </CardContent>
          </Card>

          {/* Recent System Logs */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2 text-gray-600" />
                Recent System Logs
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {systemLogs.map((log) => {
                const LogIcon = getLogIcon(log.type);
                return (
                  <div key={log.id} className="flex items-start space-x-3 p-2 hover:bg-gray-50 rounded-lg">
                    <LogIcon className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-trust-800 truncate">{log.action}</p>
                      <p className="text-xs text-trust-600">
                        {log.user || log.location || log.organization || log.status}
                      </p>
                      <p className="text-xs text-trust-500">{log.time}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "analytics":
        return <AnalyticsPage />;
      case "outbreak":
        return <OutbreakPage />;
      case "logs":
        return <SystemLogsPage />;
      case "users":
        return <UserManagementPage />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <AdminLayout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </AdminLayout>
  );
}
