
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LayoutDashboard, 
  Image, 
  FileText, 
  Users, 
  Settings, 
  Search, 
  BarChart2,
  Clock,
  Zap,
  Smile,
  Share2,
  Shield
} from "lucide-react";

const Features = () => {
  return (
    <DashboardLayout title="Platform Features">
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<LayoutDashboard className="h-8 w-8 text-cms-purple" />}
            title="Intuitive Dashboard"
            description="Access all your content from a user-friendly dashboard interface designed for efficiency."
          />
          <FeatureCard
            icon={<Image className="h-8 w-8 text-cms-purple" />}
            title="Media Management"
            description="Upload, organize, and manage all your media assets in a centralized library."
          />
          <FeatureCard
            icon={<FileText className="h-8 w-8 text-cms-purple" />}
            title="Content Creation"
            description="Create and edit content with an easy-to-use drag-and-drop interface and templates."
          />
          <FeatureCard
            icon={<Users className="h-8 w-8 text-cms-purple" />}
            title="User Roles & Permissions"
            description="Define user roles with specific permissions for collaborative content management."
          />
          <FeatureCard
            icon={<Settings className="h-8 w-8 text-cms-purple" />}
            title="Customizable Templates"
            description="Create and customize templates to maintain consistent branding across your content."
          />
          <FeatureCard
            icon={<Search className="h-8 w-8 text-cms-purple" />}
            title="SEO Tools"
            description="Optimize your content for search engines with built-in SEO tools and recommendations."
          />
        </div>

        <div className="bg-gradient-to-r from-cms-purple to-cms-purple-dark rounded-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-2">Workspace Features</h2>
          <p className="text-white/80 mb-6">Discover the tools designed to enhance your team's productivity and workflow.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/20 rounded-full p-3">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Scheduling & Publishing</h3>
                  <p className="text-white/80">Schedule content to publish automatically at optimal times for your audience.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/20 rounded-full p-3">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Workflow Automation</h3>
                  <p className="text-white/80">Automate routine tasks and approval workflows to increase productivity.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/20 rounded-full p-3">
                  <Smile className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">User Experience</h3>
                  <p className="text-white/80">Optimize the visitor experience with responsive design and performance tools.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/20 rounded-full p-3">
                  <Share2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Multi-channel Publishing</h3>
                  <p className="text-white/80">Publish content across various platforms and channels from a single dashboard.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Analytics & Reporting</CardTitle>
            <CardDescription>
              Gain insights into your content performance and audience engagement.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <BarChart2 className="h-8 w-8 text-cms-purple mb-4" />
                <h3 className="text-lg font-medium mb-2">Performance Metrics</h3>
                <p className="text-gray-600">Track page views, engagement time, and conversion rates for all your content.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <Users className="h-8 w-8 text-cms-purple mb-4" />
                <h3 className="text-lg font-medium mb-2">Audience Insights</h3>
                <p className="text-gray-600">Understand your audience demographics, behaviors, and content preferences.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <Shield className="h-8 w-8 text-cms-purple mb-4" />
                <h3 className="text-lg font-medium mb-2">Security & Compliance</h3>
                <p className="text-gray-600">Ensure your content meets industry standards with built-in security features.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="bg-cms-purple/10 rounded-full p-3 inline-block">
            {icon}
          </div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-gray-600">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default Features;
