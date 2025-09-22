
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import Dashboard from "./pages/dashboard/Dashboard";
import Media from "./pages/dashboard/Media";
import CreateNew from "./pages/dashboard/CreateNew";
import Features from "./pages/dashboard/Features";
import AboutUs from "./pages/dashboard/AboutUs";
import Pricing from "./pages/dashboard/Pricing";
import Roadmap from "./pages/dashboard/Roadmap";
import Careers from "./pages/dashboard/Careers";
import ApplyJob from "./pages/dashboard/ApplyJob";
import Templates from "./pages/dashboard/Templates";
import Analytics from "./pages/dashboard/Analytics";
import HelpCenter from "./pages/dashboard/HelpCenter";
import Terms from "./pages/dashboard/Terms";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "./contexts/AuthContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/media" element={<Media />} />
            <Route path="/dashboard/create-new" element={<CreateNew />} />
            <Route path="/dashboard/features" element={<Features />} />
            <Route path="/dashboard/about-us" element={<AboutUs />} />
            <Route path="/dashboard/pricing" element={<Pricing />} />
            <Route path="/dashboard/roadmap" element={<Roadmap />} />
            <Route path="/dashboard/careers" element={<Careers />} />
            <Route path="/dashboard/careers/apply/:id" element={<ApplyJob />} />
            <Route path="/dashboard/templates" element={<Templates />} />
            <Route path="/dashboard/analytics" element={<Analytics />} />
            <Route path="/dashboard/help" element={<HelpCenter />} />
            <Route path="/dashboard/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
