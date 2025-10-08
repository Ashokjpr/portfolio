import React from "react";
import ProjectsCard from './ProjectsCard'

// Example project data (you can fetch from API later if needed)
const projects = [
  {
    title: "NewsBaba – Real-Time News App",
    description: "Built a real-time news app with category-based filtering and responsive design using NewsAPI integration.",
    tech: ["React", "Bootstrap", "NewsAPI" ],
    link: "https://github.com/Ashokjpr/newsapp.git",
    live: "https://www.linkedin.com/posts/ashok-kumar-meena_webdevelopment-vuejs-nodejs-activity-7359146871849689090-udWB?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAECAK6EBABqPeyA76Z0BbmsKdeN_V5iqQ4w",
    img: "newsbaba.jpeg"
  },
  {
    title: "PhotoEdits – Photo Editor App",
    description: "A responsive photo editor with resize, compress, crop, rotate, filters, and watermark features for real-time image editing across all devices.",
    tech: ["React", "Bootstrap" , "(Canvas API/Fabric.js)"],
    link: "https://github.com/Ashokjpr/Photoedit.git",
    live: "https://photoedits.vercel.app",
    img: "photoedits.jpeg"
  },
  {
    title: "TextUtilize – Text Utility App",
    description: "A web app to edit and analyze text. Users can change text case, count words/characters, remove extra spaces, and see results instantly on any device.",
    tech: ["React", "Bootstrap","JavaScript"],
    link: "https://yourportfolio.com",
    live: "https://textutilize.vercel.app",
    img: "textutilize.jpeg"
  },
  
];

export default function Projects() {
  return (
    <div id="projects" className="py-16 bg-gray-50 min-vh-100 pt-4">
      <div className=" mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 mt-5 textshadow">
          🚀 My Projects
        </h2>

        <div className='row justify-content-center flex justify-center items-center h-screen mt-5'>
        {projects.map((project, index) => {
          return <div className='col-md-3  mt-2 m-2 '  key={index}>
            <ProjectsCard title={project.title} description={project.description} tech={project.tech} link={project.link} live={project.live} img={project.img}  />
          </div>
        })}
      </div>

      </div>
    </div>
  );
}
