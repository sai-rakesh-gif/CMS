
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { 
  FilePlus, 
  Image, 
  LayoutDashboard, 
  FileText, 
  BarChart3,
  Users,
  Clock
} from "lucide-react";

// Mock recent activities data
const recentActivities = [
  { id: 1, action: "Created new page", path: "blog/welcome-post", time: "Today, 10:30 AM" },
  { id: 2, action: "Uploaded new image", path: "media/hero-banner.jpg", time: "Today, 9:15 AM" },
  { id: 3, action: "Updated content", path: "about-us", time: "Yesterday, 3:45 PM" },
  { id: 4, action: "Published page", path: "services", time: "Yesterday, 1:20 PM" },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    pages: 12,
    media: 34,
    users: 3,
    drafts: 5
  });

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome Card */}
        <Card>
          <CardHeader>
            <CardTitle>Welcome back, {user?.name}!</CardTitle>
            <CardDescription>
              Here's an overview of your content management system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <Link to="/dashboard/create-new">
                  <FilePlus className="mr-2" size={18} />
                  Create New Content
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/dashboard/media">
                  <Image className="mr-2" size={18} />
                  Manage Media
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Pages" 
            value={stats.pages} 
            icon={<FileText className="text-indigo-500" size={24} />} 
          />
          <StatCard 
            title="Media Items" 
            value={stats.media} 
            icon={<Image className="text-blue-500" size={24} />} 
          />
          <StatCard 
            title="Team Members" 
            value={stats.users} 
            icon={<Users className="text-green-500" size={24} />} 
          />
          <StatCard 
            title="Draft Content" 
            value={stats.drafts} 
            icon={<LayoutDashboard className="text-orange-500" size={24} />} 
          />
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-md">
                  <Clock size={18} className="text-gray-500" />
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-500">{activity.path}</p>
                  </div>
                  <div className="ml-auto text-sm text-gray-500">{activity.time}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Content Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/dashboard/features">
                    <LayoutDashboard className="mr-2" size={18} />
                    View Features
                  </Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/dashboard/templates">
                    <FileText className="mr-2" size={18} />
                    Manage Templates
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Media</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/dashboard/media">
                    <Image className="mr-2" size={18} />
                    Media Library
                  </Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/dashboard/create-new">
                    <FilePlus className="mr-2" size={18} />
                    Upload Media
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/dashboard/analytics">
                    <BarChart3 className="mr-2" size={18} />
                    View Reports
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
}

const StatCard = ({ title, value, icon }: StatCardProps) => (
  <Card>
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className="p-2 rounded-full bg-gray-100">{icon}</div>
      </div>
    </CardContent>
  </Card>
);

export default Dashboard;
