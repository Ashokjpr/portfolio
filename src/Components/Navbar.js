import React from 'react'
import { Link } from 'react-scroll';


function Navbar() {

    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark shadow-lg fixed-top" style={{ backgroundColor: "#0c0147ff", color: "#ee04cfff" }}>
                <div className="container-fluid">
                     <a className=" domain fs-3 fw-bold px-2" to="#">Ashok's Portfolio</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link cursorpointer"      aria-current="page" smooth={true} duration={500} spy={true} activeClass="navLink" to="/">Home</Link>
                                 </li>
                            <li className="nav-item">
                                <Link className="nav-link cursorpointer"   aria-current="page" smooth={true} duration={500} spy={true} activeClass="navLink" to="/about">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link cursorpointer"   aria-current="page" smooth={true} duration={500} spy={true} activeClass="navLink" to="/projects">Projects</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link cursorpointer"   aria-current="page" smooth={true} duration={500} spy={true} activeClass="navLink"  to="/skills">Skills</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link cursorpointer"   aria-current="page" smooth={true} duration={500} spy={true} activeClass="navLink"  to="/contactme">Content Me</Link>
                            </li>
                            
                        </ul>
                        
                        <div>
                            <a
                            href="/Ashok kumar resume.pdf"  
                            className="btn fw-bold text-light  "
                            style={{ backgroundColor: '#fc0796ff ' }}
                            target="_blank"
                            rel="noreferrer"
                        >
                            CV Dawnload <i className="bi bi-download"></i>
                        </a>
                        </div>
                    </div>
                </div>
            </nav>

        </div>
        
    )
}

export default Navbar
