import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Award, Trophy, Users } from "lucide-react";

const Experience = () => {
  const internships = [
    {
      title: "Data Analyst Intern",
      company: "Alfido Tech",
      period: "Nov 2025 – Present",
      type: "Current",
      description:
        "Performed data exploration, segmentation and statistical modeling using RFM analysis to identify high-value customer groups.",
      achievements: [
        "Built automated dashboards improving reporting speed by 40%.",
        "Performed segmentation analysis for real business insights.",
        "Collaborated with product teams to connect insights with business strategy."
      ],
      skills: ["EDA", "RFM Analysis", "Power BI", "Python", "Statistical Analysis"]
    },
    {
      title: "Python Developer Intern",
      company: "Infotact Solutions",
      period: "May 2025 – Aug 2025",
      type: "Completed",
      description:
        "Developed automation tools and backend systems using Python and Flask, reducing manual workload and supporting real-time pipelines.",
      achievements: [
        "Built automation scripts reducing manual workload by 30%.",
        "Developed price-tracking pipeline for 200+ products.",
        "Improved data quality using validation and transformation flows."
      ],
      skills: ["Python", "Flask", "Automation", "Data Pipelines", "APIs"]
    },
    {
      title: "AI + Azure Intern",
      company: "Edunet (Microsoft)",
      period: "May 2025 – Jun 2025",
      type: "Completed",
      description:
        "Built and optimized Azure ML pipelines for NLP and computer vision tasks with improved inference speeds.",
      achievements: [
        "Developed ML pipelines with 90% faster inference using optimized preprocessing.",
        "Delivered ML demos and project presentations to Microsoft mentors.",
        "Integrated NLP + CV tasks into scalable deployment workflows."
      ],
      skills: ["Azure ML", "NLP", "Computer Vision", "Python", "Pandas"]
    },
    {
      title: "Data Analytics Intern",
      company: "Edunet (VOIS Foundation)",
      period: "June 2024",
      type: "Completed",
      description:
        "Utilized Azure, Power BI, and Python to produce data-driven insights and deep learning mini-projects.",
      achievements: [
        "Created dashboards for analytics workflows.",
        "Built image classifier and sentiment analysis models.",
        "Performed preprocessing and performance tuning."
      ],
      skills: ["Power BI", "Python", "DL Models", "Azure", "Analytics"]
    }
  ];

  const achievements = [
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Hackathon Finalist — Microsoft, Adobe, IIT Bhubaneswar (2025)",
      description:
        "Recognized among top teams for rapid prototyping, ML integration, and product development."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "1000+ Coding Problems Solved",
      description:
        "Ranked among the top competitive programmers with global LeetCode rank ~121K (Top 6%)."
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "GSSoC 2025 Contributor",
      description:
        "Contributed to open-source projects under Girlscript Summer of Code."
    },
  ];

  const certifications = [
    { name: "Oracle AI Foundations Associate", issuer: "Oracle", year: "2025", color: "bg-purple-500" },
    { name: "Oracle AI Vector Search Certified Professional", issuer: "Oracle", year: "2025", color: "bg-purple-500" },
    { name: "Programming in Java", issuer: "AICTE", year: "2024", color: "bg-yellow-500" },
    { name: "IBM Cloud Computing Fundamentals", issuer: "IBM", year: "2024", color: "bg-blue-500" },
    { name: "OCI AI Foundations", issuer: "Oracle", year: "2024", color: "bg-purple-500" },
    { name: "AI & ML Certifications", issuer: "Microsoft / Edunet", year: "2024–2025", color: "bg-blue-500" }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experience & Achievements
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A journey through my internships, achievements, and certifications in software engineering, AI, and data analytics.
          </p>
        </div>

        {/* Internships */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Internships</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {internships.map((internship, index) => (
              <Card key={index} className="card-hover bg-gradient-card border-0">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant={
                        internship.type === "Current" ? "default" : "secondary"
                      }
                      className={
                        internship.type === "Current"
                          ? "bg-gradient-accent border-0"
                          : ""
                      }
                    >
                      {internship.type}
                    </Badge>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      {internship.period}
                    </div>
                  </div>

                  <CardTitle className="text-xl">{internship.title}</CardTitle>
                  <p className="text-primary font-semibold">{internship.company}</p>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {internship.description}
                  </p>

                  <div className="mb-4">
                    <h5 className="font-semibold mb-2">Highlights</h5>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {internship.achievements.map((item, aIdx) => (
                        <li key={aIdx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {internship.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Key Achievements</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="card-hover bg-gradient-card border-0 text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg text-primary mb-4">
                    {achievement.icon}
                  </div>

                  <h4 className="font-bold mb-2">{achievement.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center">
            Professional Certifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="card-hover bg-gradient-card border-0">
                <CardContent className="p-6 flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${cert.color}`}></div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{cert.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {cert.issuer} • {cert.year}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
