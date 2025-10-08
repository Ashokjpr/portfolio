import React from 'react'

function SkillsCard(props) {
  return (
    
        <div className="boxshadow rounded-3  justify-content-center mx-5  " style={{width:'7rem', height:'7rem'}} >
        <div>
          <img src={props.img} alt={props.name} className="img-fluid mb-2 mt-3 " style={{ width: "50px", height: "50px" }} />
        </div>
        <div className="">
            {props.name}
         </div>
        </div>
   
  )
}

export default SkillsCard
