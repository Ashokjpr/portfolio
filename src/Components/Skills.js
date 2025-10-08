import React from "react";

import SkillsCard from "./SkillsCard";

const skills = [
  { name: "React", img: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "Node.js", img: "https://cdn.simpleicons.org/nodedotjs/339933" },
  { name: "Express", img: "https://cdn.simpleicons.org/express/000000" },
  { name: "MongoDB", img: "https://cdn.simpleicons.org/mongodb/47A248" },
  { name: "HTML5", img: "https://cdn.simpleicons.org/html5/E34F26" },
  { name: "CSS3", img: "https://banner2.cleanpng.com/20180816/rcw/b0f2f0065cdc7d623eb330a9288a8a66.webp" },
  { name: "JavaScript", img: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { name: "Tailwind CSS", img: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
  { name: "Bootstrap", img: "https://cdn.simpleicons.org/bootstrap/7952B3" },
  { name: "Python", img: "https://cdn.simpleicons.org/python/3776AB" },
  { name: "GitHub", img: "https://cdn.simpleicons.org/github/181717" },
];

export default function Skills() {
  return (

    <div className="container justify-content-center    mx-auto text-center p-3 min-vh-100  mt-5 pt-5 ">
      <h2 className="text-3xl fw-bold text-gray-800 mb-10 mt-4  textshadow">🛠 My Skills</h2>

      <div className='row   items-center h-screen mt-5'>
        {skills.map((skill, index) => {
          return <div className='col-md-3 mt-5 '  key={index}>
            <SkillsCard img={skill.img} name={skill.name} />
          </div>
        })}
      </div>

    </div>

  );
}
