import React from "react";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

function Projects() {
  return (
    <section className="
    py-20
    px-6
    bg-gray-50
    dark:bg-gray-950
    "
    id="projects">


      <div className="max-w-7xl mx-auto">


        <div className="text-center mb-14">

          <h1 className="
          text-4xl
          font-bold
          text-gray-900
          dark:text-white
          ">
            My Projects
          </h1>


          <p className="
          mt-4
          max-w-2xl
          mx-auto
          text-gray-600
          dark:text-gray-400
          ">
            A collection of projects showcasing my skills in frontend,
            backend, and full-stack development.
          </p>

        </div>



        <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-8
        ">

          {
            projects.map((project)=>(
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))
          }

        </div>


      </div>


    </section>
  );
}

export default Projects;