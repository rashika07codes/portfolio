"use client";

import { useState } from "react";
import { Mail, Phone } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const RedditIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.562-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.688-.561-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Format should be valid (e.g. name@domain.com)";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^[0-9+\-\s()]+$/.test(formData.phone)) {
      newErrors.phone = "Phone should be a valid number";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const message = `Hello Rashika Sharma,\n\nYou have received a new portfolio inquiry.\n\nFull Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone Number: ${formData.phone}\nSubject: ${formData.subject}\nMessage: ${formData.message}\n\nPlease connect with me regarding this inquiry.`;
      const whatsappURL = `https://wa.me/918889461749?text=${encodeURIComponent(message)}`;
      window.location.href = whatsappURL;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const InputField = ({ label, name, type = "text", placeholder, isTextarea = false }: any) => {
    const Component = isTextarea ? "textarea" : "input";
    return (
      <div className="flex flex-col gap-2">
        <label className="text-white/70 text-sm font-medium ml-1">{label}</label>
        <Component
          name={name}
          type={type}
          value={(formData as any)[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full bg-white/5 border ${errors[name] ? 'border-red-400/50' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald-400/50 focus:bg-white/10 transition-all ${isTextarea ? 'min-h-[120px] resize-y' : ''}`}
        />
        {errors[name] && <span className="text-red-400 text-xs ml-1">{errors[name]}</span>}
      </div>
    );
  };

  return (
    <section id="contact" className="relative z-20 bg-[#090D11] pt-24 pb-12 px-8 md:px-24 border-t border-white/5 flex flex-col">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-16 mb-24">
        
        {/* Contact Info (Left) */}
        <div className="lg:w-1/3 flex flex-col gap-8">
          <div>
            <h3 className="text-sm font-mono tracking-widest text-emerald-400 mb-6 uppercase">Get In Touch</h3>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Let's create something <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">extraordinary.</span>
            </h2>
            <p className="text-white/50 mt-6 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
              Fill out the form to instantly connect with me via WhatsApp.
            </p>
          </div>
          
          <div className="flex flex-col gap-4 mt-4">
            <a href="mailto:raashika.official@gmail.com" className="flex items-center gap-4 text-white/70 hover:text-emerald-400 transition-colors w-fit group">
              <div className="p-3 bg-white/5 rounded-full border border-white/5 group-hover:border-emerald-400/30 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-lg">raashika.official@gmail.com</span>
            </a>
            <a href="tel:8889461749" className="flex items-center gap-4 text-white/70 hover:text-emerald-400 transition-colors w-fit group">
              <div className="p-3 bg-white/5 rounded-full border border-white/5 group-hover:border-emerald-400/30 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-lg">+91 8889461749</span>
            </a>
          </div>
        </div>

        {/* Contact Form (Right) */}
        <div className="lg:w-2/3">
          <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="Full Name" name="fullName" placeholder="John Doe" />
              <InputField label="Email Address" name="email" type="email" placeholder="john@example.com" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="Phone Number" name="phone" type="tel" placeholder="+91 8889461749" />
              <InputField label="Subject" name="subject" placeholder="Project Inquiry" />
            </div>
            <InputField label="Message" name="message" isTextarea={true} placeholder="Tell me about your project..." />
            
            <button 
              type="submit" 
              className="mt-4 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-8 py-4 rounded-xl hover:bg-emerald-500/20 transition-all font-medium flex items-center justify-center gap-2 group w-full md:w-auto md:self-end"
            >
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>

      {/* Footer & Socials Layer */}
      <div className="w-full max-w-7xl mx-auto border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="flex items-center gap-4">
          <a href="mailto:raashika.official@gmail.com" title="Email" className="text-white/40 hover:text-emerald-400 transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10"><Mail className="w-5 h-5" /></a>
          <a href="tel:8889461749" title="Phone" className="text-white/40 hover:text-emerald-400 transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10"><Phone className="w-5 h-5" /></a>
          <a href="https://twitter.com/Raashika4586571" title="Twitter" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-emerald-400 transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10"><TwitterIcon className="w-5 h-5" /></a>
          <a href="https://instagram.com/diary_of__rashikaa" title="Instagram" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-emerald-400 transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10"><InstagramIcon className="w-5 h-5" /></a>
          <a href="https://linkedin.com/in/rashikasharma16" title="LinkedIn" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-emerald-400 transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10"><LinkedinIcon className="w-5 h-5" /></a>
          <a href="https://github.com/rashika07codes" title="GitHub" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-emerald-400 transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10"><GithubIcon className="w-5 h-5" /></a>
          <a href="https://reddit.com/user/Able_Repeat7114" title="Reddit" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-emerald-400 transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10"><RedditIcon className="w-5 h-5" /></a>
        </div>

        <div className="text-center md:text-right flex flex-col gap-2">
          <p className="text-white/70 font-medium tracking-wide">© 2026 Rashika Sharma. All Rights Reserved.</p>
          <p className="text-white/40 text-sm">Designed for personal brand, freelance work, and professional collaborations.</p>
        </div>

      </div>
    </section>
  );
}
