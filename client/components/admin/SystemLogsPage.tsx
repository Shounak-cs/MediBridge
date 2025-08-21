import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  FileText,
  Search,
  Filter,
  Download,
  Clock,
  User,
  Activity,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Key,
  Server,
  UserCheck,
  Eye
} from "lucide-react";
import { useState } from "react";

export default function SystemLogsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const systemLogs = [
    {
      id: 1,
      timestamp: "2024-12-15 14:30:25",
      userRole: "Doctor",
      user: "Dr. Sarah Johnson",
      action: "Patient consultation completed",
      details: "Video consultation with Patient ID: ABHA123456",
      status: "Success",
      ipAddress: "192.168.1.101"
    },
    {
      id: 2,
      timestamp: "2024-12-15 14:25:12",
      userRole: "Admin",
      user: "Admin User",
      action: "New doctor onboarded",
      details: "Dr. Amit Sharma registered with license verification",
      status: "Success",
      ipAddress: "10.0.0.45"
    },
    {
      id: 3,
      timestamp: "2024-12-15 14:20:08",
      userRole: "Frontline Worker",
      user: "ASHA Worker - Priya Sharma",
      action: "Patient registration attempt",
      details: "Failed to register patient - ABHA ID validation error",
      status: "Failed",
      ipAddress: "192.168.2.67"
    },
    {
      id: 4,
      timestamp: "2024-12-15 14:15:33",
      userRole: "System",
      user: "System Process",
      action: "Database backup completed",
      details: "Daily backup process finished successfully - 2.3GB",
      status: "Success",
      ipAddress: "127.0.0.1"
    },
    {
      id: 5,
      timestamp: "2024-12-15 14:10:47",
      userRole: "Doctor",
      user: "Dr. Michael Chen",
      action: "Prescription generated",
      details: "E-prescription created for Patient ID: ABHA789012",
      status: "Success",
      ipAddress: "192.168.1.89"
    },
    {
      id: 6,
      timestamp: "2024-12-15 14:05:19",
      userRole: "Admin",
      user: "Admin User",
      action: "API access granted",
      details: "WHO India granted read access to health analytics",
      status: "Success",
      ipAddress: "10.0.0.45"
    },
    {
      id: 7,
      timestamp: "2024-12-15 14:00:55",
      userRole: "Patient",
      user: "John Doe",
      action: "Login attempt",
      details: "Multiple failed login attempts detected",
      status: "Failed",
      ipAddress: "203.45.67.89"
    },
    {
      id: 8,
      timestamp: "2024-12-15 13:55:12",
      userRole: "Frontline Worker",
      user: "ANM - Kavita Singh",
      action: "Community health report uploaded",
      details: "Weekly health survey data for Rural Area Block-7",
      status: "Success",
      ipAddress: "192.168.3.101"
    },
    {
      id: 9,
      timestamp: "2024-12-15 13:50:38",
      userRole: "System",
      user: "Alert System",
      action: "Outbreak alert raised",
      details: "Respiratory illness spike detected in North Delhi",
      status: "Success",
      ipAddress: "127.0.0.1"
    },
    {
      id: 10,
      timestamp: "2024-12-15 13:45:22",
      userRole: "Doctor",
      user: "Dr. Lisa Anderson",
      action: "Patient history accessed",
      details: "Viewed complete medical history for Patient ID: ABHA345678",
      status: "Success",
      ipAddress: "192.168.1.156"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: "Database backup completed",
      user: "System",
      time: "2 minutes ago",
      type: "system"
    },
    {
      id: 2,
      action: "New doctor onboarded",
      user: "Dr. Amit Sharma",
      time: "15 minutes ago",
      type: "user"
    },
    {
      id: 3,
      action: "Outbreak alert raised",
      user: "Alert System",
      time: "1 hour ago",
      type: "alert"
    },
    {
      id: 4,
      action: "API access granted",
      user: "WHO India",
      time: "2 hours ago",
      type: "api"
    },
    {
      id: 5,
      action: "Patient reported issue",
      user: "Patient ID: 12345",
      time: "3 hours ago",
      type: "report"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Success": return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "Failed": return <XCircle className="w-4 h-4 text-red-600" />;
      default: return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Success": return "bg-green-500 text-white";
      case "Failed": return "bg-red-500 text-white";
      default: return "bg-yellow-500 text-white";
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Doctor": return "bg-blue-100 text-blue-800";
      case "Admin": return "bg-purple-100 text-purple-800";
      case "Frontline Worker": return "bg-green-100 text-green-800";
      case "Patient": return "bg-orange-100 text-orange-800";
      case "System": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "user": return UserCheck;
      case "alert": return AlertTriangle;
      case "api": return Key;
      case "system": return Server;
      case "report": return Eye;
      default: return Activity;
    }
  };

  const filteredLogs = systemLogs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || log.userRole === roleFilter;
    const matchesStatus = statusFilter === "all" || log.status === statusFilter;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div>
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-trust-800 mb-2">System Logs & Activities</h2>
          <p className="text-trust-600">Monitor system activities, user actions, and security events</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button className="bg-purple-500 hover:bg-purple-600">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <select 
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Roles</option>
              <option value="Doctor">Doctor</option>
              <option value="Admin">Admin</option>
              <option value="Frontline Worker">Frontline Worker</option>
              <option value="Patient">Patient</option>
              <option value="System">System</option>
            </select>
            
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Status</option>
              <option value="Success">Success</option>
              <option value="Failed">Failed</option>
            </select>
            
            <Button variant="outline" className="w-full">
              <Filter className="w-4 h-4 mr-2" />
              Advanced Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Main Logs Table */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-600" />
                System Activity Logs ({filteredLogs.length} entries)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-trust-800">Timestamp</th>
                      <th className="text-left py-3 px-4 font-semibold text-trust-800">User / Role</th>
                      <th className="text-left py-3 px-4 font-semibold text-trust-800">Action</th>
                      <th className="text-left py-3 px-4 font-semibold text-trust-800">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-trust-800">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLogs.map((log, index) => (
                      <tr 
                        key={log.id} 
                        className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center text-sm text-trust-600">
                            <Clock className="w-3 h-3 mr-2" />
                            {log.timestamp}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="text-sm font-medium text-trust-800">{log.user}</p>
                            <Badge className={`text-xs ${getRoleColor(log.userRole)}`}>
                              {log.userRole}
                            </Badge>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-sm text-trust-800">{log.action}</p>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(log.status)}
                            <Badge className={`text-xs ${getStatusBadge(log.status)}`}>
                              {log.status}
                            </Badge>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-sm text-trust-600 max-w-xs truncate" title={log.details}>
                            {log.details}
                          </p>
                          <p className="text-xs text-trust-400">IP: {log.ipAddress}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredLogs.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No logs found matching your criteria</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Activity Timeline */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-green-600" />
                Recent Activities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivities.map((activity, index) => {
                const ActivityIcon = getActivityIcon(activity.type);
                return (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
                        <ActivityIcon className="w-4 h-4 text-purple-600" />
                      </div>
                      {index < recentActivities.length - 1 && (
                        <div className="w-0.5 h-8 bg-gray-200 mx-auto mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-trust-800 truncate">
                        {activity.action}
                      </p>
                      <p className="text-xs text-trust-600">{activity.user}</p>
                      <p className="text-xs text-trust-500">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
              
              <Button variant="outline" className="w-full mt-4">
                <Eye className="w-4 h-4 mr-2" />
                View All Activities
              </Button>
            </CardContent>
          </Card>

          {/* Log Statistics */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Log Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Total Entries</span>
                <span className="text-2xl font-bold text-trust-800">10,247</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Success Rate</span>
                <Badge className="bg-green-500">94.2%</Badge>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Failed Actions</span>
                <span className="text-lg font-bold text-red-600">592</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Today's Logs</span>
                <span className="text-lg font-bold text-blue-600">156</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
