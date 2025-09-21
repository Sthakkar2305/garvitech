import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MapPin, Clock, Users, Briefcase, GraduationCap, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Careers = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    resume: "",
    coverLetter: ""
  });

  const jobs = [
    {
      title: "Frontend Developer Intern",
      type: "Internship",
      location: "Remote/Bangalore",
      duration: "3-6 months",
      experience: "Fresher",
      description: "Join our frontend team to build modern web applications using React, TypeScript, and modern CSS frameworks.",
      requirements: ["React.js knowledge", "HTML/CSS/JavaScript", "Git basics", "Problem-solving skills"],
      benefits: ["Mentorship", "Certificate", "Stipend", "Job opportunity"]
    },
    {
      title: "Backend Developer Intern", 
      type: "Internship",
      location: "Remote/Bangalore",
      duration: "3-6 months", 
      experience: "Fresher",
      description: "Work on server-side development with Node.js, databases, and API design in a collaborative environment.",
      requirements: ["Node.js/Python basics", "Database concepts", "REST API understanding", "Learning mindset"],
      benefits: ["Real project experience", "Industry mentoring", "Certification", "Performance-based hiring"]
    },
    {
      title: "Full Stack Developer",
      type: "Full-time",
      location: "Bangalore/Hybrid",
      duration: "Permanent", 
      experience: "2-4 years",
      description: "Lead development of end-to-end web applications using modern tech stack and agile methodologies.",
      requirements: ["MERN/MEAN stack", "Database design", "Cloud platforms", "Team collaboration"],
      benefits: ["Competitive salary", "Health insurance", "Learning budget", "Flexible hours"]
    },
    {
      title: "DevOps Engineer",
      type: "Full-time", 
      location: "Bangalore",
      duration: "Permanent",
      experience: "3-5 years",
      description: "Manage cloud infrastructure, CI/CD pipelines, and ensure scalable, secure deployments.",
      requirements: ["AWS/Azure/GCP", "Docker/Kubernetes", "CI/CD tools", "Monitoring systems"],
      benefits: ["Premium salary", "Stock options", "Conference budget", "Remote flexibility"]
    }
  ];

  const benefits = [
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: "Comprehensive Learning",
      description: "Access to courses, workshops, and mentorship programs to accelerate your growth."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Collaborative Culture", 
      description: "Work with passionate professionals in a supportive, inclusive environment."
    },
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: "Real Projects",
      description: "Work on live projects that make a real impact for our clients and users."
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Work-Life Balance",
      description: "Flexible hours, remote work options, and emphasis on personal well-being."
    }
  ];

  const faqs = [
    {
      question: "What is the internship application process?",
      answer: "Our process includes application review, technical assessment, and interview rounds. We focus on potential and learning attitude over years of experience."
    },
    {
      question: "Do you provide remote internship opportunities?",
      answer: "Yes! We offer both remote and hybrid internship options. Remote interns get the same mentorship and project experience as on-site interns."
    },
    {
      question: "What kind of projects will I work on as an intern?",
      answer: "Interns work on real client projects alongside experienced developers. You'll contribute to web applications, mobile apps, and enterprise solutions."
    },
    {
      question: "Is there a stipend for internships?",
      answer: "Yes, we provide competitive stipends for all our internship positions. The amount varies based on the role and your skill level."
    },
    {
      question: "What are the chances of getting hired full-time?",
      answer: "High-performing interns are often offered full-time positions. About 70% of our full-time developers started as interns with us."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted!",
      description: "Thank you for your interest. We'll review your application and get back to you within 3-5 business days.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      position: "",
      experience: "",
      resume: "",
      coverLetter: ""
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 text-white border-white/20 bg-white/10">
              Join Our Team
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Build Your Career In
              <span className="text-accent"> Technology</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed mb-8">
              Join Garvitech and be part of a team that's shaping the future of technology. We offer exciting opportunities for both experienced professionals and fresh talent.
            </p>
            <Button size="lg" variant="secondary" className="mr-4">
              <a href="#jobs">View Open Positions</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <a href="#internships">Internship Program</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Garvitech?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We believe in nurturing talent and providing an environment where you can thrive and grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="mb-6">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold mb-4">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section id="jobs" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Open Positions</h2>
            <p className="text-xl text-muted-foreground">
              Discover exciting opportunities to advance your career with us
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {jobs.map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary">{job.type}</Badge>
                        <Badge variant="outline">{job.experience}</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {job.duration}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <CardDescription className="text-base">{job.description}</CardDescription>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Requirements:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {job.requirements.map((req, reqIndex) => (
                        <li key={reqIndex}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Benefits:</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.benefits.map((benefit, benefitIndex) => (
                        <Badge key={benefitIndex} variant="outline" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full mt-4" onClick={() => {
                    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                    handleInputChange('position', job.title);
                  }}>
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Apply Now</h2>
              <p className="text-xl text-muted-foreground">
                Ready to join our team? Submit your application below.
              </p>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Job Application Form</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 3-5 business days.
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="position">Position Applied For *</Label>
                      <Select value={formData.position} onValueChange={(value) => handleInputChange('position', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a position" />
                        </SelectTrigger>
                        <SelectContent>
                          {jobs.map((job) => (
                            <SelectItem key={job.title} value={job.title}>
                              {job.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="experience">Experience Level</Label>
                    <Select value={formData.experience} onValueChange={(value) => handleInputChange('experience', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fresher">Fresher (0 years)</SelectItem>
                        <SelectItem value="junior">Junior (1-2 years)</SelectItem>
                        <SelectItem value="mid">Mid-level (2-5 years)</SelectItem>
                        <SelectItem value="senior">Senior (5+ years)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="resume">Resume/Portfolio URL</Label>
                    <Input
                      id="resume"
                      placeholder="Link to your resume, GitHub, or portfolio"
                      value={formData.resume}
                      onChange={(e) => handleInputChange('resume', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="coverLetter">Cover Letter</Label>
                    <Textarea
                      id="coverLetter"
                      placeholder="Tell us why you want to join Garvitech and what makes you a great fit..."
                      value={formData.coverLetter}
                      onChange={(e) => handleInputChange('coverLetter', e.target.value)}
                      rows={4}
                    />
                  </div>
                  
                  <Button type="submit" className="w-full" size="lg">
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="internships" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground">
                Everything you need to know about our internship and hiring process
              </p>
            </div>
            
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-lg px-6">
                  <AccordionTrigger className="text-left font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pt-2 pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Whether you're a fresher looking for your first opportunity or an experienced professional seeking new challenges, we have a place for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => {
              document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Apply Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <a href="mailto:hr@garvitech.com">Contact HR Team</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;