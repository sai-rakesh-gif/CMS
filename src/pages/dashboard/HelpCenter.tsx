
import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Search, MessageSquare, FileText, Book, Mail, ArrowRight, HelpCircle } from "lucide-react";

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [chatMessages, setChatMessages] = useState<{text: string; isBot: boolean; time: string}[]>([
    {
      text: "Hi there! I'm your CMS assistant. How can I help you today?",
      isBot: true,
      time: "Just now"
    }
  ]);
  const [messageInput, setMessageInput] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    // Add user message
    const userMessage = {
      text: messageInput,
      isBot: false,
      time: "Just now"
    };
    setChatMessages(prev => [...prev, userMessage]);
    setMessageInput("");

    // Simulate bot response after a short delay
    setTimeout(() => {
      const botResponses = [
        "I can help you with that! Could you provide more details about what you're trying to do?",
        "That's a great question. Let me explain how our CMS handles this...",
        "You can find that feature in the dashboard under the Settings menu.",
        "I'd recommend checking our documentation for detailed steps on this process.",
        "Let me connect you with our support team who can help you further with this specific issue."
      ];
      
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      setChatMessages(prev => [...prev, {
        text: randomResponse,
        isBot: true,
        time: "Just now"
      }]);
    }, 1000);
  };

  const faqCategories = {
    general: [
      {
        question: "What is a CMS?",
        answer: "A Content Management System (CMS) is software that helps users create, manage, and modify content on a website without the need for specialized technical knowledge. Our CMS provides an intuitive interface for managing your website content, along with tools for collaboration, publishing, and analytics."
      },
      {
        question: "How do I create my first page?",
        answer: "To create your first page, navigate to the 'Create New' section in the dashboard. From there, you can select from various templates or start with a blank page. Use our drag-and-drop editor to add content blocks, images, and other elements to your page. Once you're satisfied, click 'Publish' to make your page live."
      },
      {
        question: "Can I collaborate with team members?",
        answer: "Yes! Our CMS supports team collaboration. You can invite team members with different permission levels. Multiple users can work on content simultaneously, and you can set up approval workflows for content publishing."
      }
    ],
    media: [
      {
        question: "What file types are supported for uploads?",
        answer: "Our CMS supports a wide range of file types including images (JPG, PNG, GIF, WebP, SVG), documents (PDF, DOC, DOCX), videos (MP4, WebM), and audio files (MP3, WAV). There is a file size limit of 25MB for standard uploads."
      },
      {
        question: "How do I optimize images for my website?",
        answer: "When you upload images to our CMS, they are automatically optimized for web performance while maintaining quality. You can also use our built-in image editor to crop, resize, and make basic adjustments before publishing. For best results, we recommend uploading high-quality images and letting our system handle the optimization."
      }
    ],
    templates: [
      {
        question: "How do I use a template?",
        answer: "To use a template, navigate to the Templates section, browse or search for a template that meets your needs, and click 'Use This Template'. This will create a new content item based on that template that you can customize with your own content."
      },
      {
        question: "Can I create my own templates?",
        answer: "Yes! To create a custom template, first build a page with the layout and content blocks you want to reuse. Then, from the page editor, click on 'Save as Template'. Give your template a name and description, and it will be available for future use by you and your team."
      }
    ]
  };

  const searchFAQs = () => {
    // In a real application, this would search through all FAQs
    return Object.values(faqCategories).flat().filter(faq => 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <DashboardLayout title="Help Center">
      <div className="space-y-8 max-w-6xl">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">How can we help you?</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              placeholder="Search for answers..." 
              className="pl-10" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <Tabs defaultValue="faq" className="w-full">
          <TabsList className="mb-6 w-full max-w-md">
            <TabsTrigger value="faq" className="flex-1">
              <FileText className="h-4 w-4 mr-2" />
              FAQs
            </TabsTrigger>
            <TabsTrigger value="chatbot" className="flex-1">
              <MessageSquare className="h-4 w-4 mr-2" />
              Chat Support
            </TabsTrigger>
            <TabsTrigger value="documentation" className="flex-1">
              <Book className="h-4 w-4 mr-2" />
              Documentation
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="faq" className="mt-0">
            {searchQuery ? (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Search Results for "{searchQuery}"</h3>
                {searchFAQs().length > 0 ? (
                  <Accordion type="single" collapsible className="w-full">
                    {searchFAQs().map((faq, index) => (
                      <AccordionItem key={index} value={`faq-search-${index}`}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                ) : (
                  <div className="text-center py-8">
                    <HelpCircle className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No results found</h3>
                    <p className="text-muted-foreground mb-6">
                      We couldn't find any answers matching your search. 
                      Try different keywords or reach out for direct support.
                    </p>
                    <TabsTrigger value="chatbot" className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90">
                      Chat with Support
                    </TabsTrigger>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">General Questions</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {faqCategories.general.map((faq, index) => (
                      <AccordionItem key={index} value={`faq-general-${index}`}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4">Media Management</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {faqCategories.media.map((faq, index) => (
                      <AccordionItem key={index} value={`faq-media-${index}`}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4">Templates</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {faqCategories.templates.map((faq, index) => (
                      <AccordionItem key={index} value={`faq-templates-${index}`}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="chatbot" className="mt-0">
            <Card className="border">
              <CardHeader className="bg-muted/50">
                <CardTitle className="text-lg">Live Chat Support</CardTitle>
                <CardDescription>Our AI assistant is here to help you</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[400px] overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((message, index) => (
                    <div 
                      key={index} 
                      className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                    >
                      <div 
                        className={`max-w-[80%] p-3 rounded-lg ${
                          message.isBot 
                            ? "bg-muted text-foreground"
                            : "bg-primary text-primary-foreground"
                        }`}
                      >
                        <p>{message.text}</p>
                        <div className={`text-xs mt-1 ${message.isBot ? "text-muted-foreground" : "text-primary-foreground/70"}`}>
                          {message.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-4 border-t">
                <form onSubmit={handleSendMessage} className="w-full flex gap-2">
                  <Input
                    placeholder="Type your question here..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    className="flex-grow"
                  />
                  <Button type="submit">Send</Button>
                </form>
              </CardFooter>
            </Card>
          </TabsContent>
          
          <TabsContent value="documentation" className="mt-0">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Getting Started</CardTitle>
                  <CardDescription>Learn the basics of our CMS</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex justify-between items-center">
                      <span>Introduction to the CMS</span>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </li>
                    <Separator />
                    <li className="flex justify-between items-center">
                      <span>Creating your first page</span>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </li>
                    <Separator />
                    <li className="flex justify-between items-center">
                      <span>Managing media files</span>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Advanced Features</CardTitle>
                  <CardDescription>Take your content to the next level</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex justify-between items-center">
                      <span>Working with templates</span>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </li>
                    <Separator />
                    <li className="flex justify-between items-center">
                      <span>SEO optimization tools</span>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </li>
                    <Separator />
                    <li className="flex justify-between items-center">
                      <span>Content scheduling</span>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Developer Resources</CardTitle>
                  <CardDescription>Technical documentation</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex justify-between items-center">
                      <span>API documentation</span>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </li>
                    <Separator />
                    <li className="flex justify-between items-center">
                      <span>Custom field types</span>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </li>
                    <Separator />
                    <li className="flex justify-between items-center">
                      <span>Webhook integration</span>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Contact Support</CardTitle>
                  <CardDescription>Get help from our team</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center h-32">
                  <Mail className="h-10 w-10 text-muted-foreground mb-4" />
                  <Button>Email Support Team</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default HelpCenter;
