import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin,
  AlertTriangle,
  Bell,
  Eye,
  Clock,
  TrendingUp,
  Send,
  CheckCircle,
  Users,
  Activity,
  Shield
} from "lucide-react";

export default function OutbreakPage() {
  const outbreakRegions = [
    {
      id: 1,
      region: "Jadavpur",
      state: "West Bengal",
      level: "high",
      cases: 32,
      newCases: 6,
      lastUpdated: "2 hours ago",
      status: "Active Alert",
      population: "350K",
      coordinates: { lat: 22.4995, lng: 88.3712 }
    },
    {
      id: 2,
      region: "Sector 5 Salt Lake",
      state: "West Bengal",
      level: "medium",
      cases: 18,
      newCases: 3,
      lastUpdated: "3 hours ago",
      status: "Monitoring",
      population: "280K",
      coordinates: { lat: 22.6076, lng: 88.4285 }
    },
    {
      id: 3,
      region: "Behala",
      state: "West Bengal",
      level: "medium",
      cases: 15,
      newCases: 2,
      lastUpdated: "4 hours ago",
      status: "Monitoring",
      population: "400K",
      coordinates: { lat: 22.4833, lng: 88.3167 }
    },
    {
      id: 4,
      region: "Ballygunge",
      state: "West Bengal",
      level: "low",
      cases: 8,
      newCases: 1,
      lastUpdated: "5 hours ago",
      status: "Stable",
      population: "250K",
      coordinates: { lat: 22.5338, lng: 88.3626 }
    },
    {
      id: 5,
      region: "Dhakuria",
      state: "West Bengal",
      level: "low",
      cases: 6,
      newCases: 1,
      lastUpdated: "6 hours ago",
      status: "Stable",
      population: "180K",
      coordinates: { lat: 22.5036, lng: 88.3586 }
    },
    {
      id: 6,
      region: "Park Street",
      state: "West Bengal",
      level: "medium",
      cases: 12,
      newCases: 2,
      lastUpdated: "3 hours ago",
      status: "Monitoring",
      population: "150K",
      coordinates: { lat: 22.5541, lng: 88.3503 }
    },
    {
      id: 7,
      region: "Shyambazar",
      state: "West Bengal",
      level: "low",
      cases: 9,
      newCases: 1,
      lastUpdated: "7 hours ago",
      status: "Stable",
      population: "200K",
      coordinates: { lat: 22.5958, lng: 88.3697 }
    }
  ];

  const currentAlerts = [
    {
      id: 1,
      title: "Respiratory Illness Spike",
      region: "Jadavpur",
      severity: "high",
      time: "2 hours ago",
      description: "Unusual increase in respiratory symptoms reported",
      acknowledged: false
    },
    {
      id: 2,
      title: "Fever Cluster Detected",
      region: "Park Street",
      severity: "medium",
      time: "3 hours ago",
      description: "Multiple fever cases in residential area",
      acknowledged: true
    },
    {
      id: 3,
      title: "GI Symptoms Pattern",
      region: "Behala",
      severity: "medium",
      time: "4 hours ago",
      description: "Gastrointestinal symptoms cluster identified",
      acknowledged: false
    }
  ];

  const getSeverityColor = (level: string) => {
    switch (level) {
      case "high": return "bg-red-500";
      case "medium": return "bg-yellow-500";
      case "low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const getSeverityBadge = (level: string) => {
    switch (level) {
      case "high": return "bg-red-500 text-white";
      case "medium": return "bg-yellow-500 text-white";
      case "low": return "bg-green-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active Alert": return "text-red-600";
      case "Monitoring": return "text-yellow-600";
      case "Stable": return "text-green-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-trust-800 mb-2">Outbreak Monitoring</h2>
          <p className="text-trust-600">Real-time surveillance and alert management system</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Eye className="w-4 h-4 mr-2" />
            View Reports
          </Button>
          <Button className="bg-red-500 hover:bg-red-600">
            <Send className="w-4 h-4 mr-2" />
            Send Alert
          </Button>
        </div>
      </div>

      {/* Alert Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">High Risk Areas</p>
                <p className="text-3xl font-bold">1</p>
                <p className="text-red-100 text-xs">Active monitoring</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm">Medium Risk Areas</p>
                <p className="text-3xl font-bold">3</p>
                <p className="text-yellow-100 text-xs">Under surveillance</p>
              </div>
              <Activity className="w-8 h-8 text-yellow-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Safe Areas</p>
                <p className="text-3xl font-bold">3</p>
                <p className="text-green-100 text-xs">Normal status</p>
              </div>
              <Shield className="w-8 h-8 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Cases</p>
                <p className="text-3xl font-bold">100</p>
                <p className="text-blue-100 text-xs">Across Kolkata regions</p>
              </div>
              <Users className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Map and Regions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Interactive Map */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-red-600" />
                  Interactive Outbreak Map - Kolkata
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>High Risk</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span>Medium Risk</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Safe</span>
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Google Maps Heatmap for Kolkata */}
              <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Kolkata Outbreak Heatmap</h3>
                <p className="text-gray-500 mb-4">Google Maps integration showing outbreak severity across Kolkata regions</p>

                {/* Google Maps Embed Placeholder */}
                <div className="bg-white rounded-lg p-6 mb-4">
                  <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500 text-sm">Google Maps Heatmap</p>
                      <p className="text-gray-400 text-xs">Focused on Kolkata (22.5726°N, 88.3639°E)</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
                  {outbreakRegions.map((region) => (
                    <div key={region.id} className="flex items-center space-x-2 p-2 bg-white rounded-lg shadow-sm">
                      <div className={`w-3 h-3 ${getSeverityColor(region.level)} rounded-full`}></div>
                      <span className="text-xs font-medium">{region.region}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 text-xs text-gray-500">
                  Interactive heatmap showing real-time outbreak data across Kolkata metropolitan area
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Region-specific Cards */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-600" />
                Region Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {outbreakRegions.map((region) => (
                  <div key={region.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 ${getSeverityColor(region.level)} rounded-full`}></div>
                      <div>
                        <h4 className="font-semibold text-trust-800">{region.region}, {region.state}</h4>
                        <p className="text-sm text-trust-600">Population: {region.population}</p>
                        <div className="flex items-center text-sm text-trust-500 mt-1">
                          <Clock className="w-3 h-3 mr-1" />
                          Updated {region.lastUpdated}
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-trust-800">{region.cases}</p>
                          <p className="text-xs text-trust-500">Total Cases</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-orange-600">+{region.newCases}</p>
                          <p className="text-xs text-trust-500">New Today</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getSeverityBadge(region.level)}>
                          {region.level.toUpperCase()}
                        </Badge>
                        <span className={`text-sm font-medium ${getStatusColor(region.status)}`}>
                          {region.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Alerts */}
        <div className="space-y-6">
          {/* Current Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="w-5 h-5 mr-2 text-orange-600" />
                Current Outbreak Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentAlerts.map((alert) => (
                <div key={alert.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-trust-800">{alert.title}</h4>
                      <p className="text-sm text-trust-600">{alert.region}</p>
                      <p className="text-xs text-trust-500 mt-1">{alert.description}</p>
                    </div>
                    <Badge className={getSeverityBadge(alert.severity)}>
                      {alert.severity.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center text-xs text-trust-500">
                      <Clock className="w-3 h-3 mr-1" />
                      {alert.time}
                    </div>
                    <div className="flex space-x-2">
                      {alert.acknowledged ? (
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Acknowledged
                        </Badge>
                      ) : (
                        <Button size="sm" variant="outline">
                          Acknowledge
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="space-y-3 pt-4 border-t">
                <h4 className="font-semibold text-trust-800">Alert Actions</h4>
                <Button className="w-full bg-orange-500 hover:bg-orange-600">
                  <Send className="w-4 h-4 mr-2" />
                  Send Notification to Workers
                </Button>
                <Button variant="outline" className="w-full">
                  <Bell className="w-4 h-4 mr-2" />
                  Create New Alert
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                Outbreak Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Active Alerts</span>
                <span className="text-2xl font-bold text-red-600">3</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Kolkata Areas Monitored</span>
                <span className="text-2xl font-bold text-blue-600">7</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Cases Today</span>
                <span className="text-2xl font-bold text-orange-600">+16</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-trust-600">Response Time</span>
                <Badge className="bg-green-500">&lt; 2h</Badge>
              </div>

              <Button variant="outline" className="w-full mt-4">
                View Detailed Reports
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
