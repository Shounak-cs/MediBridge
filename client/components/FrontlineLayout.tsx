import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users,
  Stethoscope,
  Wifi,
  WifiOff,
  RefreshCw,
  LayoutDashboard,
  FileText,
  ClipboardList,
  UserCheck,
  Bell,
  ChevronDown,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

interface FrontlineLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function FrontlineLayout({ children, currentPage, onPageChange }: FrontlineLayoutProps) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingSync, setPendingSync] = useState(3); // Mock pending sync count
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "data-entry", label: "Data Entry", icon: FileText },
    { id: "reports", label: "Reports", icon: ClipboardList },
    { id: "follow-ups", label: "Follow-ups", icon: UserCheck }
  ];

  const handleSync = () => {
    // Mock sync functionality
    setPendingSync(0);
    // Show success notification
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-50 via-white to-medical-50">
      {/* Top Navigation */}
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="px-4 py-3">
          <div className="flex justify-between items-center">
            {/* Left side - Logo and Menu */}
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-health-500 to-medical-500 rounded-lg flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-health-600 to-medical-600 bg-clip-text text-transparent">
                  MediBridge
                </h1>
                <span className="hidden md:block text-trust-500 text-sm">/ Frontline Portal</span>
              </div>
            </div>

            {/* Right side - Status and Profile */}
            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Online/Offline Status */}
              <div className="flex items-center space-x-2">
                {isOnline ? (
                  <div className="flex items-center space-x-1">
                    <Wifi className="w-4 h-4 text-green-600" />
                    <Badge className="bg-green-500 text-white text-xs">Online</Badge>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1">
                    <WifiOff className="w-4 h-4 text-red-600" />
                    <Badge className="bg-red-500 text-white text-xs">Offline</Badge>
                  </div>
                )}
              </div>

              {/* Sync Button - Shows when there's pending data */}
              {pendingSync > 0 && isOnline && (
                <Button 
                  size="sm" 
                  onClick={handleSync}
                  className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-2 py-1"
                >
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Sync ({pendingSync})
                </Button>
              )}

              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative hidden md:flex">
                <Bell className="w-4 h-4 text-trust-600" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
              </Button>
              
              {/* Profile */}
              <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 rounded-lg p-1">
                <div className="w-7 h-7 bg-gradient-to-br from-health-500 to-medical-500 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <div className="text-left hidden md:block">
                  <div className="text-xs font-semibold text-trust-800">Priya Sharma</div>
                  <div className="text-xs text-trust-500">ASHA Worker</div>
                </div>
                <ChevronDown className="w-3 h-3 text-trust-500 hidden md:block" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 fixed md:relative inset-y-0 left-0 z-40 
          w-64 bg-white border-r border-border h-screen sticky top-16 shadow-lg md:shadow-sm
          transition-transform duration-300 ease-in-out
        `}>
          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onPageChange(item.id);
                        setSidebarOpen(false); // Close sidebar on mobile after selection
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        currentPage === item.id
                          ? "bg-gradient-to-r from-health-500 to-medical-500 text-white"
                          : "text-trust-700 hover:bg-gray-100"
                      }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Offline Mode Notice */}
            {!isOnline && (
              <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <WifiOff className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">Offline Mode</span>
                </div>
                <p className="text-xs text-yellow-700">
                  Data will be saved locally and synced when connection is restored.
                </p>
              </div>
            )}

            {/* Pending Sync Notice */}
            {pendingSync > 0 && (
              <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <RefreshCw className="w-4 h-4 text-orange-600" />
                  <span className="text-sm font-medium text-orange-800">Pending Sync</span>
                </div>
                <p className="text-xs text-orange-700">
                  {pendingSync} records waiting to sync
                </p>
              </div>
            )}
          </nav>
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
