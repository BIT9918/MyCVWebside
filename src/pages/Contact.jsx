import React, { useState } from "react";
import { 
  Mail, Phone, Globe, Facebook, Github, Send, ExternalLink, 
  User, MessageSquare, CheckCircle, Loader2 
} from "lucide-react";

// --- 1. The Advanced Contact Form Component ---
const ContactForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Simulate sending
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      
      // Reset status after 3 seconds
      setTimeout(() => setStatus("idle"), 3000);
    }, 2000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden group h-full"
    >
      {/* Decorative Glow in background */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-all duration-500"></div>
      
      <div className="space-y-6 relative z-10">
        
        {/* Name Input */}
        <div>
          <label className="text-sm font-medium text-slate-400 mb-2 block">Full Name</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
              <User size={18} />
            </div>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              placeholder="John Doe"
            />
          </div>
        </div>

        {/* Email Input */}
        <div>
          <label className="text-sm font-medium text-slate-400 mb-2 block">Email Address</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
              <Mail size={18} />
            </div>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              placeholder="john@example.com"
            />
          </div>
        </div>

        {/* Message Input */}
        <div>
          <label className="text-sm font-medium text-slate-400 mb-2 block">Your Message</label>
          <div className="relative">
            <div className="absolute left-3 top-4 text-slate-500">
              <MessageSquare size={18} />
            </div>
            <textarea
              rows="4"
              required
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
              placeholder="Hi Rithy, I'd like to hire you..."
            ></textarea>
          </div>
        </div>

        {/* Submit Button */}
        <button
          disabled={status === "sending" || status === "success"}
          className={`w-full py-4 font-bold rounded-xl shadow-lg transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2
            ${status === "success" 
              ? "bg-green-600 text-white shadow-green-900/20 cursor-default" 
              : "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-blue-500/25"
            }
          `}
        >
          {status === "idle" && (
            <>
              Send Message <Send size={18} />
            </>
          )}
          {status === "sending" && (
            <>
              <Loader2 size={18} className="animate-spin" /> Sending...
            </>
          )}
          {status === "success" && (
            <>
              Sent Successfully <CheckCircle size={18} />
            </>
          )}
        </button>

      </div>
    </form>
  );
};

// --- 2. The Main Contact Layout ---
export default function Contact() {
  return (
    <div className="min-h-screen pt-28 px-6 pb-20 flex items-center justify-center bg-slate-900">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* LEFT COLUMN: Info & Socials */}
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Let's <span className="text-blue-500">Connect</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              I'm currently looking for internships and freelance opportunities.
              Have a question or just want to say hi? I'll get back to you as soon as possible!
            </p>
          </div>

          <div className="space-y-6">
            {/* Email Card */}
            <div className="flex items-center gap-4 p-5 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors group">
              <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Email</p>
                <p className="text-white font-medium text-lg">sprogame123@gmail.com</p>
              </div>
            </div>

            {/* Phone Card */}
            <div className="flex items-center gap-4 p-5 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-green-500/50 transition-colors group">
              <div className="p-3 bg-green-500/10 rounded-lg text-green-400 group-hover:scale-110 transition-transform">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Phone</p>
                <p className="text-white font-medium text-lg">+855 88 423 7923</p>
              </div>
            </div>

            {/* Socials Section */}
            <div className="p-5 bg-slate-800/50 rounded-xl border border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                 <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                    <Globe size={20} />
                 </div>
                 <p className="text-slate-200 font-semibold tracking-wide">
                    SOCIAL PROFILES
                 </p>
              </div>

              {/* Row Layout for Social Buttons */}
              <div className="flex flex-wrap gap-3">
                {/* Facebook */}
                <a
                  href="https://web.facebook.com/profile.php?id=61560884715837"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 min-w-[120px] flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-900/50 border border-slate-700 hover:bg-slate-800 hover:border-blue-500/50 transition-all duration-300"
                >
                  <Facebook size={18} className="text-blue-400 group-hover:scale-110 transition-transform" />
                  <span className="text-slate-300 font-medium text-sm group-hover:text-white">Facebook</span>
                </a>

                {/* Telegram */}
                <a
                  href="https://t.me/bitnew1223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 min-w-[120px] flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-900/50 border border-slate-700 hover:bg-slate-800 hover:border-sky-500/50 transition-all duration-300"
                >
                  <Send size={18} className="text-sky-400 group-hover:scale-110 transition-transform" />
                  <span className="text-slate-300 font-medium text-sm group-hover:text-white">Telegram</span>
                </a>

                {/* Github */}
                <a
                  href="https://github.com/BIT9918"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 min-w-[120px] flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-900/50 border border-slate-700 hover:bg-slate-800 hover:border-purple-500/50 transition-all duration-300"
                >
                  <Github size={18} className="text-purple-400 group-hover:scale-110 transition-transform" />
                  <span className="text-slate-300 font-medium text-sm group-hover:text-white">Github</span>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: The Advanced Form */}
        <div className="lg:pl-8">
           <ContactForm />
        </div>

      </div>
    </div>
  );
}