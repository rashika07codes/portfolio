import { ArrowUpRight } from "lucide-react";

// Realistic professional sample cards
const projects = [
  { id: 1, title: "AI Workflow Automation Setup", category: "n8n Automation", image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=800&auto=format&fit=crop" },
  { id: 2, title: "Lead Management Automation", category: "Business Solutions", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" },
  { id: 3, title: "Freelance Portfolio Website", category: "Website Design", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop" },
  { id: 4, title: "Business Landing Page Design", category: "UI Customization", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop" },
  { id: 5, title: "Smart Website UI Customization", category: "Web Design", image: "https://images.unsplash.com/photo-1507238692062-723a10972e0d?q=80&w=800&auto=format&fit=crop" },
  { id: 6, title: "Gen AI Integration Agent", category: "Gen AI Development", image: "https://images.unsplash.com/photo-1620712948343-008423671ea2?q=80&w=800&auto=format&fit=crop" }
];

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#090d11] py-16 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-sm font-mono tracking-widest text-emerald-400 mb-12 uppercase flex justify-between items-end">
          <span>Selected Work</span>
          <a href="#contact" className="text-white/40 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1 font-sans capitalize tracking-normal text-sm">View My Work</a>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div key={proj.id} className="group glass-card overflow-hidden cursor-pointer flex flex-col h-[350px]">
              <div className="h-[200px] w-full overflow-hidden relative">
                <div className="absolute inset-0 bg-black/50 z-10 group-hover:bg-black/20 transition-all duration-500" />
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" 
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between relative bg-white/5">
                <div>
                  <p className="text-white/50 text-xs font-mono mb-2">{proj.category}</p>
                  <h4 className="text-xl font-medium tracking-tight text-white/90 group-hover:text-white transition-colors">{proj.title}</h4>
                </div>
                <div className="absolute bottom-6 right-6 opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20">
                    <ArrowUpRight className="w-5 h-5 text-emerald-400" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
