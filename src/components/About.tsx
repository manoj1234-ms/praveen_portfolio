import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Target, Users, Lightbulb } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Solid Foundation",
      description: "B.Tech CSE at Gurukul Kangri University, Haridwar",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Full-Stack Dev",
      description: "React, Node.js, MongoDB, SQL, TypeScript",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Collaborative",
      description: "Strong teamwork, mentoring, and communication",
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Problem Solver",
      description: "DSA expertise, system design, debugging mastery",
    },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get to know more about my background, goals, and what drives my
            passion for technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-primary">
              Dedicated Engineer & Full-Stack Developer
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I'm Manoj Sharma, a third-year Computer Science and Engineering
              student at Gurukul Kangri University, Haridwar. I'm passionate
              about building scalable web applications and exploring emerging
              technologies in AI, cloud computing, and DevOps.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              With a strong foundation in programming (Python, Java, JavaScript,
              TypeScript, C++), I've hands-on experience with full-stack
              development using React, Node.js, and modern tooling. I'm adept at
              problem-solving, system design, and have contributed to several
              open-source projects.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Beyond academics, I'm driven by curiosity and a commitment to
              continuous learning. I thrive in collaborative environments and am
              always ready to take on challenging projects that push my
              technical boundaries and contribute meaningful solutions.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              When I'm not coding, I enjoy exploring new technologies,
              contributing to open-source communities, and sharing knowledge
              with peers through mentoring and technical discussions.
            </p>

            {/* Academic Timeline */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <div>
                  <h4 className="font-semibold">
                    B.Tech Computer Science & Engineering
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Gurukul Kangri University, Haridwar • 2023–2027 • CGPA: 7.80
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <div>
                  <h4 className="font-semibold">Senior Secondary (12th)</h4>
                  <p className="text-sm text-muted-foreground">
                    Bajrang Modern Sr. Sec. School, Bharatpur, Rajasthan •
                    98.40%
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <div>
                  <h4 className="font-semibold">Secondary (10th)</h4>
                  <p className="text-sm text-muted-foreground">
                    Bajrang Modern Sr. Sec. School, Bharatpur, Rajasthan •
                    92.67%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="card-hover bg-gradient-card border-0"
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      {highlight.icon}
                    </div>
                  </div>
                  <h4 className="font-semibold mb-2">{highlight.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {highlight.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
