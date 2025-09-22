
import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

type RoadmapItem = {
  title: string;
  description: string;
  date: string;
  status: "completed" | "in-progress" | "planned";
};

const statusColors = {
  "completed": "bg-green-100 text-green-800 hover:bg-green-100",
  "in-progress": "bg-blue-100 text-blue-800 hover:bg-blue-100",
  "planned": "bg-gray-100 text-gray-800 hover:bg-gray-100"
};

const statusLabels = {
  "completed": "Completed",
  "in-progress": "In Progress",
  "planned": "Planned"
};

const RoadmapCard = ({ item }: { item: RoadmapItem }) => (
  <Card className="mb-4">
    <CardHeader className="pb-2">
      <div className="flex justify-between items-start">
        <CardTitle className="text-lg">{item.title}</CardTitle>
        <Badge className={statusColors[item.status]} variant="outline">
          {statusLabels[item.status]}
        </Badge>
      </div>
      <div className="text-sm text-muted-foreground">{item.date}</div>
    </CardHeader>
    <CardContent>
      <p>{item.description}</p>
    </CardContent>
  </Card>
);

const RoadmapSection = ({ title, items }: { title: string; items: RoadmapItem[] }) => (
  <div className="mb-10">
    <h3 className="text-xl font-semibold mb-4">{title}</h3>
    <div className="space-y-4">
      {items.map((item, i) => (
        <RoadmapCard key={i} item={item} />
      ))}
    </div>
  </div>
);

const Roadmap = () => {
  const currentItems: RoadmapItem[] = [
    {
      title: "Advanced Media Management",
      description: "Improved media library with AI-powered tagging, better organization, and bulk editing capabilities.",
      date: "Q3 2023",
      status: "in-progress"
    },
    {
      title: "Real-time Collaboration",
      description: "Multiple users can edit the same content simultaneously with live updates and conflict resolution.",
      date: "Q3 2023",
      status: "in-progress"
    }
  ];

  const upcomingItems: RoadmapItem[] = [
    {
      title: "Headless CMS API",
      description: "A robust API for delivering content to any platform or device, with GraphQL support.",
      date: "Q4 2023",
      status: "planned"
    },
    {
      title: "Multi-language Support",
      description: "Create and manage content in multiple languages with automated translation suggestions.",
      date: "Q4 2023",
      status: "planned"
    },
    {
      title: "Advanced Workflow Engine",
      description: "Create custom publishing workflows with multiple approval stages and role-based permissions.",
      date: "Q1 2024",
      status: "planned"
    }
  ];

  const completedItems: RoadmapItem[] = [
    {
      title: "Drag-and-Drop Page Builder",
      description: "Intuitive interface for creating custom layouts without coding.",
      date: "Q1 2023",
      status: "completed"
    },
    {
      title: "Template System",
      description: "Save and reuse content templates to maintain consistency across your site.",
      date: "Q2 2023",
      status: "completed"
    }
  ];

  return (
    <DashboardLayout title="Product Roadmap">
      <div className="max-w-4xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-4">Our Vision & Roadmap</h2>
          <p className="text-muted-foreground">
            Here's what we're working on and what's coming next for our CMS platform. 
            We continuously improve our product based on user feedback and industry trends.
          </p>
        </div>
        
        <Separator className="my-8" />
        
        <RoadmapSection title="In Progress" items={currentItems} />
        <RoadmapSection title="Upcoming" items={upcomingItems} />
        <RoadmapSection title="Recently Completed" items={completedItems} />
        
        <div className="bg-muted p-6 rounded-lg mt-8">
          <h3 className="text-xl font-semibold mb-2">Have a feature request?</h3>
          <p>
            We build our roadmap based on customer needs. If you have a feature idea or enhancement suggestion,
            we'd love to hear from you!
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Roadmap;
