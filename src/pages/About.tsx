import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NavLink } from "react-router-dom";
import { Award, Target, Eye, Users, ArrowRight } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Innovation First",
      description: "We embrace cutting-edge technologies and methodologies to deliver solutions that push boundaries."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Team Excellence",
      description: "Our diverse team of experts collaborates to create exceptional results for every project."
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Quality Commitment",
      description: "We maintain the highest standards in everything we do, from code quality to client service."
    }
  ];

  const achievements = [
    "ISO 9001:2015 Certified",
    "AWS Advanced Consulting Partner",
    "Google Cloud Partner",
    "Microsoft Solution Partner",
    "500+ Successful Projects",
    "98% Client Retention Rate"
  ];

  const team = [
    {
      name: "Swapnil Patel",
      role: "Founder & CEO",
      description: "15+ years in enterprise software development with expertise in scaling tech teams."
    },
    {
      name: "Smit Thakkar", 
      role: "Founder & CEO",
      description: "Former Silicon Valley engineer with deep expertise in cloud architecture and AI/ML."
    },
   
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 text-white border-white/20 bg-white/10">
              About Garvitech
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Empowering Digital 
              <span className="text-accent"> Transformation</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Since 2016, we've been at the forefront of technology innovation, helping businesses transform their digital presence while nurturing the next generation of tech talent.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <Target className="h-10 w-10 text-primary mr-4" />
                <h2 className="text-3xl md:text-4xl font-bold">Our Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                To bridge the gap between innovative technology and real-world business solutions while creating opportunities for aspiring developers through comprehensive learning programs and hands-on experience.
              </p>
              
              <div className="flex items-center mb-6">
                <Eye className="h-10 w-10 text-primary mr-4" />
                <h2 className="text-3xl md:text-4xl font-bold">Our Vision</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To become India's most trusted technology partner, known for delivering exceptional solutions and developing world-class tech talent that drives global innovation.
              </p>
            </div>
            
            <div className="space-y-6">
              {values.map((value, index) => (
                <Card key={index} className="border-l-4 border-l-primary">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      {value.icon}
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                        <p className="text-muted-foreground">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Achievements</h2>
            <p className="text-xl text-muted-foreground">
              Recognition and certifications that validate our expertise
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg">{achievement}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-xl text-muted-foreground">
              Meet the visionaries driving Garvitech forward
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="w-24 h-24 bg-gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-4">{member.role}</p>
                  <p className="text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Work With Us?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business or start your career in tech.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <NavLink to="/contact">
                Start a Project <ArrowRight className="ml-2 h-5 w-5" />
              </NavLink>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
              <NavLink to="/careers">
                Join Our Team <Users className="ml-2 h-5 w-5" />
              </NavLink>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;