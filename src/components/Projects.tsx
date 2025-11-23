import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Filter } from "lucide-react";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "AI/ML", "Full Stack", "Data Analytics", "NLP", "Backend"];

  const projects = [
    {
      title: "Website Traffic & Engagement Analysis",
      description:
        "A complete data analysis project exploring user behavior, engagement metrics, session patterns, and performance using Python and visualization tools.",
      category: "Data Analytics",
      tech: ["Python", "Pandas", "Matplotlib", "EDA", "Visualization"],
      github: "https://github.com/manoj1234-ms/webiste-analysis",
      demo: "#",
      image: "📊",
    },
    {
      title: "Customer Behaviour Analysis",
      description:
        "A machine learning–driven analysis of customer segmentation, purchasing patterns, RFM scoring, and actionable insights.",
      category: "AI/ML",
      tech: ["Machine Learning", "Python", "EDA", "RFM Model"],
      github: "https://github.com/manoj1234-ms/Customer-Behaviour-Analysis",
      demo: "#",
      image: "🛍️",
    },
    {
      title: "AI Voice Interview System",
      description:
        "Real-time AI interview-taking system using Flask, OpenAI API, Whisper STT, and GPT evaluation for automated interview scoring.",
      category: "AI/ML",
      tech: ["Flask", "OpenAI API", "Whisper", "Speech Recognition", "Python"],
      github: "https://github.com/manoj1234-ms/ai_voice-_interview",
      demo: "#",
      image: "🎤",
    },
    {
      title: "Book Review Sentiment Analysis",
      description:
        "NLP-powered sentiment analysis system for classifying book reviews using text preprocessing and machine learning models.",
      category: "NLP",
      tech: ["Python", "NLP", "ML Models", "Text Classification"],
      github: "https://github.com/manoj1234-ms/Book-review",
      demo: "#",
      image: "📚",
    },
    {
      title: "AI MCQ Generator",
      description:
        "AI-based MCQ generator using NLP for topic extraction, question formulation, and auto-evaluation.",
      category: "AI/ML",
      tech: ["Python", "NLP", "Gen AI", "Text Processing"],
      github: "https://github.com/manoj1234-ms/mcq_generator",
      demo: "#",
      image: "📝",
    },
    {
      title: "Instagram Clone",
      description:
        "A complete full-stack Instagram clone with authentication, posting, image upload, user profiles, and responsive UI.",
      category: "Full Stack",
      tech: ["React", "Node.js", "MongoDB", "Express.js"],
      github: "https://github.com/manoj1234-ms/Instagramclone",
      demo: "#",
      image: "📸",
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my technical projects demonstrating expertise in AI/ML, full-stack development,
            NLP, and data-driven solutions
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => setActiveFilter(filter)}
              className={`${
                activeFilter === filter
                  ? "bg-gradient-primary border-0 text-white"
                  : "border-primary/20 hover:border-primary"
              }`}
            >
              <Filter className="w-4 h-4 mr-2" />
              {filter}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={index}
              className="card-hover bg-gradient-card border-0 overflow-hidden"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-3xl">{project.image}</div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {project.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => window.open(project.github, "_blank")}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>

                  <Button
                    size="sm"
                    className="flex-1 bg-gradient-accent border-0"
                    disabled={project.demo === "#"}
                    onClick={() => project.demo !== "#" && window.open(project.demo, "_blank")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Want to see more projects or collaborate on something exciting?
          </p>
          <Button
            size="lg"
            className="bg-gradient-primary border-0"
            onClick={() => window.open("https://github.com/manoj1234-ms", "_blank")}
          >
            <Github className="w-4 h-4 mr-2" />
            View All on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
