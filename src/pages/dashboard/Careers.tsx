
import React from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Briefcase, Clock } from "lucide-react";

interface JobListing {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "full-time" | "part-time" | "contract";
  description: string;
}

const JobCard = ({ job }: { job: JobListing }) => (
  <Card className="mb-4">
    <CardHeader className="pb-2">
      <CardTitle>{job.title}</CardTitle>
      <CardDescription>{job.department}</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="flex flex-wrap gap-4 mb-4 text-sm">
        <div className="flex items-center text-muted-foreground">
          <MapPin className="mr-1 h-4 w-4" />
          {job.location}
        </div>
        <div className="flex items-center text-muted-foreground">
          <Briefcase className="mr-1 h-4 w-4" />
          {job.department}
        </div>
        <div className="flex items-center text-muted-foreground">
          <Clock className="mr-1 h-4 w-4" />
          {job.type.replace('-', ' ')}
        </div>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
    </CardContent>
    <CardFooter>
      <Link to={`/dashboard/careers/apply/${job.id}`}>
        <Button>View & Apply</Button>
      </Link>
    </CardFooter>
  </Card>
);

const Careers = () => {
  const jobListings: Record<string, JobListing[]> = {
    engineering: [
      {
        id: "eng-001",
        title: "Senior Frontend Developer",
        department: "Engineering",
        location: "Remote",
        type: "full-time",
        description: "We're looking for an experienced Frontend Developer to join our team, focusing on React and modern JavaScript frameworks to build beautiful, responsive user interfaces."
      },
      {
        id: "eng-002",
        title: "Backend Engineer",
        department: "Engineering",
        location: "New York, NY",
        type: "full-time",
        description: "Join our backend team to build scalable, high-performance APIs and services that power our CMS platform."
      },
      {
        id: "eng-003",
        title: "DevOps Engineer",
        department: "Engineering",
        location: "Remote",
        type: "full-time",
        description: "Help us automate and optimize our infrastructure, CI/CD pipelines, and deployment processes."
      }
    ],
    design: [
      {
        id: "des-001",
        title: "UI/UX Designer",
        department: "Design",
        location: "San Francisco, CA",
        type: "full-time",
        description: "Create beautiful, intuitive interfaces for our CMS platform and help shape the future of content management."
      },
      {
        id: "des-002",
        title: "Product Designer",
        department: "Design",
        location: "Remote",
        type: "contract",
        description: "Work with our product team to design new features and improve existing ones with a focus on user experience."
      }
    ],
    marketing: [
      {
        id: "mkt-001",
        title: "Content Marketing Manager",
        department: "Marketing",
        location: "Remote",
        type: "full-time",
        description: "Lead our content strategy and create compelling content that showcases the power of our CMS platform."
      },
      {
        id: "mkt-002",
        title: "Growth Marketer",
        department: "Marketing",
        location: "Boston, MA",
        type: "part-time",
        description: "Drive user acquisition and retention through data-driven marketing campaigns and strategies."
      }
    ],
    support: [
      {
        id: "sup-001",
        title: "Technical Support Specialist",
        department: "Customer Support",
        location: "Remote",
        type: "full-time",
        description: "Help our customers succeed by providing exceptional technical support and solutions to their problems."
      }
    ]
  };

  return (
    <DashboardLayout title="Career Opportunities">
      <div className="space-y-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
          <p className="text-muted-foreground mb-2">
            We're building the future of content management, and we need passionate people to help us get there.
            Take a look at our current openings and find your place on our team.
          </p>
        </div>

        <Tabs defaultValue="engineering" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="engineering">Engineering</TabsTrigger>
            <TabsTrigger value="design">Design</TabsTrigger>
            <TabsTrigger value="marketing">Marketing</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>
          
          {Object.entries(jobListings).map(([department, jobs]) => (
            <TabsContent key={department} value={department} className="space-y-4">
              {jobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </TabsContent>
          ))}
        </Tabs>

        <div className="bg-muted p-6 rounded-lg mt-8">
          <h3 className="text-xl font-semibold mb-2">Don't see a role that fits?</h3>
          <p className="mb-4">
            We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <Button variant="outline">Send General Application</Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Careers;
