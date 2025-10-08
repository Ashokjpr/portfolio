import React from 'react';
import { Link, Element } from 'react-scroll';
import Home from './Home';
import About from './About';
import Projects from './Projects';
import Skills from './Skills';
import Contactme from './Contectme';

function Sections () {
  return (
    <div>
      <Element name="/">
        <section >
            <Home/>
        </section>
      </Element>
      <hr className=" border-t-2 border-pink-500" />
      <Element name="/about">
        <section >
            <About/>
        </section>
      </Element>
      <hr className=" border-t-2 border-pink-500" />
      <Element name="/projects">
        <section >
            <Projects/>
        </section>
      </Element>
      <hr className=" border-t-2 border-pink-500" />
      <Element name="/skills">
        <section >
            <Skills/>
        </section>
      </Element>
      <hr className=" border-t-2 border-pink-500" />
      <Element name="/contactme">
        <section >
            <Contactme/>
        </section>
      </Element>
    </div>
  );
}

export default Sections ;