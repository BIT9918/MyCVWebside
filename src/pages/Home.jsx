import { ArrowRight, Code2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Home() {
  // OPTION 1: Professional & Confident (Recommended)
  const roles = [
    "Web Developer",   // Covers React/Python
    "Noob App Developer",   // Covers Flutter
    "Noob Reverse Engineering"      // Covers C/C++/Reverse Engineering
  ];

  /* // OPTION 2: Enthusiastic Student (Alternative)
  const roles = [
    "Web Development Enthusiast",
    "Flutter Mobile Developer",
    "Reverse Engineering Hobbyist"
  ]; 
  */

  const [currentRole, setCurrentRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Improved Typing Effect Logic (Smoother)
  useEffect(() => {
    const currentText = roles[roleIndex];
    
    const typeSpeed = isDeleting ? 50 : 100; // Delete faster than type

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentText.length) {
        // Typing
        setCurrentRole(currentText.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        // Deleting
        setCurrentRole(currentText.slice(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      } else if (!isDeleting && charIndex === currentText.length) {
        // Finished typing, wait before deleting
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && charIndex === 0) {
        // Finished deleting, move to next role
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex, roles]);

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden bg-slate-900">
      
      {/* Background Glow Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px] -z-10 animate-pulse delay-700"></div>

      <div className="text-center max-w-4xl mx-auto space-y-8">
        
        {/* Status Badge */}
        <div className="inline-flex items-center px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-medium mb-4 backdrop-blur-sm shadow-lg shadow-blue-500/10">
          <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2 animate-pulse"></span>
          Student @ Norton University (Online Class😂)
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
          Hello, I'm <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-sm">
            Meng Rithy Chey
          </span>
          <span className="animate-wave inline-block ml-4 origin-bottom-right hover:rotate-12 transition-transform cursor-default">👋</span>
        </h1>

        {/* Dynamic Role Text */}
        <div className="h-12 md:h-16"> {/* Fixed height to prevent jumping */}
          <p className="text-2xl md:text-4xl text-slate-300">
            I build things as a{' '}
            <span className="font-bold text-white border-r-4 border-blue-500 pr-1 animate-blink">
              {currentRole}
            </span>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center pt-8">
          <Link
            to="/about"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all hover:scale-105 hover:shadow-blue-600/40 flex items-center justify-center gap-2 group"
          >
            <Sparkles size={18} className="text-yellow-300" />
            View Credentials
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/contact"
            className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition-all hover:scale-105 hover:border-slate-500 flex items-center justify-center gap-2"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  );
}