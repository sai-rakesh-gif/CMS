
import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Eye, Copy, Star } from "lucide-react";

interface Template {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  tags: string[];
  isPremium: boolean;
}

const TemplateCard = ({ template }: { template: Template }) => (
  <Card className="overflow-hidden transition-shadow hover:shadow-md">
    <AspectRatio ratio={16 / 9} className="bg-muted">
      <img
        src={template.imageUrl}
        alt={template.title}
        className="object-cover w-full h-full"
      />
      {template.isPremium && (
        <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
          Premium
        </Badge>
      )}
    </AspectRatio>
    <CardHeader className="p-4 pb-0">
      <CardTitle className="text-lg">{template.title}</CardTitle>
    </CardHeader>
    <CardContent className="p-4 pt-2">
      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{template.description}</p>
      <div className="flex flex-wrap gap-1">
        {template.tags.map((tag, i) => (
          <Badge key={i} variant="outline" className="bg-accent text-accent-foreground">
            {tag}
          </Badge>
        ))}
      </div>
    </CardContent>
    <CardFooter className="p-4 pt-0 flex justify-between">
      <Button size="sm" variant="outline" className="gap-1">
        <Eye className="h-4 w-4" />
        Preview
      </Button>
      <Button size="sm" className="gap-1">
        <Copy className="h-4 w-4" />
        Use
      </Button>
    </CardFooter>
  </Card>
);

const Templates = () => {
  const templates: Template[] = [
    // Photography templates
    {
      id: "photo-1",
      title: "Portfolio Showcase",
      description: "A clean, minimal template for showcasing your photography portfolio with large image grid layout.",
      imageUrl: "/placeholder.svg",
      category: "photography",
      tags: ["portfolio", "grid", "minimal"],
      isPremium: false
    },
    {
      id: "photo-2",
      title: "Photography Studio",
      description: "Perfect for photography studios with image carousel, booking form, and pricing tables.",
      imageUrl: "/placeholder.svg",
      category: "photography",
      tags: ["business", "carousel", "booking"],
      isPremium: true
    },
    {
      id: "photo-3",
      title: "Travel Photography",
      description: "Showcase your travel photography with fullscreen imagery and location tagging.",
      imageUrl: "/placeholder.svg",
      category: "photography",
      tags: ["travel", "fullscreen", "gallery"],
      isPremium: false
    },
    {
      id: "photo-4",
      title: "Wedding Photography",
      description: "Elegant template for wedding photographers with testimonials and package pricing.",
      imageUrl: "/placeholder.svg",
      category: "photography",
      tags: ["wedding", "elegant", "packages"],
      isPremium: true
    },
    
    // Blog templates
    {
      id: "blog-1",
      title: "Modern Blog",
      description: "Clean and minimalist blog template with featured posts and category filtering.",
      imageUrl: "/placeholder.svg",
      category: "blog",
      tags: ["minimal", "featured", "categories"],
      isPremium: false
    },
    {
      id: "blog-2",
      title: "Magazine Layout",
      description: "Magazine-style blog with multiple columns, featured image overlays, and newsletter signup.",
      imageUrl: "/placeholder.svg",
      category: "blog",
      tags: ["magazine", "columns", "newsletter"],
      isPremium: true
    },
    
    // Business templates
    {
      id: "business-1",
      title: "Corporate Site",
      description: "Professional business template with team profiles, services, and contact form.",
      imageUrl: "/placeholder.svg",
      category: "business",
      tags: ["corporate", "services", "professional"],
      isPremium: false
    },
    {
      id: "business-2",
      title: "Startup Landing",
      description: "Modern landing page for startups with feature highlights and call-to-action sections.",
      imageUrl: "/placeholder.svg",
      category: "business",
      tags: ["startup", "landing", "features"],
      isPremium: true
    },
    
    // E-commerce templates
    {
      id: "ecommerce-1",
      title: "Product Showcase",
      description: "E-commerce template focused on beautiful product photography and descriptions.",
      imageUrl: "/placeholder.svg",
      category: "ecommerce",
      tags: ["products", "gallery", "shop"],
      isPremium: true
    },
    {
      id: "ecommerce-2",
      title: "Digital Downloads",
      description: "Template for selling digital photography, presets, or educational content.",
      imageUrl: "/placeholder.svg",
      category: "ecommerce",
      tags: ["digital", "downloads", "products"],
      isPremium: true
    }
  ];

  const categories = [
    { value: "all", label: "All Templates" },
    { value: "photography", label: "Photography" },
    { value: "blog", label: "Blog" },
    { value: "business", label: "Business" },
    { value: "ecommerce", label: "E-commerce" }
  ];

  return (
    <DashboardLayout title="Templates">
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">Content Templates</h2>
            <p className="text-muted-foreground">
              Choose from our library of professionally designed templates to kickstart your projects.
            </p>
          </div>
          <Button className="gap-2">
            <Star className="h-4 w-4" />
            My Saved Templates
          </Button>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6">
            {categories.map(category => (
              <TabsTrigger key={category.value} value={category.value}>
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map(template => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          </TabsContent>
          
          {categories.slice(1).map(category => (
            <TabsContent key={category.value} value={category.value} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates
                  .filter(t => t.category === category.value)
                  .map(template => (
                    <TemplateCard key={template.id} template={template} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Templates;
