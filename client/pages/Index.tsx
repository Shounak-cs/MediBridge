import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Stethoscope, 
  Users, 
  Heart, 
  Shield, 
  Video, 
  FileText, 
  Calendar,
  ChevronRight,
  UserCircle,
  Activity
} from "lucide-react";
import { useState } from "react";

export default function Index() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const roles = [
    {
      id: "patient",
      title: "Patient",
      description: "Book teleconsultations, upload symptoms, view prescriptions",
      icon: Heart,
      color: "bg-medical-500 hover:bg-medical-600",
      features: [
        "Book video consultations",
        "Upload symptoms & photos",
        "View prescriptions & history",
        "Access health education"
      ]
    },
    {
      id: "doctor",
      title: "Doctor",
      description: "View patient cases, conduct consultations, write prescriptions",
      icon: Stethoscope,
      color: "bg-health-500 hover:bg-health-600",
      features: [
        "Manage patient cases",
        "Video consultations",
        "Digital prescriptions",
        "Patient history access"
      ]
    },
    {
      id: "frontline",
      title: "Frontline Worker",
      description: "Register patients, upload reports, follow up on care",
      icon: Users,
      color: "bg-trust-500 hover:bg-trust-600",
      features: [
        "Register new patients",
        "Community health reports",
        "Prescription follow-ups",
        "Health data collection"
      ]
    },
    {
      id: "admin",
      title: "Admin / Public Health",
      description: "View dashboards, outbreak maps, analytics, system logs",
      icon: Shield,
      color: "bg-purple-500 hover:bg-purple-600",
      features: [
        "Health analytics dashboard",
        "Outbreak monitoring",
        "System administration",
        "Data insights & trends"
      ]
    }
  ];

  const stats = [
    { label: "Active Users", value: "25,000+", icon: Users },
    { label: "Consultations", value: "100K+", icon: Video },
    { label: "Prescriptions", value: "85K+", icon: FileText },
    { label: "Health Records", value: "50K+", icon: Activity }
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
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="text-trust-700 hover:text-medical-600">
                About
              </Button>
              <Button variant="ghost" className="text-trust-700 hover:text-medical-600">
                Contact
              </Button>
              <Button variant="outline" className="border-medical-200 text-medical-600 hover:bg-medical-50">
                Help
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl sm:text-6xl font-bold text-trust-800 mb-6">
              Your One-Stop
              <span className="block bg-gradient-to-r from-medical-600 to-health-600 bg-clip-text text-transparent">
                Health Hub
              </span>
            </h2>
            <p className="text-xl text-trust-600 mb-12 leading-relaxed">
              Connecting patients, doctors, and healthcare workers for better health outcomes.
              Secure teleconsultations, digital prescriptions, and community health management.
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-medical-100 to-health-100 rounded-xl mb-3">
                    <stat.icon className="w-6 h-6 text-medical-600" />
                  </div>
                  <div className="text-2xl font-bold text-trust-800">{stat.value}</div>
                  <div className="text-sm text-trust-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-trust-800 mb-4">
              Choose Your Role
            </h3>
            <p className="text-lg text-trust-600 max-w-2xl mx-auto">
              Select your role to access the tools and features designed specifically for your healthcare needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <Card 
                  key={role.id}
                  className={`relative group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-2 ${
                    selectedRole === role.id 
                      ? 'border-medical-500 shadow-lg' 
                      : 'border-gray-200 hover:border-medical-300'
                  }`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  <CardHeader className="text-center pb-4">
                    <div className={`inline-flex items-center justify-center w-16 h-16 ${role.color} rounded-2xl mb-4 text-white transition-transform group-hover:scale-110`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-xl font-bold text-trust-800">
                      {role.title}
                    </CardTitle>
                    <p className="text-trust-600 text-sm leading-relaxed">
                      {role.description}
                    </p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-2 mb-6">
                      {role.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-trust-600">
                          <div className="w-1.5 h-1.5 bg-medical-500 rounded-full mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className={`w-full ${role.color} text-white transition-all duration-300`}
                      onClick={(e) => {
                        e.stopPropagation();
                        // Navigate to role-specific dashboard
                        window.location.href = `/${role.id}-dashboard`;
                      }}
                    >
                      Login as {role.title}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Register Section */}
          <div className="mt-16 text-center">
            <Card className="max-w-md mx-auto bg-gradient-to-br from-medical-50 to-health-50 border-medical-200">
              <CardHeader>
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-medical-500 to-health-500 rounded-xl mb-4 mx-auto">
                  <UserCircle className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl text-trust-800">New to MediBridge?</CardTitle>
                <p className="text-trust-600">
                  Register for a new account to get started with our healthcare platform.
                </p>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="outline" 
                  className="w-full border-medical-500 text-medical-600 hover:bg-medical-50"
                  onClick={() => {
                    // Navigate to registration
                    window.location.href = '/register';
                  }}
                >
                  Create New Account
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-medical-500 to-health-500 rounded-lg flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-trust-800">MediBridge</span>
              </div>
              <p className="text-trust-600 mb-4 max-w-md">
                Bridging the gap in healthcare delivery through technology, 
                connecting patients with quality care regardless of location.
              </p>
              <div className="flex space-x-4 text-trust-500">
                <span>© 2024 MediBridge</span>
                <span>•</span>
                <span>Privacy Policy</span>
                <span>•</span>
                <span>Terms of Service</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-trust-800 mb-4">Platform</h4>
              <ul className="space-y-2 text-trust-600">
                <li>Patient Portal</li>
                <li>Doctor Dashboard</li>
                <li>Health Records</li>
                <li>Teleconsultation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-trust-800 mb-4">Support</h4>
              <ul className="space-y-2 text-trust-600">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>System Status</li>
                <li>API Documentation</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
