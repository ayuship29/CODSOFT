import React from "react";
import  Self from "./self.jpg"
import About from "./About";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-row justify-center items-center bg-gradient-to-t from-blue-900 to-black">
       
      <div className=" text-center max-w-3xl">
        <div className="mb-6">
         {/* <div className="w-50 h-50 mx-auto rounded-full bg-gradient-to-br from-blue-300 to-black p-1">
  <div className="w-full h-full rounded-full overflow-hidden">
    <img
      src={Self}
      alt="Profile"
      className="w-full h-full object-cover"
    />
  </div>
</div> */}

        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-gray-200 mb-4">
          Hi, I'm AYUSHI PRAJAPATI
        </h1>

        <p className="text-xl md:text-3xl text-blue-500 to-black mb-6 font-bold">
          Electronics And Communication Student
        </p>

        <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
          2nd year student passionate about web development and learning new technologies. 
          Currently building projects with React and exploring full-stack development.
        </p>

       
        <div className="flex gap-6 justify-center">
          <a href="about" className="text-gray-500 hover:text-blue-200 transition-colors">
            <Github className="w-6 h-6" />
          </a>
          <a href="#" className="text-gray-500 hover:text-blue-200 transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="#" className="text-gray-500 hover:text-blue-200 transition-colors">
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}