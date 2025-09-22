
import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const PricingCard = ({ 
  title, 
  price, 
  description, 
  features, 
  buttonText = "Get Started",
  popular = false
}: { 
  title: string;
  price: string;
  description: string;
  features: string[];
  buttonText?: string;
  popular?: boolean;
}) => (
  <Card className={`flex flex-col h-full ${popular ? 'border-primary' : ''}`}>
    {popular && (
      <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-medium">
        Most Popular
      </div>
    )}
    <CardHeader>
      <CardTitle className="text-xl">{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="flex-grow">
      <div className="mb-4">
        <span className="text-3xl font-bold">{price}</span>
        {price !== "Custom" && <span className="text-muted-foreground">/month</span>}
      </div>
      <ul className="space-y-2">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center">
            <Check className="h-4 w-4 mr-2 text-green-500" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </CardContent>
    <CardFooter>
      <Button className="w-full" variant={popular ? "default" : "outline"}>
        {buttonText}
      </Button>
    </CardFooter>
  </Card>
);

const Pricing = () => {
  const pricingOptions = [
    {
      title: "Basic",
      price: "$19",
      description: "Essential tools for small projects",
      features: [
        "Up to 10 users",
        "Basic content management",
        "5GB storage",
        "Email support",
        "Basic analytics"
      ]
    },
    {
      title: "Professional",
      price: "$49",
      description: "Everything you need for growing projects",
      features: [
        "Unlimited users",
        "Advanced content management",
        "25GB storage",
        "Priority support",
        "Advanced analytics",
        "Custom templates",
        "API access"
      ],
      popular: true
    },
    {
      title: "Enterprise",
      price: "Custom",
      description: "Tailored solutions for large organizations",
      features: [
        "Unlimited everything",
        "Dedicated account manager",
        "Custom development",
        "SLA guarantee",
        "Enterprise security",
        "Training sessions",
        "Advanced integrations"
      ],
      buttonText: "Contact Sales"
    }
  ];

  return (
    <DashboardLayout title="Pricing Plans">
      <div className="space-y-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">Choose Your Plan</h2>
          <p className="text-muted-foreground">
            Select the plan that best fits your needs. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pricingOptions.map((option, i) => (
            <PricingCard
              key={i}
              title={option.title}
              price={option.price}
              description={option.description}
              features={option.features}
              buttonText={option.buttonText}
              popular={option.popular}
            />
          ))}
        </div>

        <div className="bg-muted p-6 rounded-lg mt-8">
          <h3 className="text-xl font-semibold mb-2">Need something different?</h3>
          <p className="mb-4">
            Contact our sales team to discuss custom pricing options for your specific requirements.
          </p>
          <Button variant="outline">Contact Sales</Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Pricing;
