import React from 'react'
import Mrdevloper from './Mrdevloper'


function About() {
    return (
        <div>
             <div className=' justify-content-center  d-flex flex-wrap  gap-5 py-3 w-full min-vh-100 pt-4 ' >
                <div className='mt-5   '>
                    <Mrdevloper/>
                </div>

                <div className='justify-content-center my-5  w-50 '>
                    <div className=' p-3 ' >
                        <h1 className='textshadow' >About <span className='text-info'>Me</span></h1>
                        <h3>Full Stack Developer!</h3>
                         <p  className=''>
                            Hi, I’m <b className='text-info'>Ashok Kumar Meena</b>, a passionate <b>Full Stack Developer</b> who loves building 
                            modern, scalable, and user-friendly web applications. 
                            I specialize in <b>MERN stack (MongoDB, Express.js, React, Node.js)</b> along with 
                            core web technologies like <b>HTML, CSS, JavaScript</b>.  
                         </p>
                         <p>
                            I enjoy transforming ideas into interactive digital experiences, whether it’s 
                            creating a responsive front-end design, building robust APIs, or managing databases.  
                        </p>

                        <p >
                            Apart from coding, I love learning new technologies, exploring open-source projects, 
                            and improving my problem-solving skills.  
                            My goal is to deliver clean, efficient, and reliable solutions that create 
                            real-world impact. 🚀
                        </p>

                        <div className='mt-5'>
                        <a
                            href="/Ashok kumar resume.pdf"  
                            className="btn fw-bold text-light  cvshadow"
                            style={{ backgroundColor: '#fc0796ff ' }}
                            target="_blank"
                            rel="noreferrer"
                        >
                            CV Dawnload <i className="bi bi-download"></i>
                        </a>
                    </div>
                    </div>
                </div>
            </div>
        </div>
            
    )
}

export default About
