import React from "react";
import Hero from "@/app/Header";
 import About from "@/app/About";
 import Skill from "@/app/Skill";
 import Projects from "@/app/Projects";
 import Contact from "@/app/Contact";
 import Footer from "@/app/Footer";
// import Contact from "@/components/portfolio/Contact";
// import Footer from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <div className="bg-black overflow-hidden">
      <Hero />
       <About />
       <Skill/>
       <Projects/>
        <Contact />
       <Footer />    
    </div>
  );
}