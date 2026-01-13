"user client"
import React from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <section className=" bg-gradient-to-br from-blue-900 to-black py-16" id="contact">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-slate-200 mb-6 text-center">
          Contact Me
        </h2>
        <p className="text-center text-slate-300 mb-12">
          I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Reach out via any of the methods below or send a message directly.
        </p>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-center">
          <div className="flex flex-col items-center">
            <Mail className="w-6 h-6 text-amber-500 mb-2" />
            <span className="font-semibold text-slate-400">Email</span>
            <a href="mailto:your.email@example.com" className="text-amber-600 hover:underline">
              your.email@example.com
            </a>
          </div>
          <div className="flex flex-col items-center">
            <Phone className="w-6 h-6 text-amber-500 mb-2" />
            <span className="font-semibold text-slate-400">Phone</span>
            <a href="tel:+911234567890" className="text-amber-600 hover:underline">
              +91 12345 67890
            </a>
          </div>
          <div className="flex flex-col items-center">
            <MapPin className="w-6 h-6 text-amber-500 mb-2" />
            <span className="font-semibold text-slate-400">Location</span>
            <p className="text-slate-500">Patna, India</p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-blue-200 p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <button
            type="submit"
            className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors w-full md:w-auto"
          >
            Send Message
          </button>
        </form>

        {/* Social Links */}
        <div className="flex justify-center mt-12 gap-6">
          <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
            <Linkedin className="w-6 h-6 text-amber-500 hover:text-amber-600" />
          </a>
          <a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <Github className="w-6 h-6 text-amber-500 hover:text-amber-600" />
          </a>
          <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <Twitter className="w-6 h-6 text-amber-500 hover:text-amber-600" />
          </a>
        </div>
      </div>
    </section>
  );
}
