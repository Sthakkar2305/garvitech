import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NavLink } from "react-router-dom";
import { ExternalLink, Github, Filter } from "lucide-react";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Web Development",
    "Mobile Apps",
    "Cloud Solutions",
    "Enterprise",
  ];

  const projects = [
    {
      title: "Balkrushna Jewellers",
      description:
        "A custom retail management platform for a jewelry store with inventory tracking, billing, and customer database management features.",
      category: ["Enterprise", " ,Web Development"],
      technologies: ["React", "Node.js", "MongoDB", "Express.js"],
      image: "/Screenshot (242).png",
      results:
        "Improved inventory accuracy by 80%, streamlined billing process",
      link: "https://www.balkrushnajewellers.com/",
      github: "#",
    },
    {
      title: "Tapovan School - Teacher Attendance Management",
      description:
        "Digital attendance management system to track and record daily attendance of school staff with role-based access and report generation.",
      category: "Enterprise",
      technologies: ["React", "Firebase", "Node.js"],
      image: "/placeholder.svg",
      results: "Automated 100% of attendance records, reduced manual errors",
      link: "#",
      github: "#",
    },
    {
      title: "Tapovan School - Student Management System",
      description:
        "Comprehensive platform to manage student records, performance, class assignments, and parent communication.",
      category: "Enterprise",
      technologies: ["Vue.js", "Express.js", "MongoDB"],
      image: "/placeholder.svg",
      results: "Centralized student data management for 500+ students",
      link: "#",
      github: "#",
    },
    {
      title: "Tapovan School - Stock Management System",
      description:
        "Inventory system to manage school assets and supplies including purchase logs, usage tracking, and alerts for low stock.",
      category: "Enterprise",
      technologies: ["Angular", "Node.js", "MySQL"],
      image: "/placeholder.svg",
      results: "Optimized supply usage, reduced waste by 35%",
      link: "#",
      github: "#",
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category.includes(activeFilter));

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Badge
              variant="outline"
              className="mb-6 text-white border-white/20 bg-white/10"
            >
              Our Portfolio
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Transforming Ideas Into
              <span className="text-accent"> Digital Reality</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Explore our portfolio of successful projects that have helped
              businesses scale, innovate, and achieve their digital
              transformation goals.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center items-center">
            <Filter className="h-5 w-5 text-muted-foreground mr-2" />
            <span className="text-muted-foreground mr-4">Filter by:</span>
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter)}
                className={activeFilter === filter ? "bg-primary" : ""}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-video bg-gradient-secondary relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-white text-lg font-semibold">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary">{project.category}</Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Results:</h4>
                    <p className="text-sm text-muted-foreground">
                      {project.results}
                    </p>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button size="sm" variant="outline" asChild>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Live
                      </a>
                    </Button>
                    <Button size="sm" variant="outline" asChild>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Source Code
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Support Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Technologies Mastered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let's discuss how we can bring your vision to life with our proven
            expertise and innovative approach.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <NavLink to="/contact">Start a Project</NavLink>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <NavLink to="/about">Learn More About Us</NavLink>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
