import React from "react";
import { BookOpen, Code2, Coffee } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-blue-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
          About Me
        </h2>
        <p className="text-center text-gray-800 mb-12 max-w-2xl mx-auto">
          Just a student who loves coding and building cool stuff!
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-4">
            <p className="text-gray-600 leading-relaxed">
              I'm currently in my 2nd year studying Computer Science. I started coding in high school 
              and fell in love with web development. Now I'm constantly learning and building projects 
              to improve my skills.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Also ,as I am from Electronics background I also have keen interest in IOT.And i have also made few Iot base models also.
            </p>
            <div className="flex flex-wrap gap-2 pt-4">
              <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">React</span>
              <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">JavaScript</span>
              <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">Java</span>
              <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">HTML/CSS</span>
              <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">Git</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 bg-blue-50 rounded-lg">
              <BookOpen className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Currently Learning</h3>
                <p className="text-gray-600 text-sm">
                  Full-stack development, databases, and exploring backend frameworks like Node.js.Also doing DSA in JAVA
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-green-50 rounded-lg">
              <Code2 className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Building Projects</h3>
                <p className="text-gray-600 text-sm">
                  Working on personal projects to practice and showcase what I've learned
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-purple-50 rounded-lg">
              <Coffee className="w-8 h-8 text-purple-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Always Curious</h3>
                <p className="text-gray-600 text-sm">
                  Love exploring new technologies and finding better ways to solve problems
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="bg-gradient-to-br from-indigo-100 to-blue-100 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Education</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-gray-800">Bachelor of Electronics and Communication</h4>
                  <p className="text-indigo-600">National Institute  of Technology Patna</p>
                </div>
                <span className="text-gray-600 text-sm">2024 - 2028</span>
              </div>
              <p className="text-gray-600 text-sm">CGPA:9.50</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}