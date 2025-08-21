import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  User,
  FileText,
  UserCheck,
  Activity,
  MapPin,
  Clock,
  Plus,
  Phone,
  Upload,
  Calendar
} from "lucide-react";
import { useState } from "react";

export default function DashboardOverview() {
  const [lastSyncTime] = useState("10 minutes ago");
  
  const summaryStats = {
    offlineRecords: 3,
    syncedToday: 8,
    areaAlerts: 2,
    pendingFollowUps: 5
  };

  const locallySavedPatients = [
    {
      id: 1,
      name: "Rajesh Kumar",
      age: 45,
      symptoms: ["Fever", "Cough"],
      savedAt: "2 hours ago",
      priority: "Medium"
    },
    {
      id: 2,
      name: "Sunita Devi", 
      age: 32,
      symptoms: ["Headache", "Body ache"],
      savedAt: "4 hours ago",
      priority: "Low"
    },
    {
      id: 3,
      name: "Amit Singh",
      age: 28,
      symptoms: ["Chest pain", "Shortness of breath"],
      savedAt: "1 day ago",
      priority: "High"
    }
  ];

  const recentSubmissions = [
    {
      id: 1,
      name: "Priya Sharma",
      condition: "Antenatal checkup",
      timestamp: "09:30 AM",
      status: "Synced"
    },
    {
      id: 2,
      name: "Ravi Patel",
      condition: "Diabetes follow-up",
      timestamp: "11:15 AM", 
      status: "Synced"
    },
    {
      id: 3,
      name: "Kavita Singh",
      condition: "Vaccination",
      timestamp: "02:45 PM",
      status: "Synced"
    }
  ];

  const areaAlerts = [
    {
      id: 1,
      title: "High fever cases in Sector 5",
      severity: "High",
      description: "Unusual increase in fever cases reported in Block A, Sector 5",
      time: "2 hours ago",
      affected: "15 cases"
    },
    {
      id: 2,
      title: "Water contamination - Sector 3",
      severity: "Medium", 
      description: "Potential water source contamination affecting Block C",
      time: "5 hours ago",
      affected: "200 residents"
    }
  ];

  const upcomingFollowUps = [
    {
      id: 1,
      patientName: "Deepak Kumar",
      condition: "Hypertension",
      dueTime: "Tomorrow 10:00 AM",
      priority: "High"
    },
    {
      id: 2,
      patientName: "Meera Devi",
      condition: "Post-delivery care",
      dueTime: "Today 4:00 PM",
      priority: "Medium"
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

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High": return "bg-red-100 text-red-800 border-red-200";
      case "Medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Low": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleSyncRecord = (recordId: number) => {
    console.log(`Syncing record ${recordId}`);
    // Implement sync logic
  };

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-trust-800 mb-2">Welcome back, Priya!</h2>
        <p className="text-trust-600">Here's your community health overview and pending tasks.</p>
        <p className="text-sm text-trust-500 mt-1">Last sync: {lastSyncTime}</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Offline Records</p>
                <p className="text-2xl font-bold">{summaryStats.offlineRecords}</p>
                <p className="text-orange-100 text-xs">Need sync</p>
              </div>
              <RefreshCw className="w-8 h-8 text-orange-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Synced Today</p>
                <p className="text-2xl font-bold">{summaryStats.syncedToday}</p>
                <p className="text-green-100 text-xs">Successful</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">Area Alerts</p>
                <p className="text-2xl font-bold">{summaryStats.areaAlerts}</p>
                <p className="text-red-100 text-xs">Active</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Follow-ups</p>
                <p className="text-2xl font-bold">{summaryStats.pendingFollowUps}</p>
                <p className="text-blue-100 text-xs">Pending</p>
              </div>
              <UserCheck className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-health-500 to-health-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Register New Patient</h3>
                <p className="text-health-100">Add patient to database</p>
              </div>
              <Plus className="w-8 h-8 text-health-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Report Health Issue</h3>
                <p className="text-purple-100">Community health alert</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-purple-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Follow Up Case</h3>
                <p className="text-blue-100">Check patient progress</p>
              </div>
              <UserCheck className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Locally Saved Patients */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <User className="w-5 h-5 mr-2 text-orange-600" />
                  Locally Saved Patients ({locallySavedPatients.length})
                </div>
                <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Sync All
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {locallySavedPatients.map((patient) => (
                <div key={patient.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-health-100 rounded-lg flex items-center justify-center">
                      <User className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-trust-800">{patient.name}</h4>
                      <p className="text-sm text-trust-600">Age {patient.age} • {patient.symptoms.join(", ")}</p>
                      <p className="text-xs text-trust-500">Saved {patient.savedAt}</p>
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge className={getPriorityColor(patient.priority)}>
                      {patient.priority}
                    </Badge>
                    <div>
                      <Button 
                        size="sm" 
                        onClick={() => handleSyncRecord(patient.id)}
                        className="bg-orange-500 hover:bg-orange-600"
                      >
                        <Upload className="w-3 h-3 mr-1" />
                        Sync
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Submissions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                Recent Submissions (Today)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentSubmissions.map((submission) => (
                <div key={submission.id} className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-trust-800">{submission.name}</h4>
                      <p className="text-sm text-trust-600">{submission.condition}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-trust-500">{submission.timestamp}</p>
                    <Badge className="bg-green-500 text-white text-xs">
                      {submission.status}
                    </Badge>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full">
                View All Submissions
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Area Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-red-600" />
                Community Health Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {areaAlerts.map((alert) => (
                <div key={alert.id} className={`p-4 border rounded-lg ${getSeverityColor(alert.severity)}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-sm">{alert.title}</h4>
                    <Badge className={getPriorityColor(alert.severity)}>
                      {alert.severity}
                    </Badge>
                  </div>
                  <p className="text-sm mb-2">{alert.description}</p>
                  <div className="flex justify-between items-center text-xs">
                    <span>Affected: {alert.affected}</span>
                    <span>{alert.time}</span>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Report New Alert
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Follow-ups */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                Upcoming Follow-ups
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingFollowUps.map((followUp) => (
                <div key={followUp.id} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium text-trust-800 text-sm">{followUp.patientName}</h4>
                    <Badge className={getPriorityColor(followUp.priority)} size="sm">
                      {followUp.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-trust-600 mb-1">{followUp.condition}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-trust-500">{followUp.dueTime}</p>
                    <Button size="sm" variant="outline">
                      <Phone className="w-3 h-3 mr-1" />
                      Call
                    </Button>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full">
                View All Follow-ups
              </Button>
            </CardContent>
          </Card>

          {/* Daily Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Today's Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Patients Registered</span>
                <span className="text-lg font-bold text-health-600">3</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Reports Submitted</span>
                <span className="text-lg font-bold text-blue-600">2</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Follow-ups Done</span>
                <span className="text-lg font-bold text-green-600">4</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600 text-sm">Coverage Area</span>
                <Badge variant="outline">Sector 3-5</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
