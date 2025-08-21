import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Users,
  Search,
  Plus,
  Edit,
  UserMinus,
  UserCheck,
  Filter,
  Download,
  Stethoscope,
  Heart,
  Shield,
  UserCircle
} from "lucide-react";
import { useState } from "react";

export default function UserManagementPage() {
  const [activeTab, setActiveTab] = useState("doctors");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const userData = {
    doctors: [
      {
        id: 1,
        name: "Dr. Sarah Johnson",
        registrationNo: "MCI12345678",
        specialty: "Cardiologist",
        status: "Active",
        joinDate: "2024-01-15",
        consultations: 245,
        rating: 4.8,
        phone: "+91 98765 43210",
        email: "sarah.johnson@medibridge.com"
      },
      {
        id: 2,
        name: "Dr. Michael Chen",
        registrationNo: "MCI87654321",
        specialty: "General Physician",
        status: "Active",
        joinDate: "2024-02-20",
        consultations: 189,
        rating: 4.6,
        phone: "+91 98765 43211",
        email: "michael.chen@medibridge.com"
      },
      {
        id: 3,
        name: "Dr. Priya Sharma",
        registrationNo: "MCI11223344",
        specialty: "Pediatrician",
        status: "Inactive",
        joinDate: "2024-03-10",
        consultations: 67,
        rating: 4.9,
        phone: "+91 98765 43212",
        email: "priya.sharma@medibridge.com"
      },
      {
        id: 4,
        name: "Dr. Rajesh Kumar",
        registrationNo: "MCI55667788",
        specialty: "Psychiatrist",
        status: "Active",
        joinDate: "2024-01-05",
        consultations: 156,
        rating: 4.7,
        phone: "+91 98765 43213",
        email: "rajesh.kumar@medibridge.com"
      }
    ],
    frontlineWorkers: [
      {
        id: 1,
        name: "Priya Sharma",
        registrationNo: "ASHA001234",
        role: "ASHA Worker",
        status: "Active",
        joinDate: "2024-01-20",
        region: "North Delhi",
        casesHandled: 89,
        phone: "+91 98765 43220",
        email: "priya.asha@medibridge.com"
      },
      {
        id: 2,
        name: "Kavita Singh",
        registrationNo: "ANM005678",
        role: "ANM",
        status: "Active",
        joinDate: "2024-02-15",
        region: "South Mumbai",
        casesHandled: 156,
        phone: "+91 98765 43221",
        email: "kavita.anm@medibridge.com"
      },
      {
        id: 3,
        name: "Ravi Patel",
        registrationNo: "NGO009876",
        role: "NGO Worker",
        status: "Active",
        joinDate: "2024-03-01",
        region: "East Kolkata",
        casesHandled: 78,
        phone: "+91 98765 43222",
        email: "ravi.ngo@medibridge.com"
      }
    ],
    patients: [
      {
        id: 1,
        name: "John Doe",
        abhaId: "ABHA123456789",
        age: 35,
        gender: "Male",
        status: "Active",
        joinDate: "2024-02-10",
        consultations: 12,
        lastVisit: "2024-12-10",
        phone: "+91 98765 43230",
        email: "john.doe@email.com"
      },
      {
        id: 2,
        name: "Sarah Wilson",
        abhaId: "ABHA987654321",
        age: 28,
        gender: "Female",
        status: "Active",
        joinDate: "2024-03-15",
        consultations: 8,
        lastVisit: "2024-12-08",
        phone: "+91 98765 43231",
        email: "sarah.wilson@email.com"
      },
      {
        id: 3,
        name: "Michael Brown",
        abhaId: "ABHA456789123",
        age: 42,
        gender: "Male",
        status: "Inactive",
        joinDate: "2024-01-25",
        consultations: 5,
        lastVisit: "2024-11-20",
        phone: "+91 98765 43232",
        email: "michael.brown@email.com"
      }
    ],
    admins: [
      {
        id: 1,
        name: "Admin User",
        adminId: "ADMIN001",
        role: "Super Admin",
        status: "Active",
        joinDate: "2024-01-01",
        lastLogin: "2024-12-15",
        permissions: "Full Access",
        phone: "+91 98765 43240",
        email: "admin@medibridge.com"
      },
      {
        id: 2,
        name: "Health Officer",
        adminId: "ADMIN002",
        role: "Health Admin",
        status: "Active",
        joinDate: "2024-01-10",
        lastLogin: "2024-12-14",
        permissions: "Health Data Only",
        phone: "+91 98765 43241",
        email: "health.officer@medibridge.com"
      }
    ]
  };

  const tabs = [
    { id: "doctors", label: "Doctors", icon: Stethoscope, count: userData.doctors.length },
    { id: "frontlineWorkers", label: "Frontline Workers", icon: Users, count: userData.frontlineWorkers.length },
    { id: "admins", label: "Admins", icon: Shield, count: userData.admins.length }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active": return "bg-green-500 text-white";
      case "Inactive": return "bg-red-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const getCurrentData = () => {
    return userData[activeTab as keyof typeof userData] || [];
  };

  const filteredUsers = getCurrentData().filter((user: any) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const renderUserRow = (user: any) => {
    switch (activeTab) {
      case "doctors":
        return (
          <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td className="py-4 px-4">
              <div>
                <p className="font-semibold text-trust-800">{user.name}</p>
                <p className="text-sm text-trust-600">{user.specialty}</p>
              </div>
            </td>
            <td className="py-4 px-4">
              <Badge className="bg-blue-100 text-blue-800">Doctor</Badge>
            </td>
            <td className="py-4 px-4">
              <p className="text-sm text-trust-800">{user.registrationNo}</p>
            </td>
            <td className="py-4 px-4">
              <Badge className={getStatusBadge(user.status)}>{user.status}</Badge>
            </td>
            <td className="py-4 px-4">
              <div className="text-sm text-trust-600">
                <p>{user.consultations} consultations</p>
                <p>Rating: {user.rating}/5</p>
              </div>
            </td>
            <td className="py-4 px-4">
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Edit className="w-3 h-3 mr-1" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                  <UserMinus className="w-3 h-3 mr-1" />
                  Disable
                </Button>
              </div>
            </td>
          </tr>
        );

      case "frontlineWorkers":
        return (
          <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td className="py-4 px-4">
              <div>
                <p className="font-semibold text-trust-800">{user.name}</p>
                <p className="text-sm text-trust-600">{user.region}</p>
              </div>
            </td>
            <td className="py-4 px-4">
              <Badge className="bg-green-100 text-green-800">{user.role}</Badge>
            </td>
            <td className="py-4 px-4">
              <p className="text-sm text-trust-800">{user.registrationNo}</p>
            </td>
            <td className="py-4 px-4">
              <Badge className={getStatusBadge(user.status)}>{user.status}</Badge>
            </td>
            <td className="py-4 px-4">
              <div className="text-sm text-trust-600">
                <p>{user.casesHandled} cases handled</p>
                <p>Joined: {user.joinDate}</p>
              </div>
            </td>
            <td className="py-4 px-4">
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Edit className="w-3 h-3 mr-1" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                  <UserMinus className="w-3 h-3 mr-1" />
                  Disable
                </Button>
              </div>
            </td>
          </tr>
        );

      case "patients":
        return (
          <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td className="py-4 px-4">
              <div>
                <p className="font-semibold text-trust-800">{user.name}</p>
                <p className="text-sm text-trust-600">{user.age} years, {user.gender}</p>
              </div>
            </td>
            <td className="py-4 px-4">
              <Badge className="bg-orange-100 text-orange-800">Patient</Badge>
            </td>
            <td className="py-4 px-4">
              <p className="text-sm text-trust-800">{user.abhaId}</p>
            </td>
            <td className="py-4 px-4">
              <Badge className={getStatusBadge(user.status)}>{user.status}</Badge>
            </td>
            <td className="py-4 px-4">
              <div className="text-sm text-trust-600">
                <p>{user.consultations} consultations</p>
                <p>Last visit: {user.lastVisit}</p>
              </div>
            </td>
            <td className="py-4 px-4">
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Edit className="w-3 h-3 mr-1" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                  <UserMinus className="w-3 h-3 mr-1" />
                  Disable
                </Button>
              </div>
            </td>
          </tr>
        );

      case "admins":
        return (
          <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td className="py-4 px-4">
              <div>
                <p className="font-semibold text-trust-800">{user.name}</p>
                <p className="text-sm text-trust-600">{user.permissions}</p>
              </div>
            </td>
            <td className="py-4 px-4">
              <Badge className="bg-purple-100 text-purple-800">{user.role}</Badge>
            </td>
            <td className="py-4 px-4">
              <p className="text-sm text-trust-800">{user.adminId}</p>
            </td>
            <td className="py-4 px-4">
              <Badge className={getStatusBadge(user.status)}>{user.status}</Badge>
            </td>
            <td className="py-4 px-4">
              <div className="text-sm text-trust-600">
                <p>Last login: {user.lastLogin}</p>
                <p>Joined: {user.joinDate}</p>
              </div>
            </td>
            <td className="py-4 px-4">
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Edit className="w-3 h-3 mr-1" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                  <UserMinus className="w-3 h-3 mr-1" />
                  Remove
                </Button>
              </div>
            </td>
          </tr>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-trust-800 mb-2">User Management</h2>
          <p className="text-trust-600">Manage all users across the MediBridge platform</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Users
          </Button>
          <Button className="bg-purple-500 hover:bg-purple-600">
            <Plus className="w-4 h-4 mr-2" />
            Add New User
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-white text-purple-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <Badge variant="secondary" className="text-xs">
                {tab.count}
              </Badge>
            </button>
          );
        })}
      </div>

      {/* Search and Filter */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative col-span-2">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            
            <Button variant="outline" className="w-full">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Add New User</h3>
                <p className="text-blue-100">Register new platform users</p>
              </div>
              <Plus className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Assign Role</h3>
                <p className="text-green-100">Modify user permissions</p>
              </div>
              <UserCheck className="w-8 h-8 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Remove User</h3>
                <p className="text-red-100">Deactivate user accounts</p>
              </div>
              <UserMinus className="w-8 h-8 text-red-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <UserCircle className="w-5 h-5 mr-2 text-purple-600" />
            {tabs.find(t => t.id === activeTab)?.label} ({filteredUsers.length} users)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Role</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Details</th>
                  <th className="text-left py-3 px-4 font-semibold text-trust-800">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(renderUserRow)}
              </tbody>
            </table>
          </div>
          
          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <UserCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No users found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
