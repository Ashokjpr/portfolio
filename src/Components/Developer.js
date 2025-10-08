import React from 'react'

function Developer() {
  return (
    <div style={{color:"#cecef1ff", backgroundColor:"#0f0258ff"}}>
      
      <img 
        src="/developer.png"   // ✅ no import/require needed
        alt="preview"
        width={300}
       
       />
    
    </div>
  )
}

export default Developer
