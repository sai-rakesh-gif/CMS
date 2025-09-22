
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const AboutUs = () => {
  return (
    <DashboardLayout title="About Us">
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Our Company</CardTitle>
            <CardDescription>
              Learn about our mission, vision, and the team behind our CMS platform.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="rounded-xl overflow-hidden aspect-video bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200&h=450" 
                  alt="Team collaborating" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Our Story</h3>
                <p className="text-gray-700">
                  Founded in 2018, our CMS Platform was born from a simple idea: content management shouldn't be complicated. 
                  Our founders, experienced developers and content creators themselves, were frustrated with the existing 
                  options on the market that were either too complex or too limiting.
                </p>
                <p className="text-gray-700">
                  We set out to build a solution that would empower creators of all technical abilities to manage their 
                  digital content efficiently, without sacrificing flexibility or functionality. Today, our platform serves 
                  thousands of businesses, from small blogs to large enterprises, helping them create, organize, and publish 
                  content that engages their audiences.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Our Mission</h3>
                <p className="text-gray-700">
                  We're on a mission to democratize content management by providing intuitive tools that empower creators 
                  to focus on what matters most - their content. By removing technical barriers and streamlining workflows, 
                  we help our users deliver exceptional digital experiences to their audiences.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Our Values</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-purple-50 p-6 rounded-lg">
                    <h4 className="font-medium text-lg mb-2 text-cms-purple">User-Centered Design</h4>
                    <p className="text-gray-700">We prioritize the needs of our users in everything we build, ensuring our platform is intuitive and accessible.</p>
                  </div>
                  <div className="bg-purple-50 p-6 rounded-lg">
                    <h4 className="font-medium text-lg mb-2 text-cms-purple">Continuous Innovation</h4>
                    <p className="text-gray-700">We're constantly evolving our platform, incorporating new technologies and user feedback.</p>
                  </div>
                  <div className="bg-purple-50 p-6 rounded-lg">
                    <h4 className="font-medium text-lg mb-2 text-cms-purple">Transparency & Trust</h4>
                    <p className="text-gray-700">We believe in open communication with our users and transparent business practices.</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Our Team</CardTitle>
            <CardDescription>
              Meet the passionate individuals behind our platform.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TeamMember 
                name="Sarah Johnson"
                role="CEO & Co-Founder"
                bio="Former content strategist with 15+ years of experience in digital publishing."
                imgUrl="https://randomuser.me/api/portraits/women/1.jpg"
              />
              <TeamMember 
                name="Michael Chen"
                role="CTO & Co-Founder"
                bio="Full-stack developer with a passion for creating user-friendly interfaces."
                imgUrl="https://randomuser.me/api/portraits/men/2.jpg"
              />
              <TeamMember 
                name="Olivia Martinez"
                role="Head of Product"
                bio="Product design specialist focused on creating intuitive user experiences."
                imgUrl="https://randomuser.me/api/portraits/women/3.jpg"
              />
              <TeamMember 
                name="David Kim"
                role="Lead Developer"
                bio="Backend expert with a deep understanding of database optimization."
                imgUrl="https://randomuser.me/api/portraits/men/4.jpg"
              />
              <TeamMember 
                name="Emma Wilson"
                role="Customer Success Manager"
                bio="Dedicated to helping our users get the most out of our platform."
                imgUrl="https://randomuser.me/api/portraits/women/5.jpg"
              />
              <TeamMember 
                name="James Taylor"
                role="Marketing Director"
                bio="Digital marketing specialist with experience in SaaS growth strategies."
                imgUrl="https://randomuser.me/api/portraits/men/6.jpg"
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
            <CardDescription>
              Have questions or want to learn more? Get in touch with our team.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">General Inquiries</h3>
                <p className="text-gray-700">
                  For general questions about our platform or company, please email us at:
                </p>
                <p className="font-medium text-cms-purple">contact@cmsplatform.com</p>
                
                <h3 className="text-lg font-medium mt-6">Support</h3>
                <p className="text-gray-700">
                  Need technical assistance? Our support team is ready to help:
                </p>
                <p className="font-medium text-cms-purple">support@cmsplatform.com</p>
                
                <h3 className="text-lg font-medium mt-6">Business Opportunities</h3>
                <p className="text-gray-700">
                  For partnership or investment inquiries:
                </p>
                <p className="font-medium text-cms-purple">partnerships@cmsplatform.com</p>
              </div>
              
              <div>
                <div className="h-full rounded-xl overflow-hidden bg-gray-100">
                  <img 
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=600&h=400" 
                    alt="Our office" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

interface TeamMemberProps {
  name: string;
  role: string;
  bio: string;
  imgUrl: string;
}

const TeamMember = ({ name, role, bio, imgUrl }: TeamMemberProps) => {
  return (
    <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
      <Avatar className="h-24 w-24 mb-4">
        <AvatarImage src={imgUrl} alt={name} />
        <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
      </Avatar>
      <h3 className="font-semibold text-lg">{name}</h3>
      <p className="text-cms-purple mb-2">{role}</p>
      <p className="text-gray-600 text-sm">{bio}</p>
    </div>
  );
};

export default AboutUs;
