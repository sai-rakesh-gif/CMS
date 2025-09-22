
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Upload } from "lucide-react";

interface JobDetails {
  id: string;
  title: string;
  department: string;
  location: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
}

const mockJobs: Record<string, JobDetails> = {
  "eng-001": {
    id: "eng-001",
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "Remote",
    description: "We're looking for a Senior Frontend Developer to help build and improve our CMS platform. You'll work closely with our design and product teams to create intuitive, responsive interfaces that make content management a joy.",
    requirements: [
      "5+ years of experience with modern JavaScript frameworks (React preferred)",
      "Strong understanding of web technologies (HTML, CSS, JavaScript)",
      "Experience with responsive design and cross-browser compatibility",
      "Familiarity with RESTful APIs and modern frontend build tools",
      "Excellent problem-solving and communication skills"
    ],
    responsibilities: [
      "Build and maintain user interfaces for our CMS platform",
      "Collaborate with design and product teams to implement new features",
      "Optimize applications for maximum speed and scalability",
      "Write clean, maintainable code and perform code reviews",
      "Stay up-to-date with emerging trends and technologies"
    ]
  },
  "eng-002": {
    id: "eng-002",
    title: "Backend Engineer",
    department: "Engineering",
    location: "New York, NY",
    description: "Join our backend team to build scalable, high-performance APIs and services that power our CMS platform. You'll design and implement new features, optimize database queries, and ensure our systems can handle growing user demands.",
    requirements: [
      "3+ years of experience with backend development (Node.js, Python, or similar)",
      "Strong knowledge of databases (SQL and NoSQL)",
      "Experience with API design and development",
      "Understanding of cloud services (AWS, Azure, or GCP)",
      "Knowledge of security best practices"
    ],
    responsibilities: [
      "Design and implement backend services and APIs",
      "Optimize database schemas and queries for performance",
      "Ensure high availability and reliability of our systems",
      "Collaborate with frontend developers to integrate with UI",
      "Implement security measures and data protection"
    ]
  },
  "des-001": {
    id: "des-001",
    title: "UI/UX Designer",
    department: "Design",
    location: "San Francisco, CA",
    description: "Create beautiful, intuitive interfaces for our CMS platform. You'll work on everything from wireframes to high-fidelity designs, conduct user research, and collaborate closely with our engineering team to bring your designs to life.",
    requirements: [
      "3+ years of UI/UX design experience",
      "Proficiency with design tools (Figma, Sketch, etc.)",
      "Experience designing complex web applications",
      "Understanding of responsive design principles",
      "Strong portfolio demonstrating your design process"
    ],
    responsibilities: [
      "Create wireframes, prototypes, and high-fidelity designs",
      "Conduct user research and usability testing",
      "Develop and maintain our design system",
      "Collaborate with engineers to implement designs accurately",
      "Continuously improve user experience based on feedback"
    ]
  }
};

const ApplyJob = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const job = id ? mockJobs[id] : null;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    coverLetter: "",
    resume: null as File | null,
    portfolio: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, resume: e.target.files![0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send the form data to your API
    console.log("Submitting application:", formData);
    
    // Show success toast
    toast({
      title: "Application Submitted",
      description: "Thank you for applying! We'll review your application and get back to you soon.",
    });
    
    // Navigate back to careers page after short delay
    setTimeout(() => {
      navigate("/dashboard/careers");
    }, 2000);
  };

  if (!job) {
    return (
      <DashboardLayout title="Job Not Found">
        <div className="text-center py-8">
          <h2 className="text-2xl font-bold mb-4">Job posting not found</h2>
          <p className="mb-6">The job you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate("/dashboard/careers")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Careers
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={`Apply: ${job.title}`}>
      <div className="max-w-4xl">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/dashboard/careers")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all jobs
        </Button>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">{job.title}</CardTitle>
            <CardDescription>{job.department} · {job.location}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">About This Role</h3>
              <p>{job.description}</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Requirements</h3>
              <ul className="list-disc pl-5 space-y-1">
                {job.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Responsibilities</h3>
              <ul className="list-disc pl-5 space-y-1">
                {job.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <Separator className="my-8" />

        <div className="mb-6">
          <h2 className="text-2xl font-bold">Apply for this Position</h2>
          <p className="text-muted-foreground">
            Please fill out the form below to apply for the {job.title} position.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name <span className="text-red-500">*</span></Label>
              <Input 
                id="fullName" 
                name="fullName" 
                value={formData.fullName} 
                onChange={handleInputChange} 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input 
                id="phone" 
                name="phone" 
                value={formData.phone} 
                onChange={handleInputChange} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="portfolio">Portfolio/Website URL</Label>
              <Input 
                id="portfolio" 
                name="portfolio" 
                value={formData.portfolio} 
                onChange={handleInputChange} 
                placeholder="https://" 
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="resume">Resume/CV <span className="text-red-500">*</span></Label>
            <div className="flex items-center gap-4">
              <Input 
                id="resume" 
                name="resume" 
                type="file" 
                onChange={handleFileChange} 
                required
                className="hidden"
              />
              <Label 
                htmlFor="resume" 
                className="cursor-pointer bg-muted hover:bg-muted/80 px-4 py-2 rounded flex items-center gap-2"
              >
                <Upload className="h-4 w-4" />
                {formData.resume ? formData.resume.name : "Upload Resume"}
              </Label>
              {formData.resume && (
                <span className="text-sm text-muted-foreground">
                  File selected
                </span>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="coverLetter">Cover Letter</Label>
            <Textarea 
              id="coverLetter" 
              name="coverLetter" 
              value={formData.coverLetter} 
              onChange={handleInputChange} 
              placeholder="Tell us about yourself and why you're interested in this position..."
              rows={6}
            />
          </div>
          
          <div className="pt-4">
            <Button type="submit" size="lg">
              Submit Application
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default ApplyJob;
