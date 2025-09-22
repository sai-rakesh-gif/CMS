
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  FilePlus, 
  Film, 
  Image, 
  Settings, 
  BarChart2, 
  Map, 
  Briefcase, 
  BookOpen, 
  MessageSquare, 
  FileText, 
  Package, 
  LayoutDashboard, 
  Menu, 
  X, 
  LogOut
} from "lucide-react";

const DashboardSidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { path: "/dashboard", icon: <Home size={20} />, label: "Dashboard" },
    { path: "/dashboard/create-new", icon: <FilePlus size={20} />, label: "Create New" },
    { path: "/dashboard/media", icon: <Image size={20} />, label: "Media" },
    { path: "/dashboard/features", icon: <Package size={20} />, label: "Features" },
    { path: "/dashboard/templates", icon: <LayoutDashboard size={20} />, label: "Templates" },
    { path: "/dashboard/about-us", icon: <BookOpen size={20} />, label: "About Us" },
    { path: "/dashboard/pricing", icon: <Settings size={20} />, label: "Pricing" },
    { path: "/dashboard/roadmap", icon: <Map size={20} />, label: "Roadmap" },
    { path: "/dashboard/careers", icon: <Briefcase size={20} />, label: "Careers" },
    { path: "/dashboard/analytics", icon: <BarChart2 size={20} />, label: "Analytics" },
    { path: "/dashboard/help", icon: <MessageSquare size={20} />, label: "Help Center" },
    { path: "/dashboard/terms", icon: <FileText size={20} />, label: "Terms & Policies" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <div className="bg-cms-purple-dark lg:hidden flex justify-between items-center p-4 text-white">
        <div className="text-xl font-bold">CMS</div>
        <Button variant="ghost" size="icon" onClick={toggleMobileMenu} className="text-white">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      <div className={`
        bg-sidebar fixed top-0 left-0 bottom-0 lg:static 
        w-64 z-50 transition-transform duration-300 ease-in-out transform
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <div className="flex flex-col h-full overflow-auto pb-20">
          <div className="p-4 border-b border-sidebar-border">
            <div className="text-2xl font-bold text-white mb-2">CMS Platform</div>
            {user && (
              <div className="text-sm text-sidebar-foreground/70">
                Welcome, {user.name}
              </div>
            )}
          </div>

          <nav className="mt-4 px-2 flex-grow">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center gap-3 p-2.5 rounded-md mb-1 transition-colors
                  ${location.pathname === item.path
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/50'}
                `}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto p-4 border-t border-sidebar-border">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-sidebar-foreground"
              onClick={logout}
            >
              <LogOut size={20} className="mr-2" />
              Log Out
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardSidebar;
