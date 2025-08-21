import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope, ArrowLeft, Construction } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export default function PlaceholderPage({ title, description, icon: Icon }: PlaceholderPageProps) {
  const navigate = useNavigate();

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
              <span className="text-trust-500">/ {title}</span>
            </div>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="text-trust-700 hover:text-medical-600"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="text-center">
          <CardHeader className="pt-12 pb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-medical-100 to-health-100 rounded-3xl mb-6 mx-auto">
              <Icon className="w-12 h-12 text-medical-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-trust-800 mb-4">
              {title}
            </CardTitle>
            <p className="text-lg text-trust-600 max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>
          </CardHeader>
          <CardContent className="pb-12">
            <div className="bg-gradient-to-r from-medical-50 to-health-50 rounded-2xl p-8 mb-8">
              <div className="flex items-center justify-center mb-4">
                <Construction className="w-8 h-8 text-medical-600 mr-3" />
                <span className="text-xl font-semibold text-trust-800">Coming Soon</span>
              </div>
              <p className="text-trust-600 mb-6">
                This page is currently under development. We're working hard to bring you 
                the best healthcare management experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => navigate('/')}
                  className="bg-medical-500 hover:bg-medical-600 text-white"
                >
                  Return to Homepage
                </Button>
                <Button 
                  variant="outline"
                  className="border-medical-500 text-medical-600 hover:bg-medical-50"
                >
                  Request This Feature
                </Button>
              </div>
            </div>
            
            <div className="text-sm text-trust-500">
              Need help? Contact our support team for assistance with accessing your healthcare tools.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
