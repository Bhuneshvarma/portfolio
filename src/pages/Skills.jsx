import React from "react";
import SkillCard from "../components/SkillCard";
import skills from "../data/skills";

function Skills() {
  return (
    <section className="
    py-20
    px-6
    bg-gray-50
    dark:bg-gray-950
    ">

      <h1 className="text-4xl text-white font-bold text-center mb-10">
        My Skills
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skill) => (
          <SkillCard
            key={skill.id}
            title={skill.title}
            icon={skill.icon}
            skills={skill.skills}
          />
        ))}
      </div>

    </section>
  );
}

export default Skills;