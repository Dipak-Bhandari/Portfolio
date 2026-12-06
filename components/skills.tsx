"use client";

const skillCategories = [
  {
    category: "Backend Development",
    skills: [
      "Laravel",
      "PHP",
      "MySQL",
      "PostgreSQL",
      "REST APIs",
      "Database Design",
      "Eloquent ORM",
      "Multi-tenant Architecture",
      "MVC Architecture",
      "Manifest V3",
      "Chrome Extension API",
      "JavaScript"
    ],
  },
  {
    category: "Frontend Development",
    skills: [
      "React",
      "Inertia.js",
      "Next.js",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Responsive Design",
      "UI Components",
    ],
  },
  {
    category: "Tools & Technologies",
    skills: [
      "Git/GitHub",
      "Chrome Extension Development",
      "Manual Application Deployment",
      "PostgreSQL",
      "MySQL",
      "RESTful APIs",
      "Ubuntu",
      "Basecamp",
      "Jira"
    ],
  },
  {
    category: "Key Skills",
    skills: [
      "Communication",
      "Problem Solving",
      "Team Work",
      "Code Reviews",
      "Form Handling",
      "Role-based Access Control",
    ],
  },
];

export default function Skills() {
  return (
    <section className="py-20 md:py-24">
      <h2 id="skills" className="scroll-mt-32 scribble text-3xl md:text-4xl font-bold mb-4">
        Skills & Expertise
      </h2>
      <p className="text-muted-foreground mb-12 max-w-2xl">
        Technical skills and expertise developed through hands-on experience with modern web technologies.
      </p>
      <div className="md:columns-2 md:gap-6">
        {skillCategories.map((category, index) => (
          <div
            key={`skill-${index}`}
            className="mb-6 break-inside-avoid p-6 doodle doodle-lift bg-card"
          >
            <h3 className="text-lg font-bold mb-4 text-ink">
              {category.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, i) => (
                <span
                  key={`skill-${i}`}
                  className="chip px-4 py-2 text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
