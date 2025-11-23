import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Brain, Cloud, Wrench, BarChart, Cpu } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    // Programming Languages
    {
      icon: <Code className="h-6 w-6" />,
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 95 },
        { name: "C++", level: 90 },
        { name: "Java", level: 85 },
        { name: "JavaScript / TypeScript", level: 85 },
        { name: "SQL", level: 90 }
      ]
    },

    // AI & Machine Learning
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI & Machine Learning",
      skills: [
        { name: "Machine Learning", level: 90 },
        { name: "Deep Learning (CNN, LSTM)", level: 85 },
        { name: "NLP (LLMs, Transformers)", level: 90 },
        { name: "Generative AI (OpenAI, RAG)", level: 90 },
        { name: "Computer Vision", level: 85 },
        { name: "Model Validation & Experiments", level: 85 }
      ]
    },

    // Cloud & DevOps
    {
      icon: <Cloud className="h-6 w-6" />,
      title: "Cloud & DevOps",
      skills: [
        { name: "Azure ML", level: 90 },
        { name: "AWS Cloud", level: 80 },
        { name: "Oracle Cloud", level: 85 },
        { name: "IBM Cloud", level: 75 },
        { name: "Git & GitHub", level: 90 }
      ]
    },

    // Frameworks & Libraries
    {
      icon: <Wrench className="h-6 w-6" />,
      title: "Frameworks & Libraries",
      skills: [
        { name: "React.js / Next.js", level: 85 },
        { name: "Flask", level: 90 },
        { name: "Node.js / Express.js", level: 80 },
        { name: "TensorFlow", level: 80 },
        { name: "PyTorch", level: 80 },
        { name: "Scikit-learn & Pandas", level: 90 }
      ]
    },

    // Data Analytics & Visualization
    {
      icon: <BarChart className="h-6 w-6" />,
      title: "Data Analytics & Visualization",
      skills: [
        { name: "Power BI", level: 85 },
        { name: "Tableau", level: 80 },
        { name: "EDA & Statistical Analysis", level: 90 },
        { name: "Time-Series Analysis", level: 80 },
        { name: "Streamlit", level: 85 }
      ]
    },

    // Core CS Fundamentals
    {
      icon: <Cpu className="h-6 w-6" />,
      title: "Core Computer Science",
      skills: [
        { name: "Data Structures & Algorithms", level: 90 },
        { name: "OOP Concepts", level: 90 },
        { name: "DBMS & SQL", level: 90 },
        { name: "Operating Systems", level: 80 },
        { name: "Computer Networks", level: 80 },
        { name: "Linux / Unix", level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A complete portfolio of my programming abilities, AI specialization, cloud experience, and 
            core computer science strengths.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="card-hover bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    {category.icon}
                  </div>
                  <span className="text-lg">{category.title}</span>
                </CardTitle>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>

                      <div className="skill-bar">
                        <div
                          className="skill-progress"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
