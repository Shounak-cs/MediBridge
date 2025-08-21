import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3,
  TrendingUp,
  Clock,
  FileText,
  Users,
  Download,
  Filter,
  Calendar,
  Activity,
  Pill,
  Video,
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { useState } from "react";

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("30days");

  const overviewStats = {
    totalConsultations: 248,
    followUpsCompleted: 89,
    prescriptionsIssued: 156,
    avgConsultationTime: "22 mins",
    growthRate: "+15.2%"
  };

  const consultationTrend = [
    { day: "Dec 1", consultations: 8 },
    { day: "Dec 2", consultations: 12 },
    { day: "Dec 3", consultations: 10 },
    { day: "Dec 4", consultations: 15 },
    { day: "Dec 5", consultations: 18 },
    { day: "Dec 6", consultations: 14 },
    { day: "Dec 7", consultations: 16 },
    { day: "Dec 8", consultations: 11 },
    { day: "Dec 9", consultations: 13 },
    { day: "Dec 10", consultations: 19 }
  ];

  const casesByType = [
    { type: "Diabetes", count: 45, percentage: 28, color: "bg-blue-500" },
    { type: "Hypertension", count: 38, percentage: 24, color: "bg-green-500" },
    { type: "Respiratory Issues", count: 29, percentage: 18, color: "bg-yellow-500" },
    { type: "Fever/Infection", count: 25, percentage: 16, color: "bg-red-500" },
    { type: "Gastric Issues", count: 18, percentage: 11, color: "bg-purple-500" },
    { type: "Others", count: 5, percentage: 3, color: "bg-gray-500" }
  ];

  const prescriptionsByCategory = [
    { category: "Antibiotics", count: 42, percentage: 27, color: "bg-red-400" },
    { category: "Antihypertensives", count: 38, percentage: 24, color: "bg-blue-400" },
    { category: "Antidiabetics", count: 35, percentage: 22, color: "bg-green-400" },
    { category: "Painkillers", count: 25, percentage: 16, color: "bg-yellow-400" },
    { category: "Supplements", count: 16, percentage: 11, color: "bg-purple-400" }
  ];

  const followUpsPending = [
    {
      id: 1,
      patientName: "Rajesh Kumar",
      case: "Diabetes Management",
      followUpDate: "2024-12-17",
      urgency: "High",
      lastConsultation: "2024-12-10"
    },
    {
      id: 2,
      patientName: "Sunita Devi",
      case: "Hypertension Review",
      followUpDate: "2024-12-18",
      urgency: "Medium",
      lastConsultation: "2024-12-11"
    },
    {
      id: 3,
      patientName: "Amit Singh",
      case: "Respiratory Follow-up",
      followUpDate: "2024-12-19",
      urgency: "Low",
      lastConsultation: "2024-12-12"
    },
    {
      id: 4,
      patientName: "Priya Sharma",
      case: "Post-surgery Care",
      followUpDate: "2024-12-20",
      urgency: "High",
      lastConsultation: "2024-12-13"
    }
  ];

  const patientSatisfaction = {
    rating: 4.7,
    totalReviews: 142,
    distribution: [
      { stars: 5, count: 89, percentage: 63 },
      { stars: 4, count: 35, percentage: 25 },
      { stars: 3, count: 12, percentage: 8 },
      { stars: 2, count: 4, percentage: 3 },
      { stars: 1, count: 2, percentage: 1 }
    ]
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "High": return "bg-red-500 text-white";
      case "Medium": return "bg-yellow-500 text-white";
      case "Low": return "bg-green-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const maxConsultations = Math.max(...consultationTrend.map(d => d.consultations));
  const maxCaseCount = Math.max(...casesByType.map(c => c.count));

  const handleMarkFollowUpDone = (followUpId: number) => {
    console.log(`Marking follow-up ${followUpId} as done`);
  };

  const exportData = (format: string) => {
    console.log(`Exporting analytics data as ${format}`);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 space-y-4 md:space-y-0">
        <div>
          <h2 className="text-3xl font-bold text-trust-800 mb-2">Consultation Analytics</h2>
          <p className="text-trust-600">Track your practice performance and patient outcomes</p>
        </div>
        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-3">
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-medical-500"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 3 Months</option>
            <option value="year">This Year</option>
          </select>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button 
            onClick={() => exportData("csv")}
            variant="outline"
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button 
            onClick={() => exportData("pdf")}
            className="bg-medical-500 hover:bg-medical-600"
          >
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 mb-8">
        <Card className="md:col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Total Consultations</p>
                <p className="text-2xl font-bold text-trust-800">{overviewStats.totalConsultations}</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {overviewStats.growthRate}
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
                <p className="text-sm text-trust-600">Follow-ups Completed</p>
                <p className="text-2xl font-bold text-trust-800">{overviewStats.followUpsCompleted}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Pill className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Prescriptions Issued</p>
                <p className="text-2xl font-bold text-trust-800">{overviewStats.prescriptionsIssued}</p>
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
                <p className="text-sm text-trust-600">Avg Consultation Time</p>
                <p className="text-2xl font-bold text-trust-800">{overviewStats.avgConsultationTime}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-trust-600">Patient Rating</p>
                <p className="text-2xl font-bold text-trust-800">{patientSatisfaction.rating}/5</p>
                <p className="text-xs text-trust-500">{patientSatisfaction.totalReviews} reviews</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Consultation Trend Chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
                Consultations Over Last 30 Days
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {consultationTrend.map((day, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <span className="text-sm font-medium text-trust-700 w-16">{day.day}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <Progress 
                          value={(day.consultations / maxConsultations) * 100} 
                          className="flex-1 mr-3" 
                        />
                        <span className="text-sm font-semibold text-trust-800 w-8">
                          {day.consultations}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">Daily Average</span>
                  <span className="text-xl font-bold text-blue-600">14.2</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patient Satisfaction */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-orange-600" />
                Patient Satisfaction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-trust-800">{patientSatisfaction.rating}</div>
                <div className="text-sm text-trust-600">out of 5 stars</div>
                <div className="text-xs text-trust-500">{patientSatisfaction.totalReviews} total reviews</div>
              </div>
              
              <div className="space-y-2">
                {patientSatisfaction.distribution.map((rating, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="text-sm w-8">{rating.stars}★</span>
                    <div className="flex-1">
                      <Progress value={rating.percentage} className="h-2" />
                    </div>
                    <span className="text-xs text-trust-500 w-8">{rating.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Cases by Type */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-green-600" />
              Distribution of Cases by Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {casesByType.map((caseType, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="flex items-center space-x-3 flex-1">
                    <div className={`w-4 h-4 ${caseType.color} rounded`}></div>
                    <span className="text-sm font-medium text-trust-700 w-32">{caseType.type}</span>
                    <div className="flex-1">
                      <Progress value={(caseType.count / maxCaseCount) * 100} className="h-3" />
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-trust-800">{caseType.count}</span>
                    <span className="text-xs text-trust-500 ml-2">({caseType.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Prescriptions by Category */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Pill className="w-5 h-5 mr-2 text-purple-600" />
              Prescriptions by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {prescriptionsByCategory.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 ${category.color} rounded`}></div>
                    <span className="text-sm font-medium text-trust-700">{category.category}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-trust-800">{category.count}</span>
                    <span className="text-xs text-trust-500 ml-2">({category.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Pie Chart Visualization */}
            <div className="mt-6 grid grid-cols-3 gap-2">
              {prescriptionsByCategory.slice(0, 3).map((category, index) => (
                <div key={index} className="text-center p-2 bg-gray-50 rounded">
                  <div className={`w-8 h-8 ${category.color} rounded-full mx-auto mb-1`}></div>
                  <div className="text-xs font-medium">{category.category}</div>
                  <div className="text-xs text-trust-500">{category.percentage}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Follow-ups Pending */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-yellow-600" />
            Follow-ups Pending ({followUpsPending.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Patient Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Case</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Follow-up Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Urgency</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Last Consultation</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Action</th>
                </tr>
              </thead>
              <tbody>
                {followUpsPending.map((followUp, index) => (
                  <tr 
                    key={followUp.id} 
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="py-3 px-4">
                      <p className="font-medium text-trust-800">{followUp.patientName}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-sm text-trust-600">{followUp.case}</p>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center text-sm text-trust-600">
                        <Calendar className="w-3 h-3 mr-1" />
                        {followUp.followUpDate}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={getUrgencyColor(followUp.urgency)}>
                        {followUp.urgency}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-sm text-trust-600">{followUp.lastConsultation}</p>
                    </td>
                    <td className="py-3 px-4">
                      <Button 
                        size="sm" 
                        onClick={() => handleMarkFollowUpDone(followUp.id)}
                        className="bg-green-500 hover:bg-green-600"
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Mark Done
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {followUpsPending.length === 0 && (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">All follow-ups are up to date</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
