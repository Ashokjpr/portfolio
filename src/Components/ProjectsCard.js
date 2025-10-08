import React from 'react'

function ProjectsCard(props) {
  const image=props.img
  return (
    <div className="card boxshadow     " 
    style={{ width: '20rem', height:'20rem',
      backgroundImage: `url(${image})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    
     }} >
      <div className='content border'>
        <div className="  fw-bold  " style={{color:'#f808a8ff'}} >{props.title}</div>
      <div className="card-body" style={{color:'#f4f808ff'}}>  {props.description}  </div>
      <div>
        {props.tech.map((tech, i) => (
          <span key={i}
            className="  text-sm rounded-full bg-cyan-100 text-cyan-700"
            style={{color:'#c106faff'}}
          >
            {tech}{" "}
          </span>
        ))}
      </div>
      <div>
        <a
          href={props.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-4 py-1 rounded-lg bg-cyan-500  hover:bg-cyan-600"
          style={{color:'#041dffff'}}
        >
          🔗 GitHub<i className="bi bi-github ms-1"></i>
        </a>
        <a
          href={props.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-3 py-1 rounded-lg bg-cyan-500  hover:bg-cyan-600"
           style={{color:'#041dffff'}}
        >
          🔗 Live Project  <i className="bi bi-globe"></i>
        </a>
      </div>
      </div>
    </div >
  )
}

export default ProjectsCard
