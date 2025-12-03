import React, { useState, useEffect } from 'react';
import { Award, ChevronRight, X } from "lucide-react";

// Importing Images
import cppImg from '../assets/img/C++.png';
import javaImg from '../assets/img/Java.png';
import pythonImg from '../assets/img/Python.png';
import reactImg from '../assets/img/React.png';
import flutterImg from '../assets/img/React.png'; // Placeholder for Flutter (Change when you have the image)

const CertificateCard = ({ title, issuer, date, description, image, color, onClick }) => {
  return (
    <div className="group relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 flex flex-col h-full">
      
      {/* Card Header */}
      <div className={`h-48 w-full bg-gradient-to-br ${color} relative flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-slate-900/10 pattern-grid-lg opacity-30"></div>
        <Award className="absolute -bottom-10 -right-10 text-white/10 rotate-12 transform scale-150" size={140} />
        
        {/* Big Logo Circle */}
        <div className="relative z-10 p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-2xl group-hover:scale-110 transition-transform duration-500">
            <img 
                src={image} 
                alt={title} 
                className="h-24 w-24 object-contain drop-shadow-xl" 
            />
        </div>

        {/* ETEC Badge */}
        <div className="absolute bottom-3 left-4">
          <span className="px-3 py-1 bg-black/50 backdrop-blur-md text-[11px] uppercase tracking-wider font-bold text-white rounded-md border border-white/10 shadow-lg">
            {issuer}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
            {title}
            </h3>
        </div>
        
        <p className="text-slate-500 text-xs font-medium mb-3">{date}</p>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
            {description}
        </p>

        <div className="pt-4 border-t border-slate-700/50 mt-auto">
            <button 
              onClick={onClick}
              className="flex items-center text-blue-400 text-sm font-semibold hover:text-blue-300 group/link transition-colors"
            >
              View Certificate
              <ChevronRight size={16} className="ml-1 group-hover/link:translate-x-1 transition-transform" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default function About() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedCert]);

  // --- UPDATED DATA WITH ETEC ---
  const certificates = [
    {
      title: "Python Backend (Flask)",
      issuer: "ETEC Center",
      date: "2024",
      description: "Building scalable REST APIs and server-side web applications using the Flask micro-framework.",
      image: pythonImg,
      color: "from-blue-600 to-indigo-700"
    },
    {
      title: "React.js Web Dev",
      issuer: "ETEC Center",
      date: "2024",
      description: "Creating responsive front-end interfaces, managing state with Hooks, and integration.",
      image: reactImg,
      color: "from-cyan-500 to-blue-600"
    },
    {
      title: "Flutter Mobile Apps",
      issuer: "ETEC Center",
      date: "2024",
      description: "Developing cross-platform native mobile applications for iOS and Android using Dart.",
      image: flutterImg, 
      color: "from-sky-400 to-blue-500"
    },
    {
      title: "Java Swing Desktop",
      issuer: "ETEC Center",
      date: "2023",
      description: "Building robust desktop applications with graphical user interfaces using Java Swing.",
      image: javaImg,
      color: "from-red-500 to-orange-600"
    },
    {
      title: "C++ Game Dev (ImGui)",
      issuer: "ETEC Center",
      date: "2023",
      description: "Creating immediate mode GUIs for game engines and tools using C++ and Dear ImGui.",
      image: cppImg,
      color: "from-blue-700 to-blue-900"
    },
    {
      title: "C System Programming",
      issuer: "ETEC Center",
      date: "2023",
      description: "Low-level memory management, pointers, and performance optimization for systems.",
      image: cppImg,
      color: "from-slate-600 to-slate-800"
    }
  ];

  return (
    <div className="min-h-screen pt-28 px-4 sm:px-6 pb-20 bg-slate-900 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Milestones</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full shadow-lg shadow-blue-500/50"></div>
          <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-lg">
            My journey through Web, Mobile, Desktop, and Game Development technologies at ETEC Center.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {certificates.map((cert, index) => (
            <CertificateCard
              key={index}
              {...cert}
              onClick={() => setSelectedCert(cert)}
            />
          ))}
        </div>
      </div>

      {/* --- POPUP MODAL --- */}
      {selectedCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setSelectedCert(null)}
        >
          <div 
            className="relative bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-1 shadow-2xl transform scale-100 transition-transform duration-300 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedCert(null)}
              className="absolute -top-12 right-0 text-slate-400 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>

            <div className="w-full bg-slate-800 rounded-xl p-8 flex items-center justify-center border border-slate-700/50">
               <img 
                 src={selectedCert.image} 
                 alt={selectedCert.title} 
                 className="max-h-[60vh] object-contain drop-shadow-2xl"
               />
            </div>

            <div className="p-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedCert.title}</h3>
              <p className="text-blue-400 font-medium">{selectedCert.issuer} • {selectedCert.date}</p>
              <p className="text-slate-400 mt-4 text-sm leading-relaxed max-w-lg mx-auto">
                {selectedCert.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}