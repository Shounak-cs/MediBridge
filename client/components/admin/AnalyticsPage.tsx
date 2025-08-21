import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3,
  Download,
  Filter,
  TrendingUp,
  TrendingDown,
  Calendar,
  Video,
  MessageSquare,
  Users,
  Activity,
  Heart,
  Brain,
  Baby
} from "lucide-react";

export default function AnalyticsPage() {
  const overviewStats = {
    totalConsultations: 15420,
    videoRatio: 68,
    textRatio: 32,
    growth: "+12.5%"
  };

  const commonSymptoms = [
    { symptom: "Fever", count: 892, percentage: 28 },
    { symptom: "Cough", count: 764, percentage: 24 },
    { symptom: "Headache", count: 581, percentage: 18 },
    { symptom: "Fatigue", count: 450, percentage: 14 },
    { symptom: "Shortness of breath", count: 320, percentage: 10 }
  ];

  const dailyTrend = [
    { day: "Dec 1", consultations: 450 },
    { day: "Dec 2", consultations: 520 },
    { day: "Dec 3", consultations: 480 },
    { day: "Dec 4", consultations: 610 },
    { day: "Dec 5", consultations: 580 },
    { day: "Dec 6", consultations: 720 },
    { day: "Dec 7", consultations: 680 },
    { day: "Dec 8", consultations: 750 },
    { day: "Dec 9", consultations: 820 },
    { day: "Dec 10", consultations: 780 }
  ];

  const consultationTypes = [
    { type: "General Medicine", count: 6842, percentage: 44, color: "bg-blue-500" },
    { type: "Pediatrics", count: 3084, percentage: 20, color: "bg-green-500" },
    { type: "Mental Health", count: 2313, percentage: 15, color: "bg-purple-500" },
    { type: "Cardiology", count: 1542, percentage: 10, color: "bg-red-500" },
    { type: "Others", count: 1639, percentage: 11, color: "bg-gray-500" }
  ];

  const regionData = [
    { region: "Jadavpur", consultations: 2450 },
    { region: "Sector 5 Salt Lake", consultations: 2180 },
    { region: "Behala", consultations: 1950 },
    { region: "Ballygunge", consultations: 1720 },
    { region: "Dhakuria", consultations: 1650 },
    { region: "Park Street", consultations: 1480 },
    { region: "Shyambazar", consultations: 1280 },
    { region: "Salt Lake City", consultations: 1150 }
  ];

  const maxRegionValue = Math.max(...regionData.map(r => r.consultations));

  return (
    <div>
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-trust-800 mb-2">Health Analytics</h2>
          <p className="text-trust-600">Comprehensive insights into healthcare delivery and trends</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter Data
          </Button>
          <Button className="bg-purple-500 hover:bg-purple-600">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Consultations</p>
                <p className="text-4xl font-bold">{overviewStats.totalConsultations.toLocaleString()}</p>
                <div className="flex items-center text-blue-100 text-sm mt-2">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  {overviewStats.growth} from last month
                </div>
              </div>
              <Activity className="w-12 h-12 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Video Consultations</p>
                <p className="text-4xl font-bold">{overviewStats.videoRatio}%</p>
                <p className="text-green-100 text-sm mt-2">vs {overviewStats.textRatio}% text-based</p>
              </div>
              <Video className="w-12 h-12 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Top Symptoms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {commonSymptoms.slice(0, 3).map((symptom, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-trust-700">{symptom.symptom}</span>
                  <Badge variant="outline">{symptom.count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Daily Consultations Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
              Daily Consultations Trend (Last 10 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dailyTrend.map((day, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-trust-700 w-16">{day.day}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <Progress 
                        value={(day.consultations / 900) * 100} 
                        className="flex-1 mr-3" 
                      />
                      <span className="text-sm font-semibold text-trust-800 w-12">
                        {day.consultations}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-800">Average Daily Consultations</span>
                <span className="text-xl font-bold text-blue-600">625</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Consultation Types Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2 text-purple-600" />
              Consultation Types Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Pie Chart Simulation */}
            <div className="space-y-4 mb-6">
              {consultationTypes.map((type, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 ${type.color} rounded-full`}></div>
                    <span className="text-sm font-medium text-trust-700">{type.type}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-trust-800">{type.count}</span>
                    <span className="text-xs text-trust-500 ml-2">({type.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Visual representation */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                <Heart className="w-6 h-6 text-blue-600 mr-3" />
                <div>
                  <p className="text-xs text-blue-800">General Medicine</p>
                  <p className="text-lg font-bold text-blue-600">44%</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-green-50 rounded-lg">
                <Baby className="w-6 h-6 text-green-600 mr-3" />
                <div>
                  <p className="text-xs text-green-800">Pediatrics</p>
                  <p className="text-lg font-bold text-green-600">20%</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-purple-50 rounded-lg">
                <Brain className="w-6 h-6 text-purple-600 mr-3" />
                <div>
                  <p className="text-xs text-purple-800">Mental Health</p>
                  <p className="text-lg font-bold text-purple-600">15%</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-red-50 rounded-lg">
                <Activity className="w-6 h-6 text-red-600 mr-3" />
                <div>
                  <p className="text-xs text-red-800">Cardiology</p>
                  <p className="text-lg font-bold text-red-600">10%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Region-wise Consultation Volume */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-green-600" />
            Region-wise Consultation Volume
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {regionData.map((region, index) => (
              <div key={index} className="flex items-center space-x-4">
                <span className="text-sm font-medium text-trust-700 w-20">{region.region}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <Progress 
                      value={(region.consultations / maxRegionValue) * 100} 
                      className="flex-1 mr-3"
                    />
                    <span className="text-sm font-semibold text-trust-800 w-16">
                      {region.consultations.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <p className="text-sm text-green-800">Top Region</p>
              <p className="text-xl font-bold text-green-600">Jadavpur</p>
              <p className="text-xs text-green-600">2,450 consultations</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-blue-800">Total Regions</p>
              <p className="text-xl font-bold text-blue-600">8</p>
              <p className="text-xs text-blue-600">Active coverage</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg text-center">
              <p className="text-sm text-purple-800">Average per Region</p>
              <p className="text-xl font-bold text-purple-600">1,735</p>
              <p className="text-xs text-purple-600">consultations</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
