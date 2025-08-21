import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  FileText,
  Clock,
  User,
  BookOpen,
  Plus,
  Activity,
  Stethoscope
} from "lucide-react";

export default function PatientDashboard() {
  const upcomingAppointments = [
    {
      id: 1,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      date: "Tomorrow",
      time: "2:00 PM",
      type: "In-Person Consultation",
      location: "Jadavpur Medical Center",
      distance: "1.2 km away"
    },
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      specialty: "General Physician",
      date: "Friday",
      time: "10:30 AM",
      type: "Follow-up",
      location: "Salt Lake Health Clinic",
      distance: "2.5 km away"
    }
  ];

  const nearbyDoctors = [
    {
      id: 3,
      doctor: "Dr. Priya Sharma",
      specialty: "Pediatrician",
      location: "Ballygunge Medical Center",
      distance: "1.8 km away",
      rating: 4.8,
      available: "Today 3:00 PM"
    },
    {
      id: 4,
      doctor: "Dr. Rajesh Kumar",
      specialty: "Dermatologist",
      location: "Park Street Clinic",
      distance: "3.1 km away",
      rating: 4.6,
      available: "Tomorrow 11:00 AM"
    },
    {
      id: 5,
      doctor: "Dr. Anita Roy",
      specialty: "Orthopedic",
      location: "Dhakuria Health Center",
      distance: "2.8 km away",
      rating: 4.7,
      available: "Monday 9:30 AM"
    }
  ];


  const healthTips = [
    {
      title: "Heart-Healthy Diet",
      description: "Learn about foods that support cardiovascular health",
      category: "Nutrition",
      readTime: "5 min read"
    },
    {
      title: "Hand Hygiene Best Practices",
      description: "Proper handwashing techniques to prevent illness",
      category: "Hygiene",
      readTime: "3 min read"
    },
    {
      title: "Managing Diabetes",
      description: "Tips for blood sugar monitoring and lifestyle adjustments",
      category: "Chronic Care",
      readTime: "7 min read"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-50 via-white to-health-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-medical-500 to-health-500 rounded-xl flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-medical-600 to-health-600 bg-clip-text text-transparent">
                MediBridge
              </h1>
              <span className="text-trust-500">/ Patient Portal</span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-health-600 border-health-600">
                <Activity className="w-3 h-3 mr-1" />
                Healthy
              </Badge>
              <Button variant="ghost" size="sm">
                <User className="w-4 h-4 mr-2" />
                John Doe
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-trust-800 mb-2">Welcome back, John!</h2>
          <p className="text-trust-600">Here's your health summary and upcoming appointments.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-medical-500 to-medical-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">Book Consultation</h3>
                  <p className="text-medical-100">Schedule with available doctors</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-health-500 to-health-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">Upload Symptoms</h3>
                  <p className="text-health-100">Share symptoms and photos</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Plus className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">Health Records</h3>
                  <p className="text-purple-100">View your complete history</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-3 space-y-6">
            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-medical-600" />
                  Upcoming Appointments
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-medical-100 to-health-100 rounded-xl flex items-center justify-center">
                        <User className="w-6 h-6 text-medical-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-trust-800">{appointment.doctor}</h4>
                        <p className="text-sm text-trust-600">{appointment.specialty}</p>
                        <div className="flex items-center text-sm text-trust-500 mt-1">
                          <Clock className="w-3 h-3 mr-1" />
                          {appointment.date} at {appointment.time}
                        </div>
                        <p className="text-xs text-trust-400 mt-1">{appointment.location} • {appointment.distance}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="mb-2">
                        {appointment.type}
                      </Badge>
                      <div>
                        <Button size="sm" className="bg-medical-500 hover:bg-medical-600">
                          <Calendar className="w-3 h-3 mr-1" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="border-t pt-4 mt-6">
                  <h4 className="font-semibold text-trust-800 mb-4">Available Doctors Nearby</h4>
                  <div className="space-y-3">
                    {nearbyDoctors.map((doctor) => (
                      <div key={doctor.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-health-100 to-medical-100 rounded-lg flex items-center justify-center">
                            <Stethoscope className="w-5 h-5 text-health-600" />
                          </div>
                          <div>
                            <h5 className="font-medium text-trust-800">{doctor.doctor}</h5>
                            <p className="text-xs text-trust-600">{doctor.specialty}</p>
                            <p className="text-xs text-trust-400">{doctor.location} • {doctor.distance}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center text-xs text-trust-500 mb-1">
                            <span className="text-yellow-500 mr-1">★</span>
                            {doctor.rating}
                          </div>
                          <p className="text-xs text-green-600 mb-2">{doctor.available}</p>
                          <Button size="sm" variant="outline" className="text-xs px-2 py-1">
                            Book
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule New Appointment
                </Button>
              </CardContent>
            </Card>

          </div>

          {/* Right Column */}
          <div className="space-y-6">

            {/* Health Education */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-purple-600" />
                  Health Education
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {healthTips.map((tip, index) => (
                  <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                    <h4 className="font-semibold text-trust-800 mb-1">{tip.title}</h4>
                    <p className="text-sm text-trust-600 mb-2">{tip.description}</p>
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="text-xs">
                        {tip.category}
                      </Badge>
                      <span className="text-xs text-trust-500">{tip.readTime}</span>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-4">
                  Browse All Articles
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
