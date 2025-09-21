import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router-dom";
import { Code, Cloud, Database, Smartphone, Shield, Zap } from "lucide-react";

const Technology = () => {
  const techStacks = [
    {
      category: "Frontend Development",
      icon: <Code className="h-8 w-8 text-primary" />,
      description: "Modern, responsive user interfaces that deliver exceptional experiences",
      technologies: [
        { name: "React", level: "Expert", color: "bg-blue-500" },
        { name: "Next.js", level: "Expert", color: "bg-gray-800" },
        { name: "Vue.js", level: "Advanced", color: "bg-green-500" },
        { name: "Angular", level: "Advanced", color: "bg-red-500" },
        { name: "TypeScript", level: "Expert", color: "bg-blue-600" },
        { name: "Tailwind CSS", level: "Expert", color: "bg-cyan-500" }
      ]
    },
    {
      category: "Backend Development", 
      icon: <Database className="h-8 w-8 text-primary" />,
      description: "Scalable server-side solutions and robust APIs",
      technologies: [
        { name: "Node.js", level: "Expert", color: "bg-green-600" },
        { name: "Python", level: "Expert", color: "bg-yellow-500" },
        { name: "Java", level: "Advanced", color: "bg-orange-500" },
        { name: "Go", level: "Intermediate", color: "bg-blue-400" },
        { name: "Express.js", level: "Expert", color: "bg-gray-600" },
        { name: "Django", level: "Advanced", color: "bg-green-700" }
      ]
    },
    {
      category: "Cloud & DevOps",
      icon: <Cloud className="h-8 w-8 text-primary" />,
      description: "Scalable infrastructure and automated deployment pipelines",
      technologies: [
        { name: "AWS", level: "Expert", color: "bg-orange-400" },
        { name: "Google Cloud", level: "Advanced", color: "bg-blue-500" },
        { name: "Docker", level: "Expert", color: "bg-blue-600" },
        { name: "Kubernetes", level: "Advanced", color: "bg-blue-700" },
        { name: "Terraform", level: "Advanced", color: "bg-purple-600" },
        { name: "Jenkins", level: "Advanced", color: "bg-red-600" }
      ]
    },
    {
      category: "Mobile Development",
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      description: "Cross-platform mobile applications for iOS and Android",
      technologies: [
        { name: "React Native", level: "Expert", color: "bg-cyan-600" },
        { name: "Flutter", level: "Advanced", color: "bg-blue-400" },
        { name: "Swift", level: "Intermediate", color: "bg-orange-500" },
        { name: "Kotlin", level: "Intermediate", color: "bg-purple-500" },
        { name: "Expo", level: "Advanced", color: "bg-gray-800" },
        { name: "Ionic", level: "Intermediate", color: "bg-blue-500" }
      ]
    }
  ];

  const innovations = [
    {
      icon: <Shield className="h-12 w-12 text-primary" />,
      title: "Security First",
      description: "We implement enterprise-grade security measures including encryption, authentication, and compliance standards."
    },
    {
      icon: <Zap className="h-12 w-12 text-primary" />,
      title: "Performance Optimized",
      description: "Our solutions are built for speed with advanced caching, CDN integration, and optimized code architecture."
    },
    {
      icon: <Cloud className="h-12 w-12 text-primary" />,
      title: "Scalable Architecture", 
      description: "Microservices architecture and cloud-native solutions that grow with your business needs."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 text-white border-white/20 bg-white/10">
              Technology Stack
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Cutting-Edge Technologies
              <span className="text-accent"> That Power Innovation</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              We leverage the latest technologies and best practices to build scalable, secure, and high-performance solutions that drive business success.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Stacks */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Technology Expertise</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive technology stack covering all aspects of modern software development
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {techStacks.map((stack, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    {stack.icon}
                    <div>
                      <CardTitle className="text-xl">{stack.category}</CardTitle>
                      <CardDescription>{stack.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {stack.technologies.map((tech, techIndex) => (
                      <div key={techIndex} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <span className="font-medium">{tech.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {tech.level}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Principles */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Innovation Principles</h2>
            <p className="text-xl text-muted-foreground">
              How we ensure our solutions stay ahead of the curve
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {innovations.map((innovation, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="mb-6">{innovation.icon}</div>
                  <h3 className="text-xl font-semibold mb-4">{innovation.title}</h3>
                  <p className="text-muted-foreground">{innovation.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stats */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Technologies Mastered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted-foreground">Uptime Achieved</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5x</div>
              <div className="text-muted-foreground">Performance Improvement</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Monitoring & Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Continuous Learning */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Staying Ahead of Innovation</h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Technology evolves rapidly, and so do we. Our team continuously learns new technologies, 
              attends conferences, and contributes to open-source projects to stay at the forefront of innovation.
            </p>
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              {["Machine Learning", "Blockchain", "IoT", "AR/VR", "Edge Computing", "Quantum Computing"].map((tech) => (
                <Badge key={tech} variant="outline" className="text-sm py-2 px-4">
                  {tech}
                </Badge>
              ))}
            </div>
            <p className="text-muted-foreground mb-8">
              Emerging technologies we're actively exploring and integrating into our solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Leverage Our Expertise?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let's discuss how our technology expertise can transform your business and accelerate your digital journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <NavLink to="/contact">
                Discuss Your Project
              </NavLink>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
              <NavLink to="/projects">
                View Our Work
              </NavLink>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technology;