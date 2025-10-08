import React from 'react'
import { ReactTyped } from "react-typed";
import "bootstrap-icons/font/bootstrap-icons.css";
import Developer from './Developer';
import { Link } from 'react-scroll';



let urlImg = "https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg";
function Home() {
    const shadowpink = {
        boxShadow: "0 4px 10px rgba(233, 30, 99, 0.6)"
    }
    return (
        <div className='container justify-content-center  d-flex flex-wrap  p-5 gap-5 w-full min-vh-100 mt-4' >
            <div className='mt-5 '>
                <Developer />
            </div>

            <div className='justify-content-center my-4  '>
                <div className=' p-3'>
                    <h5  >Hello, I'm</h5>
                    <h1 className='fw-bold fs-2 textshadow'>Ashok Kumar Meena</h1>
                    <p>And I'm a <span className='fs-3' style={{ color: '#9609f3ff' }}>
                        {" "}
                        <ReactTyped
                            strings={[
                                "Web Developer",
                                "Full Stack Developer",
                                "MERN Stack Developer",
                            ]}
                            typeSpeed={50}
                            backSpeed={30}
                            loop
                        />
                    </span> </p>

                    <p className="">
                        I'm a Full Stack Developer skilled in React, Node.js, Express, and MongoDB.  <br />
                        I love building creative, responsive, and user-friendly web applications.
                    </p>

                    <div className='  d-flex flex-wrap gap-3' >
                        <div className='iconborder boxshadow '>
                            <a href="https://www.linkedin.com/in/ashok-kumar-meena" target="_blank" rel="noreferrer" >
                                <i className="bi bi-linkedin m-1   textshadow" style={{ fontSize: "1.5rem" }}></i>
                            </a>
                        </div>
                        <div className='iconborder boxshadow '>
                            <a href="https://github.com/Ashokjpr" target="_blank" rel="noreferrer">
                                <i className="bi bi-github m-1  textshadow" style={{ fontSize: "1.5rem", }}></i>
                            </a>
                        </div>
                        <div className='iconborder boxshadow '>
                            <a href="meenaashokkumar260@gmail.com">
                                <i className="bi bi-envelope-fill m-1  textshadow" style={{ fontSize: "1.5rem" }}></i>
                            </a>
                        </div>

                    </div>
                    <div>
                        <a className="btn btn-info px-4 m-2 fw-bold boxshadow " href="https://wa.me/9588967982" target="_blank">Hire Me <i class="bi bi-whatsapp" ></i></a>
                        <Link className="btn btn-outline-info m-2 fw-bold boxshadow" to="/contactme">Content Me</Link>
                    </div>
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
    )
}

export default Home
