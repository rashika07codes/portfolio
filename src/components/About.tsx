import { CheckCircle2 } from "lucide-react";

export default function About() {
  const skills = [
    "Gen AI Development", "n8n Automation", "Website Design", 
    "Workflow Automation", "Project Management", "Freelancing Solutions", 
    "UI-focused Web Pages", "AI-powered Business Solutions"
  ];

  const services = [
    "Portfolio Website Design", "Business Website Design", "AI Integration Support",
    "n8n Workflow Automation", "Landing Page Design", "Personal Branding Websites",
    "Automation for Small Businesses", "Custom Digital Solutions"
  ];

  return (
    <section className="relative z-20 bg-[#090D11] pt-32 pb-16 px-8 md:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* About Info */}
        <div className="space-y-6">
          <h3 className="text-sm font-mono tracking-widest text-emerald-400 mb-6 uppercase">About Me</h3>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight">
            I'm a Project Manager and Gen AI Developer at Propvance IT Solution Pvt Ltd.
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            I specialize in combining innovative website design with powerful n8n workflow automation. 
            My goal is to build practical, highly-functional digital solutions that empower businesses and freelance clients to scale intelligently.
          </p>
          <div className="flex gap-4 pt-4">
            <a href="#contact" className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-8 py-4 rounded-full hover:bg-emerald-500/20 transition-all font-medium inline-block">
              Hire Me
            </a>
          </div>
        </div>

        {/* Skills & Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Services */}
          <div className="glass-card p-8 group">
            <h4 className="text-white mb-6 text-xl tracking-tight">Services</h4>
            <ul className="space-y-4">
              {services.map((service, i) => (
                <li key={i} className="flex gap-3 text-white/50 text-sm group-hover:text-white/70 transition-colors leading-tight">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400/50 shrink-0" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div className="glass-card p-8 group">
            <h4 className="text-white mb-6 text-xl tracking-tight">Core Skills</h4>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span key={i} className="text-xs font-mono bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-white/60 group-hover:bg-white/10 group-hover:text-emerald-400 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
