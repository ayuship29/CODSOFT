"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Code } from 'lucide-react';

const projects = [
  
  
  {
    name: "Weather App",
    description: "Developed a Weather App that fetches real-time weather data and displays forecasts using API integration.",
    technologies: ["JavaScript", "HTML", "CSS", "API"]
  },
  {
    name: "News App",
    description: "Built a News App that aggregates and displays news articles from multiple sources with category filters.",
    technologies: ["JavaScript", "React", "HTML", "CSS", "API"]
  },
  {
    name: "Quiz Game",
    description: "Created an interactive Quiz Game with multiple-choice questions, scoring, and responsive UI.",
    technologies: ["JavaScript", "HTML", "CSS"]
  }


];

export default function Projects()
{
return(
   <section id="about" className="py-26 md:py-32 bg-blue-100 relative overflow-hidden">

    <div className="max-w-6xl mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
               Projects
              </h2>
              <p className="text-slate-900 max-w-2xl mx-auto text-lg mb-8">
                “Developed interactive projects including a News App, Weather App, and Quiz App to enhance practical skills in app development.
              </p> 
   </motion.div>

    <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800">Projects</h3>
          </div>
<div className="space-y-5">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 rounded-xl p-6 border-l-4 border-amber-500 hover:shadow-lg transition-shadow"
              >
                <div className="mb-6 border p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
    <h4 className="text-xl font-bold text-slate-900">{project.name}</h4>
    <div className="flex flex-wrap gap-2 mt-2 md:mt-0">
      {project.technologies.map((tech, idx) => (
        <span key={idx} className="text-xs font-semibold text-amber-600 bg-amber-100 px-2 py-1 rounded-full">
          {tech}
        </span>
      ))}
    </div>
  </div>
  <p className="text-slate-600 leading-relaxed">{project.description}</p>
</div>

              </motion.div>
            ))}
          </div>
          </motion.div>
          </div>
          </section>
);
}