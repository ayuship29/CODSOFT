"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const experience = [
  
  {
    role: "Media Team Member",
    company: "Training And Placement Cell,NIT Patna",
    period: "2024- current",
    description: "Handled placement-related posts and updates on LinkedIn and interacted with HRs to ensure accurate recruitment communication. "
  },
  {
    role: "Junior Developer",
    company: "IEEE SB NIT PATNA",
    period: "2024 - current",
    description: "Assisted in building and maintaining websites, including contributions to the official IEEE SB NIT Patna website."
  },
  {
    role: "Contributor",
    company: "GSSoC 2025",
    period: "2025 - current",
    description: "Contributed to open-source projects by fixing bugs, improving features, and collaborating with developers during GSSoC 2025."
  }
];




export default function ResumeSection() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/ayushiresume.pdf';
    link.download = 'Ayushi.pdf';
    link.click();
  };

  return (
    <section id="resume" className="py-24 md:py-32  bg-gradient-to-br from-blue-900 to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          
          <h2 className="text-4xl md:text-5xl font-bold text-slate-300 mb-6">
            Experience
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-8">
            A journey of continuous learning and professional growth
          </p>
          
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handleDownload}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-6 rounded-full text-base font-semibold shadow-lg shadow-amber-500/20">
             <Download className="w-5 h-5 mr-2" />
              Download Resume
           </Button>
          </motion.div>
        </motion.div>

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-slate-300">Work Experience</h3>
          </div>
          
          <div className="space-y-6">
            {experience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 rounded-xl p-6 border-l-4 border-amber-500 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <h4 className="text-xl font-bold text-slate-900">{job.role}</h4>
                  <span className="text-sm text-amber-600 font-semibold">{job.period}</span>
                </div>
                <p className="text-slate-700 font-medium mb-2">{job.company}</p>
                <p className="text-slate-600 leading-relaxed">{job.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      
      </div>
    </section>
  );
}