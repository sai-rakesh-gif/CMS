
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { 
  LayoutDashboard, 
  Image, 
  FileText, 
  Users, 
  BarChart, 
  Settings,
  ChevronRight
} from "lucide-react";

const Index = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-purple-50">
      {/* Header/Navigation */}
      <header className="border-b bg-white/90 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-cms-purple">CMS Platform</h1>
            </div>
            <nav className="hidden md:flex space-x-8 items-center">
              <Link to="/dashboard/features" className="text-gray-700 hover:text-cms-purple transition">Features</Link>
              <Link to="/dashboard/pricing" className="text-gray-700 hover:text-cms-purple transition">Pricing</Link>
              <Link to="/dashboard/about-us" className="text-gray-700 hover:text-cms-purple transition">About</Link>
              <Link to="/dashboard/roadmap" className="text-gray-700 hover:text-cms-purple transition">Roadmap</Link>
            </nav>
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <Button asChild>
                  <Link to="/dashboard">Go to Dashboard</Link>
                </Button>
              ) : (
                <>
                  <Button variant="outline" asChild>
                    <Link to="/login">Log In</Link>
                  </Button>
                  <Button asChild>
                    <Link to="/signup">Sign Up</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cms-purple to-cms-purple-dark bg-clip-text text-transparent">
          Powerful Content Management System
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
          Create, manage, and publish content with ease. No technical expertise required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link to="/signup" className="px-8 py-6 text-lg">Get Started</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/dashboard/features" className="px-8 py-6 text-lg">See Features</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16">Platform Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<LayoutDashboard className="w-10 h-10 text-cms-purple" />}
              title="Intuitive Dashboard"
              description="Manage all your content from a simple and intuitive dashboard interface."
            />
            <FeatureCard
              icon={<Image className="w-10 h-10 text-cms-purple" />}
              title="Media Management"
              description="Upload, organize and manage all your media assets in one place."
            />
            <FeatureCard
              icon={<FileText className="w-10 h-10 text-cms-purple" />}
              title="Content Creation"
              description="Create and edit content with an easy-to-use drag-and-drop interface."
            />
            <FeatureCard
              icon={<Users className="w-10 h-10 text-cms-purple" />}
              title="User Management"
              description="Set permissions and roles for team collaboration on your content."
            />
            <FeatureCard
              icon={<BarChart className="w-10 h-10 text-cms-purple" />}
              title="Analytics"
              description="Get insights into how your content is performing with detailed analytics."
            />
            <FeatureCard
              icon={<Settings className="w-10 h-10 text-cms-purple" />}
              title="Customization"
              description="Customize your templates and content to match your brand identity."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-cms-purple py-16 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Managing Your Content?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of content creators who trust our platform for their content management needs.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/signup" className="px-8 py-6 text-lg">
              Get Started Now
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">CMS Platform</h3>
              <p className="text-gray-400">
                The most powerful and easy-to-use content management system for your website.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Features</h3>
              <ul className="space-y-2">
                <li><Link to="/dashboard/features" className="text-gray-400 hover:text-white transition">Dashboard</Link></li>
                <li><Link to="/dashboard/media" className="text-gray-400 hover:text-white transition">Media Management</Link></li>
                <li><Link to="/dashboard/templates" className="text-gray-400 hover:text-white transition">Templates</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link to="/dashboard/about-us" className="text-gray-400 hover:text-white transition">About Us</Link></li>
                <li><Link to="/dashboard/careers" className="text-gray-400 hover:text-white transition">Careers</Link></li>
                <li><Link to="/dashboard/terms" className="text-gray-400 hover:text-white transition">Terms & Policies</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><Link to="/dashboard/help" className="text-gray-400 hover:text-white transition">Help Center</Link></li>
                <li><Link to="/dashboard/pricing" className="text-gray-400 hover:text-white transition">Pricing</Link></li>
                <li><Link to="/dashboard/roadmap" className="text-gray-400 hover:text-white transition">Roadmap</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} CMS Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="bg-gray-50 p-8 rounded-lg border border-gray-100 transition-all hover:shadow-md">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default Index;
