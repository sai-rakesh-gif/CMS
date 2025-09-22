
import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

const Terms = () => {
  return (
    <DashboardLayout title="Terms & Policies">
      <div className="max-w-4xl">
        <h2 className="text-3xl font-bold mb-4">Legal Information</h2>
        <p className="text-muted-foreground mb-8">
          Please review our terms of service, privacy policy, and other legal documents that govern your use of our platform.
        </p>

        <Tabs defaultValue="terms" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="terms">Terms of Service</TabsTrigger>
            <TabsTrigger value="privacy">Privacy Policy</TabsTrigger>
            <TabsTrigger value="copyright">Copyright Policy</TabsTrigger>
            <TabsTrigger value="cookies">Cookie Policy</TabsTrigger>
          </TabsList>
          
          <TabsContent value="terms" className="mt-0">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4">Terms of Service</h3>
                <p className="text-sm text-muted-foreground mb-6">Last updated: June 1, 2023</p>
                
                <div className="space-y-6 text-sm">
                  <section>
                    <h4 className="font-semibold mb-2">1. Acceptance of Terms</h4>
                    <p>
                      By accessing or using our content management system (CMS) services, you agree to be bound by these Terms of Service. 
                      If you do not agree to all the terms and conditions, you may not access or use our services.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">2. Description of Service</h4>
                    <p>
                      Our CMS provides tools and services that allow users to create, edit, manage, and publish digital content. 
                      We reserve the right to modify, suspend, or discontinue any aspect of the service at any time.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">3. User Accounts</h4>
                    <p>
                      To access certain features of our CMS, you must register for an account. You are responsible for maintaining the 
                      confidentiality of your account information and for all activities that occur under your account.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">4. User Content</h4>
                    <p>
                      You retain all rights to the content you upload, create, or publish through our CMS. By using our services, 
                      you grant us a worldwide, non-exclusive license to host and display your content solely for the purpose of 
                      providing our services to you.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">5. Acceptable Use</h4>
                    <p>
                      You agree not to use our CMS for any unlawful purposes or in any way that could damage, disable, or impair our services. 
                      You may not upload, post, or transmit content that is illegal, harmful, threatening, abusive, harassing, defamatory, 
                      or otherwise objectionable.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">6. Intellectual Property</h4>
                    <p>
                      Our CMS, including its design, text, graphics, interfaces, and code, is protected by copyright, trademark, and other laws. 
                      You may not modify, reproduce, or create derivative works based on our services without our express written consent.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">7. Termination</h4>
                    <p>
                      We may terminate or suspend your account and access to our CMS at our sole discretion, without notice, for conduct 
                      that we believe violates these Terms of Service or is harmful to other users, us, or third parties, or for any other reason.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">8. Limitation of Liability</h4>
                    <p>
                      To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, 
                      or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, 
                      use, goodwill, or other intangible losses.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">9. Changes to Terms</h4>
                    <p>
                      We may update these Terms of Service from time to time. We will notify you of any significant changes by posting 
                      a prominent notice on our website or sending you an email. Your continued use of our CMS after such modifications 
                      will constitute your acknowledgment and acceptance of the modified terms.
                    </p>
                  </section>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="privacy" className="mt-0">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4">Privacy Policy</h3>
                <p className="text-sm text-muted-foreground mb-6">Last updated: May 15, 2023</p>
                
                <div className="space-y-6 text-sm">
                  <section>
                    <h4 className="font-semibold mb-2">1. Information We Collect</h4>
                    <p>
                      We collect information you provide directly to us when you create an account, use our services, or communicate with us. 
                      This may include your name, email address, phone number, billing information, and any other information you choose to provide.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">2. How We Use Your Information</h4>
                    <p>
                      We use the information we collect to provide, maintain, and improve our services, to process transactions, send you technical notices, 
                      updates, security alerts, and support and administrative messages, and to respond to your comments, questions, and customer service requests.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">3. Information Sharing</h4>
                    <p>
                      We may share information about you as follows: with vendors, consultants, and other service providers who need access to such 
                      information to carry out work on our behalf; in response to a request for information if we believe disclosure is in 
                      accordance with applicable law; and with your consent or at your direction.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">4. Data Security</h4>
                    <p>
                      We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, 
                      disclosure, alteration, and destruction. However, no security system is impenetrable, and we cannot guarantee the 
                      security of our systems 100%.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">5. Your Choices</h4>
                    <p>
                      You may update, correct, or delete information about you at any time by logging into your online account or emailing us. 
                      You may opt out of receiving promotional emails from us by following the instructions in those emails.
                    </p>
                  </section>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="copyright" className="mt-0">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4">Copyright Policy</h3>
                <p className="text-sm text-muted-foreground mb-6">Last updated: April 10, 2023</p>
                
                <div className="space-y-6 text-sm">
                  <section>
                    <h4 className="font-semibold mb-2">1. DMCA Compliance</h4>
                    <p>
                      We comply with the Digital Millennium Copyright Act (DMCA). If you believe that material available on our CMS 
                      infringes your copyright, you may submit a notification pursuant to the DMCA by providing our Copyright Agent with the following information.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">2. Copyright Infringement Claims</h4>
                    <p>
                      To file a copyright infringement notification, please send a written communication that includes: an electronic or physical signature 
                      of the copyright owner or a person authorized to act on their behalf; a description of the copyrighted work claimed to have been infringed; 
                      a description of where the material that you claim is infringing is located on our CMS; your contact information; a statement by you 
                      that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, 
                      its agent, or the law; and a statement that the information in the notification is accurate, and, under penalty of perjury, 
                      that you are authorized to act on behalf of the copyright owner.
                    </p>
                  </section>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="cookies" className="mt-0">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4">Cookie Policy</h3>
                <p className="text-sm text-muted-foreground mb-6">Last updated: March 22, 2023</p>
                
                <div className="space-y-6 text-sm">
                  <section>
                    <h4 className="font-semibold mb-2">1. What Are Cookies</h4>
                    <p>
                      Cookies are small text files that are stored on your computer or mobile device when you visit our website. 
                      They are widely used to make websites work more efficiently and provide information to the owners of the site.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">2. How We Use Cookies</h4>
                    <p>
                      We use cookies to understand how you use our CMS, to remember your preferences, and to improve your experience. 
                      Cookies help us collect information about how visitors use our website, which pages they visit, and which features they use.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">3. Types of Cookies We Use</h4>
                    <p>
                      Essential Cookies: These cookies are necessary for the website to function properly. They enable core functionality such as security, 
                      network management, and account access. You may disable these by changing your browser settings, but this may affect how the website functions.
                    </p>
                    <p className="mt-2">
                      Analytics Cookies: These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. 
                      They help us to know which pages are the most and least popular and see how visitors move around the site.
                    </p>
                    <p className="mt-2">
                      Functionality Cookies: These cookies enable the website to provide enhanced functionality and personalization. 
                      They may be set by us or by third-party providers whose services we have added to our pages.
                    </p>
                  </section>
                  
                  <Separator />
                  
                  <section>
                    <h4 className="font-semibold mb-2">4. Managing Cookies</h4>
                    <p>
                      Most web browsers allow you to control cookies through their settings preferences. However, if you limit the ability of websites to set cookies, 
                      you may worsen your overall user experience, since it will no longer be personalized to you. It may also stop you from saving customized 
                      settings like login information.
                    </p>
                  </section>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Terms;
