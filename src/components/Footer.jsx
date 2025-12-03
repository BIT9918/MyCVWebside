import { Github, Facebook, Send, Heart } from 'lucide-react';
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand Section */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">MyCV.</h2>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Building modern web experiences with passion and precision. Let's create something amazing together.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <NavLink 
                  to="/" 
                  className={({ isActive }) => isActive ? "text-blue-400" : "hover:text-blue-400 transition-colors"}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/about" 
                  className={({ isActive }) => isActive ? "text-blue-400" : "hover:text-blue-400 transition-colors"}
                >
                  Certificates
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/contact" 
                  className={({ isActive }) => isActive ? "text-blue-400" : "hover:text-blue-400 transition-colors"}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Connect Section */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              {/* Github */}
              <a
                href="https://github.com/BIT9918"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-purple-600 hover:text-white transition-all transform hover:scale-110"
              >
                <Github size={20} />
              </a>

              {/* Facebook */}
              <a
                href="https://web.facebook.com/profile.php?id=61560884715837"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110"
              >
                <Facebook size={20} />
              </a>

              {/* Telegram (Using 'Send' icon which looks like the paper plane) */}
              <a
                href="https://t.me/bitnew1223"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-all transform hover:scale-110"
              >
                <Send size={20} className="-ml-0.5 mt-0.5" /> {/* Slight adjustment to center the paper plane visually */}
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© 2025 Meng Rithy. All rights reserved.</p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" /> in React
          </p>
        </div>
      </div>
    </footer>
  );
}